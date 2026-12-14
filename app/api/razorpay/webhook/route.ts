import crypto from 'crypto';
import Razorpay from 'razorpay';
import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { addZohoLeadNote, getZohoAccessToken, getZohoApiUrl } from '@/lib/zoho';
import { updateZohoLeadCalculations } from '@/lib/zoho-fetch';
import { saveOperationsBooking } from '@/lib/operations-db';
import { syncBookingAndTaskOnPayment } from '@/lib/zoho-booking-automation';
import { OperationsBooking } from '@/types/operations';
import { sendEmail, ADMIN_NOTIFICATION_EMAIL } from '@/lib/email';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers.get('x-razorpay-signature') || '';

    if (webhookSecret && signature) {
      const expected = crypto
        .createHmac('sha256', webhookSecret)
        .update(rawBody)
        .digest('hex');

      const expectedBuf = Buffer.from(expected, 'utf8');
      const actualBuf = Buffer.from(signature, 'utf8');
      if (
        expectedBuf.length !== actualBuf.length ||
        !crypto.timingSafeEqual(expectedBuf, actualBuf)
      ) {
        return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 });
      }
    }

    const event = JSON.parse(rawBody);
    if (event?.event !== 'payment_link.paid') {
      return NextResponse.json({ received: true, ignored: event?.event || 'unknown' });
    }

    const plEntity = event?.payload?.payment_link?.entity;
    const payEntity = event?.payload?.payment?.entity;
    const paymentLinkId: string = plEntity?.id || '';
    const paymentId: string = payEntity?.id || plEntity?.payments?.[0]?.payment_id || '';

    if (!paymentLinkId) {
      return NextResponse.json({ received: true, skipped: 'No paymentLinkId' });
    }

    const razorpayKeyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!razorpayKeyId || !razorpayKeySecret) {
      return NextResponse.json({ error: 'Razorpay credentials missing' }, { status: 500 });
    }

    // Verify live status directly with Razorpay API
    const razorpay = new Razorpay({
      key_id: razorpayKeyId,
      key_secret: razorpayKeySecret,
    });
    const verifiedLink: any = await razorpay.paymentLink.fetch(paymentLinkId);
    if (verifiedLink?.status !== 'paid') {
      return NextResponse.json({ received: true, skipped: `Status is ${verifiedLink?.status}` });
    }

    const db = await getDb();
    const existingRecord = await db.collection('payment_links').findOne({ paymentLinkId });
    if (existingRecord?.status === 'paid') {
      return NextResponse.json({ received: true, duplicate: true });
    }

    const notes = verifiedLink?.notes || plEntity?.notes || {};
    const zohoFinanceId = String(notes.zohoFinanceId || existingRecord?.zohoFinanceId || '').trim();
    const bookingId = String(notes.bookingId || existingRecord?.bookingId || '').trim();
    const zohoLeadId = String(notes.zohoLeadId || existingRecord?.zohoLeadId || '').trim();
    const inquiryId = String(notes.inquiryId || existingRecord?.inquiryId || '').trim();
    const optionNumber = Number(notes.optionNumber || existingRecord?.optionNumber || 1);
    const itinerarySlug = String(notes.itinerarySlug || existingRecord?.itinerarySlug || '').trim();
    const totalPackageAmount = Number(notes.totalAmount || existingRecord?.totalAmount || 0);
    const paidAmount = Number(verifiedLink.amount_paid || verifiedLink.amount || 0) / 100;
    const customerName = String(
      notes.customerName || verifiedLink?.customer?.name || existingRecord?.fullName || 'Traveler'
    ).trim();
    const customerEmail = String(
      verifiedLink?.customer?.email || existingRecord?.email || ''
    ).trim();
    const customerMobile = String(
      verifiedLink?.customer?.contact || existingRecord?.phone || ''
    ).trim();
    const destination = String(
      notes.destination || existingRecord?.destination || 'Wanderphilia Trip'
    ).trim();

    // Mark link paid in MongoDB first (idempotency guard)
    await db.collection('payment_links').updateOne(
      { paymentLinkId },
      {
        $set: {
          status: 'paid',
          razorpayPaymentId: paymentId,
          paidAmount,
          paidAt: new Date(),
        },
      },
      { upsert: true }
    );

    const todayIso = new Date().toISOString().split('T')[0];

    // QUICK / MANUAL LINK PATH: No Zoho Lead or Finance ID attached -> just send confirmation emails
    if (!zohoLeadId && !zohoFinanceId) {
      if (customerEmail) {
        sendEmail({
          to: customerEmail,
          subject: `Payment Received (${formatINR(paidAmount)}) — ${destination}`,
          html: `<p>Hi <strong>${customerName}</strong>,</p><p>We have received your payment of <strong>${formatINR(paidAmount)}</strong> for <strong>${destination}</strong>.</p><p>Razorpay Reference: ${paymentId || paymentLinkId}</p>`,
        }).catch(() => {});
      }
      sendEmail({
        to: ADMIN_NOTIFICATION_EMAIL,
        subject: `[Quick Link Paid] ${customerName} paid ${formatINR(paidAmount)}`,
        html: `<p><strong>Client:</strong> ${customerName} (${inquiryId})</p><p><strong>Purpose:</strong> ${destination}</p><p><strong>Amount Paid:</strong> ${formatINR(paidAmount)}</p><p><strong>Razorpay ID:</strong> ${paymentId || paymentLinkId}</p>`,
      }).catch(() => {});
      return NextResponse.json({ success: true, quickLink: true, paidAmount });
    }

    // FAST PATH: If link was generated from Zoho CRM Finance Module (2nd / 3rd Installment)
    if (zohoFinanceId) {
      try {
        const token = await getZohoAccessToken();
        const finRes = await fetch(getZohoApiUrl(`/crm/v3/Finance/${zohoFinanceId}`), {
          headers: { Authorization: `Zoho-oauthtoken ${token}` },
          cache: 'no-store',
        });
        let prevReceived = 0;
        let totalReceivable = totalPackageAmount;
        let existingHistory: any[] = [];
        if (finRes.ok) {
          const finJson = await finRes.json();
          const finRec = finJson?.data?.[0];
          if (finRec) {
            prevReceived = Number(finRec.Total_Amount_Received || 0);
            totalReceivable = Number(finRec.Total_Receivable_Amount || 0) || totalPackageAmount;
            if (Array.isArray(finRec.Client_Payment_History_Installments)) {
              existingHistory = finRec.Client_Payment_History_Installments;
            }
          }
        }

        const newReceived = prevReceived + paidAmount;
        const effectiveTotal = totalReceivable > 0 ? totalReceivable : newReceived;
        const newBalance = Math.max(0, effectiveTotal - newReceived);
        const paymentStatus = newBalance <= 0 ? 'Full Paid' : 'Advance Paid';

        await fetch(getZohoApiUrl(`/crm/v3/Finance/${zohoFinanceId}`), {
          method: 'PUT',
          headers: {
            Authorization: `Zoho-oauthtoken ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            data: [
              {
                Total_Receivable_Amount: effectiveTotal,
                Total_Amount_Received: newReceived,
                Balance_Receivable: newBalance,
                Payment_Status: paymentStatus,
                Next_Payment_Amount: 0,
                Client_Payment_History_Installments: [
                  ...existingHistory,
                  {
                    Amount_Paid: paidAmount,
                    Intallment_Date: todayIso,
                    Payment_Mode: 'Razorpay',
                    Transaction_Reference_ID: paymentId || paymentLinkId,
                  },
                ],
              },
            ],
          }),
        });

        if (bookingId && /^\d+$/.test(bookingId)) {
          await fetch(getZohoApiUrl(`/crm/v3/Deals/${bookingId}`), {
            method: 'PUT',
            headers: {
              Authorization: `Zoho-oauthtoken ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              data: [
                {
                  Adv_Amount: newReceived,
                  Pending_Balance_Amount: newBalance,
                  Stage: newBalance <= 0 ? 'Payment completed' : 'Payment Pending',
                  Payment_Status: newBalance <= 0 ? 'Fully Paid' : 'Advance Paid',
                },
              ],
            }),
          }).catch(() => {});
        }

        if (customerEmail) {
          sendEmail({
            to: customerEmail,
            subject: `Installment Received (${formatINR(paidAmount)}) — ${destination} [${inquiryId}]`,
            html: `<p>Hi <strong>${customerName}</strong>,</p><p>We have received your payment of <strong>${formatINR(paidAmount)}</strong>. Total Received: <strong>${formatINR(newReceived)}</strong> | Balance: <strong>${formatINR(newBalance)}</strong>.</p><p>Razorpay Reference: ${paymentId || paymentLinkId}</p>`,
          }).catch(() => {});
        }

        sendEmail({
          to: ADMIN_NOTIFICATION_EMAIL,
          subject: `[Installment Paid] ${customerName} paid ${formatINR(paidAmount)} (${inquiryId})`,
          html: `<p><strong>Client:</strong> ${customerName} (${inquiryId})</p><p><strong>Paid Now:</strong> ${formatINR(paidAmount)} | <strong>Total Received:</strong> ${formatINR(newReceived)} | <strong>Balance:</strong> ${formatINR(newBalance)}</p>`,
        }).catch(() => {});

        return NextResponse.json({ success: true, zohoFinanceId, paidAmount, newReceived, newBalance });
      } catch (finErr) {
        console.error('[Webhook Finance Installment Update Error]:', finErr);
      }
    }

    // Look up matching itinerary in MongoDB for full hotel/transport/duration context
    let matchedItinerary: any = null;
    if (itinerarySlug) {
      matchedItinerary = await db.collection('itineraries').findOne({ slug: itinerarySlug });
    }
    if (!matchedItinerary && inquiryId) {
      matchedItinerary =
        (await db.collection('itineraries').findOne({ inquiryId, optionNumber })) ||
        (await db.collection('itineraries').findOne({ inquiryId }));
    }
    if (!matchedItinerary && zohoLeadId) {
      matchedItinerary = await db.collection('itineraries').findOne({ zohoLeadId });
    }

    const effectiveTotal =
      totalPackageAmount ||
      Number(matchedItinerary?.finalQuotationAmount || 0) ||
      paidAmount;

    // Fetch existing Zoho Lead advance & travel dates if any
    let existingAdvance = 0;
    let leadStartDate = '';
    let leadEndDate = '';
    if (zohoLeadId) {
      try {
        const token = await getZohoAccessToken();
        const leadRes = await fetch(getZohoApiUrl(`/crm/v3/Leads/${zohoLeadId}`), {
          headers: { Authorization: `Zoho-oauthtoken ${token}` },
          cache: 'no-store',
        });
        if (leadRes.ok) {
          const leadJson = await leadRes.json();
          const rawLead = leadJson?.data?.[0];
          if (rawLead) {
            existingAdvance = Number(rawLead.Advance_Amount_Paid || 0);
            leadStartDate = String(rawLead.Travel_Start_Date || '').trim();
            leadEndDate = String(rawLead.Travel_End_Date || '').trim();
          }
        }
      } catch {}
    }

    const newTotalPaid = existingAdvance + paidAmount;
    const newBalance = Math.max(0, effectiveTotal - newTotalPaid);
    const paymentType = newBalance <= 0 ? 'full' : 'advance';
    const paymentStage = newBalance <= 0 ? 'Full Paid' : 'Advance Paid';

    // 1. Update Lead amounts & add note BEFORE conversion
    if (zohoLeadId) {
      await updateZohoLeadCalculations(zohoLeadId, {
        Lead_Status: newBalance <= 0 ? 'Confirmed' : 'Booking',
        Final_Quotation_Amount: effectiveTotal,
        Advance_Amount_Paid: newTotalPaid,
        Balance_Pending_Amount: newBalance,
        Payment_Stage: paymentStage,
      }).catch(() => {});

      await addZohoLeadNote(
        zohoLeadId,
        `Razorpay Payment Received (${formatINR(paidAmount)})`,
        `Payment confirmed via Razorpay Payment Link!\nAmount Paid: ${formatINR(paidAmount)}\nTotal Received: ${formatINR(
          newTotalPaid
        )}\nBalance Pending: ${formatINR(newBalance)}\nRazorpay ID: ${paymentId || paymentLinkId}\nDate: ${todayIso}`
      ).catch(() => {});
    }

    // 2. Save in Operations DB (moves lead into wanderphilia-operations!)
    const opsUniqueId = `OPS-${(inquiryId || zohoLeadId || Date.now()).toString().replace(/[^a-zA-Z0-9-_]/g, '')}`;
    const hotels = Array.isArray(matchedItinerary?.hotels)
      ? matchedItinerary.hotels.map((h: any, idx: number) => ({
          id: h.id || `hotel-${idx + 1}`,
          city: String(h.city || 'City').trim(),
          nights: Number(h.nights || 1),
          hotelName: String(h.hotelName || h.name || 'Selected Property').trim(),
          hotelId: h.hotelId || undefined,
          category: h.category || undefined,
          roomCategory: String(h.roomCategory || h.category || 'Deluxe Room').trim(),
          roomsCount: Number(h.roomsCount || matchedItinerary?.roomsCount || 1),
          sharingType: h.sharingType || matchedItinerary?.sharingType || 'Double Sharing',
          dates: h.dates || h.stayDates || '',
          stayDates: h.stayDates || h.dates || '',
          basePrice: Number(h.basePrice || 0),
          pricePerNight: Number(h.pricePerNight || h.b2bCostPerNight || h.basePrice || 0),
          b2bCostPerNight: Number(h.b2bCostPerNight || h.pricePerNight || h.basePrice || 0),
          b2bTotalCost: Number(h.b2bTotalCost || h.totalCost || 0),
          clientQuotationCost: Number(h.clientQuotationCost || 0),
          status: 'requested' as const,
          confirmationNumber: '',
          notes: '',
        }))
      : [];

    const transportDays = Number(matchedItinerary?.noOfDays || 5);
    const resolvedVehicleType = String(
      matchedItinerary?.vehicleType ||
        matchedItinerary?.leadDetails?.vehicleType ||
        matchedItinerary?.rawZohoData?.Vehicle_Type ||
        'Dedicated Private Cab'
    ).trim();
    let transportCost = Number(matchedItinerary?.b2bTransportCost || matchedItinerary?.transportCost || 0);
    if (transportCost === 0) {
      const vClean = resolvedVehicleType.toLowerCase().replace(/[^a-z0-9]/g, '');
      let ratePerDay = 4000;
      if (vClean.includes('tempo') || vClean.includes('traveller')) ratePerDay = 7500;
      else if (vClean.includes('innova') || vClean.includes('crysta')) ratePerDay = 5500;
      else if (vClean.includes('ertiga') || vClean.includes('rumion') || vClean.includes('rumoin')) ratePerDay = 4500;
      else if (vClean.includes('seden') || vClean.includes('sedan') || vClean.includes('dzire') || vClean.includes('etios')) ratePerDay = 4000;
      transportCost = ratePerDay * transportDays;
    }
    const totalB2BHotelCost = hotels.reduce((sum: number, h: any) => sum + (h.b2bTotalCost || 0), 0);
    const totalB2BCost = totalB2BHotelCost + transportCost;

    const opsBooking: OperationsBooking = {
      id: opsUniqueId,
      inquiryId: inquiryId || opsUniqueId,
      zohoLeadId: zohoLeadId || undefined,
      customerName,
      customerMobile: customerMobile || undefined,
      customerEmail: customerEmail || undefined,
      destination: matchedItinerary?.destination || destination,
      travelStartDate:
        matchedItinerary?.travelStartDate ||
        matchedItinerary?.leadDetails?.travelStartDate ||
        matchedItinerary?.rawZohoData?.Travel_Start_Date ||
        leadStartDate ||
        '',
      travelEndDate:
        matchedItinerary?.travelEndDate ||
        matchedItinerary?.leadDetails?.travelEndDate ||
        matchedItinerary?.rawZohoData?.Travel_End_Date ||
        leadEndDate ||
        '',
      duration: matchedItinerary?.duration || `${matchedItinerary?.noOfNights || 4} Nights / ${matchedItinerary?.noOfDays || 5} Days`,
      noOfDays: transportDays,
      noOfNights: Number(matchedItinerary?.noOfNights || 4),
      adults: Number(matchedItinerary?.adults || 2),
      kids: Number(matchedItinerary?.kids || 0),
      numberOfGuests: Number(matchedItinerary?.adults || 2) + Number(matchedItinerary?.kids || 0),
      roomsCount: Number(matchedItinerary?.roomsCount || 1),
      sharingType: matchedItinerary?.sharingType || 'Double Sharing',
      selectedOptionNumber: optionNumber,
      selectedOptionTitle: matchedItinerary?.title || `Option ${optionNumber}`,
      itineraryUrl: matchedItinerary?.slug ? `/itinerary/${matchedItinerary.slug}` : '',
      itineraryDocId: matchedItinerary?.id || undefined,
      totalQuotationAmount: effectiveTotal,
      advanceAmountPaid: newTotalPaid,
      balancePendingAmount: newBalance,
      paymentMode: 'razorpay',
      utrNumber: paymentId || paymentLinkId,
      paymentDate: todayIso,
      salesRepName: 'Sales Team (Razorpay Link)',
      handedOverAt: new Date().toISOString(),
      opsStatus: 'pending_ops',
      hotels,
      transport: {
        vehicleType: resolvedVehicleType,
        vendorName: '',
        totalDays: transportDays,
        costPerDay: transportDays > 0 ? Math.round(transportCost / transportDays) : transportCost,
        b2bTotalCost: transportCost,
        status: 'assigned',
      },
      dayActivities: Array.isArray(matchedItinerary?.dayActivities) ? matchedItinerary.dayActivities : [],
      totalB2BHotelCost,
      totalB2BTransportCost: transportCost,
      totalB2BCost,
      grossMarginAmount: Math.max(0, effectiveTotal - totalB2BCost),
      grossMarginPercentage: effectiveTotal > 0 ? Math.round(((effectiveTotal - totalB2BCost) / effectiveTotal) * 100) : 0,
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    const savedOps = await saveOperationsBooking(opsBooking);

    // 3. Convert Zoho Lead -> Booking (Deal) + Operations + Finance in Zoho CRM!
    let zohoSyncResult: any = null;
    try {
      zohoSyncResult = await syncBookingAndTaskOnPayment({
        skipFinanceSync: false,
        isSalesInitialSync: true,
        itineraryId: savedOps.inquiryId,
        itineraryUrl: savedOps.itineraryUrl,
        paymentId: paymentId || paymentLinkId,
        orderId: `RAZORPAY-LINK-${savedOps.inquiryId}`,
        paymentType,
        paidAmount,
        newTotalPaid,
        newBalanceDue: newBalance,
        totalQuotationAmount: effectiveTotal,
        invoiceNumber: `INV-${savedOps.inquiryId.replace(/[^a-zA-Z0-9]/g, '')}`,
        zohoLeadId: zohoLeadId || undefined,
        customerName: savedOps.customerName,
        customerEmail: savedOps.customerEmail,
        customerMobile: savedOps.customerMobile,
        destination: savedOps.destination,
        travelStartDate: savedOps.travelStartDate,
        travelEndDate: savedOps.travelEndDate,
        duration: savedOps.duration,
        noOfDays: savedOps.noOfDays,
        noOfNights: savedOps.noOfNights,
        numberOfGuests: savedOps.numberOfGuests,
        adults: savedOps.adults,
        kids: savedOps.kids,
        roomsCount: savedOps.roomsCount,
        sharingType: savedOps.sharingType,
        vehicleType: savedOps.transport.vehicleType,
        transportCost,
        preferredRoomCategory: hotels[0]?.roomCategory || 'Deluxe Room',
        hotelCategory: hotels[0]?.roomCategory || 'Deluxe',
        mealPlan: matchedItinerary?.mealPlan || 'Breakfast & Dinner',
        hotels: hotels.map((h: any) => ({
          hotelName: h.hotelName,
          city: h.city,
          nights: h.nights,
          roomCategory: h.roomCategory,
          category: h.roomCategory,
          stayDates: h.stayDates,
          hotelId: h.hotelId,
          b2bCostPerNight: h.b2bCostPerNight,
          b2bTotalCost: h.b2bTotalCost,
        })),
        dayActivities: savedOps.dayActivities,
      });

      if (zohoSyncResult?.dealId) {
        savedOps.bookingId = String(zohoSyncResult.dealId);
        savedOps.zohoOperationsId = zohoSyncResult.operationsId || savedOps.zohoOperationsId;
        savedOps.zohoFinanceId = zohoSyncResult.financeId || savedOps.zohoFinanceId;
        await saveOperationsBooking(savedOps);
      }
    } catch (syncErr) {
      console.error('[Webhook Zoho Lead Conversion / Sync Error]:', syncErr);
    }

    // 4. Mark itinerary handed over in MongoDB so wanderphilia-sales reflects Ops handover
    if (inquiryId) {
      await db
        .collection('itineraries')
        .updateMany(
          { inquiryId },
          {
            $set: {
              isHandedOver: true,
              status: 'active',
              advanceAmountPaid: newTotalPaid,
              balancePendingAmount: newBalance,
              paymentStage: newBalance <= 0 ? 'full' : 'advance',
              zohoDealId: zohoSyncResult?.dealId || undefined,
              zohoOperationsId: zohoSyncResult?.operationsId || undefined,
              updatedAt: new Date(),
            },
          }
        )
        .catch(() => {});
    }

    // 5. Send Confirmation Emails (Client + Admin)
    if (customerEmail) {
      sendEmail({
        to: customerEmail,
        subject: `Booking Confirmed (${formatINR(paidAmount)} Paid) — ${savedOps.destination} [${savedOps.inquiryId}]`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="color: #16a34a; margin-top: 0;">Payment Received &amp; Booking Confirmed!</h2>
            <p>Hi <strong>${customerName}</strong>,</p>
            <p>We have received your payment of <strong>${formatINR(paidAmount)}</strong> for your <strong>${savedOps.destination}</strong> trip (${savedOps.inquiryId}).</p>
            <p><strong>Total Received:</strong> ${formatINR(newTotalPaid)} | <strong>Remaining Balance:</strong> ${formatINR(newBalance)}</p>
            <p><strong>Razorpay Reference:</strong> ${paymentId || paymentLinkId}</p>
            <p style="color: #64748b; font-size: 13px;">Our Operations team has received your booking and will share your confirmations shortly.</p>
          </div>
        `,
      }).catch(() => {});
    }

    sendEmail({
      to: ADMIN_NOTIFICATION_EMAIL,
      subject: `[Booked & Converted] ${customerName} paid ${formatINR(paidAmount)} (${savedOps.inquiryId})`,
      html: `
        <p><strong>Client:</strong> ${customerName} (${savedOps.inquiryId})</p>
        <p><strong>Destination:</strong> ${savedOps.destination}</p>
        <p><strong>Paid Now:</strong> ${formatINR(paidAmount)} | <strong>Balance:</strong> ${formatINR(newBalance)}</p>
        <p><strong>Razorpay ID:</strong> ${paymentId || paymentLinkId}</p>
        <p><strong>Zoho Lead Converted:</strong> ${zohoSyncResult?.leadConverted ? 'Yes' : 'Attempted'} | <strong>Booking ID:</strong> ${zohoSyncResult?.dealId || 'N/A'} | <strong>Ops ID:</strong> ${zohoSyncResult?.operationsId || 'N/A'} | <strong>Finance ID:</strong> ${zohoSyncResult?.financeId || 'N/A'}</p>
      `,
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      paymentLinkId,
      zohoLeadId,
      inquiryId: savedOps.inquiryId,
      paidAmount,
      zohoSyncResult,
    });
  } catch (err: any) {
    console.error('[Razorpay Webhook Error]:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Webhook processing error' },
      { status: 500 }
    );
  }
}
