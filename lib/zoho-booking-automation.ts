import { getZohoAccessToken, getZohoApiUrl, parseToZohoDate } from './zoho';
import { sendEmail, ADMIN_NOTIFICATION_EMAIL } from './email';

export interface BookingPaymentSyncParams {
  itineraryId: string;
  itineraryUrl: string;
  paymentId: string;
  orderId: string;
  paymentType: string;
  paidAmount: number;
  newTotalPaid: number;
  newBalanceDue: number;
  totalQuotationAmount: number;
  invoiceNumber: string;
  zohoLeadId?: string;
  existingDealId?: string;
  customerName: string;
  customerEmail?: string;
  customerMobile?: string;
  paymentProofUrl?: string;
  destination: string;
  departureCity?: string;
  travelStartDate?: string;
  travelEndDate?: string;
  duration?: string;
  numberOfGuests?: number;
  adults?: number;
  kids?: number;
  kidsDetails?: any[];
  roomsCount?: number;
  sharingType?: string;
  preferredRoomCategory?: string;
  vehicleType?: string;
  transportCost?: number;
  mealPlan?: string;
  hotelCategory?: string;
  dayActivities?: any[];
  hotels?: Array<{
    hotelName?: string;
    city?: string;
    nights?: number;
    roomCategory?: string;
    category?: string;
    stayDates?: string;
    hotelId?: string;
    b2bCostPerNight?: number;
    b2bTotalCost?: number;
    basePrice?: number;
  }>;
  specialRequirements?: string;
  noOfDays?: number;
  skipFinanceSync?: boolean;
  isSalesInitialSync?: boolean;
  experiencesTotalCost?: number;
  experiencesListWithCost?: string;
  extraAmountPaidByTransportVendor?: number;
  extraAmountDetails?: string;
  noOfNights?: number;
}

export interface BookingSyncResult {
  success: boolean;
  dealId?: string;
  dealName?: string;
  isNewDeal?: boolean;
  taskId?: string;
  operationsId?: string;
  financeId?: string;
  leadConverted?: boolean;
  error?: string;
}

/**
 * Helper to calculate Due Date: exactly 2 calendar days from now (YYYY-MM-DD)
 */
function getTwoDaysDueDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Searches for an existing Deal/Booking in Zoho CRM by Itinerary ID or URL
 */
async function findExistingDeal(
  itineraryId: string,
  itineraryUrl: string
): Promise<{ id: string; Deal_Name: string; Adv_Amount?: number; Cost?: number } | null> {
  try {
    const accessToken = await getZohoAccessToken();

    // 1. Search by Itinerary Unique ID
    if (itineraryId) {
      const criteria = `(Itinerary_Unique_ID:equals:${encodeURIComponent(itineraryId.trim())})`;
      const searchUrl = getZohoApiUrl(`/crm/v3/Deals/search?criteria=${criteria}`);
      const res = await fetch(searchUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store',
      });
      if (res.ok && res.status !== 204) {
        const json = await res.json();
        if (json.data && json.data.length > 0 && json.data[0].id) {
          return json.data[0];
        }
      }
    }

    // 2. Search by Itinerary URL
    if (itineraryUrl) {
      const criteria = `(Itinerary_URL:equals:${encodeURIComponent(itineraryUrl.trim())})`;
      const searchUrl = getZohoApiUrl(`/crm/v3/Deals/search?criteria=${criteria}`);
      const res = await fetch(searchUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store',
      });
      if (res.ok && res.status !== 204) {
        const json = await res.json();
        if (json.data && json.data.length > 0 && json.data[0].id) {
          return json.data[0];
        }
      }
    }

    return null;
  } catch (err) {
    console.warn('[Zoho Find Deal Error]:', err);
    return null;
  }
}

// Cache for Zoho Hotel mapping (name.toLowerCase() -> Zoho Record ID)
let cachedZohoHotelsMap: Map<string, string> | null = null;
let lastHotelsFetchTime = 0;

/**
 * Fetches and caches the mapping of all Zoho CRM Hotels (Name.toLowerCase() -> Record ID)
 */
async function getZohoHotelsMap(accessToken: string): Promise<Map<string, string>> {
  const now = Date.now();
  if (cachedZohoHotelsMap && (now - lastHotelsFetchTime < 10 * 60 * 1000)) {
    return cachedZohoHotelsMap;
  }
  const map = new Map<string, string>();
  try {
    const url = getZohoApiUrl('/crm/v3/Hotel?fields=id,Name&per_page=200');
    const res = await fetch(url, {
      headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.data)) {
        for (const item of json.data) {
          if (item.Name && item.id) {
            map.set(item.Name.trim().toLowerCase(), String(item.id).trim());
          }
        }
      }
    }
  } catch (err) {
    console.warn('[Zoho Hotels Map Warning]:', err);
  }
  cachedZohoHotelsMap = map;
  lastHotelsFetchTime = now;
  return map;
}

/**
 * Safely resolves a lookup ID object for Zoho CRM lookup fields.
 * If the input already contains a numeric Zoho ID, returns `{ id: String(id) }`.
 * If hotelsMap is provided, searches by hotelName/name.
 * Never returns a plain text string to prevent INVALID_DATA (expected_data_type: bigint) crashes.
 */
function resolveHotelLookupId(hotel: any, hotelsMap?: Map<string, string>): { id: string } | undefined {
  if (!hotel) return undefined;
  const rawId = hotel.id || hotel.hotelId || hotel.zohoHotelId;
  if (rawId && /^\d{15,22}$/.test(String(rawId).trim())) {
    return { id: String(rawId).trim() };
  }
  const hName = (hotel.hotelName || hotel.name || '').trim().toLowerCase();
  if (hName && hotelsMap) {
    let matchId = hotelsMap.get(hName);
    if (!matchId) {
      for (const [name, id] of hotelsMap.entries()) {
        if (name === hName || name.includes(hName) || hName.includes(name)) {
          matchId = id;
          break;
        }
      }
    }
    if (matchId) {
      return { id: matchId };
    }
  }
  return undefined;
}

/**
 * Resolves an existing hotel lookup, or automatically creates a new Hotel record in Zoho CRM Hotel module
 * if the hotel was manually entered by Operations/Sales and does not exist in Zoho CRM yet.
 * This guarantees the exact manual hotel name is never blank in Zoho Finance, Deals, or Tasks!
 */
export async function resolveOrCreateHotelLookup(
  accessToken: string,
  hotel: any,
  hotelsMap?: Map<string, string>
): Promise<{ id: string } | null> {
  if (!hotel) return null;

  // 1. If existing valid numeric ID is already attached, return it
  const rawId = hotel.id || hotel.hotelId || hotel.zohoHotelId;
  if (rawId && /^\d{15,22}$/.test(String(rawId).trim())) {
    return { id: String(rawId).trim() };
  }

  const hName = (hotel.hotelName || hotel.name || '').trim();
  if (!hName || /^(?:hotel|tbd|pending|na|none)$/i.test(hName)) {
    return null;
  }

  const lowerName = hName.toLowerCase();

  // 2. Search local cached hotelsMap
  if (hotelsMap) {
    let matchId = hotelsMap.get(lowerName);
    if (!matchId) {
      for (const [name, id] of hotelsMap.entries()) {
        if (name === lowerName || name.includes(lowerName) || lowerName.includes(name)) {
          matchId = id;
          break;
        }
      }
    }
    if (matchId) {
      return { id: matchId };
    }
  }

  // 3. Search Zoho CRM Hotel module directly by Name
  try {
    const searchUrl = getZohoApiUrl(`/crm/v3/Hotel/search?criteria=(Name:equals:${encodeURIComponent(hName)})`);
    const searchRes = await fetch(searchUrl, {
      headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
      cache: 'no-store'
    });
    if (searchRes.ok && searchRes.status !== 204) {
      const searchJson = await searchRes.json().catch(() => null);
      if (searchJson?.data && searchJson.data.length > 0 && searchJson.data[0].id) {
        const foundId = String(searchJson.data[0].id);
        if (hotelsMap) hotelsMap.set(lowerName, foundId);
        return { id: foundId };
      }
    }
  } catch (searchErr) {
    console.warn('[Zoho Hotel Search Warning]:', searchErr);
  }

  // 4. Hotel does NOT exist in Zoho CRM. Auto-create in Zoho Hotel module so Finance gets the exact name!
  try {
    const createUrl = getZohoApiUrl('/crm/v3/Hotel');
    const hotelCity = (hotel.city || '').trim();
    const createRes = await fetch(createUrl, {
      method: 'POST',
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        data: [
          {
            Name: hName,
            ...(hotelCity ? { City: hotelCity } : {})
          }
        ]
      })
    });
    if (createRes.ok) {
      const createJson = await createRes.json().catch(() => null);
      const newHotelId = createJson?.data?.[0]?.details?.id;
      if (newHotelId) {
        const stringId = String(newHotelId);
        console.log(`[Zoho Hotel Auto-Create] Successfully created custom hotel "${hName}" with ID: ${stringId}`);
        if (hotelsMap) hotelsMap.set(lowerName, stringId);
        return { id: stringId };
      }
    } else {
      const errText = await createRes.text();
      console.warn('[Zoho Hotel Auto-Create Response Error]:', errText);
    }
  } catch (createErr) {
    console.warn('[Zoho Hotel Auto-Create Request Error]:', createErr);
  }

  return null;
}

/**
 * Builds the Hotel fields payload for Deals module
 */
function buildDealHotelPayload(hotels: BookingPaymentSyncParams['hotels'] = [], hotelsMap?: Map<string, string>): Record<string, any> {
  const payload: Record<string, any> = {};

  // Hotel 1
  if (hotels[0]) {
    const lookup = resolveHotelLookupId(hotels[0], hotelsMap);
    if (lookup) payload.st_Hotel = lookup;
    if (hotels[0].city) payload.st_Hotel_City = hotels[0].city;
    if (hotels[0].nights) payload.st_Hotel_Nights = Number(hotels[0].nights);
    if (hotels[0].stayDates) payload.st_Hotel_Stay_Dates = hotels[0].stayDates;
    if (hotels[0].category) payload.Hotel_1_Category = hotels[0].category;
  }

  // Hotel 2
  if (hotels[1]) {
    const lookup = resolveHotelLookupId(hotels[1], hotelsMap);
    if (lookup) payload.nd_Hotel = lookup;
    if (hotels[1].city) payload.nd_Hotel_City = hotels[1].city;
    if (hotels[1].nights) payload.nd_Hotel_Nights = Number(hotels[1].nights);
    if (hotels[1].stayDates) payload.nd_Hotel_Stay_Dates = hotels[1].stayDates;
    if (hotels[1].category) payload.Hotel_2_Category = hotels[1].category;
  }

  // Hotel 3
  if (hotels[2]) {
    const lookup = resolveHotelLookupId(hotels[2], hotelsMap);
    if (lookup) payload.rd_Hotel = lookup;
    if (hotels[2].city) payload.rd_Hotel_City = hotels[2].city;
    if (hotels[2].nights) payload.rd_Hotel_Nights = Number(hotels[2].nights);
    if (hotels[2].stayDates) payload.rd_Hotel_Stay_Dates = hotels[2].stayDates;
    if (hotels[2].category) payload.Hotel_3_Category = hotels[2].category;
  }

  // Hotel 4 (API: th_Hotel2 in Deals)
  if (hotels[3]) {
    const lookup = resolveHotelLookupId(hotels[3], hotelsMap);
    if (lookup) payload.th_Hotel2 = lookup;
    if (hotels[3].city) payload.th_Hotel_City = hotels[3].city;
    if (hotels[3].nights) payload.th_Hotel_Nights2 = Number(hotels[3].nights);
    if (hotels[3].stayDates) payload.th_Hotel_Stay_Dates2 = hotels[3].stayDates;
    if (hotels[3].category) payload.Hotel_4_Category = hotels[3].category;
  }

  // Hotel 5 (API: th_Hotel1 in Deals)
  if (hotels[4]) {
    const lookup = resolveHotelLookupId(hotels[4], hotelsMap);
    if (lookup) payload.th_Hotel1 = lookup;
    if (hotels[4].city) payload.th_Hotel_City1 = hotels[4].city;
    if (hotels[4].nights) payload.th_Hotel_Nights1 = Number(hotels[4].nights);
    if (hotels[4].stayDates) payload.th_Hotel_Stay_Dates1 = hotels[4].stayDates;
    if (hotels[4].category) payload.Hotel_5_Category = hotels[4].category;
  }

  // Hotel 6 (API: th_Hotel in Deals)
  if (hotels[5]) {
    const lookup = resolveHotelLookupId(hotels[5], hotelsMap);
    if (lookup) payload.th_Hotel = lookup;
    if (hotels[5].city) payload.th_Hotel_City2 = hotels[5].city;
    if (hotels[5].nights) payload.th_Hotel_Nights = Number(hotels[5].nights);
    if (hotels[5].stayDates) payload.th_Hotel_Stay_Dates = hotels[5].stayDates;
    if (hotels[5].category) payload.Hotel_6_Category = hotels[5].category;
  }

  return payload;
}

