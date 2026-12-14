import { NextRequest, NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { getDb } from '@/lib/mongodb';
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
    const authSecret = req.headers.get('x-finance-secret') || '';
    const expectedSecret = process.env.ADMIN_SESSION_SECRET || '';
    if (!expectedSecret || authSecret !== expectedSecret) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized request.' },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || !body.financeId) {
      return NextResponse.json(
        { success: false, error: 'Missing financeId.' },
        { status: 400 }
      );
    }

    const financeId = String(body.financeId).trim();
    const enquiryId = String(body.enquiryId || body.bookingId || financeId).trim();
    const bookingId = String(body.bookingId || '').trim();
    const fullName = String(body.fullName || 'Valued Traveler').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const destination = String(body.destination || 'Wanderphilia Trip').trim();
    const totalAmount = Number(body.totalAmount || 0);
    const alreadyReceived = Number(body.alreadyReceived || 0);
    const linkAmount = Number(body.linkAmount || 0);
    const existingInstallments = Number(body.existingInstallments || 0);
    const nextInstallmentNum = existingInstallments > 0 ? existingInstallments + 1 : alreadyReceived > 0 ? 2 : 1;
    const ordinalSuffix =
      nextInstallmentNum === 1 ? '1st' : nextInstallmentNum === 2 ? '2nd' : nextInstallmentNum === 3 ? '3rd' : `${nextInstallmentNum}th`;

    if (!Number.isFinite(linkAmount) || linkAmount < 1) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid Next Payment Amount (minimum ₹1).' },
        { status: 400 }
      );
    }

    const razorpayKeyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!razorpayKeyId || !razorpayKeySecret) {
      return NextResponse.json(
        { success: false, error: 'Razorpay credentials not configured.' },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: razorpayKeyId,
      key_secret: razorpayKeySecret,
    });

    const effectiveTotal = totalAmount > 0 ? totalAmount : alreadyReceived + linkAmount;
    const balanceAfterThis = Math.max(0, effectiveTotal - (alreadyReceived + linkAmount));
    const paymentType = balanceAfterThis <= 0 ? 'full' : 'balance';
    const typeLabel =
      balanceAfterThis <= 0
        ? `Final (${ordinalSuffix}) Installment`
        : `${ordinalSuffix} Installment Payment`;

    const referenceId = `${enquiryId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 25)}-${Date.now().toString().slice(-6)}`;
    const formattedPhone = formatRazorpayPhone(phone);

    const createdLink: any = await razorpay.paymentLink.create({
      amount: Math.round(linkAmount * 100),
      currency: 'INR',
      accept_partial: false,
      reference_id: referenceId,
      description: `${destination} — ${typeLabel} (${enquiryId})`,
      customer: {
        name: fullName,
        ...(email ? { email } : {}),
        ...(formattedPhone ? { contact: formattedPhone } : {}),
      },
      notify: { sms: false, email: false },
      reminder_enable: false,
      notes: {
        zohoFinanceId: financeId,
        bookingId,
        inquiryId: enquiryId,
        totalAmount: String(effectiveTotal),
        linkAmount: String(linkAmount),
        paymentType,
        destination,
        customerName: fullName,
      },
      callback_url: 'https://wanderphilia.com/?payment=success',
      callback_method: 'get',
    } as any);

    if (!createdLink?.id || !createdLink?.short_url) {
      return NextResponse.json(
        { success: false, error: 'Razorpay did not return a payment link.' },
        { status: 502 }
      );
    }

    const db = await getDb();
    await db.collection('payment_links').insertOne({
      paymentLinkId: createdLink.id,
      referenceId,
      shortUrl: createdLink.short_url,
      zohoFinanceId: financeId,
      bookingId,
      inquiryId: enquiryId,
      fullName,
      email,
      phone,
      destination,
      totalAmount: effectiveTotal,
      linkAmount,
      paymentType,
      status: 'created',
      createdAt: new Date(),
    });

    let emailSent = false;
    let emailError: string | null = null;
    if (email) {
      let pdfAttachments: Array<{ filename: string; content: Buffer; contentType: string }> = [];
      try {
        const isIntl = isInternationalTrip(destination);
        const gstPercentage = 5;
        const tcsPercentage = isIntl ? 2 : 0;
        const taxMultiplier = 1 + (gstPercentage + tcsPercentage) / 100;
        const baseAmount = Math.round(effectiveTotal / taxMultiplier);
        const gstAmount = Math.round(baseAmount * (gstPercentage / 100));
        const tcsAmount = isIntl ? Math.round(baseAmount * (tcsPercentage / 100)) : 0;

        const invoiceData: InvoiceData = {
          invoiceNumber: `PI-${enquiryId.replace(/[^a-zA-Z0-9]/g, '') || Date.now()}`,
          invoiceDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          paymentId: createdLink.id,
          orderId: referenceId,
          itineraryId: enquiryId,
          inquiryId: enquiryId,
          customerName: fullName,
          customerEmail: email,
          customerMobile: phone,
          destination,
          tripTitle: `${destination} Curated Holiday`,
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
          const safeName = enquiryId.replace(/[^a-zA-Z0-9_-]/g, '_');
          pdfAttachments = [
            {
              filename: `Wanderphilia_Invoice_${safeName}.pdf`,
              content: pdfBuf,
              contentType: 'application/pdf',
            },
          ];
        }
      } catch (pdfErr) {
        console.warn('[Finance Payment Link PDF Warning]:', pdfErr);
      }

      const html = `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #ea580c, #f59e0b); padding: 28px 32px; color: #ffffff;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 800;">Wanderphilia Experiences</h1>
            <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.95;">${typeLabel} &amp; Invoice</p>
          </div>
          <div style="padding: 28px 32px; color: #1e293b;">
            <p style="margin: 0 0 16px; font-size: 15px;">Hi <strong>${fullName}</strong>,</p>
            <p style="margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #475569;">
              Please find your ${typeLabel.toLowerCase()} link and attached invoice for your <strong>${destination}</strong> trip (${enquiryId}).
            </p>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
              <tr>
                <td style="padding: 12px 16px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Total Package Cost</td>
                <td style="padding: 12px 16px; font-size: 13px; font-weight: 700; color: #0f172a; text-align: right; border-bottom: 1px solid #e2e8f0;">${formatINR(effectiveTotal)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Already Received</td>
                <td style="padding: 12px 16px; font-size: 13px; font-weight: 700; color: #16a34a; text-align: right; border-bottom: 1px solid #e2e8f0;">${formatINR(alreadyReceived)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-size: 14px; font-weight: 700; color: #ea580c; border-bottom: 1px solid #e2e8f0;">Amount Due Now</td>
                <td style="padding: 12px 16px; font-size: 16px; font-weight: 800; color: #ea580c; text-align: right; border-bottom: 1px solid #e2e8f0;">${formatINR(linkAmount)}</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-size: 13px; color: #64748b;">Balance Remaining After This</td>
                <td style="padding: 12px 16px; font-size: 13px; font-weight: 600; color: #334155; text-align: right;">${formatINR(balanceAfterThis)}</td>
              </tr>
            </table>
            <div style="text-align: center; margin: 28px 0;">
              <a href="${createdLink.short_url}" style="display: inline-block; background: linear-gradient(135deg, #ea580c, #f59e0b); color: #ffffff; text-decoration: none; font-weight: 800; font-size: 15px; padding: 14px 32px; border-radius: 12px;">
                Pay ${formatINR(linkAmount)} Securely
              </a>
            </div>
          </div>
        </div>
      `;

      const mailRes = await sendEmail({
        to: email,
        subject: `Wanderphilia ${typeLabel} (${formatINR(linkAmount)}) — ${destination} [${enquiryId}]`,
        html,
        attachments: pdfAttachments,
      });
      emailSent = mailRes.success;
      if (!mailRes.success) emailError = mailRes.error || 'Email failed';
    }

    return NextResponse.json({
      success: true,
      paymentLinkId: createdLink.id,
      shortUrl: createdLink.short_url,
      emailSent,
      emailError,
    });
  } catch (err: any) {
    console.error('[Finance Payment Link API Error]:', err);
    return NextResponse.json(
      { success: false, error: err?.error?.description || err?.message || 'Failed to generate link.' },
      { status: 500 }
    );
  }
}
