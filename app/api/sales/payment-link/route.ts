import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { getDb } from '@/lib/mongodb';
import { addZohoLeadNote } from '@/lib/zoho';
import { updateZohoLeadCalculations } from '@/lib/zoho-fetch';
import { isAuthorizedOperationsRequest } from '@/lib/operations-auth';
import { sendEmail } from '@/lib/email';
import { generateInvoicePDFBuffer, InvoiceData } from '@/lib/invoice-generator';
import { isInternationalTrip } from '@/lib/ai-itinerary';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function formatRazorpayPhone(rawPhone?: string): string | undefined {
  if (!rawPhone) return undefined;
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return `+${digits}`;
  return undefined;
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export async function POST(req: NextRequest) {
  try {
    const isAuth = isAuthorizedOperationsRequest(req, 'sales_team');
    if (!isAuth) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized. Valid Sales PIN session required.' },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Missing request payload.' },
        { status: 400 }
      );
    }

    const rawLeadId = String(body.leadId || '').trim();
    const isManualQuickLink = Boolean(body.isManualQuickLink) || !rawLeadId || rawLeadId === 'MANUAL';
    const leadId = isManualQuickLink ? '' : rawLeadId;
    const inquiryId = String(body.inquiryId || (isManualQuickLink ? `QUICK-${Date.now().toString().slice(-6)}` : leadId)).trim();
    const fullName = String(body.fullName || 'Valued Traveler').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const destination = String(body.destination || 'Wanderphilia Curated Trip').trim();
    const totalAmount = Number(body.totalAmount || 0);
    const linkAmount = Number(body.linkAmount || 0);
    const paymentType = (['advance', 'balance', 'full'].includes(body.paymentType)
      ? body.paymentType
      : 'advance') as 'advance' | 'balance' | 'full';
    const shouldSendEmail = Boolean(body.sendEmail);
    const optionNumber = body.optionNumber ? Number(body.optionNumber) : undefined;
    const itinerarySlug = body.itinerarySlug ? String(body.itinerarySlug).trim() : '';

    if (!Number.isFinite(linkAmount) || linkAmount < 1) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid payment amount (minimum ₹1).' },
        { status: 400 }
      );
    }

    const razorpayKeyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!razorpayKeyId || !razorpayKeySecret) {
      return NextResponse.json(
        { success: false, error: 'Razorpay credentials are not configured on the server.' },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: razorpayKeyId,
      key_secret: razorpayKeySecret,
    });

    const typeLabel =
      paymentType === 'advance'
        ? 'Booking Advance'
        : paymentType === 'balance'
        ? 'Balance Payment'
        : 'Full Trip Payment';

    const formattedPhone = formatRazorpayPhone(phone);
    const referenceId = `${inquiryId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 25)}-${Date.now().toString().slice(-6)}`;

    const paymentLinkPayload: Record<string, any> = {
      amount: Math.round(linkAmount * 100),
      currency: 'INR',
      accept_partial: false,
      reference_id: referenceId,
      description: `${destination} — ${typeLabel} (${inquiryId})`,
      customer: {
        name: fullName,
        ...(email ? { email } : {}),
        ...(formattedPhone ? { contact: formattedPhone } : {}),
      },
      notify: {
        sms: false,
        email: false,
      },
      reminder_enable: false,
      notes: {
        zohoLeadId: leadId,
        inquiryId,
        totalAmount: String(totalAmount > 0 ? totalAmount : linkAmount),
        linkAmount: String(linkAmount),
        paymentType,
        destination,
        customerName: fullName,
        ...(optionNumber ? { optionNumber: String(optionNumber) } : {}),
        ...(itinerarySlug ? { itinerarySlug } : {}),
      },
      callback_url: 'https://wanderphilia.com/?payment=success',
      callback_method: 'get',
    };

    const createdLink: any = await razorpay.paymentLink.create(paymentLinkPayload as any);

    if (!createdLink?.id || !createdLink?.short_url) {
      return NextResponse.json(
        { success: false, error: 'Razorpay did not return a payment link URL.' },
        { status: 502 }
      );
    }

    // Persist in MongoDB for idempotent webhook processing & history
    const db = await getDb();
    await db.collection('payment_links').insertOne({
      paymentLinkId: createdLink.id,
      referenceId,
      shortUrl: createdLink.short_url,
      zohoLeadId: leadId,
      inquiryId,
      fullName,
      email,
      phone,
      destination,
      totalAmount: totalAmount > 0 ? totalAmount : linkAmount,
      linkAmount,
      paymentType,
      optionNumber: optionNumber || 1,
      itinerarySlug,
      status: 'created',
      createdAt: new Date(),
    });

    // Update Zoho Lead quotation amount if provided + log note (only for real Zoho Leads)
    if (leadId && /^\d+$/.test(leadId)) {
      if (totalAmount > 0) {
        updateZohoLeadCalculations(leadId, {
          Final_Quotation_Amount: totalAmount,
        }).catch(() => {});
      }

      addZohoLeadNote(
        leadId,
        `Razorpay ${typeLabel} Link Generated`,
        `Generated personal Razorpay link for ${formatINR(linkAmount)} (Total Package: ${formatINR(
          totalAmount > 0 ? totalAmount : linkAmount
        )}).\nLink: ${createdLink.short_url}\nReference: ${referenceId}`
      ).catch(() => {});
    }

    // Send Proforma Invoice + Payment Link Email if requested
    let emailSent = false;
    let emailError: string | null = null;
    if (shouldSendEmail && email) {
      const effectiveTotal = totalAmount > 0 ? totalAmount : linkAmount;
      const balanceAfterThis = Math.max(0, effectiveTotal - linkAmount);

      // Generate Proforma / Invoice PDF attachment
      let pdfAttachments: Array<{ filename: string; content: Buffer; contentType: string }> = [];
      try {
        const matchedItin = itinerarySlug
          ? await db.collection('itineraries').findOne({ slug: itinerarySlug })
          : await db.collection('itineraries').findOne({ inquiryId, ...(optionNumber ? { optionNumber } : {}) });

        const isIntl = isInternationalTrip(destination);
        const gstPercentage = 5;
        const tcsPercentage = isIntl ? 2 : 0;
        const taxMultiplier = 1 + (gstPercentage + tcsPercentage) / 100;
        const baseAmount = Math.round(effectiveTotal / taxMultiplier);
        const gstAmount = Math.round(baseAmount * (gstPercentage / 100));
        const tcsAmount = isIntl ? Math.round(baseAmount * (tcsPercentage / 100)) : 0;

        const invNum = `PI-${inquiryId.replace(/[^a-zA-Z0-9]/g, '') || Date.now()}`;
        const invoiceData: InvoiceData = {
          invoiceNumber: invNum,
          invoiceDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          paymentId: createdLink.id,
          orderId: referenceId,
          itineraryId: inquiryId,
          inquiryId,
          leadId,
          customerName: fullName,
          customerEmail: email,
          customerMobile: phone,
          destination,
          tripTitle: matchedItin?.title || `${destination} Curated Holiday`,
          travelStartDate: matchedItin?.travelStartDate || matchedItin?.leadDetails?.travelStartDate || undefined,
          travelEndDate: matchedItin?.travelEndDate || matchedItin?.leadDetails?.travelEndDate || undefined,
          noOfDays: Number(matchedItin?.noOfDays || 5),
          noOfNights: Number(matchedItin?.noOfNights || 4),
          adults: Number(matchedItin?.adults || 2),
          kids: Number(matchedItin?.kids || 0),
          numberOfGuests: Number(matchedItin?.adults || 2) + Number(matchedItin?.kids || 0),
          vehicleType: matchedItin?.vehicleType || 'Dedicated Private Cab',
          roomCategory: matchedItin?.hotels?.[0]?.roomCategory || 'Deluxe Room',
          paymentType,
          totalPackageAmount: effectiveTotal,
          paidAmount: linkAmount,
          balanceDue: balanceAfterThis,
          baseAmount,
          gstPercentage,
          gstAmount,
          tcsPercentage,
          tcsAmount,
        };

        const pdfBuf = await generateInvoicePDFBuffer(invoiceData);
        if (pdfBuf) {
          const safeName = inquiryId.replace(/[^a-zA-Z0-9_-]/g, '_');
          pdfAttachments = [
            {
              filename: `Wanderphilia_Invoice_${safeName}.pdf`,
              content: pdfBuf,
              contentType: 'application/pdf',
            },
          ];
        }
      } catch (pdfErr) {
        console.warn('[Payment Link Invoice PDF Warning]:', pdfErr);
      }

      const html = `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #ea580c, #f59e0b); padding: 28px 32px; color: #ffffff;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.3px;">Wanderphilia Experiences</h1>
            <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.95;">Proforma Invoice &amp; Secure Payment Link</p>
          </div>
          <div style="padding: 28px 32px; color: #1e293b;">
            <p style="margin: 0 0 16px; font-size: 15px;">Hi <strong>${fullName}</strong>,</p>
            <p style="margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #475569;">
              Thank you for choosing <strong>Wanderphilia</strong> for your upcoming <strong>${destination}</strong> trip! Below is your booking summary and personalized payment link.
            </p>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; background: #f8fafc; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0;">
              <tr>
                <td style="padding: 12px 16px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Enquiry / Reference ID</td>
                <td style="padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0f172a; text-align: right; border-bottom: 1px solid #e2e8f0;">${inquiryId}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Total Package Cost</td>
                <td style="padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0f172a; text-align: right; border-bottom: 1px solid #e2e8f0;">${formatINR(effectiveTotal)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-size: 14px; font-weight: 700; color: #ea580c; border-bottom: 1px solid #e2e8f0;">${typeLabel} Due Now</td>
                <td style="padding: 12px 16px; font-size: 16px; font-weight: 800; color: #ea580c; text-align: right; border-bottom: 1px solid #e2e8f0;">${formatINR(linkAmount)}</td>
              </tr>
              ${balanceAfterThis > 0 ? `
              <tr>
                <td style="padding: 12px 16px; font-size: 13px; color: #64748b;">Remaining Balance (Later)</td>
                <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #334155; text-align: right;">${formatINR(balanceAfterThis)}</td>
              </tr>` : ''}
            </table>
            <div style="text-align: center; margin: 28px 0;">
              <a href="${createdLink.short_url}" style="display: inline-block; background: linear-gradient(135deg, #ea580c, #f59e0b); color: #ffffff; text-decoration: none; font-weight: 800; font-size: 15px; padding: 14px 32px; border-radius: 12px; box-shadow: 0 4px 14px rgba(234,88,12,0.35);">
                Pay ${formatINR(linkAmount)} Securely
              </a>
            </div>
            <p style="margin: 0 0 8px; font-size: 12px; color: #64748b; text-align: center;">
              Or copy this link: <a href="${createdLink.short_url}" style="color: #ea580c;">${createdLink.short_url}</a>
            </p>
            <p style="margin: 24px 0 0; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 16px;">
              Secured by Razorpay (UPI, Cards, NetBanking supported). Once paid, your booking confirmation will be processed automatically.
            </p>
          </div>
        </div>
      `;

      const mailRes = await sendEmail({
        to: email,
        subject: `Wanderphilia Invoice & Payment Link (${formatINR(linkAmount)}) — ${destination} [${inquiryId}]`,
        html,
        attachments: pdfAttachments,
      });
      emailSent = mailRes.success;
      if (!mailRes.success) {
        emailError = mailRes.error || 'Email delivery failed';
      }
    }

    return NextResponse.json({
      success: true,
      paymentLinkId: createdLink.id,
      shortUrl: createdLink.short_url,
      referenceId,
      emailSent,
      emailError,
    });
  } catch (err: any) {
    console.error('[Sales Payment Link API Error]:', err);
    return NextResponse.json(
      {
        success: false,
        error: err?.error?.description || err?.message || 'Failed to generate Razorpay payment link.',
      },
      { status: 500 }
    );
  }
}