/**
 * Builds the Hotel fields payload for Tasks module
 */
function buildTaskHotelPayload(hotels: BookingPaymentSyncParams['hotels'] = [], hotelsMap?: Map<string, string>): Record<string, any> {
  const payload: Record<string, any> = {};

  // Hotel 1
  if (hotels[0]) {
    const lookup = resolveHotelLookupId(hotels[0], hotelsMap);
    if (lookup) payload.st_Hotel = lookup;
    if (hotels[0].city) payload.st_Hotel_city = hotels[0].city;
    if (hotels[0].nights) payload.st_Hotel_Nights = Number(hotels[0].nights);
    if (hotels[0].stayDates) payload.st_Hotel_Stay_Dates = hotels[0].stayDates;
    if (hotels[0].category) payload.Hotel_1_category = hotels[0].category;
  }

  // Hotel 2
  if (hotels[1]) {
    const lookup = resolveHotelLookupId(hotels[1], hotelsMap);
    if (lookup) payload.nd_Hotel = lookup;
    if (hotels[1].city) payload.nd_Hotel_City = hotels[1].city;
    if (hotels[1].nights) payload.nd_Hotel_Nights = Number(hotels[1].nights);
    if (hotels[1].stayDates) payload.nd_Hotel_Stay_Dates = hotels[1].stayDates;
    if (hotels[1].category) payload.Hotel_2_category = hotels[1].category;
  }

  // Hotel 3
  if (hotels[2]) {
    const lookup = resolveHotelLookupId(hotels[2], hotelsMap);
    if (lookup) payload.rd_Hotel = lookup;
    if (hotels[2].city) payload.rd_Hotel_City = hotels[2].city;
    if (hotels[2].nights) payload.rd_Hotel_Nights = Number(hotels[2].nights);
    if (hotels[2].stayDates) payload.rd_Hotel_Stay_Dates = hotels[2].stayDates;
    if (hotels[2].category) payload.Hotel_3_Category = hotels[2].category;
  }

  // Hotel 4 (In Tasks: th_Hotel1, th_Hotel_city1, th_Hotel_Nights2, th_Hotel_Stay_Dates2)
  if (hotels[3]) {
    const lookup = resolveHotelLookupId(hotels[3], hotelsMap);
    if (lookup) payload.th_Hotel1 = lookup;
    if (hotels[3].city) payload.th_Hotel_city1 = hotels[3].city;
    if (hotels[3].nights) payload.th_Hotel_Nights2 = Number(hotels[3].nights);
    if (hotels[3].stayDates) payload.th_Hotel_Stay_Dates2 = hotels[3].stayDates;
    if (hotels[3].category) payload.Hotel_4_Category = hotels[3].category;
  }

  // Hotel 5 (In Tasks: th_Hotel, th_Hotel_City, th_Hotel_Nights1, th_Hotel_Stay_Dates1)
  if (hotels[4]) {
    const lookup = resolveHotelLookupId(hotels[4], hotelsMap);
    if (lookup) payload.th_Hotel = lookup;
    if (hotels[4].city) payload.th_Hotel_City = hotels[4].city;
    if (hotels[4].nights) payload.th_Hotel_Nights1 = Number(hotels[4].nights);
    if (hotels[4].stayDates) payload.th_Hotel_Stay_Dates1 = hotels[4].stayDates;
    if (hotels[4].category) payload.Hotel_5_Category = hotels[4].category;
  }

  // Hotel 6 (In Tasks: th_Hotel2, th_Hotel_City2, th_Hotel_Nights, th_Hotel_Stay_Dates)
  if (hotels[5]) {
    const lookup = resolveHotelLookupId(hotels[5], hotelsMap);
    if (lookup) payload.th_Hotel2 = lookup;
    if (hotels[5].city) payload.th_Hotel_City2 = hotels[5].city;
    if (hotels[5].nights) payload.th_Hotel_Nights = Number(hotels[5].nights);
    if (hotels[5].stayDates) payload.th_Hotel_Stay_Dates = hotels[5].stayDates;
    if (hotels[5].category) payload.Hotel_6_Category = hotels[5].category;
  }

  return payload;
}

/**
 * Safely fetches hotel details from Zoho CRM Hotel module to extract Room_Rates_Pricing
 */
const hotelRateCache = new Map<string, any>();

async function getHotelRates(accessToken: string, hotelId: string): Promise<any> {
  if (hotelRateCache.has(hotelId)) {
    return hotelRateCache.get(hotelId);
  }
  try {
    const url = getZohoApiUrl(`/crm/v3/Hotel/${hotelId}`);
    const res = await fetch(url, {
      headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
      cache: 'no-store'
    });
    if (res.ok) {
      const json = await res.json().catch(() => null);
      if (json?.data && json.data[0]) {
        hotelRateCache.set(hotelId, json.data[0]);
        return json.data[0];
      }
    }
  } catch (err) {
    console.warn(`[Zoho Hotel Rate Fetch Warning for ${hotelId}]:`, err);
  }
  return null;
}

export interface OperationsHotelPayloadResult {
  payload: Record<string, any>;
  hotelBreakdowns: Array<{
    index: number;
    lookup: { id: string } | null;
    cost: number | null;
  }>;
}

/**
 * Builds the Hotel fields payload for the custom 'Operations' module.
 * Calculates Hotel_X_Cost using Price_Per_Night (actual net payable rate) x nights x rooms.
 */
async function buildOperationsHotelPayload(
  accessToken: string,
  hotels: BookingPaymentSyncParams['hotels'] = [],
  hotelsMap?: Map<string, string>,
  roomsCount: number = 1,
  billableExtraBeds: number = 0,
  childNoBedCount: number = 0
): Promise<OperationsHotelPayloadResult> {
  const payload: Record<string, any> = {};
  const hotelBreakdowns: OperationsHotelPayloadResult['hotelBreakdowns'] = [];

  for (let i = 1; i <= 6; i++) {
    const h = hotels[i - 1];
    const prefix = `Hotel_${i}`;
    payload[`${prefix}_Booked`] = false;

    if (h) {
      const lookup = resolveHotelLookupId(h, hotelsMap);
      if (lookup) payload[prefix] = lookup;
      if (h.city) payload[`${prefix}_City`] = h.city;
      const nights = Number(h.nights || 1);
      payload[`${prefix}_Nights`] = nights;
      if (h.stayDates) payload[`${prefix}_Dates`] = h.stayDates;
      if (h.category) payload[`${prefix}_Category`] = h.category;

      let singleHotelCost: number | null = null;
      if (lookup?.id) {
        const hotelRecord = await getHotelRates(accessToken, lookup.id);
        if (hotelRecord) {
          const ratesSubform: any[] = Array.isArray(hotelRecord.Room_Rates_Pricing) ? hotelRecord.Room_Rates_Pricing : [];
          if (ratesSubform.length > 0) {
            let matchedRow = ratesSubform[0];
            const targetCat = (h.category || h.roomCategory || '').trim().toLowerCase();
            if (targetCat) {
              for (const row of ratesSubform) {
                const rowCat = String(row.Room_Category || '').trim().toLowerCase();
                if (rowCat === targetCat || rowCat.includes(targetCat) || targetCat.includes(rowCat)) {
                  matchedRow = row;
                  break;
                }
              }
            }

            // Price_Per_Night is the actual B2B net payable rate to the hotel
            const pricePerNight = Number(matchedRow.Price_Per_Night || matchedRow.Base_Price || 0);
            const extraBedRate = Number(matchedRow.Extra_Bed || 0);
            const childNoBedRate = Number(matchedRow.Child_without_bed || 0);

            const roomTotal = pricePerNight * Math.max(1, roomsCount) * nights;
            const extraBedTotal = extraBedRate * billableExtraBeds * nights;
            const childNoBedTotal = childNoBedRate * childNoBedCount * nights;

            singleHotelCost = Math.round(roomTotal + extraBedTotal + childNoBedTotal);
          }
        }
      }

      if ((singleHotelCost === null || singleHotelCost === 0) && h) {
        const b2bTotal = Number((h as any).b2bTotalCost || 0);
        const b2bPerNight = Number((h as any).b2bCostPerNight || (h as any).basePrice || 0);
        if (b2bTotal > 0) {
          singleHotelCost = b2bTotal;
        } else if (b2bPerNight > 0) {
          singleHotelCost = Math.round(b2bPerNight * nights * Math.max(1, roomsCount));
        }
      }

      payload[`${prefix}_Cost`] = singleHotelCost;
      hotelBreakdowns.push({ index: i, lookup: lookup || null, cost: singleHotelCost });
    } else {
      payload[prefix] = null;
      payload[`${prefix}_City`] = null;
      payload[`${prefix}_Nights`] = 0;
      payload[`${prefix}_Dates`] = null;
      payload[`${prefix}_Category`] = null;
      payload[`${prefix}_Cost`] = null;
      hotelBreakdowns.push({ index: i, lookup: null, cost: null });
    }
  }

  payload.Transport_Booked = false;
  payload.Activities_Booked = false;
  payload.All_Hotels_Booked = false;

  return { payload, hotelBreakdowns };
}

// Cache for Zoho Activities mapping (name -> Zoho Record ID)
let cachedZohoActivitiesMap: Map<string, string> | null = null;
let lastActivitiesFetchTime = 0;

/**
 * Fetches and caches the mapping of all Zoho CRM Activities & Experiences (Name.toLowerCase() -> Record ID)
 */
async function getZohoActivitiesMap(accessToken: string): Promise<Map<string, string>> {
  const now = Date.now();
  if (cachedZohoActivitiesMap && (now - lastActivitiesFetchTime < 10 * 60 * 1000)) {
    return cachedZohoActivitiesMap;
  }
  const map = new Map<string, string>();
  try {
    const url = getZohoApiUrl('/crm/v3/Activities_and_Experiences?fields=id,Name&per_page=200');
    const res = await fetch(url, {
      headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.data)) {
        for (const item of json.data) {
          if (item.Name && item.id) {
            map.set(item.Name.trim().toLowerCase(), String(item.id).trim());
          }
        }
      }
    }
  } catch (err) {
    console.warn('[Zoho Activities Map Warning]:', err);
  }
  cachedZohoActivitiesMap = map;
  lastActivitiesFetchTime = now;
  return map;
}

