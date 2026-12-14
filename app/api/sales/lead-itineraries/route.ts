import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { isAuthorizedOperationsRequest } from '@/lib/operations-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const isAuth = isAuthorizedOperationsRequest(req, 'sales_team');
    if (!isAuth) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized. Valid Sales PIN session required.' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const inquiryId = (searchParams.get('inquiryId') || '').trim();
    const zohoLeadId = (searchParams.get('zohoLeadId') || '').trim();

    if (!inquiryId && !zohoLeadId) {
      return NextResponse.json(
        { success: false, error: 'inquiryId or zohoLeadId is required.' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const orFilters: any[] = [];
    if (inquiryId) {
      orFilters.push(
        { inquiryId },
        { 'leadDetails.inquiryId': inquiryId },
        { 'rawZohoData.Inquiry_ID': inquiryId }
      );
    }
    if (zohoLeadId) {
      orFilters.push(
        { zohoLeadId },
        { 'leadDetails.leadId': zohoLeadId },
        { 'rawZohoData.id': zohoLeadId }
      );
    }

    const docs = await db
      .collection('itineraries')
      .find({ $or: orFilters })
      .sort({ optionNumber: 1, updatedAt: -1 })
      .toArray();

    const options = docs.map((doc: any, idx: number) => ({
      id: doc.id || doc.slug,
      slug: doc.slug || doc.id,
      url: `/itinerary/${doc.slug || doc.id}`,
      optionNumber: Number(doc.optionNumber || idx + 1),
      title: doc.title || `Option ${doc.optionNumber || idx + 1}`,
      destination: doc.destination || '',
      noOfDays: Number(doc.noOfDays || 5),
      noOfNights: Number(doc.noOfNights || 4),
      duration: doc.duration || `${doc.noOfNights || 4} Nights / ${doc.noOfDays || 5} Days`,
      travelStartDate: doc.travelStartDate || doc.leadDetails?.travelStartDate || '',
      travelEndDate: doc.travelEndDate || doc.leadDetails?.travelEndDate || '',
      adults: Number(doc.adults || doc.leadDetails?.adults || 2),
      kids: Number(doc.kids || doc.leadDetails?.kids || 0),
      childrenDetails: doc.childrenDetails || [],
      roomsCount: Number(doc.roomsCount || 1),
      sharingType: doc.sharingType || 'Double Sharing',
      totalAmount: Number(doc.finalQuotationAmount ?? doc.perAdultPrice ?? 0),
      hotels: Array.isArray(doc.hotels) ? doc.hotels : [],
      dayActivities: Array.isArray(doc.dayActivities) ? doc.dayActivities : [],
      vehicleType: doc.vehicleType || 'Dedicated Private Cab',
      b2bTransportCost: Number(doc.b2bTransportCost || doc.transportCost || 0),
      isHandedOver: Boolean(doc.isHandedOver),
    }));

    return NextResponse.json({
      success: true,
      options,
    });
  } catch (err: any) {
    console.error('[Lead Itineraries API Error]:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to load lead itineraries.' },
      { status: 500 }
    );
  }
}
