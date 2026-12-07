import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { getZohoAccessToken, getZohoApiUrl } from '@/lib/zoho';
import { isAuthorizedOperationsRequest } from '@/lib/operations-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ZohoLeadRaw {
  id: string;
  Inquiry_ID?: string;
  Full_Name?: string;
  First_Name?: string;
  Last_Name?: string;
  Mobile?: string;
  Phone?: string;
  Email?: string;
  Lead_Status?: string;
  Lead_Source?: string;
  Owner?: { id?: string; name?: string; email?: string } | string;
  Destinations?: string | string[];
  Destination?: string;
  Travel_Start_Date?: string;
  Travel_End_Date?: string;
  No_of_Days?: number;
  No_of_Nights?: number;
  Number_of_Guests?: number;
  Final_Quotation_Amount?: number;
  Advance_Amount_Paid?: number;
  Balance_Pending_Amount?: number;
  Payment_Stage?: string;
  Modified_Time?: string;
  Created_Time?: string;
}

function safeStr(val: any, fallback = ''): string {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') return val.trim();
  if (Array.isArray(val)) return val.map(v => safeStr(v)).filter(Boolean).join(', ') || fallback;
  if (typeof val === 'object') {
    return String(val.name || val.value || val.label || val.display_value || '').trim() || fallback;
  }
  return String(val).trim() || fallback;
}

function computeDaysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const targetDay = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((targetDay - startToday) / (1000 * 60 * 60 * 24));
}