/**
 * Extracts a clean city name from a potentially complex string (e.g. "Jawai Bera Leopard Camp, Jawai" -> "Jawai").
 * Strips hotel words, prefixes, and commas.
 */
function extractCleanCityName(val: any, fallback: string = ''): string {
  if (!val) return fallback.trim();
  if (typeof val === 'object' && val !== null) {
    val = val.name || val.city || val.cityName || '';
  }
  let str = String(val).trim();
  if (!str) return fallback.trim();

  // If contains comma (e.g. "Jawai Bera Leopard Camp, Jawai" or "Kuchaman Haveli, Jodhpur")
  if (str.includes(',')) {
    const parts = str.split(',').map(p => p.trim()).filter(Boolean);
    const lastPart = parts[parts.length - 1];
    // Check if last token is not a hotel word
    if (lastPart && !/\b(hotel|resort|camp|palace|haveli|inn|villas|suites|stay|cottage)\b/i.test(lastPart)) {
      return lastPart;
    }
  }

  // Remove common stay/hotel prefixes
  str = str.replace(/^(?:Stay at|Stay in|Overnight at|Overnight in|Hotel|Resort|Camp)\s*[:\-–—]?\s*/i, '').trim();
  return str || fallback.trim();
}

/**
 * Checks if a string is a generic itinerary milestone or timeline notice rather than a real activity.
 */
function isGenericNonActivity(name: string): boolean {
  if (!name || !name.trim()) return true;
  const lower = name.trim().toLowerCase();
  return (
    lower.includes('arrival & hotel check-in') ||
    lower.includes('arrival & transfer') ||
    lower.includes('breakfast & departure transfer') ||
    lower.includes('departure transfer') ||
    lower.includes('check out and transfer') ||
    lower.includes('overnight stay') ||
    lower.includes('check-in formalities') ||
    lower.startsWith('transfer to ') ||
    lower.startsWith('transfer from ') ||
    lower.startsWith('return to the hotel') ||
    lower.startsWith('complete smooth')
  );
}

/**
 * Builds the subform rows for Activities_and_Experiences_operations
 */
async function buildOperationsActivitiesSubform(
  accessToken: string,
  dayActivities: any[] = [],
  destination: string = ''
): Promise<any[]> {
  if (!Array.isArray(dayActivities) || dayActivities.length === 0) {
    return [];
  }

  const activitiesMap = await getZohoActivitiesMap(accessToken);
  const rows: any[] = [];

  for (let i = 0; i < dayActivities.length; i++) {
    const day = dayActivities[i];
    const dayText = day.dayText || `Day ${day.dayNumber || day.day || (i + 1)}`;
    const cleanCity = extractCleanCityName(day.city || day.fromCity || day.stayLocation, destination);

    const row: Record<string, any> = {
      Days: dayText,
      City: cleanCity || destination,
      Guided_Tour: Boolean(day.guidedTour),
    };

    // If there are multiple en-route experiences, join them with comma so they fit in the single CRM field
    const enrouteVal = day.enRouteExperiences || day.en_route_experiences || day.enRoute || day.enRouteStops || '';
    const enrouteStr = Array.isArray(enrouteVal)
      ? enrouteVal.map(e => (typeof e === 'object' ? (e?.name || '') : String(e || ''))).filter(Boolean).join(', ')
      : String(enrouteVal || '').trim();
    if (enrouteStr) {
      row.En_route_Experiences = enrouteStr;
    }

    const rawCity2 = day.city2 || day.toCity || day.stayCity || day.nightStayCity || (i < dayActivities.length - 1 ? (dayActivities[i + 1].city || cleanCity) : cleanCity);
    const cleanCity2 = extractCleanCityName(rawCity2, cleanCity);
    if (cleanCity2) {
      row.City_2 = cleanCity2;
    }

    let candidateExps: any[] = [];
    if (Array.isArray(day.experiences) && day.experiences.length > 0) {
      candidateExps = day.experiences;
    } else if (Array.isArray(day.activities) && day.activities.length > 0) {
      candidateExps = day.activities;
    } else if (Array.isArray(day.sightseeingPoints) && day.sightseeingPoints.length > 0) {
      candidateExps = day.sightseeingPoints;
    }

    // Filter out generic milestones (e.g. "Arrival & Hotel Check-in") so slot 1 is a real experience
    const rawExps = candidateExps.filter(exp => {
      const expName = typeof exp === 'string' ? exp : (exp?.name || exp?.title || '');
      return Boolean(expName.trim()) && !isGenericNonActivity(expName);
    });

    // Zoho CRM subform supports exactly 4 Experience slots (Experience_1 to Experience_4)
    for (let expIdx = 0; expIdx < Math.min(rawExps.length, 4); expIdx++) {
      const exp = rawExps[expIdx];
      const slot = expIdx + 1;
      const expName = typeof exp === 'string' ? exp : (exp?.name || exp?.title || '');
      const expDesc = typeof exp === 'object' ? (exp?.description || exp?.inclusions || expName) : expName;

      let actId = typeof exp === 'object' ? (exp?.id || exp?.activityId || exp?.zohoId) : null;
      if (!actId && expName) {
        const cleanName = expName.trim().toLowerCase();
        actId = activitiesMap.get(cleanName);
        if (!actId) {
          for (const [name, id] of activitiesMap.entries()) {
            if (name.includes(cleanName) || cleanName.includes(name)) {
              actId = id;
              break;
            }
          }
        }
      }

      if (actId && /^\d{15,22}$/.test(String(actId).trim())) {
        row[`Experience_${slot}`] = { id: String(actId).trim() };
      }

      if (expDesc) {
        row[`Inclusions_Description_${slot}`] = String(expDesc).substring(0, 500);
      }
    }

    // If more than 4 experiences exist, append the extra ones to Inclusions_Description_4 so no data is lost
    if (rawExps.length > 4) {
      const extraNames = rawExps
        .slice(4)
        .map(e => (typeof e === 'string' ? e : (e?.name || e?.title || '')))
        .filter(Boolean);
      if (extraNames.length > 0) {
        const extraNote = `(Also includes: ${extraNames.join(', ')})`;
        const currentDesc = row.Inclusions_Description_4 || '';
        row.Inclusions_Description_4 = (currentDesc ? `${currentDesc} ${extraNote}` : extraNote).substring(0, 500);
      }
    }

    rows.push(row);
  }

  return rows;
}

/**
 * Resolves the vehicle record and finds the lowest-cost vendor from Vendor_Pricing subform.
 */
async function resolveVehicleAndLowestVendor(
  accessToken: string,
  vehicleType: string | undefined,
  destination: string,
  totalPax: number,
  days: number
): Promise<{
  vehicleLookup: { id: string } | null;
  vendorLookup: { id: string } | null;
  vehicleCost: number | null;
}> {
  try {
    let matchedVehicle: any = null;

    // 1. Try matching by Name in Vehicles module
    if (vehicleType && vehicleType.trim()) {
      const vName = vehicleType.trim();
      const searchUrl = getZohoApiUrl(`/crm/v3/Vehicles/search?criteria=(Name:equals:${encodeURIComponent(vName)})`);
      const sRes = await fetch(searchUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store'
      });
      if (sRes.ok && sRes.status !== 204) {
        const sJson = await sRes.json().catch(() => null);
        if (sJson?.data && sJson.data[0]) {
          matchedVehicle = sJson.data[0];
        }
      }
    }

    // 2. If not matched, fetch vehicles list and match by name substring or capacity & destination
    if (!matchedVehicle) {
      const allVehUrl = getZohoApiUrl('/crm/v3/Vehicles?fields=id,Name,Cost,Min_Capacity,Max_Capacity,State&per_page=100');
      const allRes = await fetch(allVehUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store'
      });
      if (allRes.ok && allRes.status !== 204) {
        const allJson = await allRes.json().catch(() => null);
        const list: any[] = Array.isArray(allJson?.data) ? allJson.data : [];

        // Check if vehicleType contains or is contained in any vehicle Name
        if (vehicleType) {
          const vLower = vehicleType.toLowerCase();
          matchedVehicle = list.find(v => v.Name && (vLower.includes(v.Name.toLowerCase()) || v.Name.toLowerCase().includes(vLower)));
        }

        // Auto-match by destination / State and pax capacity
        if (!matchedVehicle && destination) {
          const destLower = destination.toLowerCase();
          matchedVehicle = list.find(v => 
            v.State && v.State.toLowerCase() === destLower &&
            totalPax >= Number(v.Min_Capacity || 0) &&
            totalPax <= Number(v.Max_Capacity || 99)
          );
        }

        // Fallback: match any vehicle fitting pax capacity
        if (!matchedVehicle) {
          matchedVehicle = list.find(v =>
            totalPax >= Number(v.Min_Capacity || 0) &&
            totalPax <= Number(v.Max_Capacity || 99)
          );
        }
      }
    }

    if (!matchedVehicle || !matchedVehicle.id) {
      return { vehicleLookup: null, vendorLookup: null, vehicleCost: null };
    }

    // Fetch full vehicle record to load the complete Vendor_Pricing subform
    let fullVehicle = matchedVehicle;
    try {
      const singleUrl = getZohoApiUrl(`/crm/v3/Vehicles/${matchedVehicle.id}`);
      const singleRes = await fetch(singleUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store'
      });
      if (singleRes.ok) {
        const singleJson = await singleRes.json().catch(() => null);
        if (singleJson?.data && singleJson.data[0]) {
          fullVehicle = singleJson.data[0];
        }
      }
    } catch (e) {
      console.warn('[Fetch Full Vehicle Warning]:', e);
    }

    const vehicleLookup = { id: String(fullVehicle.id) };
    let vendorLookup: { id: string } | null = null;
    let dailyCost = Number(fullVehicle.Cost || 0);

    const vendorPricingList: any[] = Array.isArray(fullVehicle.Vendor_Pricing) ? fullVehicle.Vendor_Pricing : [];
    const validVendors = vendorPricingList.filter(row => {
      const c = Number(row.Cost_Per_day);
      return !isNaN(c) && c > 0;
    });

    if (validVendors.length > 0) {
      // Sort ascending by Cost_Per_day to select the lowest-price vendor
      validVendors.sort((a, b) => Number(a.Cost_Per_day) - Number(b.Cost_Per_day));
      const lowestVendorRow = validVendors[0];
      dailyCost = Number(lowestVendorRow.Cost_Per_day);

      const vName = lowestVendorRow.Vendor_Name;
      const vPhone = lowestVendorRow.Contact_Number || lowestVendorRow.Phone;
      const vEmail = lowestVendorRow.Email;

      // Try searching Zoho Vendors by Name, Phone, or Email
      try {
        if (vName && String(vName).trim()) {
          const searchVUrl = getZohoApiUrl(`/crm/v3/Vendors/search?criteria=(Vendor_Name:equals:${encodeURIComponent(String(vName).trim())})`);
          const vRes = await fetch(searchVUrl, {
            headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
            cache: 'no-store'
          });
          if (vRes.ok && vRes.status !== 204) {
            const vJson = await vRes.json().catch(() => null);
            if (vJson?.data && vJson.data[0] && vJson.data[0].id) {
              vendorLookup = { id: String(vJson.data[0].id) };
            }
          }
        }

        // Secondary search by phone / contact number if name didn't match
        if (!vendorLookup && vPhone && String(vPhone).trim()) {
          const cleanPhone = String(vPhone).replace(/\D/g, '').slice(-10);
          if (cleanPhone) {
            const pUrl = getZohoApiUrl(`/crm/v3/Vendors/search?criteria=(Phone:contains:${cleanPhone})`);
            const pRes = await fetch(pUrl, {
              headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
              cache: 'no-store'
            });
            if (pRes.ok && pRes.status !== 204) {
              const pJson = await pRes.json().catch(() => null);
              if (pJson?.data && pJson.data[0] && pJson.data[0].id) {
                vendorLookup = { id: String(pJson.data[0].id) };
              }
            }
          }
        }

        // Tertiary search by email
        if (!vendorLookup && vEmail && String(vEmail).trim()) {
          const eUrl = getZohoApiUrl(`/crm/v3/Vendors/search?criteria=(Email:equals:${encodeURIComponent(String(vEmail).trim())})`);
          const eRes = await fetch(eUrl, {
            headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
            cache: 'no-store'
          });
          if (eRes.ok && eRes.status !== 204) {
            const eJson = await eRes.json().catch(() => null);
            if (eJson?.data && eJson.data[0] && eJson.data[0].id) {
              vendorLookup = { id: String(eJson.data[0].id) };
            }
          }
        }
      } catch (vErr) {
        console.warn('[Vendor Search Warning]:', vErr);
      }
    }

    const totalDays = Math.max(1, Number(days) || 1);
    const vehicleCost = Math.round(dailyCost * totalDays);

    return {
      vehicleLookup,
      vendorLookup,
      vehicleCost: vehicleCost > 0 ? vehicleCost : null
    };
  } catch (err) {
    console.warn('[Resolve Vehicle Lowest Vendor Error]:', err);
    return { vehicleLookup: null, vendorLookup: null, vehicleCost: null };
  }
}

