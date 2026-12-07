import { NextRequest, NextResponse } from 'next/server';
import { addZohoLeadNote } from '@/lib/zoho';
import { updateZohoLeadCalculations } from '@/lib/zoho-fetch';
import { isAuthorizedOperationsRequest } from '@/lib/operations-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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
    if (!body || !body.action || !body.leadId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: action and leadId.' },
        { status: 400 }
      );
    }

    const leadId = String(body.leadId).trim();

    if (body.action === 'add_note') {
      const title = String(body.title || 'Sales Follow-up Log').trim();
      const content = String(body.content || '').trim();
      if (!content) {
        return NextResponse.json(
          { success: false, error: 'Follow-up note content cannot be empty.' },
          { status: 400 }
        );
      }

      const result = await addZohoLeadNote(leadId, title, content);
      if (!result.success) {
        return NextResponse.json(
          { success: false, error: result.error || 'Failed to add note in Zoho CRM.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Follow-up note logged in Zoho CRM.',
        noteId: result.noteId,
      });
    }

    if (body.action === 'update_status') {
      const leadStatus = String(body.leadStatus || '').trim();
      if (!leadStatus) {
        return NextResponse.json(
          { success: false, error: 'leadStatus is required.' },
          { status: 400 }
        );
      }

      const ok = await updateZohoLeadCalculations(leadId, { Lead_Status: leadStatus });
      if (!ok) {
        return NextResponse.json(
          { success: false, error: 'Failed to update Lead_Status in Zoho CRM.' },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Zoho Lead Status updated to "${leadStatus}".`,
      });
    }

    return NextResponse.json(
      { success: false, error: `Unsupported action: ${body.action}` },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('[Sales Zoho Action API Error]:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Internal error performing Zoho action.' },
      { status: 500 }
    );
  }
}