export async function GET(req: NextRequest) {
  try {
    const isAuth = isAuthorizedOperationsRequest(req, 'sales_team');
    if (!isAuth) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized. Valid Sales PIN session required.' },
        { status: 401 }
      );
    }

    const db = await getDb();

    const zohoPromise = (async () => {
      try {
        const accessToken = await getZohoAccessToken();
        const fields = [
          'id',
          'Inquiry_ID',
          'Full_Name',
          'First_Name',
          'Last_Name',
          'Mobile',
          'Phone',
          'Email',
          'Lead_Status',
          'Lead_Source',
          'Owner',
          'Destinations',
          'Destination',
          'Travel_Start_Date',
          'Travel_End_Date',
          'No_of_Days',
          'No_of_Nights',
          'Number_of_Guests',
          'Final_Quotation_Amount',
          'Advance_Amount_Paid',
          'Balance_Pending_Amount',
          'Payment_Stage',
          'Modified_Time',
          'Created_Time',
        ].join(',');

        const fetchZohoPage = async (p: number) => {
          const url = getZohoApiUrl(
            `/crm/v3/Leads?sort_by=Modified_Time&sort_order=desc&page=${p}&per_page=200&fields=${encodeURIComponent(fields)}`
          );
          const res = await fetch(url, {
            headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
            cache: 'no-store',
          });
          if (!res.ok) {
            const errText = await res.text().catch(() => '');
            return { ok: false, data: [] as ZohoLeadRaw[], more: false, error: `Zoho ${res.status}: ${errText.slice(0, 200)}` };
          }
          const json = await res.json();
          return {
            ok: true,
            data: (json.data || []) as ZohoLeadRaw[],
            more: Boolean(json.info?.more_records),
            error: null as string | null,
          };
        };

        // Fetch page 1 + total count in parallel
        const countUrl = getZohoApiUrl('/crm/v3/Leads/actions/count');
        const [firstPage, countRes] = await Promise.all([
          fetchZohoPage(1),
          fetch(countUrl, {
            headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
            cache: 'no-store',
          }).catch(() => null),
        ]);

        let zohoTotalCount: number | null = null;
        if (countRes && countRes.ok) {
          const countJson = await countRes.json().catch(() => null);
          if (typeof countJson?.count === 'number') {
            zohoTotalCount = countJson.count;
          }
        }

        if (!firstPage.ok) {
          return {
            ok: false,
            leads: [] as ZohoLeadRaw[],
            zohoTotalCount,
            error: firstPage.error,
          };
        }

        const allLeads: ZohoLeadRaw[] = [...firstPage.data];
        // If more_records, fetch remaining pages (up to page 10 = 2000 leads) in batches of 4 in parallel
        if (firstPage.more) {
          const totalPagesNeeded = zohoTotalCount
            ? Math.min(10, Math.ceil(zohoTotalCount / 200))
            : 5;
          const remainingPages: number[] = [];
          for (let p = 2; p <= totalPagesNeeded; p++) remainingPages.push(p);

          if (remainingPages.length > 0) {
            const batchResults = await Promise.all(remainingPages.map(p => fetchZohoPage(p)));
            for (const r of batchResults) {
              if (r.ok && r.data.length > 0) {
                allLeads.push(...r.data);
              }
            }
          }
        }

        return {
          ok: true,
          leads: allLeads,
          zohoTotalCount: zohoTotalCount ?? allLeads.length,
          error: null as string | null,
        };
      } catch (err: any) {
        return {
          ok: false,
          leads: [] as ZohoLeadRaw[],
          zohoTotalCount: null as number | null,
          error: err?.message || 'Zoho fetch error',
        };
      }
    })();

    const itinerariesPromise = db
      .collection('itineraries')
      .find(
        {},
        {
          projection: {
            id: 1,
            slug: 1,
            title: 1,
            destination: 1,
            inquiryId: 1,
            zohoLeadId: 1,
            optionNumber: 1,
            finalQuotationAmount: 1,
            perAdultPrice: 1,
            advanceAmountPaid: 1,
            paymentStage: 1,
            isHandedOver: 1,
            leadDetails: 1,
            rawZohoData: 1,
            createdAt: 1,
            updatedAt: 1,
            noOfDays: 1,
            noOfNights: 1,
            viewCount: 1,
            lastViewedAt: 1,
          },
        }
      )
      .sort({ updatedAt: -1, createdAt: -1, _id: -1 })
      .limit(2000)
      .toArray();

    const opsPromise = db
      .collection('operations_bookings')
      .find(
        {},
        {
          projection: {
            id: 1,
            inquiryId: 1,
            zohoLeadId: 1,
            customerName: 1,
            destination: 1,
            opsStatus: 1,
            paymentStage: 1,
            advanceAmountPaid: 1,
            finalQuotationAmount: 1,
            handedOverAt: 1,
            createdAt: 1,
          },
        }
      )
      .sort({ createdAt: -1 })
      .limit(150)
      .toArray();

    const [zohoResult, itineraryDocs, opsDocs] = await Promise.all([
      zohoPromise,
      itinerariesPromise,
      opsPromise,
    ]);

    const itineraryByKey = new Map<string, any[]>();
    for (const doc of itineraryDocs) {
      const inq = safeStr(doc.inquiryId || doc.leadDetails?.inquiryId || doc.rawZohoData?.Inquiry_ID).toLowerCase();
      const zid = safeStr(doc.zohoLeadId || doc.rawZohoData?.id).toLowerCase();
      const summary = {
        id: doc.id || doc.slug,
        slug: doc.slug || doc.id,
        url: `/itinerary/${doc.slug || doc.id}`,
        title: doc.title || 'Custom Itinerary',
        destination: doc.destination || '',
        optionNumber: doc.optionNumber || 1,
        finalQuotationAmount: doc.finalQuotationAmount ?? doc.perAdultPrice ?? null,
        advanceAmountPaid: doc.advanceAmountPaid ?? 0,
        paymentStage: doc.paymentStage || 'unpaid',
        isHandedOver: Boolean(doc.isHandedOver),
        updatedAt: doc.updatedAt || doc.createdAt || null,
        viewCount: Number(doc.viewCount || 0),
        lastViewedAt: doc.lastViewedAt || null,
      };
      if (inq) {
        if (!itineraryByKey.has(`inq:${inq}`)) itineraryByKey.set(`inq:${inq}`, []);
        itineraryByKey.get(`inq:${inq}`)!.push(summary);
      }
      if (zid) {
        if (!itineraryByKey.has(`zid:${zid}`)) itineraryByKey.set(`zid:${zid}`, []);
        itineraryByKey.get(`zid:${zid}`)!.push(summary);
      }
    }

    const opsByKey = new Map<string, any>();
    for (const op of opsDocs) {
      const inq = safeStr(op.inquiryId).toLowerCase();
      const zid = safeStr(op.zohoLeadId).toLowerCase();
      if (inq) opsByKey.set(`inq:${inq}`, op);
      if (zid) opsByKey.set(`zid:${zid}`, op);
    }

    const now = Date.now();
    const CLOSED_STATUSES = ['lost', 'junk', 'closed', 'cancelled', 'not interested', 'unqualified', 'booked', 'converted'];

    const enrichedLeads = zohoResult.leads.map((lead) => {
      const inquiryId = safeStr(lead.Inquiry_ID);
      const zohoLeadId = safeStr(lead.id);
      const fullName =
        safeStr(lead.Full_Name) ||
        [safeStr(lead.First_Name), safeStr(lead.Last_Name)].filter(Boolean).join(' ') ||
        'Unnamed Lead';
      const ownerName =
        typeof lead.Owner === 'object' && lead.Owner
          ? safeStr(lead.Owner.name, 'Unassigned')
          : safeStr(lead.Owner, 'Unassigned');
      const ownerEmail = typeof lead.Owner === 'object' && lead.Owner ? safeStr(lead.Owner.email) : '';
      const destination = safeStr(lead.Destinations) || safeStr(lead.Destination) || 'TBD';
      const status = safeStr(lead.Lead_Status, 'New');
      const phone = safeStr(lead.Mobile) || safeStr(lead.Phone);
      const email = safeStr(lead.Email);

      const matchedItineraries =
        (inquiryId && itineraryByKey.get(`inq:${inquiryId.toLowerCase()}`)) ||
        (zohoLeadId && itineraryByKey.get(`zid:${zohoLeadId.toLowerCase()}`)) ||
        [];

      const opsRecord =
        (inquiryId && opsByKey.get(`inq:${inquiryId.toLowerCase()}`)) ||
        (zohoLeadId && opsByKey.get(`zid:${zohoLeadId.toLowerCase()}`)) ||
        null;

      const modifiedMs = lead.Modified_Time ? new Date(lead.Modified_Time).getTime() : 0;
      const hoursSinceUpdate = modifiedMs > 0 ? Math.max(0, Math.round((now - modifiedMs) / (1000 * 60 * 60))) : 0;
      const isClosedOrBooked =
        CLOSED_STATUSES.some(s => status.toLowerCase().includes(s)) || Boolean(opsRecord);
      const isStale24h = !isClosedOrBooked && hoursSinceUpdate >= 24;
      const isOverdue48h = !isClosedOrBooked && hoursSinceUpdate >= 48;
      const needsQuote = !isClosedOrBooked && matchedItineraries.length === 0;

      const travelStartDate = safeStr(lead.Travel_Start_Date);
      const daysUntilTravel = computeDaysUntil(travelStartDate);
      const isUrgentDeparture = !isClosedOrBooked && daysUntilTravel !== null && daysUntilTravel >= 0 && daysUntilTravel <= 15;

      const totalViews = matchedItineraries.reduce((sum: number, it: any) => sum + Number(it.viewCount || 0), 0);
      const latestViewedMs = matchedItineraries.reduce((maxMs: number, it: any) => {
        const ms = it.lastViewedAt ? new Date(it.lastViewedAt).getTime() : 0;
        return ms > maxMs ? ms : maxMs;
      }, 0);
      const lastViewedAt = latestViewedMs > 0 ? new Date(latestViewedMs).toISOString() : null;
      const isHotLead = !isClosedOrBooked && totalViews > 0;

      const quotedAmount =
        Number(lead.Final_Quotation_Amount || 0) ||
        Number(matchedItineraries[0]?.finalQuotationAmount || 0) ||
        0;
      const advancePaid =
        Number(lead.Advance_Amount_Paid || 0) ||
        Number(opsRecord?.advanceAmountPaid || 0) ||
        0;

      return {
        zohoLeadId,
        inquiryId: inquiryId || zohoLeadId,
        hasInquiryId: Boolean(inquiryId),
        fullName,
        phone,
        email,
        ownerName,
        ownerEmail,
        destination,
        status,
        leadSource: safeStr(lead.Lead_Source, 'Website / Direct'),
        travelStartDate,
        travelEndDate: safeStr(lead.Travel_End_Date),
        daysUntilTravel,
        isUrgentDeparture,
        noOfDays: Number(lead.No_of_Days || 0),
        noOfNights: Number(lead.No_of_Nights || 0),
        guests: Number(lead.Number_of_Guests || 0),
        quotedAmount,
        advancePaid,
        balancePending: Number(lead.Balance_Pending_Amount || 0),
        paymentStage: safeStr(lead.Payment_Stage || opsRecord?.paymentStage || matchedItineraries[0]?.paymentStage || 'unpaid'),
        modifiedTime: lead.Modified_Time || null,
        createdTime: lead.Created_Time || null,
        hoursSinceUpdate,
        isStale24h,
        isOverdue48h,
        needsQuote,
        isClosedOrBooked,
        totalViews,
        lastViewedAt,
        isHotLead,
        itineraries: matchedItineraries,
        opsStatus: opsRecord?.opsStatus || null,
        isHandedOver: Boolean(opsRecord || matchedItineraries.some((i: any) => i.isHandedOver)),
      };
    });

    const ownerMap = new Map<
      string,
      { ownerName: string; total: number; needsQuote: number; stale24h: number; quoted: number; handedOver: number }
    >();
    for (const l of enrichedLeads) {
      if (!ownerMap.has(l.ownerName)) {
        ownerMap.set(l.ownerName, {
          ownerName: l.ownerName,
          total: 0,
          needsQuote: 0,
          stale24h: 0,
          quoted: 0,
          handedOver: 0,
        });
      }
      const stat = ownerMap.get(l.ownerName)!;
      stat.total++;
      if (l.needsQuote) stat.needsQuote++;
      if (l.isStale24h) stat.stale24h++;
      if (l.itineraries.length > 0 && !l.isHandedOver) stat.quoted++;
      if (l.isHandedOver) stat.handedOver++;
    }

    const metrics = {
      totalLeads: enrichedLeads.length,
      needsQuoteCount: enrichedLeads.filter(l => l.needsQuote).length,
      stale24hCount: enrichedLeads.filter(l => l.isStale24h).length,
      overdue48hCount: enrichedLeads.filter(l => l.isOverdue48h).length,
      quotesSentCount: enrichedLeads.filter(l => l.itineraries.length > 0 && !l.isHandedOver).length,
      handedOverCount: enrichedLeads.filter(l => l.isHandedOver).length,
      hotLeadsCount: enrichedLeads.filter(l => l.isHotLead).length,
      urgentDepartureCount: enrichedLeads.filter(l => l.isUrgentDeparture).length,
      totalPipelineValue: enrichedLeads
        .filter(l => !l.isClosedOrBooked)
        .reduce((sum, l) => sum + (l.quotedAmount || 0), 0),
      totalAdvanceCollected: enrichedLeads.reduce((sum, l) => sum + (l.advancePaid || 0), 0),
    };

    const recentItineraries = itineraryDocs.slice(0, 50).map(doc => ({
      id: doc.id || doc.slug,
      slug: doc.slug || doc.id,
      url: `/itinerary/${doc.slug || doc.id}`,
      title: doc.title || `${doc.destination || 'Curated'} Itinerary`,
      destination: doc.destination || 'India',
      travelerName: safeStr(
        doc.leadDetails?.name || doc.leadDetails?.firstName || doc.rawZohoData?.Full_Name,
        'Valued Traveler'
      ),
      inquiryId: safeStr(doc.inquiryId || doc.leadDetails?.inquiryId || doc.rawZohoData?.Inquiry_ID),
      optionNumber: doc.optionNumber || 1,
      days: doc.noOfDays || 0,
      nights: doc.noOfNights || 0,
      finalQuotationAmount: doc.finalQuotationAmount ?? doc.perAdultPrice ?? null,
      paymentStage: doc.paymentStage || 'unpaid',
      isHandedOver: Boolean(doc.isHandedOver),
      updatedAt: doc.updatedAt || doc.createdAt || null,
      viewCount: Number(doc.viewCount || 0),
      lastViewedAt: doc.lastViewedAt || null,
    }));

    return NextResponse.json({
      success: true,
      zohoConnected: zohoResult.ok,
      zohoError: zohoResult.error,
      zohoTotalCount: zohoResult.zohoTotalCount,
      leads: enrichedLeads,
      owners: Array.from(ownerMap.values()).sort((a, b) => b.total - a.total),
      metrics,
      recentItineraries,
      syncedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('[Sales Dashboard API Error]:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to load sales dashboard data.' },
      { status: 500 }
    );
  }
}