/**
 * Safely looks up an Itinerary in Zoho CRM Products (Itineraries) module
 */
async function findZohoItineraryLookup(
  accessToken: string,
  destination: string,
  itineraryId?: string
): Promise<{ id: string } | undefined> {
  if (itineraryId && /^\d{15,22}$/.test(String(itineraryId).trim())) {
    return { id: String(itineraryId).trim() };
  }
  try {
    if (destination) {
      // In Zoho CRM, Itineraries module internally maps to Products
      const searchUrl = getZohoApiUrl(`/crm/v3/Products/search?criteria=(Destination:equals:${encodeURIComponent(destination.trim())})`);
      const res = await fetch(searchUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store',
      });
      if (res.ok && res.status !== 204) {
        const json = await res.json().catch(() => null);
        if (json?.data && json.data.length > 0 && json.data[0].id) {
          return { id: String(json.data[0].id) };
        }
      }

      // Also try Product_Name matching destination
      const nameUrl = getZohoApiUrl(`/crm/v3/Products/search?criteria=(Product_Name:equals:${encodeURIComponent(destination.trim())})`);
      const nameRes = await fetch(nameUrl, {
        headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
        cache: 'no-store',
      });
      if (nameRes.ok && nameRes.status !== 204) {
        const json = await nameRes.json().catch(() => null);
        if (json?.data && json.data.length > 0 && json.data[0].id) {
          return { id: String(json.data[0].id) };
        }
      }
    }
  } catch (err) {
    console.warn('[Zoho Itinerary Lookup Warning]:', err);
  }
  return undefined;
}

export interface SyncOperationsResult {
  operationsId: string;
  vehicleDetails: {
    vehicleLookup: { id: string } | null;
    vendorLookup: { id: string } | null;
    vehicleCost: number | null;
  };
  hotelBreakdowns: Array<{
    index: number;
    lookup: { id: string } | null;
    cost: number | null;
  }>;
}

/**
 * Creates or updates a record in the custom 'Operations' module in Zoho CRM
 */
async function syncOperationsRecord(
  accessToken: string,
  dealId: string,
  params: BookingPaymentSyncParams,
  cleanItineraryUrl: string,
  formattedStartDate: string | null,
  formattedEndDate: string | null
): Promise<SyncOperationsResult> {
  let existingOpsId = '';
  let vehicleDetailsResult: SyncOperationsResult['vehicleDetails'] = {
    vehicleLookup: null,
    vendorLookup: null,
    vehicleCost: null
  };
  let hotelBreakdownsResult: SyncOperationsResult['hotelBreakdowns'] = [];

  try {
    // 1. Search for existing Operations record linked to this Deal ID or Customer Name
    if (dealId) {
      try {
        const searchCriteria = `(Booking_Id:equals:${encodeURIComponent(dealId.trim())})`;
        const searchUrl = getZohoApiUrl(`/crm/v3/Operations/search?criteria=${searchCriteria}`);
        const searchRes = await fetch(searchUrl, {
          headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
          cache: 'no-store',
        });
        if (searchRes.ok && searchRes.status !== 204) {
          const searchJson = await searchRes.json().catch(() => null);
          if (searchJson?.data && searchJson.data.length > 0 && searchJson.data[0].id) {
            existingOpsId = String(searchJson.data[0].id);
          }
        }
      } catch (searchErr) {
        console.warn('[Zoho Operations Search Warning]:', searchErr);
      }

      // If not found yet, also search by Customer Name to catch shell records created by Zoho CRM workflow rules
      if (!existingOpsId && params.customerName) {
        try {
          const nameCriteria = `(Customer_Name:equals:${encodeURIComponent(params.customerName.trim())})`;
          const nameUrl = getZohoApiUrl(`/crm/v3/Operations/search?criteria=${nameCriteria}`);
          const nameRes = await fetch(nameUrl, {
            headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
            cache: 'no-store',
          });
          if (nameRes.ok && nameRes.status !== 204) {
            const nameJson = await nameRes.json().catch(() => null);
            if (nameJson?.data && nameJson.data.length > 0 && nameJson.data[0].id) {
              existingOpsId = String(nameJson.data[0].id);
            }
          }
        } catch (nameErr) {
          console.warn('[Zoho Operations Name Search Warning]:', nameErr);
        }
      }
    }

    const resolvedDays = params.noOfDays ||
      (params.duration ? parseInt(params.duration.split('Days')[0]?.split('/')[1] || '1', 10) : 1);
    const resolvedNights = params.noOfNights ||
      (params.duration ? parseInt(params.duration.split('Nights')[0] || '1', 10) : 1);

    const resolvedHotelCategory = params.hotelCategory ||
      params.hotels?.[0]?.category ||
      'Deluxe';

    // Fetch dynamic Hotels lookup map so Hotel 1, Hotel 2, etc. link to Zoho Hotel IDs
    const hotelsMap = await getZohoHotelsMap(accessToken);

    // Calculate extra bed counts and child without bed counts
    const kidsList = Array.isArray(params.kidsDetails) ? params.kidsDetails : [];
    let billableExtraBeds = 0;
    let childNoBedCount = 0;
    for (const k of kidsList) {
      const pref = String(k.bedPreference || '').toLowerCase();
      if (pref.includes('extra bed') || pref === 'with bed') {
        billableExtraBeds++;
      } else if (pref.includes('without bed') || pref.includes('no bed')) {
        childNoBedCount++;
      }
    }
    const sharingTypeStr = String(params.sharingType || 'Double Sharing').toLowerCase();
    const adultsCount = Number(params.adults || 2);
    if (sharingTypeStr.includes('double') && adultsCount > 1 && adultsCount % 2 !== 0 && kidsList.length === 0) {
      billableExtraBeds++;
    }

    // Build Hotel payload with live Price_Per_Night calculations
    const { payload: hotelPayload, hotelBreakdowns } = await buildOperationsHotelPayload(
      accessToken,
      params.hotels,
      hotelsMap,
      params.roomsCount || 1,
      billableExtraBeds,
      childNoBedCount
    );
    hotelBreakdownsResult = hotelBreakdowns;

    // Resolve Vehicle & Lowest-Priced Vendor
    const totalPax = (Number(params.numberOfGuests) || (adultsCount + (params.kids || kidsList.length))) || 2;
    const vehicleDetails = await resolveVehicleAndLowestVendor(
      accessToken,
      params.vehicleType,
      params.destination,
      totalPax,
      resolvedDays
    );
    vehicleDetailsResult = vehicleDetails;

    const opsPayload: Record<string, any> = {
      Name: `${params.customerName} - ${params.destination} Tour`,
      Booking_Id: dealId,
      Customer_Name: params.customerName,
      Email: params.customerEmail || undefined,
      Destination: params.destination,
      No_of_Days: resolvedDays,
      No_of_Nights: resolvedNights,
      No_of_Guests: params.numberOfGuests || 2,
      No_of_Adults: params.adults || 2,
      Rooms_Count: params.roomsCount || 1,
      Sharing_Type: params.sharingType || 'Double Sharing',
      Room_Category: params.preferredRoomCategory || 'Deluxe Room',
      Hotel_Category: resolvedHotelCategory,
      Status: 'Pending',
      Itinerary_URL: cleanItineraryUrl,
      ...hotelPayload,
    };

    // Populate Vehicle Type, Lowest Vendor Name, and Vehicle Cost
    if (vehicleDetails.vehicleLookup) {
      opsPayload.Vehicle_Type = vehicleDetails.vehicleLookup;
    }
    if (vehicleDetails.vendorLookup) {
      opsPayload.Vendor_Name = vehicleDetails.vendorLookup;
    }
    if (vehicleDetails.vehicleCost !== null && vehicleDetails.vehicleCost !== undefined) {
      opsPayload.Vehicle_Cost = vehicleDetails.vehicleCost;
    }

    // Try linking Itinerary Lookup in Operations (Products module)
    const itinLookup = await findZohoItineraryLookup(accessToken, params.destination, params.itineraryId);
    if (itinLookup) {
      opsPayload.Itinerary = itinLookup;
    }

    // Map Kids_Age (Integer count of kids in Zoho CRM) and Child 1-5 details
    const kidsCount = params.kids !== undefined && params.kids !== null ? Number(params.kids) : kidsList.length;

    // IMPORTANT: 'Kids_Age' field in Zoho CRM Operations is of type INTEGER (expected_data_type: integer)
    opsPayload.Kids_Age = Number(kidsCount) || 0;

    for (let cIdx = 1; cIdx <= 5; cIdx++) {
      const child = kidsList[cIdx - 1];
      if (child && cIdx <= kidsCount) {
        if (child.age !== undefined && child.age !== null) {
          opsPayload[`Child_${cIdx}_Age`] = Number(child.age) || 0;
        }
        if (child.bedPreference) {
          opsPayload[`Child_${cIdx}_Bed_Preference`] = String(child.bedPreference);
        }
      } else {
        opsPayload[`Child_${cIdx}_Age`] = null;
        opsPayload[`Child_${cIdx}_Bed_Preference`] = null;
      }
    }

    if (formattedStartDate) opsPayload.Start_Date = formattedStartDate;
    if (formattedEndDate) opsPayload.End_Date = formattedEndDate;

    // Build activities subform
    const subformRows = await buildOperationsActivitiesSubform(
      accessToken,
      params.dayActivities,
      params.destination
    );

    if (subformRows.length > 0) {
      if (existingOpsId) {
        try {
          const existingRecRes = await fetch(
            getZohoApiUrl(`/crm/v3/Operations/${existingOpsId}?fields=Activities_and_Experiences_operations`),
            {
              headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
              cache: 'no-store',
            }
          );
          if (existingRecRes.ok) {
            const existingJson = await existingRecRes.json();
            const existingSubform = existingJson.data?.[0]?.Activities_and_Experiences_operations || [];

            const mergedRows: any[] = [];
            for (let i = 0; i < subformRows.length; i++) {
              if (existingSubform[i]?.id) {
                mergedRows.push({ ...subformRows[i], id: existingSubform[i].id });
              } else {
                mergedRows.push(subformRows[i]);
              }
            }
            for (let i = subformRows.length; i < existingSubform.length; i++) {
              if (existingSubform[i]?.id) {
                mergedRows.push({ id: existingSubform[i].id, _delete: null });
              }
            }
            opsPayload.Activities_and_Experiences_operations = mergedRows;
          } else {
            opsPayload.Activities_and_Experiences_operations = subformRows;
          }
        } catch {
          opsPayload.Activities_and_Experiences_operations = subformRows;
        }
      } else {
        opsPayload.Activities_and_Experiences_operations = subformRows;
      }
    }

    if (existingOpsId) {
      // Update existing record
      const updateUrl = getZohoApiUrl(`/crm/v3/Operations/${existingOpsId}`);
      const updateRes = await fetch(updateUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: [opsPayload] }),
      });
      if (updateRes.ok) {
        console.log(`[Zoho Operations Module] Successfully updated existing Operations record ${existingOpsId}`);
        return {
          operationsId: existingOpsId,
          vehicleDetails: vehicleDetailsResult,
          hotelBreakdowns: hotelBreakdownsResult
        };
      } else {
        const errText = await updateRes.text();
        console.warn('[Zoho Operations Module Update Warning]:', errText);
      }
    } else {
      // Create new record
      const createUrl = getZohoApiUrl('/crm/v3/Operations');
      const createRes = await fetch(createUrl, {
        method: 'POST',
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: [opsPayload] }),
      });
      if (createRes.ok) {
        const createJson = await createRes.json();
        const newOpsId = String(createJson.data?.[0]?.details?.id || '');
        console.log(`[Zoho Operations Module] Successfully created new Operations record ${newOpsId}`);
        return {
          operationsId: newOpsId,
          vehicleDetails: vehicleDetailsResult,
          hotelBreakdowns: hotelBreakdownsResult
        };
      } else {
        const errText = await createRes.text();
        console.error('[Zoho Operations Module Create Failed]:', errText);
      }
    }

    return {
      operationsId: existingOpsId,
      vehicleDetails: vehicleDetailsResult,
      hotelBreakdowns: hotelBreakdownsResult
    };
  } catch (err) {
    console.error('[Zoho Operations Module Exception]:', err);
    return {
      operationsId: '',
      vehicleDetails: vehicleDetailsResult,
      hotelBreakdowns: hotelBreakdownsResult
    };
  }
}

/**
 * Creates or updates a record in the custom 'Finance' module in Zoho CRM with client revenue details.
 * Hotel payable costs and Vehicle vendor costs are synced directly so Finance can process dispatches.
 */
async function syncFinanceRecord(
  accessToken: string,
  dealId: string,
  params: BookingPaymentSyncParams,
  syncMeta?: {
    vehicleDetails?: {
      vehicleLookup: { id: string } | null;
      vendorLookup: { id: string } | null;
      vehicleCost: number | null;
    };
    existingFinanceId?: string;
    hotelBreakdowns?: Array<{
      index: number;
      lookup: { id: string } | null;
      cost: number | null;
    }>;
    isSalesInitialSync?: boolean;
    isOperationsSync?: boolean;
  }
): Promise<string> {
  try {
    let existingFinId = (syncMeta?.existingFinanceId && /^\d{15,22}$/.test(String(syncMeta.existingFinanceId).trim()))
      ? String(syncMeta.existingFinanceId).trim()
      : '';

    // 1. Search for existing Finance record linked to this Booking_ID
    if (!existingFinId && dealId && dealId.trim()) {
      try {
        const searchCriteria = `(Booking_ID:equals:${encodeURIComponent(dealId.trim())})`;
        const searchUrl = getZohoApiUrl(`/crm/v3/Finance/search?criteria=${searchCriteria}`);
        const searchRes = await fetch(searchUrl, {
          headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
          cache: 'no-store',
        });
        if (searchRes.ok && searchRes.status !== 204) {
          const searchJson = await searchRes.json().catch(() => null);
          if (searchJson?.data && searchJson.data.length > 0 && searchJson.data[0].id) {
            existingFinId = String(searchJson.data[0].id);
          }
        }
      } catch (searchErr) {
        console.warn('[Zoho Finance Search Warning]:', searchErr);
      }
    }

    // 2. Search by Enquiry_ID (unique per trip/inquiry) — never fall back to Email/Name so repeat clients or test emails get a fresh Finance record
    if (!existingFinId && params.itineraryId && params.itineraryId.trim()) {
      try {
        const enqSearchUrl = getZohoApiUrl(`/crm/v3/Finance/search?criteria=(Enquiry_ID:equals:${encodeURIComponent(params.itineraryId.trim())})`);
        const enqRes = await fetch(enqSearchUrl, {
          headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
          cache: 'no-store',
        });
        if (enqRes.ok && enqRes.status !== 204) {
          const enqJson = await enqRes.json().catch(() => null);
          if (enqJson?.data && enqJson.data.length > 0 && enqJson.data[0].id) {
            existingFinId = String(enqJson.data[0].id);
          }
        }
      } catch (enqErr) {
        console.warn('[Zoho Finance Enquiry_ID Search Warning]:', enqErr);
      }
    }

    const paymentStatus = params.newBalanceDue <= 0 ? 'Full Paid' : 'Advance Paid';

    // BASE CLIENT REVENUE PAYLOAD (Client payments only)
    const formattedStartDate = parseToZohoDate(params.travelStartDate);
    const formattedEndDate = parseToZohoDate(params.travelEndDate);

    const finPayload: Record<string, any> = {
      Name: `${params.customerName} - ${params.destination} Tour`,
      Enquiry_ID: params.itineraryId || undefined,
      Booking_ID: String(dealId),
      Email: params.customerEmail || undefined,
      ...(formattedStartDate ? { Start_Date: formattedStartDate } : {}),
      ...(formattedEndDate ? { End_Date: formattedEndDate } : {}),
      Total_Receivable_Amount: params.totalQuotationAmount,
      Total_Amount_Received: params.newTotalPaid,
      Balance_Receivable: params.newBalanceDue,
      Payment_Status: paymentStatus,
      Status: 'Pending',
    };

    let totalB2BHotels = 0;
    const additionalHotelsSummary: string[] = [];
    let transportCost: number | null = null;

    // Strict requirement: When Sales confirms booking, ONLY client payments should show in Finance.
    // Hotel, transport, and experiences must remain BLANK until Operations confirms.
    if (syncMeta?.isSalesInitialSync) {
      console.log(`[Zoho Finance Module] Initial Sales Handover for ${params.customerName} - syncing ONLY client payment details, leaving hotels/transport/experiences blank.`);
    } else {
      const hotelsMap = await getZohoHotelsMap(accessToken);
      const roomsCount = Math.max(1, Number(params.roomsCount) || 1);

      // Populate Vehicle & Vendor in Finance - Strictly respect Operations transport cost
      let vehicleLookup = syncMeta?.vehicleDetails?.vehicleLookup || null;
      let vendorLookup = syncMeta?.vehicleDetails?.vendorLookup || null;
      transportCost = (syncMeta?.vehicleDetails?.vehicleCost !== undefined && syncMeta?.vehicleDetails?.vehicleCost !== null)
        ? Number(syncMeta.vehicleDetails.vehicleCost)
        : (params.transportCost !== undefined && params.transportCost !== null ? Number(params.transportCost) : null);

      if (!vehicleLookup && params.vehicleType) {
        try {
          const vRes = await resolveVehicleAndLowestVendor(
            accessToken,
            params.vehicleType,
            params.destination,
            params.numberOfGuests || 2,
            params.noOfDays || 5
          );
          if (vRes.vehicleLookup) vehicleLookup = vRes.vehicleLookup;
          if (!vendorLookup && vRes.vendorLookup) vendorLookup = vRes.vendorLookup;
          // ONLY use fallback if transportCost was not provided at all
          if (transportCost === null) {
            transportCost = vRes.vehicleCost;
          }
        } catch (vehErr) {
          console.warn('[Finance Vehicle Resolve Warning]:', vehErr);
        }
      }

      if (vehicleLookup) finPayload.Vehicle_Name = vehicleLookup;
      if (vendorLookup) finPayload.Vendor_Name = vendorLookup;
      if (transportCost !== null && transportCost !== undefined) {
        finPayload.Total_Transport_Cost = transportCost;
        finPayload.Transport_Balance_Payable = transportCost;
      }
      finPayload.Transport_Paid = false;
      finPayload.All_Hotel_Paid = false;
      finPayload.Transport_Amount_Paid = 0;
      finPayload.Full_Paid_1st = false;
      finPayload.Full_Paid_2nd = false;
      finPayload.Full_Paid_3rd = false;
      finPayload.Full_Paid_4th = false;
      finPayload.Full_Paid_5th = false;
      finPayload.Full_Paid_6th = false;

      // Populate Hotels & Costs in Finance (Hotels 1 to 6) and aggregate full hotel B2B costs
      const hotelList = Array.isArray(params.hotels) ? params.hotels : [];

      for (let i = 0; i < hotelList.length; i++) {
        const hParam = hotelList[i];
        const hIndex = i + 1;
        const hBreakdown = syncMeta?.hotelBreakdowns?.find(h => h.index === hIndex);
        let cost = hBreakdown?.cost ?? null;
        if ((cost === null || cost === 0) && hParam) {
          const nights = Number(hParam.nights) || 1;
          const b2bTotal = Number((hParam as any).b2bTotalCost || 0);
          const b2bPerNight = Number((hParam as any).b2bCostPerNight || (hParam as any).basePrice || 0);
          if (b2bTotal > 0) {
            cost = b2bTotal;
          } else if (b2bPerNight > 0) {
            cost = Math.round(b2bPerNight * nights * roomsCount);
          }
        }

        if (cost !== null && cost > 0) {
          totalB2BHotels += cost;
        }

        if (hIndex <= 6) {
          let lookup = hBreakdown?.lookup || null;
          if (!lookup || (lookup.id && !/^\d{15,22}$/.test(String(lookup.id)))) {
            lookup = await resolveOrCreateHotelLookup(accessToken, hParam || hBreakdown, hotelsMap);
          }

          const nameField = hIndex === 1 ? 'Hotel_Name' : `Hotel_${hIndex}_Name`;
          const costField = hIndex === 1 ? 'Total_Hotel_Cost' : `Total_Hotel_${hIndex}_Cost`;

          if (lookup) finPayload[nameField] = lookup;
          if (cost !== null && cost !== undefined) finPayload[costField] = cost;
        } else {
          // Hotels 7 and beyond
          const hotelName = hParam?.hotelName || (hParam as any)?.name || `Hotel ${hIndex}`;
          const city = hParam?.city || 'N/A';
          const nights = hParam?.nights || 1;
          const costStr = cost !== null ? `₹${cost.toLocaleString('en-IN')}` : 'To be confirmed';
          additionalHotelsSummary.push(`• Hotel ${hIndex}: ${hotelName} (${city}) - ${nights} Nights | B2B Cost: ${costStr}`);
        }
      }

      // Populate Experiences Breakdown (Company Paid vs Vendor Paid)
      let expTotalCost = params.experiencesTotalCost;
      let expListWithCost = params.experiencesListWithCost;
      let vendorExtraCost = params.extraAmountPaidByTransportVendor;
      let vendorExtraDetails = params.extraAmountDetails;

      if (expTotalCost === undefined || vendorExtraCost === undefined) {
        let wanderphiliaTotal = 0;
        const wanderphiliaList: string[] = [];
        let vendorTotal = 0;
        const vendorList: string[] = [];
        const pax = params.numberOfGuests || params.adults || 2;

        (params.dayActivities || []).forEach((day: any) => {
          (day.experiences || []).forEach((exp: any) => {
            const expName = typeof exp === 'string' ? exp : (exp.name || exp.title || '');
            if (!expName || !expName.trim()) return;

            const cost = typeof exp === 'object' && exp.cost !== undefined && exp.cost !== null
              ? Number(exp.cost) || 0
              : (typeof exp === 'object' && exp.ppCost !== undefined ? Number(exp.ppCost) * pax : 0);

            const paidBy = (typeof exp === 'object' && exp.paidBy) ? exp.paidBy : 'wanderphilia';

            // Only include in costed lists if cost > 0
            if (cost > 0) {
              const formattedLine = `${expName.trim()} (₹${cost.toLocaleString('en-IN')})`;
              if (paidBy === 'vendor') {
                vendorTotal += cost;
                vendorList.push(formattedLine);
              } else {
                wanderphiliaTotal += cost;
                wanderphiliaList.push(formattedLine);
              }
            }
          });
        });

        if (expTotalCost === undefined) expTotalCost = wanderphiliaTotal;
        if (expListWithCost === undefined) expListWithCost = wanderphiliaList.join('\n');
        if (vendorExtraCost === undefined) vendorExtraCost = vendorTotal;
        if (vendorExtraDetails === undefined) vendorExtraDetails = vendorList.join('\n');
      }

      finPayload.Experiences_Total_Cost = Number(expTotalCost) || 0;
      finPayload.Experiences_List_with_Cost = expListWithCost || '';
      finPayload.Extra_amount_paid_by_transport_vendor = Number(vendorExtraCost) || 0;
      finPayload.Extra_Amount_Details = vendorExtraDetails || '';
      finPayload.Experience_Cost_Total = Number(expTotalCost) || 0;

      // Build activities subform for Finance
      const rawSubformRows = await buildOperationsActivitiesSubform(
        accessToken,
        params.dayActivities,
        params.destination
      );

      const financeSubformRows = rawSubformRows.map((r) => {
        const row: Record<string, any> = {
          Days: r.Days,
          City: r.City,
          Guided_Tour: Boolean(r.Guided_Tour),
        };
        if (r.City_2) row.City_2 = r.City_2;
        if (r.En_route_Experiences || r.En_Route_Experiences) {
          row.En_route_Experiences = r.En_route_Experiences || r.En_Route_Experiences;
        }
        if (r.Experience_1) row.Experience_1 = r.Experience_1;
        if (r.Experience_2) row.Experience_2 = r.Experience_2;
        if (r.Experience_3) row.Experience_3 = r.Experience_3;
        if (r.Experience_4) row.Experience_4 = r.Experience_4;
        return row;
      });

      if (financeSubformRows.length > 0) {
        if (existingFinId) {
          try {
            const existingFinRes = await fetch(
              getZohoApiUrl(`/crm/v3/Finance/${existingFinId}?fields=Activities_and_experiences_cost_By_guide`),
              {
                headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
                cache: 'no-store',
              }
            );
            if (existingFinRes.ok) {
              const existingJson = await existingFinRes.json();
              const existingSubform = existingJson.data?.[0]?.Activities_and_experiences_cost_By_guide || [];

              const mergedRows: any[] = [];
              for (let i = 0; i < financeSubformRows.length; i++) {
                if (existingSubform[i]?.id) {
                  mergedRows.push({ ...financeSubformRows[i], id: existingSubform[i].id });
                } else {
                  mergedRows.push(financeSubformRows[i]);
                }
              }
              for (let i = financeSubformRows.length; i < existingSubform.length; i++) {
                if (existingSubform[i]?.id) {
                  mergedRows.push({ id: existingSubform[i].id, _delete: null });
                }
              }
              finPayload.Activities_and_experiences_cost_By_guide = mergedRows;
            } else {
              finPayload.Activities_and_experiences_cost_By_guide = financeSubformRows;
            }
          } catch {
            finPayload.Activities_and_experiences_cost_By_guide = financeSubformRows;
          }
        } else {
          finPayload.Activities_and_experiences_cost_By_guide = financeSubformRows;
        }
      }
    }

    let finalFinId = existingFinId;
    if (existingFinId) {
      // Update existing record (e.g. multi-stage installment / balance payments)
      const updateUrl = getZohoApiUrl(`/crm/v3/Finance/${existingFinId}`);
      const updateRes = await fetch(updateUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: [finPayload] }),
      });
      if (updateRes.ok) {
        console.log(`[Zoho Finance Module] Successfully updated existing Finance record ${existingFinId}`);
        finalFinId = existingFinId;
      } else {
        const errText = await updateRes.text();
        console.warn('[Zoho Finance Module Update Warning]:', errText);
      }
    } else {
      // Create new record
      const createUrl = getZohoApiUrl('/crm/v3/Finance');
      const createRes = await fetch(createUrl, {
        method: 'POST',
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: [finPayload] }),
      });
      if (createRes.ok) {
        const createJson = await createRes.json();
        const newFinId = String(createJson.data?.[0]?.details?.id || '');
        console.log(`[Zoho Finance Module] Successfully created new Finance record ${newFinId}`);
        finalFinId = newFinId;
      } else {
        const errText = await createRes.text();
        console.error('[Zoho Finance Module Create Failed]:', errText);
      }
    }

    // Attach Financial Breakdown & Profit Margin Note to Finance Record (only when confirmed by Operations)
    if (finalFinId && !syncMeta?.isSalesInitialSync) {
      try {
        const quotedRevenue = Number(params.totalQuotationAmount || 0);
        const totalB2BTransport = Number(transportCost || 0);
        const totalB2BCost = totalB2BHotels + totalB2BTransport;
        const grossProfit = quotedRevenue - totalB2BCost;
        const grossMarginPct = quotedRevenue > 0 ? Math.round((grossProfit / quotedRevenue) * 100) : 0;

        const noteLines: string[] = [
          `[FINANCIAL BREAKDOWN & PROFIT MARGIN]`,
          `• Quoted Client Revenue: ₹${quotedRevenue.toLocaleString('en-IN')}`,
          `• Total B2B Hotel Cost: ₹${totalB2BHotels.toLocaleString('en-IN')}`,
          `• Total B2B Transport Cost: ₹${totalB2BTransport.toLocaleString('en-IN')}`,
          `• Net B2B Payable Cost: ₹${totalB2BCost.toLocaleString('en-IN')}`,
          `• Gross Margin Profit: ₹${grossProfit.toLocaleString('en-IN')} (${grossMarginPct}%)`,
          `• Advance Received: ₹${Number(params.newTotalPaid || 0).toLocaleString('en-IN')}`,
          `• Balance Receivable: ₹${Number(params.newBalanceDue || 0).toLocaleString('en-IN')}`
        ];

        if (params.paymentProofUrl) {
          noteLines.push(`• Payment Proof Receipt: ${params.paymentProofUrl}`);
        }

        if (additionalHotelsSummary.length > 0) {
          noteLines.push(``, `[ADDITIONAL HOTELS (7+) DETAILS]:`, ...additionalHotelsSummary);
        }

        const noteContent = noteLines.join('\n');
        const noteUrl = getZohoApiUrl('/crm/v3/Notes');
        await fetch(noteUrl, {
          method: 'POST',
          headers: {
            Authorization: `Zoho-oauthtoken ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            data: [
              {
                Note_Title: 'Financial Breakdown & Vendor Payables',
                Note_Content: noteContent,
                Parent_Id: finalFinId,
                $se_module: 'Finance',
              },
            ],
          }),
        });
        console.log(`[Zoho Finance Note] Successfully added financial breakdown note to Finance record ${finalFinId}`);
      } catch (noteErr) {
        console.warn('[Zoho Finance Note Creation Warning]:', noteErr);
      }
    }

    return finalFinId;
  } catch (err) {
    console.error('[Zoho Finance Module Exception]:', err);
    return '';
  }
}

/**
 * Creates a formatted briefing description for Operations
 */
function buildBriefingDescription(params: BookingPaymentSyncParams): string {
  const hotelList = (params.hotels || [])
    .filter(h => h && h.hotelName)
    .map((h, i) => `${i + 1}. [${h.city || 'City'}] ${h.hotelName} (${h.roomCategory || h.category || 'Standard'}, ${h.nights || 1} Night(s), Dates: ${h.stayDates || 'TBA'})`)
    .join('\n');

  return `=== OPERATIONS BOOKING BRIEFING ===
Customer Name: ${params.customerName}
Phone / Mobile: ${params.customerMobile || 'N/A'}
Email: ${params.customerEmail || 'N/A'}
Destination: ${params.destination}
Travel Dates: ${params.travelStartDate || 'TBA'} to ${params.travelEndDate || 'TBA'} (${params.duration || ''})
Guests: ${params.numberOfGuests || 2} Pax (${params.adults || 2} Adults, ${params.kids || 0} Kids)
Rooms to Book: ${params.roomsCount || 1} Room(s) (${params.sharingType || 'Double Sharing'})
Room Category: ${params.preferredRoomCategory || 'Deluxe Room'}
Meal Plan: ${params.mealPlan || 'Breakfast & Dinner (MAP)'}
Vehicle: ${params.vehicleType || 'Dedicated Private Cab'}
Winning Itinerary Link: ${params.itineraryUrl}

--- HOTEL BOOKING CHECKLIST ---
${hotelList || 'No hotels specified.'}

--- FINANCIAL STATUS ---
Total Quotation: INR ${params.totalQuotationAmount.toLocaleString('en-IN')}
Total Paid: INR ${params.newTotalPaid.toLocaleString('en-IN')}
Balance Due: INR ${params.newBalanceDue.toLocaleString('en-IN')}
Invoice Number: ${params.invoiceNumber}
Last Razorpay ID: ${params.paymentId}

SLA: All hotel and cab arrangements must be confirmed within 48 hours of payment.`;
}

/**
 * Master Function: Handles Lead Conversion or Deal Update + Operations Task Creation
 */
export async function syncBookingAndTaskOnPayment(
  params: BookingPaymentSyncParams
): Promise<BookingSyncResult> {
  const result: BookingSyncResult = { success: false };

  try {
    const accessToken = await getZohoAccessToken();
    const hotelsMap = await getZohoHotelsMap(accessToken);
    const formattedStartDate = parseToZohoDate(params.travelStartDate);
    const formattedEndDate = parseToZohoDate(params.travelEndDate);

    // Closing date default to travel end date or 30 days from now
    const closingDate = formattedEndDate || (() => {
      const d = new Date();
      d.setDate(d.getDate() + 30);
      return d.toISOString().split('T')[0];
    })();

    const dealStage = params.newBalanceDue <= 0 ? 'Payment completed' : 'Payment Pending';
    const paymentStatus = params.newBalanceDue <= 0 ? 'Fully Paid' : 'Advance Paid';

    // Ensure URL is a valid public URL with https:// protocol (Zoho CRM URL validator rejects localhost and relative paths)
    let cleanItineraryUrl = '';
    const rawItinUrl = String(params.itineraryUrl || '').trim();
    if (rawItinUrl.startsWith('http://') || rawItinUrl.startsWith('https://')) {
      cleanItineraryUrl = rawItinUrl.replace(/https?:\/\/localhost(:\d+)?/i, 'https://wanderphilia.com');
    } else if (rawItinUrl && rawItinUrl.startsWith('/')) {
      cleanItineraryUrl = `https://wanderphilia.com${rawItinUrl}`;
    } else if (rawItinUrl) {
      cleanItineraryUrl = `https://wanderphilia.com/itinerary/${rawItinUrl}`;
    } else if (params.itineraryId) {
      cleanItineraryUrl = `https://wanderphilia.com/itinerary/${encodeURIComponent(params.itineraryId.trim())}`;
    }

    // 1. Check if Deal/Booking already exists (Multi-stage payment / idempotent check)
    let existingDeal: any = null;
    if (params.existingDealId && /^\d+$/.test(String(params.existingDealId).trim())) {
      existingDeal = { id: String(params.existingDealId).trim() };
    } else {
      existingDeal = await findExistingDeal(params.itineraryId, cleanItineraryUrl);
    }

    let dealId = '';
    let dealName = '';
    let isNewDeal = false;
    let leadConverted = false;

    if (existingDeal && existingDeal.id) {
      // --- A. UPDATE EXISTING DEAL ---
      dealId = String(existingDeal.id);
      dealName = existingDeal.Deal_Name || `${params.customerName} - ${params.destination} Tour`;
      isNewDeal = false;

      console.log(`[Zoho Auto-Booking] Found existing Deal ${dealId}. Updating financial details...`);

      const updateDealPayload = {
        Adv_Amount: params.newTotalPaid,
        Pending_Balance_Amount: params.newBalanceDue,
        Stage: dealStage,
        Payment_Status: paymentStatus,
        Payment_Gateway_Details: `Latest Payment ID: ${params.paymentId} (${params.paymentType}: INR ${params.paidAmount}) on ${new Date().toLocaleString('en-IN')}`,
        Itinerary_URL: cleanItineraryUrl,
      };

      const updateUrl = getZohoApiUrl(`/crm/v3/Deals/${dealId}`);
      await fetch(updateUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Zoho-oauthtoken ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: [updateDealPayload] }),
      });
    } else {
      // --- B. CREATE NEW DEAL (Try Native Lead Convert First) ---
      isNewDeal = true;
      dealName = `${params.customerName} - ${params.destination} Tour`;

      const safeStartDate = formattedStartDate || new Date().toISOString().split('T')[0];
      const safeEndDate = formattedEndDate || closingDate;

      const dealData: Record<string, any> = {
        Deal_Name: dealName,
        Pipeline: 'Wanderphilia Pipeline',
        Closing_Date: safeEndDate,
        Start_Date: safeStartDate,
        End_Date: safeEndDate,
        Stage: dealStage,
        Amount: params.totalQuotationAmount,
        Cost: params.totalQuotationAmount,
        Adv_Amount: params.newTotalPaid,
        Pending_Balance_Amount: params.newBalanceDue,
        Payment_Status: paymentStatus,
        Payment_Mode: 'Online / Razorpay',
        Payment_Gateway_Details: `Payment ID: ${params.paymentId} (${params.paymentType}: INR ${params.paidAmount})`,
        Itinerary_Unique_ID: params.itineraryId,
        Destination: params.destination,
        Destinations: params.destination,
        Departure_City: params.departureCity || '',
        Number_of_Guests: params.numberOfGuests || 2,
        Number_of_Adults: params.adults || 2,
        No_of_Kids: params.kids !== undefined && params.kids !== null ? String(params.kids) : '0',
        Rooms_Count: params.roomsCount || 1,
        Sharing_Type: params.sharingType || 'Double Sharing',
        Preferred_Room_Category: params.preferredRoomCategory || 'Deluxe Room',
        Mobile: params.customerMobile || '',
        Phone: params.customerMobile || '',
        Country_Code: '+91',
        Description: buildBriefingDescription(params),
        ...buildDealHotelPayload(params.hotels, hotelsMap),
      };

      if (cleanItineraryUrl && /^https?:\/\/.+/i.test(cleanItineraryUrl)) {
        dealData.Itinerary_URL = cleanItineraryUrl;
      }

      // Helper to extract Deal ID from Zoho Convert API response
      const extractDealIdFromConvert = (json: any): string | null => {
        const dObj = json?.data?.[0]?.details?.Deals || json?.data?.[0]?.Deals || json?.details?.Deals;
        if (dObj) {
          if (typeof dObj === 'object' && dObj.id) return String(dObj.id);
          if (typeof dObj === 'string' && /^\d+$/.test(dObj)) return dObj;
        }
        const fallback = json?.data?.[0]?.deal_id || json?.data?.[0]?.Deal_Id || json?.data?.[0]?.details?.id || json?.details?.id;
        if (fallback && /^\d+$/.test(String(fallback))) return String(fallback);
        return null;
      };

      // Try Converting Lead if zohoLeadId is available
      if (params.zohoLeadId && /^\d+$/.test(String(params.zohoLeadId).trim())) {
        try {
          const cleanLeadId = String(params.zohoLeadId).trim();
          const convertUrl = getZohoApiUrl(`/crm/v3/Leads/${cleanLeadId}/actions/convert`);

          // Minimal, layout-compliant Deal fields for native Zoho Lead Conversion
          const convertDealData: Record<string, any> = {
            Deal_Name: dealName,
            Pipeline: 'Wanderphilia Pipeline',
            Closing_Date: safeEndDate,
            Start_Date: safeStartDate,
            Stage: dealStage,
            Amount: params.totalQuotationAmount,
          };

          let convertPayload: Record<string, any> = {
            overwrite: true,
            notify_lead_owner: true,
            notify_new_entity_owner: true,
            Deals: convertDealData,
          };

          let convertRes = await fetch(convertUrl, {
            method: 'POST',
            headers: {
              Authorization: `Zoho-oauthtoken ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ data: [convertPayload] }),
          });

          let convertJson = await convertRes.json().catch(() => null);

          // Handle if Contact or Account already exists (Zoho DUPLICATE_DATA error)
          const isDuplicate =
            !convertRes.ok &&
            (convertJson?.code === 'DUPLICATE_DATA' ||
              convertJson?.data?.[0]?.code === 'DUPLICATE_DATA');

          const duplicateRecordId =
            convertJson?.details?.duplicate_record?.id ||
            convertJson?.data?.[0]?.details?.duplicate_record?.id;

          const duplicateModule =
            convertJson?.details?.duplicate_record?.module?.api_name ||
            convertJson?.data?.[0]?.details?.duplicate_record?.module?.api_name;

          if (isDuplicate && duplicateRecordId) {
            const existingId = String(duplicateRecordId);
            console.log(`[Zoho Auto-Booking] Linking existing ${duplicateModule || 'Contact'} ${existingId} for Lead conversion...`);
            if (duplicateModule === 'Accounts') {
              convertPayload.Accounts = { id: existingId };
            } else {
              convertPayload.Contacts = { id: existingId };
            }

            convertRes = await fetch(convertUrl, {
              method: 'POST',
              headers: {
                Authorization: `Zoho-oauthtoken ${accessToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ data: [convertPayload] }),
            });
            convertJson = await convertRes.json().catch(() => null);
          }

          const convertedId = extractDealIdFromConvert(convertJson);

          if (convertedId) {
            dealId = convertedId;
            leadConverted = true;
            console.log(`[Zoho Auto-Booking] Successfully converted Lead ${cleanLeadId} into Deal ${dealId}`);

            // Enrich the newly converted Deal with complete package info, hotels, vehicles, briefing notes
            try {
              const updateDealUrl = getZohoApiUrl(`/crm/v3/Deals/${dealId}`);
              await fetch(updateDealUrl, {
                method: 'PUT',
                headers: {
                  Authorization: `Zoho-oauthtoken ${accessToken}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ data: [dealData] }),
              });
              console.log(`[Zoho Auto-Booking] Successfully enriched converted Deal ${dealId} with all details.`);
            } catch (enrichErr) {
              console.warn('[Zoho Auto-Booking] Deal enrichment warning:', enrichErr);
            }
          } else {
            console.warn('[Zoho Lead Convert Fallback]: Checking if Lead was already converted...', convertJson);
            try {
              const leadCheckRes = await fetch(getZohoApiUrl(`/crm/v3/Leads/${cleanLeadId}`), {
                headers: { Authorization: `Zoho-oauthtoken ${accessToken}` },
                cache: 'no-store',
              });
              if (leadCheckRes.status === 204) {
                // HTTP 204 in Zoho CRM means Lead record is already converted
                leadConverted = true;
                console.log(`[Zoho Auto-Booking] Lead ${cleanLeadId} was confirmed already converted (204).`);
              } else if (leadCheckRes.ok) {
                const leadCheck = await leadCheckRes.json().catch(() => null);
                const convDeal = leadCheck?.data?.[0]?.Converted_Deal;
                if (convDeal?.id) {
                  dealId = String(convDeal.id);
                  leadConverted = true;
                  console.log(`[Zoho Auto-Booking] Lead ${cleanLeadId} already has Converted Deal ${dealId}`);
                }
              }
            } catch (leadCheckErr) {
              console.warn('[Zoho Lead Check Exception]:', leadCheckErr);
            }
          }
        } catch (convertErr) {
          console.warn('[Zoho Lead Convert Exception]:', convertErr);
        }
      }

      // Prevent duplicate deal creation: Check if a deal was already created for this payment or itinerary
      if (!dealId) {
        const existingByPayment = await findExistingDeal(params.itineraryId, cleanItineraryUrl);
        if (existingByPayment && existingByPayment.id) {
          dealId = String(existingByPayment.id);
          console.log(`[Zoho Auto-Booking] Found existing Deal ${dealId} by itinerary match before direct creation.`);
        }
      }

      // If Lead Conversion didn't produce dealId and no existing deal was found, create Deal directly
      if (!dealId) {
        const createDealUrl = getZohoApiUrl('/crm/v3/Deals');
        const dealRes = await fetch(createDealUrl, {
          method: 'POST',
          headers: {
            Authorization: `Zoho-oauthtoken ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ data: [dealData] }),
        });

        if (dealRes.ok) {
          const dealJson = await dealRes.json();
          if (dealJson.data && dealJson.data[0] && dealJson.data[0].details?.id) {
            dealId = String(dealJson.data[0].details.id);
            console.log(`[Zoho Auto-Booking] Created new Deal ${dealId}`);
          }
        } else {
          const errText = await dealRes.text();
          console.error('[Zoho Direct Deal Creation Failed]:', errText);
        }
      }
    }

    result.dealId = dealId;
    result.dealName = dealName;
    result.isNewDeal = isNewDeal;
    result.leadConverted = leadConverted;

    // 2. CREATE OPERATIONS TASK (Linked to this Deal)
    let taskId = '';
    if (dealId) {
      try {
        const dueDate = getTwoDaysDueDate();

        const taskData: Record<string, any> = {
          Subject: `Operations: Book Hotel & Transport for ${params.customerName} - ${params.destination}`,
          What_Id: dealId,
          $se_module: 'Deals',
          Booking_Id: dealId,
          Booking_Name: dealName,
          Customer_Name: params.customerName,
          Priority: 'High',
          Status: 'Not Started',
          Due_Date: dueDate,
          Destinations: params.destination,
          Rooms_Count: params.roomsCount || 1,
          Sharing_Type: params.sharingType || 'Double Sharing',
          Preferred_Room_Category: params.preferredRoomCategory || 'Deluxe Room',
          Vehicle_Type: params.vehicleType || 'Dedicated Private Cab',
          Itinerary_URL: cleanItineraryUrl,
          Itinerary_Unique_ID: params.itineraryId,
          Hotel_Booked: false,
          Transport_Arranged: false,
          Total_Amount: params.totalQuotationAmount,
          Advance_Amount_Paid: params.newTotalPaid,
          Balance_Pending_Amount: params.newBalanceDue,
          Mobile: params.customerMobile || '',
          Phone: params.customerMobile || '',
          Description: buildBriefingDescription(params),
          ...buildTaskHotelPayload(params.hotels, hotelsMap),
        };

        if (formattedStartDate) taskData.Travel_Start_Date = formattedStartDate;
        if (formattedEndDate) taskData.Travel_End_Date = formattedEndDate;

        const createTaskUrl = getZohoApiUrl('/crm/v3/Tasks');
        const taskRes = await fetch(createTaskUrl, {
          method: 'POST',
          headers: {
            Authorization: `Zoho-oauthtoken ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ data: [taskData] }),
        });

        if (taskRes.ok) {
          const taskJson = await taskRes.json();
          if (taskJson.data && taskJson.data[0] && taskJson.data[0].details?.id) {
            taskId = String(taskJson.data[0].details.id);
            console.log(`[Zoho Auto-Booking] Created Operations Task ${taskId} linked to Deal ${dealId}`);
          }
        } else {
          const errText = await taskRes.text();
          console.warn('[Zoho Auto-Booking Task Warning]:', errText);
        }
      } catch (taskErr) {
        console.error('[Zoho Auto-Booking Task Error]:', taskErr);
      }
    }

    result.taskId = taskId;

    // 2.5 CREATE OR UPDATE RECORD IN ZOHO 'OPERATIONS' CUSTOM MODULE
    let operationsId = '';
    let opsSyncResult: SyncOperationsResult | null = null;
    if (dealId) {
      opsSyncResult = await syncOperationsRecord(
        accessToken,
        dealId,
        params,
        cleanItineraryUrl,
        formattedStartDate,
        formattedEndDate
      );
      operationsId = opsSyncResult.operationsId;
    }
    result.operationsId = operationsId;

    // 2.6 CREATE OR UPDATE RECORD IN ZOHO 'FINANCE' CUSTOM MODULE (Client Revenue Details)
    let financeId = '';
    if (dealId && !params.skipFinanceSync) {
      financeId = await syncFinanceRecord(
        accessToken,
        dealId,
        params,
        {
          vehicleDetails: opsSyncResult?.vehicleDetails,
          hotelBreakdowns: opsSyncResult?.hotelBreakdowns,
          isSalesInitialSync: Boolean(params.isSalesInitialSync),
        }
      );
    }
    result.financeId = financeId;
    result.success = Boolean(dealId);

    // 3. SEND INSTANT EMAIL ALERT TO BHAVIN
    try {
      const adminHtml = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f8fafc; padding: 20px; }
    .card { max-width: 620px; margin: 0 auto; background: white; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
    .header { background: #6E1E14; color: white; padding: 24px; }
    .content { padding: 24px; font-size: 14px; color: #1e293b; }
    .badge { display: inline-block; background: #22c55e; color: white; padding: 4px 12px; border-radius: 20px; font-weight: bold; font-size: 12px; }
    .field { margin-bottom: 10px; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; display: flex; justify-content: space-between; }
    .label { color: #64748b; font-weight: bold; font-size: 12.5px; }
    .value { font-weight: bold; text-align: right; }
    .btn { display: inline-block; background: #ea580c; color: white; text-decoration: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; font-size: 13px; margin-top: 15px; }
    .alert-box { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; padding: 12px; border-radius: 8px; margin: 15px 0; font-size: 13px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <span class="badge">ZOHO AUTOMATION LIVE</span>
      <h2 style="margin: 8px 0 0 0; font-size: 20px;">🎉 Booking &amp; Operations Task Created!</h2>
      <p style="margin: 4px 0 0 0; font-size: 12px; opacity: 0.9;">Payment successfully received via Itinerary link</p>
    </div>
    <div class="content">
      <div class="alert-box">
        <strong>⚡ Operations 48-Hour SLA Active:</strong> Due Date set to <strong>${getTwoDaysDueDate()}</strong>. Hotels &amp; cab must be secured within 2 days!
      </div>

      <div class="field">
        <span class="label">Customer Name:</span>
        <span class="value">${params.customerName}</span>
      </div>
      <div class="field">
        <span class="label">Destination:</span>
        <span class="value">${params.destination}</span>
      </div>
      <div class="field">
        <span class="label">Travel Dates:</span>
        <span class="value">${params.travelStartDate || 'TBA'} to ${params.travelEndDate || 'TBA'}</span>
      </div>
      <div class="field">
        <span class="label">Amount Paid:</span>
        <span class="value" style="color: #16a34a; font-size: 15px;">₹${params.paidAmount.toLocaleString('en-IN')} (${params.paymentType})</span>
      </div>
      <div class="field">
        <span class="label">Total Paid to Date:</span>
        <span class="value">₹${params.newTotalPaid.toLocaleString('en-IN')} / ₹${params.totalQuotationAmount.toLocaleString('en-IN')}</span>
      </div>
      <div class="field">
        <span class="label">Remaining Balance:</span>
        <span class="value" style="color: #6E1E14;">₹${params.newBalanceDue.toLocaleString('en-IN')}</span>
      </div>
      <div class="field">
        <span class="label">Zoho Booking (Deal) ID:</span>
        <span class="value">${dealId || 'Created'}</span>
      </div>
      <div class="field">
        <span class="label">Zoho Operations Task ID:</span>
        <span class="value">${taskId || 'Created'}</span>
      </div>

      <p style="margin-top: 20px; font-weight: bold; margin-bottom: 5px;">Final Winning Itinerary Link:</p>
      <a href="${params.itineraryUrl}" target="_blank" class="btn">View Customer Itinerary</a>
    </div>
  </div>
</body>
</html>
      `;

      await sendEmail({
        to: ADMIN_NOTIFICATION_EMAIL,
        subject: `⚡ [Zoho Auto-Booking] ${params.customerName} - ₹${params.paidAmount.toLocaleString('en-IN')} (${params.destination})`,
        html: adminHtml,
      });
    } catch (emailErr) {
      console.warn('[Zoho Auto-Booking Email Warning]:', emailErr);
    }

    return result;
  } catch (error: any) {
    console.error('[Zoho Auto-Booking Master Exception]:', error);
    result.error = error.message || String(error);
    return result;
  }
}

/**
 * Pushes final Operations booking confirmation directly to Zoho CRM Finance module
 */
export async function pushOperationsToZohoFinance(
  booking: any
): Promise<{ success: boolean; financeId?: string; error?: string }> {
  try {
    const accessToken = await getZohoAccessToken();
    const dealId = booking.bookingId || '';
    const hotelsMap = await getZohoHotelsMap(accessToken);

    // Map hotel breakdowns with proper Zoho CRM hotel lookups (or auto-create custom hotel in Zoho CRM Hotel module)
    const hotelBreakdowns: Array<{ index: number; lookup: { id: string } | null; cost: number | null }> = [];
    for (let i = 0; i < (booking.hotels || []).length; i++) {
      const h = booking.hotels[i];
      const lookup = await resolveOrCreateHotelLookup(accessToken, h, hotelsMap);
      hotelBreakdowns.push({
        index: i + 1,
        lookup: lookup || null,
        cost: Number(h.b2bTotalCost) || 0,
      });
    }

    // Transport cost strictly from what was entered/set in Operations
    const vehicleCost = Number(booking.transport?.b2bTotalCost) || 0;

    let vehicleLookup = (booking.transport?.vehicleId && /^\d+$/.test(String(booking.transport.vehicleId)))
      ? { id: String(booking.transport.vehicleId) }
      : null;

    if (!vehicleLookup && booking.transport?.vehicleType) {
      try {
        const vRes = await resolveVehicleAndLowestVendor(
          accessToken,
          booking.transport.vehicleType,
          booking.destination,
          booking.numberOfGuests || 2,
          booking.noOfDays || 5
        );
        if (vRes.vehicleLookup) vehicleLookup = vRes.vehicleLookup;
      } catch (vErr) {
        console.warn('[Finance vehicle resolve warn]:', vErr);
      }
    }

    let vendorLookup: { id: string } | null = (booking.transport?.vendorId && /^\d+$/.test(String(booking.transport.vendorId)))
      ? { id: String(booking.transport.vendorId) }
      : null;

    if (!vendorLookup && booking.transport?.vendorName && String(booking.transport.vendorName).trim()) {
      const targetVendorName = String(booking.transport.vendorName).trim();
      try {
        const vSearchRes = await fetch(
          getZohoApiUrl(`/crm/v3/Vendors/search?criteria=(Vendor_Name:equals:${encodeURIComponent(targetVendorName)})`),
          { headers: { Authorization: `Zoho-oauthtoken ${accessToken}` }, cache: 'no-store' }
        );
        if (vSearchRes.ok && vSearchRes.status !== 204) {
          const vJson = await vSearchRes.json();
          if (vJson?.data?.[0]?.id) {
            vendorLookup = { id: String(vJson.data[0].id) };
          }
        }
        if (!vendorLookup) {
          const vCreateRes = await fetch(getZohoApiUrl('/crm/v3/Vendors'), {
            method: 'POST',
            headers: { Authorization: `Zoho-oauthtoken ${accessToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ data: [{ Vendor_Name: targetVendorName }] }),
          });
          if (vCreateRes.ok) {
            const cJson = await vCreateRes.json();
            const newVId = cJson?.data?.[0]?.details?.id;
            if (newVId) vendorLookup = { id: String(newVId) };
          }
        }
      } catch (venErr) {
        console.warn('[Finance vendor resolve/create warn]:', venErr);
      }
    }

    const vehicleDetails = {
      vehicleLookup,
      vendorLookup,
      vehicleCost,
    };

    const finId = await syncFinanceRecord(
      accessToken,
      dealId,
      {
        itineraryId: booking.inquiryId,
        itineraryUrl: booking.itineraryUrl,
        paymentId: booking.utrNumber || `BANK-${Date.now()}`,
        orderId: `ORD-${booking.inquiryId}`,
        paymentType: booking.paymentMode || 'bank_transfer',
        paidAmount: booking.advanceAmountPaid,
        newTotalPaid: booking.advanceAmountPaid,
        newBalanceDue: booking.balancePendingAmount,
        totalQuotationAmount: booking.totalQuotationAmount,
        invoiceNumber: `INV-${booking.inquiryId}`,
        customerName: booking.customerName,
        customerEmail: booking.customerEmail,
        customerMobile: booking.customerMobile,
        destination: booking.destination,
        travelStartDate: booking.travelStartDate,
        travelEndDate: booking.travelEndDate,
        duration: booking.duration,
        numberOfGuests: booking.numberOfGuests,
        adults: booking.adults,
        kids: booking.kids,
        roomsCount: booking.roomsCount,
        sharingType: booking.sharingType,
        hotels: booking.hotels || [],
        vehicleType: booking.transport?.vehicleType,
        transportCost: vehicleCost,
        paymentProofUrl: booking.paymentProofUrl || '',
        dayActivities: booking.dayActivities || [],
        experiencesTotalCost: booking.experiencesTotalCost,
        experiencesListWithCost: booking.experiencesListWithCost,
        extraAmountPaidByTransportVendor: booking.extraAmountPaidByTransportVendor,
        extraAmountDetails: booking.extraAmountDetails,
      },
      {
        existingFinanceId: booking.zohoFinanceId || undefined,
        vehicleDetails,
        hotelBreakdowns,
        isOperationsSync: true,
      }
    );

    return {
      success: Boolean(finId),
      financeId: finId || undefined,
    };
  } catch (err: any) {
    console.error('[Push Operations To Finance Error]:', err);
    return { success: false, error: err.message || String(err) };
  }
}

