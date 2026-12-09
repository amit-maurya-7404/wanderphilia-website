export interface TripMediaItem {
  type: 'image' | 'video'
  src: string
  alt: string
  poster?: string
}

// Helper function to create heroMedia array
export function createHeroMedia(items: Array<{
  src: string
  alt: string
  type?: 'image' | 'video'
  poster?: string
}>): TripMediaItem[] {
  return items.map(item => ({
    type: item.type || 'image',
    src: item.src,
    alt: item.alt,
    poster: item.poster
  }))
}

export interface TripInclusionCounts {
  cities?: number | string
  hotels?: number | string
  transfers?: number | string
  experiences?: number | string
  meals?: number | string
  visa?: boolean | string
  tripGuide?: boolean | string
}

export interface TripSummaryActivityGroup {
  city?: string
  title?: string
  items: string[]
}

export interface TripSummaryAccommodationItem {
  city?: string
  hotel: string
}

export interface TripSummaryDetails {
  accommodation?: (string | TripSummaryAccommodationItem)[]
  meals?: string[]
  transfers?: string[]
  activities?: (string | TripSummaryActivityGroup)[]
}

export interface Trip {
  id: string
  title: string
  slug: string
  image: string
  destination: string
  description: string
  duration: number
  price: number
  rating: number
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Easy to Moderate'
  groupSize: number
  region?: string
  category: string
  tripType: 'India' | 'International'
  tourType?: 'Group' | 'Customized' | string
  highlights: string[]
  gallery?: string[]
  accommodations?: Array<{ city: string; hotel: string; nights?: string }> | string[]
  heroMedia?: TripMediaItem[]
  itinerary: {
    day: number
    title: string
    description: string | string[]
    image?: string
  }[]
  included: string[]
  notIncluded: string[]
  inclusions?: string[]
  exclusions?: string[]
  optionalActivities?: string[]
  importantInformation?: string[]
  paymentTerms?: string[]
  nights?: number
  route?: string
  staySummary?: string
  customRoute?: string
  overviewPoints?: string[]
  stays?: string[]
  summaryDetails?: TripSummaryDetails
  note?: string | string[]
  paymentPolicy?: string[]
  cancellationPolicy?: string[]
  thingsToCarry?: string[]
  thingsToPack?: Array<{ title?: string; category?: string; items: string[] }> | string[]
  travelEssentials?: {
    title: string
    items: string[]
  }[]
  costingDetails?: {
    label: string
    value: string
  }[]
  sharingPrices?: {
    type: string
    price: number
  }[]
  batches?: {
    date: string
    year: string
    available: boolean
    status: string
  }[]
  batchDates?: {
    month: string
    ranges: string[]
  }[]
  dates: {
    startDate: string
    endDate: string
    spots: number
  }[]
  showGetQuoteOnly?: boolean
  images?: string[]
  inclusionsSummary?: TripInclusionCounts
  inclusionsCount?: TripInclusionCounts
  citiesCount?: number | string
  hotelsCount?: number | string
  transfersCount?: number | string
  experiencesCount?: number | string
  mealsCount?: number | string
  placements?: {
    destinationPage?: boolean
    destinationCategory?: string
    upcomingTours?: boolean
    honeymoon?: boolean
    sections?: {
      available?: boolean
      group?: boolean
      family?: boolean
      honeymoon?: boolean
      couple?: boolean
      custom?: boolean
    }
  }
}

export function cleanLocation(loc: string): string {
  let clean = (loc || '').trim()
    .replace(/^(in|at|near|into|stay in|stay at|stay near|camps near|camp near|hotel in|hotel at|homestay in|homestay at|campsite near|resort in|resort at|camps in|camps at|camp at|camp in|hotels in|hotels at)\s+/i, '')
    .replace(/\s+(camps?|hotels?|resorts?|homestays?|cottages?|deluxe camps?)$/i, '')
    .replace(/\.$/, '')
    .trim()

  const lower = clean.toLowerCase()

  if (lower.includes('leh')) return 'Leh'
  if (lower.includes('nubra')) return 'Nubra'
  if (lower.includes('pangong')) return 'Pangong'
  if (lower.includes('turtuk')) return 'Turtuk'
  if (lower.includes('kargil')) return 'Kargil'
  if (lower.includes('srinagar')) return 'Srinagar'
  if (lower.includes('jispa')) return 'Jispa'
  if (lower.includes('sarchu')) return 'Sarchu'
  if (lower.includes('manali')) return 'Manali'
  if (lower.includes('kasol')) return 'Kasol'
  if (lower.includes('kheerganga')) return 'Kheerganga'
  if (lower.includes('tirthan')) return 'Tirthan'
  if (lower.includes('jibhi')) return 'Jibhi'
  if (lower.includes('tosh')) return 'Tosh'
  if (/\bbir\b/i.test(lower)) return 'Bir'
  if (lower.includes('shangarh')) return 'Shangarh'
  if (lower.includes('shimla')) return 'Shimla'
  if (lower.includes('kalpa')) return 'Kalpa'
  if (lower.includes('kaza')) return 'Kaza'
  if (lower.includes('chandra') || lower.includes('chandratal')) return 'Chandratal'
  if (lower.includes('rampur')) return 'Rampur'
  if (lower.includes('tabo')) return 'Tabo'
  if (lower.includes('guwahati')) return 'Guwahati'
  if (lower.includes('cherrapunji')) return 'Cherrapunji'
  if (lower.includes('shnongpdeng')) return 'Shnongpdeng'
  if (lower.includes('shillong')) return 'Shillong'
  if (lower.includes('hanoi')) return 'Hanoi'
  if (lower.includes('ha long') || lower.includes('halong')) return 'Ha Long Bay'
  if (lower.includes('da nang') || lower.includes('danang')) return 'Da Nang'
  if (lower.includes('ho chi minh') || lower.includes('saigon')) return 'Ho Chi Minh'
  if (lower.includes('hoi an')) return 'Hoi An'
  if (lower.includes('phu quoc') || lower === 'phu') return 'Phu Quoc'
  if (lower.includes('sapa')) return 'Sapa'
  if (lower.includes('ubud')) return 'Ubud'
  if (lower.includes('seminyak')) return 'Seminyak'
  if (lower.includes('nusa penida') || lower.includes('nusa')) return 'Nusa Penida'
  if (lower.includes('thimphu')) return 'Thimphu'
  if (lower.includes('punakha')) return 'Punakha'
  if (lower.includes('paro')) return 'Paro'
  if (lower.includes('lataguri')) return 'Lataguri'
  if (lower.includes('gangtok')) return 'Gangtok'
  if (lower.includes('lachen')) return 'Lachen'
  if (lower.includes('lachung')) return 'Lachung'
  if (lower.includes('gulmarg')) return 'Gulmarg'
  if (lower.includes('pahalgam')) return 'Pahalgam'
  if (lower.includes('munnar')) return 'Munnar'
  if (lower.includes('thekkady')) return 'Thekkady'
  if (lower.includes('alleppey')) return 'Alleppey'
  if (lower.includes('kovalam')) return 'Kovalam'
  if (lower.includes('cochin') || lower.includes('kochi')) return 'Kochi'
  if (lower.includes('udaipur')) return 'Udaipur'
  if (lower.includes('jodhpur')) return 'Jodhpur'
  if (lower.includes('jaisalmer')) return 'Jaisalmer'
  if (lower.includes('jaipur')) return 'Jaipur'
  if (lower.includes('pushkar')) return 'Pushkar'
  if (lower.includes('port blair')) return 'Port Blair'
  if (lower.includes('havelock')) return 'Havelock'
  if (lower.includes('neil')) return 'Neil Island'
  if (lower.includes('dharamshala') || lower.includes('dharmshala')) return 'Dharamshala'
  if (lower.includes('dalhousie')) return 'Dalhousie'
  if (lower.includes('amritsar')) return 'Amritsar'
  if (lower.includes('rishikesh')) return 'Rishikesh'
  if (lower.includes('chopta')) return 'Chopta'
  if (lower.includes('joshimath')) return 'Joshimath'
  if (lower.includes('mussoorie')) return 'Mussoorie'
  if (lower.includes('haridwar')) return 'Haridwar'
  if (lower.includes('barkot')) return 'Barkot'
  if (lower.includes('uttarkashi')) return 'Uttarkashi'
  if (lower.includes('guptkashi')) return 'Guptkashi'
  if (lower.includes('kedarnath')) return 'Kedarnath'
  if (lower.includes('badrinath')) return 'Badrinath'
  if (lower.includes('ooty')) return 'Ooty'
  if (lower.includes('kodaikanal')) return 'Kodaikanal'
  if (lower.includes('coimbatore')) return 'Coimbatore'
  if (lower.includes('north goa')) return 'North Goa'
  if (lower.includes('south goa')) return 'South Goa'
  if (lower.includes('goa')) return 'Goa'
  if (lower.includes('pelling')) return 'Pelling'
  if (lower.includes('darjeeling')) return 'Darjeeling'
  if (lower.includes('hanle')) return 'Hanle'
  if (lower.includes('phuentsholing') || lower.includes('phuntsholing')) return 'Phuentsholing'
  if (lower.includes('siliguri')) return 'Siliguri'
  if (lower.includes('gili')) return 'Gili Island'
  if (lower.includes('kuta')) return 'Kuta'
  if (lower.includes('pattaya')) return 'Pattaya'
  if (lower.includes('bangkok')) return 'Bangkok'
  if (lower.includes('phuket')) return 'Phuket'
  if (lower.includes('krabi')) return 'Krabi'
  if (lower.includes('koh phangan') || lower === 'koh') return 'Koh Phangan'
  if (lower.includes('singapore')) return 'Singapore'
  if (lower.includes('gushaini')) return 'Gushaini'
  if (lower.includes('chitkul')) return 'Chitkul'
  if (lower.includes('nako')) return 'Nako'
  if (lower.includes('tso moriri')) return 'Tso Moriri'
  if (lower.includes('aritar')) return 'Aritar'
  if (lower.includes('rishikhola')) return 'Rishikhola'

  if (clean.length < 20) {
    return clean.charAt(0).toUpperCase() + clean.slice(1)
  }
  return clean.split(' ')[0]
}

export function extractTripCityCount(trip: Partial<Trip>): number {
  const custom = trip.inclusionsSummary || trip.inclusionsCount || {}

  if (custom.cities !== undefined && custom.cities !== null) {
    if (typeof custom.cities === 'number') return custom.cities
    const match = String(custom.cities).match(/\d+/)
    if (match) return parseInt(match[0], 10)
  }

  if (trip.citiesCount !== undefined) {
    if (typeof trip.citiesCount === 'number') return trip.citiesCount
    const match = String(trip.citiesCount).match(/\d+/)
    if (match) return parseInt(match[0], 10)
  }

  if (custom.hotels !== undefined && custom.hotels !== null) {
    if (typeof custom.hotels === 'string' && /cit(y|ies)/i.test(custom.hotels)) {
      const match = custom.hotels.match(/\d+/)
      if (match) return parseInt(match[0], 10)
    }
  }

  const stopWords = new Set(['the', 'your', 'hotel', 'camp', 'camps', 'resort', 'homestay', 'similar', 'airport', 'overnight', 'transit', 'journey', 'arrival', 'departure'])
  const uniqueCities = new Set<string>()

  // 1. Primary source: parse staySummary and route (supports pipes, bullets, hyphens, en-dash, em-dash, arrows, commas)
  const routeStr = trip.staySummary || trip.route || trip.customRoute
  if (routeStr) {
    const parts = routeStr.split(/\s*[|•–—-→/,+]\s*/).map(p => p.trim()).filter(Boolean)
    for (const part of parts) {
      const cleaned = part.replace(/^\s*\d+\s*N(?:ights?)?\s*/i, '').replace(/\s*\d+\s*D(?:ays?)?\s*$/i, '').trim()
      if (cleaned) {
        const loc = cleanLocation(cleaned)
        if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
          uniqueCities.add(loc)
        }
      }
    }
  }

  // 2. Secondary source: accommodations array
  if (uniqueCities.size <= 1 && trip.accommodations && Array.isArray(trip.accommodations) && trip.accommodations.length > 0) {
    const accomCities = new Set<string>()
    trip.accommodations.forEach((acc: any) => {
      const cityName = typeof acc === 'string' ? acc : acc?.city
      if (cityName) {
        const loc = cleanLocation(cityName)
        if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
          accomCities.add(loc)
        }
      }
    })
    if (accomCities.size > uniqueCities.size) {
      return accomCities.size
    }
  }

  if (uniqueCities.size > 0) {
    return uniqueCities.size
  }

  if (uniqueCities.size === 0 && trip.stays && trip.stays.length > 0) {
    trip.stays.forEach((stay) => {
      const cityName = stay.includes(':') ? stay.split(':')[0] : stay
      const loc = cleanLocation(cityName)
      if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
        uniqueCities.add(loc)
      }
    })
  }

  if (uniqueCities.size === 0 && trip.summaryDetails && trip.summaryDetails.accommodation) {
    trip.summaryDetails.accommodation.forEach((item) => {
      if (typeof item === 'object' && item && item.city) {
        const loc = cleanLocation(item.city)
        if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
          uniqueCities.add(loc)
        }
      }
    })
  }

  if (uniqueCities.size === 0 && trip.itinerary && trip.itinerary.length > 0) {
    trip.itinerary.forEach((day, index) => {
      const descLines = Array.isArray(day.description) ? day.description : [day.description || '']
      const hasOvernightJourney = descLines.some((line) => /overnight journey|overnight travel|overnight transit|overnight volvo/i.test(line)) ||
        /overnight journey|overnight travel|overnight transit|overnight volvo/i.test(day.title)
      if (hasOvernightJourney) return

      let stayFound = false
      for (const line of descLines) {
        const match = line.match(/(?:overnight\s*(?:stay)?|night\s*stay|stay\s*overnight)\s*(?:in|at|near|into|to|hotel in|hotel at|camp in|camps at|camps in)?\s+([^.]+)/i)
        if (match) {
          const loc = cleanLocation(match[1])
          if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
            uniqueCities.add(loc)
            stayFound = true
            break
          }
        }
      }
      if (!stayFound) {
        const titleMatch = day.title.match(/(?:overnight\s*(?:stay)?|night\s*stay|stay\s*overnight)\s*(?:in|at|near|into|to|hotel in|hotel at)?\s+([^.]+)/i)
        if (titleMatch) {
          const loc = cleanLocation(titleMatch[1])
          if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
            uniqueCities.add(loc)
            stayFound = true
          }
        }
      }
      if (!stayFound && trip.itinerary && index < trip.itinerary.length - 1) {
        for (const line of descLines) {
          const match = line.match(/(?:check[- ]?in\s+(?:to|at)\s+(?:your\s+)?(?:hotel\s+in|hotel\s+at|camp\s+in|resort\s+in)?|reach|arrive\s+in)\s+([^.]+)/i)
          if (match) {
            const loc = cleanLocation(match[1])
            if (loc && !stopWords.has(loc.toLowerCase()) && loc.length > 1) {
              uniqueCities.add(loc)
              break
            }
          }
        }
      }
    })
  }

  if (uniqueCities.size > 0) {
    return uniqueCities.size
  }

  if (typeof custom.hotels === 'number' && custom.hotels > 0) {
    return custom.hotels
  }

  return 1
}

export function getTripInclusionDetails(trip: Partial<Trip>): {
  cities: string
  hotels: string
  transfers: string
  experiences: string
  meals: string
  visa?: string | null
  tripGuide: string
} {
  const custom = trip.inclusionsSummary || trip.inclusionsCount || {}
  const duration = trip.duration || 1
  const itinerary = trip.itinerary || []

  // 1. CITIES
  const cityCount = extractTripCityCount(trip)
  const citiesStr = `${cityCount} ${cityCount === 1 ? 'City' : 'Cities'}`

  // 2. HOTELS (maintained for backwards compatibility)
  let hotelsStr = ''
  if (custom.hotels !== undefined && custom.hotels !== null) {
    if (typeof custom.hotels === 'number') {
      hotelsStr = `${custom.hotels} ${custom.hotels === 1 ? 'Hotel' : 'Hotels'}`
    } else {
      const s = String(custom.hotels).trim()
      hotelsStr = /hotel/i.test(s) ? s : `${s} Hotels`
    }
  } else if (trip.hotelsCount !== undefined) {
    hotelsStr = typeof trip.hotelsCount === 'number' ? `${trip.hotelsCount} ${trip.hotelsCount === 1 ? 'Hotel' : 'Hotels'}` : String(trip.hotelsCount)
  } else {
    hotelsStr = `${cityCount} ${cityCount === 1 ? 'Hotel' : 'Hotels'}`
  }

  // 2. TRANSFERS
  let transfersStr = ''
  if (custom.transfers !== undefined && custom.transfers !== null) {
    if (typeof custom.transfers === 'number') {
      transfersStr = `${custom.transfers} Transfers`
    } else {
      const s = String(custom.transfers).trim()
      transfersStr = /transfer/i.test(s) ? s : `${s} Transfers`
    }
  } else if (trip.transfersCount !== undefined) {
    transfersStr = typeof trip.transfersCount === 'number' ? `${trip.transfersCount} Transfers` : String(trip.transfersCount)
  } else {
    let transferCount = 0
    if (itinerary.length > 0) {
      itinerary.forEach((day) => {
        const lines = Array.isArray(day.description) ? day.description : [day.description || '']
        lines.forEach((l) => {
          const lower = l.toLowerCase()
          if (
            lower.includes('transfer') ||
            lower.includes('pick up') ||
            lower.includes('pickup') ||
            lower.includes('drop') ||
            lower.includes('airport') ||
            lower.includes('drive to') ||
            lower.includes('travel to') ||
            lower.includes('proceed to') ||
            lower.includes('flight') ||
            lower.includes('ferry') ||
            lower.includes('speed boat') ||
            lower.includes('cruise') ||
            lower.includes('cab')
          ) {
            transferCount++
          }
        })
      })
    }
    if (transferCount < 4) {
      transferCount = Math.max(4, Math.round(duration * 1.55))
    }
    transfersStr = `${transferCount} Transfers`
  }

  // 3. EXPERIENCES
  let experiencesStr = ''
  if (custom.experiences !== undefined && custom.experiences !== null) {
    if (typeof custom.experiences === 'number') {
      experiencesStr = `${custom.experiences} Experiences`
    } else {
      const s = String(custom.experiences).trim()
      experiencesStr = /experience/i.test(s) ? s : `${s} Experiences`
    }
  } else if (trip.experiencesCount !== undefined) {
    experiencesStr = typeof trip.experiencesCount === 'number' ? `${trip.experiencesCount} Experiences` : String(trip.experiencesCount)
  } else {
    let expCount = 0
    if (trip.summaryDetails && trip.summaryDetails.activities && trip.summaryDetails.activities.length > 0) {
      expCount = trip.summaryDetails.activities.length
    } else if (itinerary.length > 0) {
      let activityPoints = 0
      itinerary.forEach((day) => {
        const lines = Array.isArray(day.description) ? day.description : [day.description || '']
        lines.forEach((l) => {
          const lower = l.toLowerCase().trim()
          if (!lower) return
          if (lower.startsWith('accommodation:') || lower.startsWith('meals:') || lower.startsWith('stay:') || lower.startsWith('hotel:')) return
          if (lower.includes('check-in') || lower.includes('check in') || lower.includes('check-out') || lower.includes('check out') || lower.includes('freshen up')) return
          if (
            l.includes(':') ||
            lower.includes('explore') ||
            lower.includes('visit') ||
            lower.includes('safari') ||
            lower.includes('tour') ||
            lower.includes('experience') ||
            lower.includes('view') ||
            lower.includes('sunset') ||
            lower.includes('sunrise') ||
            lower.includes('fort') ||
            lower.includes('palace') ||
            lower.includes('temple') ||
            lower.includes('lake') ||
            lower.includes('sightseeing')
          ) {
            activityPoints++
          }
        })
      })
      if (activityPoints >= 4) {
        expCount = Math.min(activityPoints, Math.max(duration + 1, 7))
      }
    }

    if (expCount <= 0 && trip.highlights && trip.highlights.length > 0) {
      expCount = trip.highlights.length
    }
    if (expCount <= 0) {
      expCount = Math.max(5, duration)
    }
    experiencesStr = `${expCount} Experiences`
  }

  // 4. MEALS
  let mealsStr = ''
  if (custom.meals !== undefined && custom.meals !== null) {
    if (typeof custom.meals === 'number') {
      mealsStr = `${custom.meals} Meals`
    } else {
      const s = String(custom.meals).trim()
      mealsStr = /meal/i.test(s) ? s : `${s} Meals`
    }
  } else if (trip.mealsCount !== undefined) {
    mealsStr = typeof trip.mealsCount === 'number' ? `${trip.mealsCount} Meals` : String(trip.mealsCount)
  } else if (trip.summaryDetails?.meals && trip.summaryDetails.meals.length > 0) {
    const allNumbers = trip.summaryDetails.meals[0].match(/\b\d+\b/g);
    if (allNumbers && allNumbers.length > 0) {
      const sum = allNumbers.reduce((acc, n) => acc + parseInt(n, 10), 0);
      mealsStr = `${sum} Meals`;
    } else {
      mealsStr = `${trip.summaryDetails.meals.length} Meals`;
    }
  } else {
    const inclStr = (trip.included || []).join(' ').toLowerCase();
    const hasB = inclStr.includes('breakfast');
    const hasD = inclStr.includes('dinner');
    const hasL = inclStr.includes('lunch');
    const perDay = (hasB ? 1 : 0) + (hasD ? 1 : 0) + (hasL ? 1 : 0);
    const mealCount = perDay > 0 ? (trip.nights || Math.max(1, duration - 1)) * perDay : (trip.nights ? trip.nights : Math.max(1, duration - 1));
    mealsStr = `${mealCount} Meals`;
  }

  // 5. VISA
  let visaStr: string | null = null
  if (custom.visa !== undefined && custom.visa !== null) {
    if (typeof custom.visa === 'boolean') {
      visaStr = custom.visa ? 'Visa' : null
    } else {
      visaStr = String(custom.visa).trim() || null
    }
  } else if (trip.tripType === 'International') {
    visaStr = 'Visa'
  } else {
    visaStr = null
  }

  // 6. TRIP GUIDE
  let guideStr = 'Trip Guide'
  if (custom.tripGuide !== undefined && custom.tripGuide !== null) {
    if (typeof custom.tripGuide === 'boolean') {
      guideStr = custom.tripGuide ? 'Trip Guide' : ''
    } else {
      guideStr = String(custom.tripGuide).trim() || 'Trip Guide'
    }
  }

  return {
    cities: citiesStr,
    hotels: hotelsStr,
    transfers: transfersStr,
    experiences: experiencesStr,
    meals: mealsStr,
    visa: visaStr,
    tripGuide: guideStr,
  }
}

export function getLowestPriceForTrip(trip: Trip): number {
  if (!trip) return 0;
  if (!trip.costingDetails || trip.costingDetails.length === 0) {
    return trip.price || 0;
  }
  const prices = trip.costingDetails
    .filter(item => {
      const val = item.value.toLowerCase();
      if (val.includes('included') || val.includes('free') || val.includes('complimentary')) return false;
      return val.includes('₹') || val.includes('inr') || val.includes('$') ||
        item.label.toLowerCase().includes('rate') || item.label.toLowerCase().includes('cost') || item.label.toLowerCase().includes('price');
    })
    .map(item => {
      const match = item.value.match(/[\d,]+/);
      return match ? parseInt(match[0].replace(/,/g, ''), 10) : 0;
    })
    .filter(price => price > 0);
  return prices.length > 0 ? Math.min(...prices) : trip.price || 0;
}

export function getLowestPriceForTrips(tripsList: Trip[]): number {
  if (!tripsList || tripsList.length === 0) return 0;
  const prices = tripsList.map(getLowestPriceForTrip).filter(p => p > 0);
  return prices.length > 0 ? Math.min(...prices) : 0;
}

const BATCH_MONTH_MAP: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11,
};

function parseMonthText(str: string): number | null {
  if (!str) return null;
  const cleaned = str.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (cleaned in BATCH_MONTH_MAP) {
    return BATCH_MONTH_MAP[cleaned];
  }
  for (const [key, val] of Object.entries(BATCH_MONTH_MAP)) {
    if (cleaned.startsWith(key) || key.startsWith(cleaned)) {
      return val;
    }
  }
  return null;
}

export function parseBatchDateRange(
  rangeStr: string,
  defaultMonth?: string,
  fallbackYear = new Date().getFullYear()
): { startDate: Date; endDate: Date } | null {
  if (!rangeStr || typeof rangeStr !== 'string') return null;

  // Remove parenthetical labels like "( Eid Holiday )", "( Ganesh Chaturthi Holiday )"
  const cleanStr = rangeStr.replace(/\s*\([^)]*\)/g, '').trim();

  // 1. Check for standard ISO format e.g. "2026-05-16 - 2026-05-21" or "2026-05-16"
  const isoMatches = cleanStr.match(/\d{4}-\d{2}-\d{2}/g);
  if (isoMatches && isoMatches.length > 0) {
    const start = new Date(isoMatches[0] + 'T00:00:00');
    const end = isoMatches.length > 1 ? new Date(isoMatches[1] + 'T23:59:59') : new Date(isoMatches[0] + 'T23:59:59');
    if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
      return { startDate: start, endDate: end };
    }
  }

  // 2. Split into start and end parts
  const parts = cleanStr.split(/\s*[-–—]\s*|\s+to\s+/i).map((s) => s.trim());
  if (parts.length === 0 || !parts[0]) return null;

  const startPart = parts[0];
  const endPart = parts.length > 1 ? parts[1] : parts[0];

  // Extract explicit 4-digit year if present in range string OR defaultMonth (e.g. "January 2027")
  const yearMatch = cleanStr.match(/\b(20\d{2})\b/) || (defaultMonth ? defaultMonth.match(/\b(20\d{2})\b/) : null);
  const defaultMonthIdx = defaultMonth ? parseMonthText(defaultMonth) : null;
  let baseYear = yearMatch ? parseInt(yearMatch[1], 10) : fallbackYear;

  // Only if no explicit year is found: if defaultMonth is in early year (Jan-Mar: 0,1,2) while current month is late year (Oct-Dec: >=9)
  // and fallbackYear is the current calendar year, it refers to the upcoming winter/spring of next year.
  // Note: Past months in the current year (e.g. October when we are in November) must NOT roll over to next year!
  if (!yearMatch && defaultMonthIdx !== null && baseYear === fallbackYear) {
    const currentMonth = new Date().getMonth();
    if (defaultMonthIdx < 3 && currentMonth >= 9 && fallbackYear === new Date().getFullYear()) {
      baseYear = fallbackYear + 1;
    }
  }

  const extractDayAndMonth = (part: string, fallbackMonthIndex: number | null) => {
    const noOrdinals = part.replace(/(\d+)(st|nd|rd|th)\b/gi, '$1');
    const dayMatch = noOrdinals.match(/\b\d{1,2}\b/);
    const day = dayMatch ? parseInt(dayMatch[0], 10) : 1;

    const alphaMatch = noOrdinals.match(/[a-zA-Z]+/g);
    let monthIdx: number | null = null;
    if (alphaMatch) {
      for (const word of alphaMatch) {
        const m = parseMonthText(word);
        if (m !== null) {
          monthIdx = m;
          break;
        }
      }
    }

    if (monthIdx === null) {
      monthIdx = fallbackMonthIndex;
    }

    return { day, monthIdx };
  };

  const endInfo = extractDayAndMonth(endPart, defaultMonthIdx);
  const startInfo = extractDayAndMonth(startPart, endInfo.monthIdx ?? defaultMonthIdx);

  if (startInfo.monthIdx === null && endInfo.monthIdx !== null) {
    startInfo.monthIdx = endInfo.monthIdx;
  }
  if (endInfo.monthIdx === null && startInfo.monthIdx !== null) {
    endInfo.monthIdx = startInfo.monthIdx;
  }

  if (startInfo.monthIdx === null) {
    return null;
  }

  const startMonth = startInfo.monthIdx;
  const endMonth = endInfo.monthIdx ?? startMonth;
  const startDay = Math.min(31, Math.max(1, startInfo.day));
  const endDay = Math.min(31, Math.max(1, endInfo.day));

  let startYear = baseYear;
  let endYear = baseYear;

  // Year wrap-around if start is Dec and end is Jan
  if (startMonth === 11 && endMonth === 0) {
    endYear = startYear + 1;
  }

  const startDate = new Date(startYear, startMonth, startDay, 0, 0, 0, 0);
  const endDate = new Date(endYear, endMonth, endDay, 23, 59, 59, 999);

  return { startDate, endDate };
}

export function isBatchDateUpcoming(
  rangeStr: string,
  defaultMonth?: string,
  referenceDate = new Date()
): boolean {
  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
    0, 0, 0, 0
  );

  const parsed = parseBatchDateRange(rangeStr, defaultMonth, referenceDate.getFullYear());
  if (!parsed) return false;

  // A batch is upcoming if its start date is today or later
  return parsed.startDate.getTime() >= today.getTime();
}

export function getUpcomingBatchDates(
  batchDates?: { month: string; ranges: string[] }[],
  referenceDate = new Date()
): { month: string; ranges: string[] }[] {
  if (!batchDates || !Array.isArray(batchDates)) return [];

  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
    0, 0, 0, 0
  );

  const currentYear = referenceDate.getFullYear();
  const currentMonth = referenceDate.getMonth();

  // 1. Detect if any batch in the entire sequence specifies an explicit 4-digit year
  let explicitYear: number | null = null;
  for (const batch of batchDates) {
    const mMatch = batch.month?.match(/\b(20\d{2})\b/);
    if (mMatch) {
      explicitYear = parseInt(mMatch[1], 10);
      break;
    }
    if (Array.isArray(batch.ranges)) {
      for (const r of batch.ranges) {
        const rMatch = r.match(/\b(20\d{2})\b/);
        if (rMatch) {
          explicitYear = parseInt(rMatch[1], 10);
          break;
        }
      }
    }
    if (explicitYear) break;
  }

  // 2. Base year: If first month is early year (Jan-Mar) and we are currently in late year (Oct-Dec),
  // and no explicit year is set, it starts next year. Otherwise it starts in currentYear.
  const firstMonthIdx = parseMonthText(batchDates[0]?.month) ?? currentMonth;
  let runningYear = explicitYear || currentYear;
  if (!explicitYear && firstMonthIdx < 3 && currentMonth >= 9) {
    runningYear = currentYear + 1;
  }

  let prevMonthIdx = firstMonthIdx;
  const result: { month: string; ranges: string[] }[] = [];

  for (let i = 0; i < batchDates.length; i++) {
    const batch = batchDates[i];
    if (!batch || !Array.isArray(batch.ranges)) continue;

    const rawMonth = batch.month || '';
    const explicitBatchYear = rawMonth.match(/\b(20\d{2})\b/);
    const mIdx = parseMonthText(rawMonth) ?? prevMonthIdx;

    if (explicitBatchYear) {
      runningYear = parseInt(explicitBatchYear[1], 10);
    } else if (i > 0 && mIdx < prevMonthIdx) {
      // Month wrapped around to next year (e.g. Dec -> Jan)
      runningYear++;
    }
    prevMonthIdx = mIdx;

    // Filter ranges for this batch using runningYear - only keep upcoming dates!
    const upcomingRanges = batch.ranges.filter((range) => {
      const parsed = parseBatchDateRange(range, batch.month, runningYear);
      if (!parsed) return false;
      return parsed.startDate.getTime() >= today.getTime();
    });

    if (upcomingRanges.length > 0) {
      result.push({
        month: batch.month,
        ranges: upcomingRanges,
      });
    }
  }

  return result;
}

export function getUpcomingTripDates(
  dates?: { startDate: string; endDate: string; spots: number }[],
  referenceDate = new Date()
): { startDate: string; endDate: string; spots: number }[] {
  if (!dates || !Array.isArray(dates)) return [];

  const todayStr = `${referenceDate.getFullYear()}-${String(referenceDate.getMonth() + 1).padStart(2, '0')}-${String(referenceDate.getDate()).padStart(2, '0')}`;

  return dates.filter((d) => d && d.startDate && d.startDate >= todayStr);
}


export interface Destination {
  title: string
  slug: string
  image: string
  description: string
  tripCount: number
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  image: string
  rating: number
  trip: string
}

export interface Blog {
  id: string
  title: string
  seoTitle?: string
  slug: string
  image: string
  excerpt: string
  author: string
  date: string
  lastUpdated?: string
  category: string
  content: string
  contentHtml?: string
  readTime: number
}

export interface InstagramPost {
  id: string
  image: string
  type: 'post' | 'reel'
  caption: string
  likes: number
  comments: number
}

export interface Review {
  id: string
  author: string
  platform: 'google' | 'facebook' | 'justdial'
  rating: number
  comment: string
  date: string
  avatar: string
  trip: string
}

export interface GalleryImage {
  id: string
  image: string
  title: string
  category: 'mountains' | 'stays' | 'trips'
  alt: string
}

export interface VideoTestimonial {
  id: string
  title: string
  thumbnail: string
  videoUrl: string
  author: string
  role: string
  trip: string
}

export const trips: Trip[] = [
  {
    id: '1',
    title: '6 Days Leh - Leh Bike Group Trip with Nubra Valley & Pangong Lake',
    slug: 'leh-leh-bike-group-trip',
    image: '/images/LL2.jpg',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: 'Are you ready for an unforgettable adventure in the breathtaking landscapes of Ladakh? This Ladakh tour package takes you on an exciting 6-day journey through some of the most stunning places in the Himalayas. From the moment you land in Leh, you\'ll experience mesmerizing views, peaceful monasteries, thrilling high-altitude passes, and crystal-clear lakes. Your adventure starts with a day to relax and acclimate to the high altitude in Leh. Then, you\'ll explore local gems like Shanti Stupa, Magnetic Hill, and the famous Gurudwara Pathar Sahib. Next, get ready for an epic road trip to Nubra Valley via the mighty Khardung La Pass. Enjoy the beauty of Diskit Monastery, ride a double-humped camel in Hunder, and soak in the desert magic of Nubra Valley. From there, you\'ll travel to the magical Pangong Lake, where the blue waters will leave you speechless. Spend a peaceful night by the lake before heading back to Leh through the stunning Chang La. The trip ends with a final evening in Leh, where you can explore the local market and carry home memories that last a lifetime.',
    duration: 6,
    nights: 5,
    route: '2N Leh - 1N Nubra - 1N Pangong - 1N Leh',
    price: 0,
    rating: 4.8,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',
    overviewPoints: [
      'Route: Leh → Nubra Valley → Pangong → Chang La → Leh',
      'Duration: 5 Nights / 6 Days',
      'Trip Start: Leh',
      'Bike Ride Starts From: Leh',
      'Trip End: Leh',
      'Highest Point: Khardung La (18,380 ft)',
      'Difficulty Level: Easy to Moderate',
      'Best Time to Visit: May to September',
      'Major Highlights: Khardung La, Pangong Lake, Chang La'
    ],
    highlights: [
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Chang La Pass (17,586 ft / 5,360 m)',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Hunder Sand Dunes Camel Safari & ATV Biking',
      'Magnetic Hill & Hall of Fame Museum',
      'Gurudwara Pathar Sahib & Sangam Point',
      'Shanti Stupa Sunset View & Leh Market',
      'Thiksey Monastery & Rancho School',
      'Stargazing at Pangong & Camp Bonfire in Nubra'
    ],
    inclusionsSummary: {
      hotels: 3,
      transfers: 5,
      experiences: 18,
      meals: 10
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & private transfer to hotel in Leh',
        'Scenic mountain drive from Leh to Nubra Valley via Khardung La Pass (130 km, 5-6 hrs)',
        'Drive from Nubra Valley to Pangong Lake via rugged Shyok River route (180 km, 5-6 hrs)',
        'Drive from Pangong Lake back to Leh via Chang La Pass (140 km, 5-6 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa & panoramic sunset view over Leh Valley',
            'Iconic 12-storey Thiksey Monastery visit',
            'Rancho School (Druk Padma Karpo from 3-Idiots)',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Pangong Lake & Chang La',
          title: 'Lakeside Wonders & Stargazing',
          items: [
            'Pangong Tso Lake (14,270 ft / 4,350 m) color-changing waters',
            'Iconic 3-Idiots yellow scooter photography spot',
            'Sunset & golden sunrise views over Pangong Lake',
            'High-altitude dark-sky stargazing & Milky Way observation',
            'Crossing mighty Chang La Pass (17,586 ft / 5,360 m)'
          ]
        }
      ],
      meals: [
        '5 Breakfasts & 5 Dinners included as per itinerary',
        'Buffet Breakfast & Dinner at Leh Hotel (Days 1, 2, 5 & 6)',
        'Hot Dinner & Breakfast at Nubra Valley Deluxe Camp (Days 3 & 4)',
        'Lakeside Dinner & Breakfast at Pangong Lake Camps (Days 4 & 5)'
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'The Kaal Hotel / Hotel Zanang / Similar' },
        { city: 'Nubra Valley (1 Night)', hotel: 'Hideout Camps / Deluxe Hotel' },
        { city: 'Pangong Lake (1 Night)', hotel: 'Snow Pine Cottages / Deluxe Camps' }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Acclimatization Day',
        description: [
          'Fly to Leh & arrive at Kushok Bakula Rimpochee Airport with scenic Himalayan aerial views',
          'Transfer: Meet Wanderphilia representative & private transfer to hotel in Leh',
          'Hotel check-in, rest & mandatory high-altitude acclimatization',
          'Evening gentle acclimatization walk around Leh local market & cafes',
          'Trip briefing & route orientation by Trip Captain',
          'Overnight in Leh',
          'Meals: Dinner'
        ]
      },
      {
        day: 2,
        title: 'Leh Local Sightseeing: Magnetic Hill, Pathar Sahib, Sangam & Shanti Stupa',
        description: [
          'Enjoy morning breakfast at hotel',
          'Visit Hall of Fame Museum commemorating brave Indian soldiers',
          'Experience gravity-defying phenomenon at Magnetic Hill',
          'Seek blessings at sacred Gurudwara Pathar Sahib',
          'Witness magnificent confluence of Indus & Zanskar rivers at Sangam Point',
          'Catch breathtaking panoramic sunset over Leh Valley from iconic Shanti Stupa',
          'Evening at leisure to explore vibrant Leh Bazaar',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La Pass (5,359 m) — 130 km, 5-6 hrs',
        description: [
          'Transfer: Scenic mountain drive from Leh to Nubra Valley via Khardung La Pass (130 km, 5-6 hrs)',
          'Ascend and cross Khardung La Pass (17,582 ft / 5,359 m) — one of the highest motorable roads in the world',
          'Descend into the scenic valley of flowers along Shyok River',
          'Visit Diskit Monastery & marvel at the giant 106 ft Maitreya Buddha Statue',
          'Experience double-humped Bactrian camel safari & ATV quad biking on Hunder Sand Dunes',
          'Evening check-in at Nubra deluxe camp / hotel with bonfire',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 4,
        title: 'Nubra Valley to Pangong Lake via Shyok River Route — 180 km, 5-6 hrs',
        description: [
          'Transfer: Drive from Nubra Valley to Pangong Lake via rugged Shyok River route (180 km, 5-6 hrs)',
          'Pass through picturesque remote villages of Agam and Durbuk',
          'First glimpse of the mesmerizing color-changing blue waters of Pangong Tso (14,270 ft / 4,350 m)',
          'Spend afternoon admiring color-changing hues of the lake & click photos at famous 3-Idiots point',
          'Witness magical sunset over high-altitude lake surrounded by barren peaks',
          'High-altitude stargazing experience under crystal clear Himalayan dark skies',
          'Overnight in Pangong Lake Camps',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 5,
        title: 'Pangong Lake to Leh via Chang La Pass (5,360 m) — 140 km, 5-6 hrs',
        description: [
          'Wake up early to witness breathtaking golden sunrise over Pangong Lake',
          'Transfer: Drive from Pangong Lake back to Leh via Chang La Pass (140 km, 5-6 hrs)',
          'Ascend and cross mighty Chang La Pass (17,586 ft / 5,360 m)',
          'En route visit the iconic 12-storey Thiksey Monastery & Rancho School (Druk Padma Karpo)',
          'Arrive back in Leh by evening & hotel check-in',
          'Free time for souvenir shopping in Leh Main Bazaar & farewell cafe evening',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 6,
        title: 'Departure from Leh — Fly Home with Unforgettable Ladakh Memories',
        description: [
          'Transfer: Hotel check-out and private transfer to Leh Airport as per flight schedule',
          'Board departure flight with aerial Himalayan views & unforgettable Ladakh memories',
          'Meals: Breakfast'
        ]
      }
    ],
    included: [
      'Stay for 5 nights – 3 nights in a hotel at Leh, 1 night in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 6)',
      'Bike Rent for 4 days (For Biking Option) from Day 2 to Day 5.',
      'Fuel for the bike(Leh to Leh) from day 2 to day 5',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. ( Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Change to- Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    importantInformation: [
      'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
      'Stays: Leh: The Kaal Hotel / Hotel Zanang / Similar, Nubra: Hideout Camps / Similar, Pangong: Snow Pine Cottages.',
      'Authentic Government ID Card',
      'Comfortable warm clothing like woolen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any) & few medicines for altitude sickness (a must)',
      'Power Banks (No Electricity at Pangong Tso)',
      'Only post-paid numbers will work in Leh City & apart from that most of the area is no network zone.',
      'Travel Essentials: a rucksack bag and a day pack, 3-litre water bladder or water bottle, Clothes: a sun cap and a woolen cap, One cotton long sleeves and 2 short sleeve t-shirt, 1 fleece jacket, 1 heavy Thick jacket/down jacket, 1 pair of gloves, At least 2 long pants (trek pants and cargo pants are favourable), 4 sets of undergarments, 2 pair of socks, a small towel, A rain jacket or a poncho, Footwear: Above-the-ankle waterproof and breathable hiking boots with good grip, Flip flops/sandals',
      'Medication: One strip of Diamox, Glucose powder, Medicines for headaches, diarrhoea, motion and altitude sickness, Dettol, Bandages, Cotton',
      'Personal accessories: toothpaste, toothbrush, Paper soap, or sanitizer, Sunscreen minimum of spf40 , lip balm, cold creams, Body spray, LED torch light'
    ],
    paymentTerms: [
      'Short-Haul Packages: At booking: 25% booking advance is non-refundable, Within 45 days: Minimum 50% deduction, Within 30 days: Minimum 75% deduction, 20 days or less: 100% forfeited'
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    stays: [
      'Leh: The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra: Hideout Camps / Similar',
      'Pangong: Snow Pine Cottages'
    ],
    batchDates: [
      {
        month: 'May',
        ranges: ['16 May - 21 May', '23 May - 28 May']
      },
      {
        month: 'June',
        ranges: ['6 June - 11 June', '20 June - 25 June']
      },
      {
        month: 'July',
        ranges: ['4 July - 9 July', '18 July - 23 July']
      },
      {
        month: 'August',
        ranges: ['1 Aug - 6 Aug', '15 Aug - 20 Aug', '29 Aug - 3 Sept']
      },
      {
        month: 'September',
        ranges: ['12 Sept - 17 Sept', '26 Sept - 1 Oct']
      }
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹24,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹21,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹26,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹23,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹30,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹27,499' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-21', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-28', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-11', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-25', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-09', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-23', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-06', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-20', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-03', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-17', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-01', spots: 10 }
    ]
  },
  {
    id: '2',
    title: '7 Days Leh - Leh Group Trip with Turtuk',
    slug: '7-days-leh-leh-group-trip-with-turtuk',
    image: '/images/LL1.PNG',
    destination: 'Leh Ladakh',
    region: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: 'Embark on a 7-day Leh - Leh group trip with Turtuk that begins and ends in Leh. This incredible bike journey starts with acclimatization and local sightseeing in Leh before heading over Khardung La to Nubra Valley, exploring the remote village of Turtuk, and continuing to the crystal-clear waters of Pangong Lake. The trip returns to Leh via Chang-La, offering breathtaking high-altitude scenery and unforgettable memories.',
    duration: 7,
    nights: 6,
    route: '2N Leh - 2N Nubra - 1N Pangong - 1N Leh',
    price: 15800,
    rating: 4.8,
    difficulty: 'Moderate',
    groupSize: 15,
    tripType: 'India',
    highlights: [
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Turtuk Village & Tyakshi Indo-Pak Border',
      'Pangong Tso Lake & 3-Idiots Point',
      'Chang La Pass (17,586 ft / 5,360 m)',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Hunder Sand Dunes Bactrian Camel Safari',
      'Magnetic Hill, Hall of Fame & Sangam Point',
      'Thiksey Monastery & Sindhu Ghat',
      'Shanti Stupa Sunset View & Leh Market',
      'Stargazing at Pangong & Camp Bonfire in Nubra'
    ],
    inclusionsSummary: {
      hotels: 3,
      transfers: 6,
      experiences: 22,
      meals: 12
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & private airport transfer to hotel in Leh',
        'Leh local sightseeing excursion to Hall of Fame, Magnetic Hill, Gurudwara Pathar Sahib & Sangam Confluence',
        'Scenic mountain drive from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Full-day excursion to Turtuk Village & Tyakshi Indo-Pak Border along Shyok River (200 km roundtrip, 7-8 hrs)',
        'Drive from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Drive from Pangong Lake back to Leh via Chang La Pass (140 km, 5-6 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa & panoramic sunset view over Leh Valley',
            'Iconic 12-storey Thiksey Monastery visit',
            'Sindhu Ghat cultural riverbank exploration',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Turtuk & Indo-Pak Border',
          title: 'Balti Heritage & Borderland',
          items: [
            'Turtuk Village heritage walk & ancient wooden houses',
            'Balti cultural interaction & apricot orchards exploration',
            'Traditional Balti cuisine & organic apricot tasting',
            'Tyakshi Village — last accessible Indian border post near LOC'
          ]
        },
        {
          city: 'Pangong Lake & Chang La',
          title: 'High-Altitude Lake & Passes',
          items: [
            'Pangong Tso Lake (14,270 ft) turquoise-to-blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise photography at Pangong',
            'Stargazing under crystal-clear high altitude night skies',
            'Crossing Chang La Pass (17,586 ft / 5,360 m)'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (2 Nights)', hotel: 'Deluxe Swiss Camps / Cottage Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Camps / Cottage Stays' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '6 Dinners (Day 1 to Day 6)',
        '6 Breakfasts (Day 2 to Day 7)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Acclimatization Day',
        description: [
          'Transfer: Leh Airport to hotel in Leh',
          'Arrive at Leh Airport with stunning aerial views of snow-clad Himalayan ranges',
          'Warm welcome & private transfer to hotel in Leh',
          'Check-in and mandatory rest for high-altitude acclimatization',
          'Evening gentle walk to Leh Market & Leh Palace area',
          'Trip briefing & itinerary orientation by Trip Captain',
          'Overnight in Leh',
          'Meals: Dinner'
        ]
      },
      {
        day: 2,
        title: 'Leh Cultural Sightseeing: Sangam, Magnetic Hill, Pathar Sahib & Shanti Stupa',
        description: [
          'Transfer: Leh local sightseeing circuit (approx 70 km roundtrip)',
          'Explore Hall of Fame war museum & pay tribute to Indian heroes',
          'Experience Magnetic Hill phenomenon & drive along scenic Indus Valley',
          'Visit Gurudwara Pathar Sahib & Sangam confluence (Indus & Zanskar rivers)',
          'Visit Shanti Stupa for panoramic 360-degree sunset view of Leh town',
          'Evening cafe hopping and shopping in Leh market',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La Pass (5,359 m) — 125 km, 5-6 hrs',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Summit the legendary Khardung La Pass (17,582 ft / 5,359 m) — world’s premier motorable pass',
          'Scenic descent into Nubra Valley along Shyok River',
          'Visit historic Diskit Monastery & 106 ft Maitreya Buddha Statue overlooking the valley',
          'Explore Hunder White Sand Dunes with double-humped Bactrian camel ride',
          'Camp / hotel check-in with evening bonfire & dinner',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 4,
        title: 'Excursion to Turtuk Village & Tyakshi (Indo-Pak Border) — 200 km, 7-8 hrs',
        description: [
          'Transfer: Nubra Valley to Turtuk Village & Tyakshi Border excursion (200 km roundtrip, 7-8 hrs)',
          'Enter Turtuk Village — India’s northernmost village opened to tourists in 2010',
          'Explore unique Balti cultural heritage, ancient wooden houses & lush apricot orchards',
          'Visit Tyakshi Village — the last point accessible before the Indo-Pakistan Line of Control (LOC)',
          'Interact with warm locals and try traditional Balti cuisine / apricot juice',
          'Return drive to Hunder by evening & relax',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Pangong Lake via Shyok Route — 160 km, 5-6 hrs',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Ride along the rugged Shyok River gorges and scenic river crossings',
          'Pass picturesque remote hamlets of Agam, Shyok & Durbuk',
          'Arrive at world-famous Pangong Tso (14,270 ft / 4,350 m) — highest saltwater lake',
          'Witness enchanting colour changes of lake from turquoise to deep royal blue',
          'Photography at 3-Idiots point & magical evening sunset by the shore',
          'Overnight in Pangong Lake Camps',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 6,
        title: 'Pangong Lake to Leh via Chang La Pass (5,360 m) — 140 km, 5-6 hrs',
        description: [
          'Transfer: Pangong Lake to Leh via Chang La Pass (140 km, 5-6 hrs)',
          'Sunrise photography session over tranquil waters of Pangong Lake',
          'Cross mighty Chang La Pass (17,586 ft / 5,360 m) — 3rd highest motorable pass in the world',
          'En route stop at famous Thiksey Monastery & Sindhu Ghat',
          'Arrive in Leh by evening, check into hotel & rest',
          'Celebratory farewell group dinner in Leh',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 7,
        title: 'Departure from Leh — Return Home with Lifetime Memories',
        description: [
          'Transfer: Hotel in Leh to Leh Airport (IXL)',
          'Assisted transfer to Leh Airport as per flight schedule',
          'Fly back home carrying cherishable Ladakh expedition memories',
          'Meals: Breakfast'
        ]
      }
    ],

    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹25,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹22,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹27,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹24,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹35,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹32,499' }
    ],
    overviewPoints: [
      'Route: Leh → Khardung La → Nubra Valley → Turtuk → Pangong → Leh',
      'Duration: 6 Nights / 7 Days',
      'Trip Start: Leh',
      'Bike Ride Starts From: Leh',
      'Trip End: Leh',
      'Highest Point: Khardung La (18,380 ft)',
      'Difficulty Level: Easy to Moderate',
      'Best Time to Visit: May to September',
      'Major Highlights: Khardung La, Nubra Valley, Turtuk, Pangong Lake'
    ],
    stays: [
      'Leh: The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra Valley: Hideout Camps / Similar',
      'Pangong: Snow Pine Cottages / Similar'
    ],
    paymentTerms: [
      'Short-Haul Packages: At booking: 25% booking advance is non-refundable, Within 45 days: Minimum 50% deduction, Within 30 days: Minimum 75% deduction, 20 days or less: 100% forfeited'
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    batchDates: [
      { month: 'May', ranges: ['16th May - 22nd May', '23rd May - 29th May (Eid Holiday)'] },
      { month: 'June', ranges: ['6th June - 12th June', '20th June - 26th June'] },
      { month: 'July', ranges: ['4th July - 10th July', '18th July - 24th July'] },
      { month: 'Aug', ranges: ['1st Aug - 7th Aug', '15th Aug - 21st Aug', '29th Aug - 4th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 18th Sept (Ganesh Chaturthi Holiday)', '26th Sept - 2nd Oct'] }
    ],
    included: [
      'Stay for 6 nights – 3 nights in a hotel at Leh, 2 nights in a hotel at Nubra Valley, 1 night in camps at Pangong Tso on a triple/quad sharing basis.',
      'Breakfast & Dinner (Breakfast except for Day 1 & Dinner Day 7)',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for 5 days (For Biking Option).',
      'Fuel for the bike (Leh to Leh)',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-22', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-29', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-12', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-26', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-10', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-24', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-07', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-21', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-04', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-18', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-02', spots: 10 }
    ]
  },
  {
    id: '3',
    title: '7 Days Leh - Leh Bike Group Trip with Nubra Valley Pangong Lake & Hanle',
    slug: 'leh-leh-bike-group-trip-hanle',
    image: '/images/LL3.jpg',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: "Are you ready for an unforgettable adventure in the breathtaking landscapes of Ladakh? This Ladakh tour package takes you on an exciting 7-day journey through some of the most stunning places in the Himalayas. From the moment you land in Leh, you'll experience mesmerizing views, peaceful monasteries, thrilling high-altitude passes, and crystal-clear lakes. Your adventure starts with a day to relax and acclimate to the high altitude in Leh. Then, you'll explore local gems like Shanti Stupa, Magnetic Hill, and the famous Gurudwara Pathar Sahib. Next, get ready for an epic road trip to Nubra Valley via the mighty Khardung La Pass. Enjoy the beauty of Diskit Monastery, ride a double-humped camel in Hunder. From Nubra, you’ll travel to the magical Pangong Lake, where the blue waters will leave you speechless. From Pangong Lake to travel to Hanle Spend a peaceful night by the lake. Located deep in the remote Changthang region, Hanle is where Ladakh feels untouched.No crowds. No noise. Just vast open landscapes and a sky filled with millions of stars.Home to one of the world’s highest observatories, Hanle offers a stargazing experience that feels almost unreal — a moment where you truly disconnect from everything. Heading back to Leh through the stunning Chang-La. Your trip ends with a final evening in Leh, where you can explore the local market and soak in the last moments of this incredible journey. As you fly back home, you’ll carry a heart full of memories and the spirit of Ladakh with you. Are you ready to explore this paradise?",
    duration: 7,
    nights: 6,
    route: '2N Leh - 1N Nubra - 1N Pangong - 1N Hanle - 1N Leh',
    price: 0,
    rating: 4.8,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',

    overviewPoints: [
      'Route: Leh → Nubra Valley → Pangong → Hanle → Demchok → Leh',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Leh.',
      'Bike Ride Starts From: Leh.',
      'Trip End: Leh.',
      'Highest Point: Khardung La (18,380 ft).',
      'Difficulty Level: Easy to Moderate .',
      'Best Time to Visit: May to September.',
      'Major Highlights: Khardung La, Pangong Lake, Hanle.'
    ],

    highlights: [
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Hanle Dark Sky Reserve & Astronomical Observatory',
      'Rezang La War Memorial & Tsaga La Pass',
      'Pangong Tso Lake & 3-Idiots Point',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Hunder Sand Dunes Bactrian Camel Safari & ATV Ride',
      'Magnetic Hill, Hall of Fame & Sangam Point',
      'Chumathang Hot Springs & Changthang Wildlife',
      'Shanti Stupa Sunset View & Leh Market',
      'Stargazing & Milky Way Photography at Hanle'
    ],
    inclusionsSummary: {
      hotels: 4,
      transfers: 6,
      experiences: 22,
      meals: 12
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & transfer to hotel in Leh',
        'Acclimatization ride along Leh-Srinagar Highway to Hall of Fame, Magnetic Hill & Sangam',
        'Mountain bike ride from Leh to Nubra Valley via Khardung La Pass (130 km, 5-6 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via Shyok River route (180 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Chushul, Rezang La & Tsaga La (165 km, 7-8 hrs)',
        'Return ride from Hanle to Leh via Chumathang Hot Springs & Upshi along Indus River (260 km, 7-8 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Photography',
          items: [
            'Pangong Tso Lake (14,270 ft) multi-hued blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Hanle & Changthang',
          title: 'Dark Sky Reserve & Frontiers',
          items: [
            'Rezang La War Memorial homage (1962 Sino-Indian War heroes)',
            'Crossing scenic Tsaga La Pass & Loma Checkpoint',
            'Hanle Monastery (historic 17th-century Gompa)',
            'Indian Astronomical Observatory (world’s highest optical telescope)',
            'Dark Sky Sanctuary pristine stargazing & Milky Way spotting',
            'Changthang wildlife spotting (Tibetan Wild Ass / Kiang, Marmots)',
            'Chumathang natural mineral hot springs visit'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (1 Night)', hotel: 'Deluxe Swiss Camps / Cottage Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Camps / Cottages' },
        { city: 'Hanle (1 Night)', hotel: 'Traditional Stargazing Homestay / Guesthouse' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '6 Dinners (Day 1 to Day 6)',
        '6 Breakfasts (Day 2 to Day 7)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Acclimatization Day',
        description: [
          'Transfer: Leh Airport to hotel in Leh',
          'Arrive at Leh Airport with breathtaking Himalayan aerial vistas',
          'Warm welcome & transfer to hotel in Leh',
          'Mandatory complete rest day for high-altitude acclimatization',
          'Evening gentle walk around Leh Main Market',
          'Tour briefing & bike allocation by Trip Captain & mechanic',
          'Overnight in Leh',
          'Meals: Dinner'
        ]
      },
      {
        day: 2,
        title: 'Leh Sightseeing & Acclimatization Ride: Sangam, Magnetic Hill & Shanti Stupa',
        description: [
          'Transfer: Leh local sightseeing ride circuit (approx 70 km roundtrip)',
          'Breakfast followed by orientation ride along the scenic Leh-Srinagar Highway',
          'Visit Hall of Fame Museum, Magnetic Hill & Gurudwara Pathar Sahib',
          'Witness the scenic confluence of Indus & Zanskar rivers at Sangam Point',
          'Evening visit to Shanti Stupa for panoramic sunset over Leh Valley',
          'Final bike checks and gear fitting for upcoming high-altitude circuit',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La Pass (5,359 m) — 130 km, 5-6 hrs',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (130 km, 5-6 hrs)',
          'Early morning ride flag-off towards Khardung La',
          'Scale Khardung La Pass (17,582 ft / 5,359 m) — iconic high mountain pass',
          'Descend into the vast white desert valley of Nubra',
          'Visit Diskit Monastery and the gigantic 106 ft Maitreya Buddha Statue',
          'Double-humped Bactrian camel safari & ATV rides on Hunder Sand Dunes',
          'Overnight in Nubra Valley Camps / Hotel',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 4,
        title: 'Nubra Valley to Pangong Lake via Shyok Route — 180 km, 5-6 hrs',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (180 km, 5-6 hrs)',
          'Morning breakfast in Nubra and start off-road trail along Shyok River',
          'Cross scenic riverbeds, rocky terrain and picturesque Ladakhi hamlets',
          'First breathtaking look of azure Pangong Lake (14,270 ft)',
          'Ride along the iconic shores & photoshoot at 3-Idiots point',
          'Sunset reflections and stargazing by lakeside camps',
          'Overnight in Pangong Lake Camps',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 5,
        title: 'Pangong Lake to Hanle via Chushul, Rezang La & Tsaga La — 165 km, 7-8 hrs',
        description: [
          'Transfer: Pangong Lake to Hanle via Chushul, Rezang La & Tsaga La (165 km, 7-8 hrs)',
          'Sunrise breakfast by Pangong Lake',
          'Ride through remote Changthang plateau towards Indo-China border region',
          'Pay tribute to 1962 war heroes at the historic Rezang La War Memorial',
          'Cross scenic Tsaga La Pass and Loma Bend checkpoint',
          'Arrive in remote astronomy village of Hanle (14,760 ft)',
          'Visit Hanle Monastery & world-famous Indian Astronomical Observatory',
          'Incredible Dark Sky Sanctuary stargazing & Milky Way photography',
          'Overnight in Hanle Homestay / Guesthouse',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 6,
        title: 'Hanle to Leh via Chumathang Hot Springs & Indus Valley — 260 km, 7-8 hrs',
        description: [
          'Transfer: Hanle to Leh via Chumathang Hot Springs & Upshi along Indus River (260 km, 7-8 hrs)',
          'Morning breakfast in remote Hanle village',
          'Ride along the surreal Changthang landscapes and wild Kiang (Tibetan wild ass) sightings',
          'Stop at Chumathang Hot Springs known for natural mineral waters',
          'Cruise along smooth tarmac of Indus Valley highway passing Upshi and Karu',
          'Reach Leh by evening & return bikes to base',
          'Celebratory dinner in Leh market',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 7,
        title: 'Departure from Leh — End of Epic Ladakh Expedition',
        description: [
          'Transfer: Hotel in Leh to Leh Airport (IXL)',
          'Morning breakfast at hotel',
          'Transfer to Leh Airport for return flight',
          'Depart with unforgettable memories of Khardung La, Pangong & Hanle',
          'Meals: Breakfast'
        ]
      }
    ],

    included: [
      'Stay for 6 nights – 3 nights in a hotel at Leh, 1 night in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso 1 Night in Hanle Homestay on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 7 )',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for  5 days (For Biking Option).',
      'Fuel for the bike(Leh to Leh)',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Change to- Environmental fees as applicable.'
    ],

    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],

    stays: [
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar'
    ],

    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-22', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-29', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-12', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-26', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-10', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-24', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-07', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-21', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-04', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-18', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-02', spots: 10 }
    ],
    paymentTerms: [
      'Short-Haul Packages: At booking: 25% booking advance is non-refundable, Within 45 days: Minimum 50% deduction, Within 30 days: Minimum 75% deduction, 20 days or less: 100% forfeited'
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹25,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹22,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹27,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹24,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹35,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹32,499' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],

    batchDates: [
      { month: 'May', ranges: ['16nd May - 22th May', '23rd May - 29th May ( Eid Holiday )'] },
      { month: 'June', ranges: ['6th June - 12th June', '20th June - 26th June'] },
      { month: 'July', ranges: ['4th July - 10th July', '18th July - 24th July'] },
      { month: 'Aug', ranges: ['1st Aug - 7th Aug', '15th Aug - 21st Aug', '29th Aug - 4th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 18th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 2nd Oct'] }
    ]
  },
  {
    id: '4',
    title: '8 Days Leh - Leh Bike Group Trip with Hanle , Umingla & Tso Moriri ( Excursion )',
    slug: 'leh-leh-bike-group-trip-hanle-umlingla-tso-moriri',
    image: '/images/LL4.PNG',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `

This 7 Nights - 8 Days Leh to Leh Umling La adventure is one of the most exciting ways to explore Ladakh’s famous high roads, valleys and wide open skies.
Starting and ending in Leh, you will ride through Sham Valley, cross Khardung La - one of the highest motorable passes in the world and reach the beautiful Nubra Valley with its cold desert and sand dunes.
The trip takes you next to the stunning Pangong Tso Lake, where the water changes colour as the sun moves across the sky.
After Pangong, you continue towards Hanle, a quiet village surrounded by mountains and clear night skies.
Then comes the most exciting part - a full-day ride to Umling La, the highest motorable pass on Earth with huge views that feel like the world is right under your feet.
Feel the adrenaline as you pass the iconic Rezang La War Memorial and camp under the starry skies at Hanle, home to India’s highest space observatory.
But the crown jewel? Reaching Umling-La — the world’s highest motorable pass at 5640 meters!
Throughout these 7 days, you will travel on thrilling roads, stay in simple and comfortable places, share stories around a bonfire, and see landscapes that change from green valleys to rocky mountains and blue lakes.
This tour gives you the real feel of Ladakh’s nature and open roads, without extra frills - just great routes, great views and great memories.`,
    duration: 8,
    nights: 7,
    route: '2N Leh - 1N Nubra - 1N Pangong - 2N Hanle - 1N Leh',
    price: 0,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',
    overviewPoints: [
      'Route: Leh → Sham Valley → Khardung la → Nubra Valley →  Pangong → Hanle  → Umingla → Demchok  →   Leh',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Leh.',
      'Bike Ride Starts From: Leh.',
      'Trip End: Leh.',
      'Highest Point: Umlingla La (19,024 ft).',
      'Difficulty Level: Moderate - Difficult.',
      'Best Time to Visit: May to September.',
      'Major Highlights: Khardung La, Nubra Valley, Pangong Lake, Hanle, Umingla, Tso Moriri.'
    ],
    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Sanctuary & Indian Astronomical Observatory',
      'Tso Moriri High-Altitude Lake (14,836 ft) & Kyagar Tso',
      'Puga Valley Geothermal Sulphur Springs',
      'Rezang La War Memorial & Tsaga La Pass',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Hunder Sand Dunes Bactrian Camel Safari',
      'Magnetic Hill, Hall of Fame & Sangam Point'
    ],
    inclusionsSummary: {
      hotels: 4,
      transfers: 7,
      experiences: 26,
      meals: 14
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & transfer to hotel in Leh',
        'Acclimatization ride along Leh-Srinagar Highway to Hall of Fame, Magnetic Hill & Sangam',
        'High-altitude mountain ride from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Off-road bike ride from Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Rezang La & Tsaga La (165 km, 7-8 hrs)',
        'Full-day high-altitude excursion to Umling La Pass (19,024 ft) & Demchok Border (150 km roundtrip, 6-7 hrs)',
        'Scenic long-distance ride from Hanle to Leh via Tso Moriri, Kyagar Tso, Puga Valley & Chumathang (289 km, 8-9 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Photography',
          items: [
            'Pangong Tso Lake (14,270 ft) multi-shade blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Hanle & Umling La',
          title: 'World Record Pass & Dark Sky',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,798 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La top',
            'Demchok village & Indo-China borderland exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Crossing scenic Tsaga La Pass & Loma Checkpoint',
            'Hanle Monastery (historic 17th-century Gompa)',
            'Indian Astronomical Observatory & Dark Sky Reserve stargazing'
          ]
        },
        {
          city: 'Tso Moriri & Puga Valley',
          title: 'Pristine Lakes & Geothermal Vents',
          items: [
            'Tso Moriri Lake (14,836 ft) & turquoise Kyagar Tso lake exploration',
            'Surreal Puga Valley bubbling geothermal sulphur vents & steam geysers',
            'Chumathang natural mineral hot springs visit',
            'Changthang wildlife spotting (Tibetan Wild Ass / Kiang, Marmots)'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (1 Night)', hotel: 'Deluxe Swiss Camps / Cottage Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Camps / Cottages' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '7 Dinners (Day 1 to Day 7)',
        '7 Breakfasts (Day 2 to Day 8)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Acclimatization Day',
        description: [
          'Transfer: Leh Airport to hotel in Leh',
          'Arrive at Leh Airport with stunning snow-capped mountain views',
          'Airport reception & transfer to hotel in Leh',
          'Mandatory day of rest for oxygen acclimatization',
          'Evening gentle stroll in Leh Market & briefing with Trip Leader',
          'Overnight in Leh',
          'Meals: Dinner'
        ]
      },
      {
        day: 2,
        title: 'Leh Sightseeing: Sangam, Magnetic Hill, Pathar Sahib & Shanti Stupa',
        description: [
          'Transfer: Leh local sightseeing circuit (approx 70 km roundtrip)',
          'Breakfast followed by test ride & bike allocation',
          'Visit Hall of Fame Museum, Magnetic Hill & Gurudwara Pathar Sahib',
          'Scenic stop at Indus-Zanskar Sangam confluence',
          'Sunset views from Shanti Stupa overlooking Leh city',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La (5,359 m) — 125 km, 5-6 hrs',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Breakfast & thrilling ride up to Khardung La (17,582 ft / 5,359 m)',
          'Celebrate summiting world’s most iconic motorable pass',
          'Descend into picturesque Nubra Valley along Shyok River',
          'Visit Diskit Monastery & 106 ft Maitreya Buddha Statue',
          'Camel safari on Hunder Sand Dunes amidst mountain backdrop',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 4,
        title: 'Nubra Valley to Pangong Lake via Shyok Route — 160 km, 5-6 hrs',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Morning breakfast & off-road adventure along Shyok River valley',
          'Arrive at Pangong Tso (14,270 ft) & marvel at its multi-shade blue waters',
          'Lakeside photography at 3-Idiots point & sunset walk',
          'Stargazing under unpolluted high-altitude night skies',
          'Overnight in Pangong Lake Camps',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 5,
        title: 'Pangong Lake to Hanle via Rezang La War Memorial — 165 km, 7-8 hrs',
        description: [
          'Transfer: Pangong Lake to Hanle via Rezang La & Tsaga La (165 km, 7-8 hrs)',
          'Lakeside sunrise breakfast & departure towards Changthang border region',
          'Visit the iconic Rezang La War Memorial & pay homage to Charlie Company heroes',
          'Cross Tsaga La Pass and drive along raw Tibetan plateau wilderness',
          'Arrive in Hanle — India’s first designated Dark Sky Sanctuary (14,760 ft)',
          'Visit Hanle Monastery & world’s highest telescope observatory',
          'Overnight in Hanle',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 6,
        title: 'Excursion to Umling La Pass (19,024 ft) — World’s Highest Motorable Pass',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok excursion roundtrip (150 km, 6-7 hrs)',
          'Early morning breakfast & prepare for the pinnacle ride of the expedition',
          'Ascend through high-altitude desert terrain to conquer Umling La Pass (19,024 ft / 5,798 m)',
          'Stand atop the Highest Motorable Road on Planet Earth — a world record achievement',
          'Photography at the world record milestone board overlooking Indo-China borderlands',
          'Visit Demchok border area & return to Hanle for warm evening celebration',
          'Overnight in Hanle',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 7,
        title: 'Hanle to Leh via Tso Moriri, Kyagar Tso, Puga & Chumathang — 289 km, 8-9 hrs',
        description: [
          'Transfer: Hanle to Leh via Tso Moriri, Kyagar Tso, Puga Valley & Chumathang (289 km, 8-9 hrs)',
          'Early breakfast & start long scenic expedition across southern Ladakh',
          'Visit pristine high-altitude lake of Tso Moriri & Kyagar Tso',
          'Witness bubbling geothermal sulphur vents in surreal Puga Valley',
          'Pass Chumathang Hot Springs and cruise back into Leh along Indus River',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 8,
        title: 'Departure from Leh — Fly Home with World Record Memories',
        description: [
          'Transfer: Hotel in Leh to Leh Airport (IXL)',
          'Morning breakfast at hotel',
          'Transfer to Leh Airport for onward journey',
          'Meals: Breakfast'
        ]
      }
    ],
    included: [
      'Stay for 7 nights – 3 nights in a hotel at Leh, 1 night in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso 2 Night in Hanle Homestay on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 8 )',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for  6 days (For Biking Option).',
      'Fuel for the bike(Leh to Leh)',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Change to- Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    stays: [
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar'
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-23', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-30', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-13', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-27', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-11', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-25', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-08', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-22', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-05', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-19', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-03', spots: 10 }
    ],
    paymentTerms: [
      'Short-Haul Packages: At booking: 25% booking advance is non-refundable, Within 45 days: Minimum 50% deduction, Within 30 days: Minimum 75% deduction, 20 days or less: 100% forfeited'
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹27,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹24,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹29,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹26,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹41,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹38,499' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    batchDates: [
      { month: 'May', ranges: ['16nd May - 23th May', '23rd May - 30th May ( Eid Holiday )'] },
      { month: 'June', ranges: ['6th June - 13th June', '20th June - 27th June'] },
      { month: 'July', ranges: ['4th July - 11th July', '18th July - 25th July'] },
      { month: 'Aug', ranges: ['1st Aug - 8th Aug', '15th Aug - 22st Aug', '29th Aug - 5th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 19th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 3rd Oct'] }
    ]
  },
  {
    id: '5',
    title: '8 Days Leh - Leh Bike Group Trip with Turtuk & Tso Moriri',
    slug: 'leh-leh-bike-group-trip-turtuk-tso-moriri',
    image: '/images/LL5.PNG',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `The Leh bike tour package is an incredible journey that takes you through the breathtaking landscapes of Ladakh.
Starting in Leh, you’ll spend your first day acclimatizing to the high altitude and relaxing at your hotel.
The next day is perfect for exploring Leh’s local attractions, like Shanti Stupa, the Hall of Fame, and the bustling Leh market.
The adventure begins as you ride to Nubra Valley via Khardung La, one of the world’s highest motorable passes.
You’ll visit the scenic Nubra Valley and even take a trip to the unique Turtuk Village, famous for its apricots, walnuts, and stunning views.
From Nubra, the journey continues to the mesmerizing Pangong Lake, known for its crystal-clear waters and serene beauty.
After enjoying the lake, you’ll ride to Tso Moriri, another stunning high-altitude lake, surrounded by mountains and raw wilderness.
The final leg of the journey takes you back to Leh through awe-inspiring routes like the Gata Loops, Moore Plains, and Tanglang-La.
Each day is filled with adventure, scenic beauty, and unforgettable memories.
As the trip concludes, you’ll fly back home with a heart full of happiness and stories to tell from this amazing biking adventure in Ladakh.`,
    duration: 8,
    nights: 7,
    route: '2N Leh - 2N Nubra - 1N Pangong - 1N Tso Moriri - 1N Leh',
    price: 0,
    rating: 4.8,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',
    overviewPoints: [
      'Route: Leh → Khardung La →  Nubra Valley → Turtuk →  Pangong → Tso Moriri → Leh',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Leh.',
      'Bike Ride Starts From: Leh.',
      'Trip End: Leh.',
      'Highest Point: Khardung La (18,380 ft).',
      'Difficulty Level: Easy to Moderate .',
      'Best Time to Visit: May to September.',
      'Major Highlights: Khardung La, Nubra Valley , Turtuk , Pangong Lake, Tso Moriri.'
    ],
    highlights: [
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Tso Moriri Sapphire Lake (Korzok - 14,836 ft)',
      'Turtuk Village & Tyakshi Indo-Pak Border',
      'Pangong Tso Lake & 3-Idiots Point',
      'Tanglang La Pass (17,480 ft / 5,328 m)',
      'Rezang La War Memorial & Tsaga La Pass',
      'Puga Valley Geothermal Sulphur Springs & Tsokar Salt Lake',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Hunder Sand Dunes Bactrian Camel Safari',
      'Magnetic Hill, Hall of Fame & Sangam Point'
    ],
    inclusionsSummary: {
      hotels: 4,
      transfers: 7,
      experiences: 25,
      meals: 14
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & transfer to hotel in Leh',
        'Leh local sightseeing orientation ride to Hall of Fame, Magnetic Hill & Sangam',
        'Mountain bike ride from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Full-day excursion to Turtuk Village & Tyakshi Indo-Pak Border along Shyok River (200 km, 7-8 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Tso Moriri via Rezang La, Tsaga La & Loma (175 km, 8-9 hrs)',
        'Return ride from Tso Moriri to Leh via Puga Valley, Tsokar Lake & Tanglang La Pass (220 km, 7-8 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Turtuk & Indo-Pak Border',
          title: 'Balti Heritage & Borderland',
          items: [
            'Turtuk Village heritage walk & ancient wooden houses',
            'Balti cultural interaction & apricot orchards exploration',
            'Traditional Balti cuisine & organic apricot tasting',
            'Tyakshi Village — last accessible Indian border post near LOC'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Photography',
          items: [
            'Pangong Tso Lake (14,270 ft) turquoise-to-blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Tso Moriri & High Passes',
          title: 'High Passes, Sapphire Lake & Geothermal Valley',
          items: [
            'Rezang La War Memorial homage (1962 heroics) & Tsaga La Pass',
            'Tso Moriri Lake (14,836 ft) & Korzok Monastery visit',
            'Puga Valley bubbling geothermal sulphur vents & steam geysers',
            'Tsokar high-altitude white salt lake exploration',
            'Crossing Tanglang La Pass (17,480 ft / 5,328 m) — 2nd highest pass in Ladakh',
            'Changthang wildlife spotting (Tibetan Wild Ass / Kiang, Marmots)'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (2 Nights)', hotel: 'Deluxe Swiss Camps / Cottage Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Camps / Cottages' },
        { city: 'Tso Moriri (1 Night)', hotel: 'Deluxe Lake View Camps / Guesthouse in Korzok' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '7 Dinners (Day 1 to Day 7)',
        '7 Breakfasts (Day 2 to Day 8)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Acclimatization Day',
        description: [
          'Transfer: Leh Airport to hotel in Leh',
          'Arrive at Leh Airport & transfer to hotel',
          'Complete rest day for high-altitude acclimatization',
          'Evening stroll in Leh Bazaar & tour briefing',
          'Overnight in Leh',
          'Meals: Dinner'
        ]
      },
      {
        day: 2,
        title: 'Leh Local Sightseeing: Magnetic Hill, Pathar Sahib & Shanti Stupa',
        description: [
          'Transfer: Leh local sightseeing ride circuit (approx 70 km roundtrip)',
          'Breakfast & test ride along Indus Valley',
          'Visit Hall of Fame, Magnetic Hill, Gurudwara Pathar Sahib & Sangam confluence',
          'Sunset views from Shanti Stupa overlooking Leh city',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La Pass (5,359 m) — 125 km, 5-6 hrs',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Ride over legendary Khardung La Pass (17,582 ft / 5,359 m)',
          'Descend into Nubra Valley & visit Diskit Monastery (106 ft Buddha Statue)',
          'Double-humped camel safari on Hunder Sand Dunes',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 4,
        title: 'Excursion to Turtuk Village & Tyakshi (Indo-Pak Border) — 200 km, 7-8 hrs',
        description: [
          'Transfer: Nubra Valley to Turtuk Village & Tyakshi Border excursion (200 km, 7-8 hrs)',
          'Scenic drive along Shyok River to Indo-Pakistan border region',
          'Explore traditional Balti village of Turtuk, apricot orchards & heritage museum',
          'Visit Tyakshi border village before returning to Hunder',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Pangong Lake via Shyok Route — 160 km, 5-6 hrs',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Ride through rugged Shyok River gorges and rocky water crossings',
          'Arrive at magnificent Pangong Tso (14,270 ft) & enjoy colour-changing views',
          'Photoshoot at 3-Idiots point & lakeside stargazing',
          'Overnight in Pangong Lake Camps',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 6,
        title: 'Pangong Tso to Tso Moriri via Chushul, Tsaga La & Loma — 175 km, 8-9 hrs',
        description: [
          'Transfer: Pangong Lake to Tso Moriri via Rezang La, Tsaga La & Loma (175 km, 8-9 hrs)',
          'Sunrise breakfast & ride along untouched Changthang landscapes',
          'Pay homage at Rezang La War Memorial & cross scenic Tsaga La Pass',
          'Pass Loma and Mahe Bridge to reach breathtaking Tso Moriri Lake (Korzok - 14,836 ft)',
          'Explore Korzok Monastery & witness sunset over the blue sapphire lake',
          'Overnight in Tso Moriri (Korzok)',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 7,
        title: 'Tso Moriri to Leh via Puga Geothermal Valley, Tsokar & Tanglang La — 220 km, 7-8 hrs',
        description: [
          'Transfer: Tso Moriri to Leh via Puga Valley, Tsokar Lake & Tanglang La Pass (220 km, 7-8 hrs)',
          'Morning walk along Tso Moriri shores & breakfast',
          'Explore steaming sulphur springs in Puga Valley & salt-encrusted Tsokar Lake',
          'Cross mighty Tanglang La Pass (17,480 ft / 5,328 m) — 2nd highest pass in Ladakh',
          'Descend into Indus Valley and arrive back in Leh for farewell celebration',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 8,
        title: 'Departure from Leh — Fly Home',
        description: [
          'Transfer: Hotel in Leh to Leh Airport (IXL)',
          'Breakfast at hotel',
          'Transfer to Leh Airport with extraordinary memories of Ladakh circuit',
          'Meals: Breakfast'
        ]
      }
    ],
    included: [
      'Stay for 7 nights – 3 nights in a hotel at Leh, 2 nights in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso 1 Night in Tso Moriri on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 8 )',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for  6 days (For Biking Option).',
      'Fuel for the bike(Leh to Leh)',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Change to- Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',

    stays: [
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Tso Moriri : Lake View Stay / Similar'
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-23', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-30', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-13', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-27', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-11', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-25', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-08', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-22', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-05', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-19', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-03', spots: 10 }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹27,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹24,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹29,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹26,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹41,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹38,499' }
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    batchDates: [
      { month: 'May', ranges: ['16nd May - 23th May', '23rd May - 30th May ( Eid Holiday )'] },
      { month: 'June', ranges: ['6th June - 13th June', '20th June - 27th June'] },
      { month: 'July', ranges: ['4th July - 11th July', '18th July - 25th July'] },
      { month: 'Aug', ranges: ['1st Aug - 8th Aug', '15th Aug - 22st Aug', '29th Aug - 5th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 19th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 3rd Oct'] }
    ]
  },
  {
    id: '6',
    title: '9 Days Leh - Leh Bike Group Trip with Hanle , Umling La  & Tso Moriri.',
    slug: 'leh-leh-bike-group-trip-hanle-umling-la-tso-moriri',
    image: '/images/LL6.jpg',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `This 8 Nights - 9 Days Leh to Leh Umling La adventure is one of the most exciting ways to explore Ladakh's famous high roads, valleys and wide open skies. Starting and ending in Leh, you will ride through Sham Valley, cross Khardung La - one of the highest motorable passes in the world and reach the beautiful Nubra Valley with its cold desert and sand dunes.
The trip takes you next to the stunning Pangong Tso Lake, where the water changes colour as the sun moves across the sky. After Pangong, you continue towards Hanle, a quiet village surrounded by mountains and clear night skies. Then comes the most exciting part - a full-day ride to Umling La, the highest motorable pass on Earth with huge views that feel like the world is right under your feet. Feel the adrenaline as you pass the iconic Rezang La War Memorial and camp under the starry skies at Hanle, home to India's highest space observatory. But the crown jewel? Reaching Umling-La — the world's highest motorable pass at 5640 meters! 
Throughout these 7 days, you will travel on thrilling roads, stay in simple and comfortable places, share stories around a bonfire, and see landscapes that change from green valleys to rocky mountains and blue lakes. This tour gives you the real feel of Ladakh's nature and open roads, without extra frills - just great routes, great views and great memories.`,

    duration: 9,
    nights: 8,
    route: '2N Leh - 1N Nubra - 1N Pangong - 2N Hanle - 1N Tso Moriri - 1N Leh',
    price: 0,
    rating: 4.9,
    difficulty: 'Hard',
    groupSize: 12,
    tripType: 'India',
    overviewPoints: [
      'Route: Leh → Sham Valley → Khardung la → Nubra Valley →  Pangong → Hanle  → Umingla → Demchok  → Tso Moriri -  Leh',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Leh.',
      'Bike Ride Starts From: Leh.',
      'Trip End: Leh.',
      'Highest Point: Umling La (19,038 ft).',
      'Difficulty Level: Moderate - Difficult.',
      'Best Time to Visit: May to September.',
      'Major Highlights: Khardung La, Nubra Valley , Pangong Lake, Hanle , Uming la , Tso Moriri.'
    ],
    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Reserve & Indian Astronomical Observatory',
      'Tso Moriri High-Altitude Sapphire Lake (14,836 ft)',
      'Rezang La War Memorial & Tsaga La Pass',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Tanglang La Pass (17,480 ft / 5,328 m)',
      'Puga Valley Geothermal Sulphur Springs & Tsokar Salt Lake',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Magnetic Hill, Hall of Fame & Sangam Point'
    ],
    inclusionsSummary: {
      hotels: 5,
      transfers: 8,
      experiences: 28,
      meals: 16
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & transfer to hotel in Leh',
        'Leh local sightseeing orientation ride to Hall of Fame, Magnetic Hill & Sangam',
        'Mountain bike ride from Leh to Nubra Valley via Khardung La Pass (130 km, 5-6 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Rezang La & Tsaga La (165 km, 7-8 hrs)',
        'Full-day excursion to Umling La Pass (19,024 ft) & Demchok Border (150 km roundtrip, 6-7 hrs)',
        'High-altitude ride from Hanle to Tso Moriri via Mahe Bridge & Kyagar Tso (160 km, 6-7 hrs)',
        'Return ride from Tso Moriri to Leh via Puga Valley, Tsokar Lake & Tanglang La Pass (220 km, 7-8 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Photography',
          items: [
            'Pangong Tso Lake (14,270 ft) multi-hued blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Hanle & Umling La',
          title: 'World Record Pass & Dark Sky',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,798 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La top',
            'Demchok village & Indo-China borderland exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Crossing scenic Tsaga La Pass & Loma Checkpoint',
            'Hanle Monastery (historic 17th-century Gompa)',
            'Indian Astronomical Observatory & Dark Sky Reserve stargazing'
          ]
        },
        {
          city: 'Tso Moriri & High Passes',
          title: 'Pristine Lake & Geothermal Valley',
          items: [
            'Tso Moriri Lake (14,836 ft) & Korzok village exploration',
            'Kyagar Tso high-altitude turquoise lake stop',
            'Puga Valley bubbling geothermal sulphur vents & steam geysers',
            'Tsokar high-altitude white salt lake exploration',
            'Crossing Tanglang La Pass (17,480 ft / 5,328 m) — 2nd highest pass in Ladakh',
            'Changthang wildlife spotting (Tibetan Wild Ass / Kiang, Marmots)'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (1 Night)', hotel: 'Deluxe Swiss Camps / Cottage Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Camps / Cottages' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' },
        { city: 'Tso Moriri (1 Night)', hotel: 'Deluxe Lake View Camps / Guesthouse in Korzok' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '8 Dinners (Day 1 to Day 8)',
        '8 Breakfasts (Day 2 to Day 9)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh & Acclimatization Day',
        description: [
          'Transfer: Leh Airport to hotel in Leh',
          'Arrive at Leh Airport with aerial views of snow peaks & transfer to hotel',
          'Mandatory day of rest for oxygen acclimatization',
          'Evening walk to Leh market & briefing by Trip Captain',
          'Overnight in Leh',
          'Meals: Dinner'
        ]
      },
      {
        day: 2,
        title: 'Leh Sightseeing: Sangam, Magnetic Hill, Pathar Sahib & Shanti Stupa',
        description: [
          'Transfer: Leh local sightseeing circuit (approx 70 km roundtrip)',
          'Breakfast and acclimatization ride along Indus River',
          'Visit Hall of Fame Museum, Magnetic Hill, Gurudwara Pathar Sahib & Sangam confluence',
          'Catch golden sunset over Leh from Shanti Stupa',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La Pass (5,359 m) — 130 km, 5-6 hrs',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (130 km, 5-6 hrs)',
          'Ascend and cross legendary Khardung La Pass (17,582 ft / 5,359 m)',
          'Visit Diskit Monastery & 106 ft Maitreya Buddha Statue',
          'Camel ride and ATV adventures on Hunder Sand Dunes',
          'Overnight in Nubra Valley',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 4,
        title: 'Nubra Valley to Pangong Lake via Shyok Route — 160 km, 5-6 hrs',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Ride along rugged Shyok River gorges and scenic river crossings',
          'Reach azure Pangong Tso (14,270 ft) & witness colour changes across the lake',
          'Lakeside photoshoot at 3-Idiots point & magical evening bonfire',
          'Overnight in Pangong Lake Camps',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 5,
        title: 'Pangong Lake to Hanle via Rezang La War Memorial — 165 km, 7-8 hrs',
        description: [
          'Transfer: Pangong Lake to Hanle via Rezang La & Tsaga La (165 km, 7-8 hrs)',
          'Sunrise breakfast by Pangong Lake',
          'Ride through remote Changthang plateau towards Indo-China border',
          'Pay tribute to 1962 heroes at Rezang La War Memorial',
          'Cross Tsaga La Pass and Loma Checkpoint to reach Hanle (14,760 ft)',
          'Stargazing at Hanle Dark Sky Reserve',
          'Overnight in Hanle',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 6,
        title: 'Hanle to Umling La Pass (19,024 ft) — World’s Highest Motorable Pass',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok excursion roundtrip (150 km, 6-7 hrs)',
          'Early breakfast and ride to conquer Umling La Pass (19,024 ft / 5,798 m)',
          'Stand on the world’s highest motorable road & photo milestone session',
          'Visit Demchok village & return to Hanle for evening celebration',
          'Overnight in Hanle',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 7,
        title: 'Hanle to Tso Moriri (Korzok) via Mahe Bridge & Kyagar Tso — 160 km, 6-7 hrs',
        description: [
          'Transfer: Hanle to Tso Moriri via Mahe Bridge & Kyagar Tso (160 km, 6-7 hrs)',
          'Morning breakfast in Hanle and ride across raw Changthang wilderness',
          'Spot wildlife including Tibetan Wild Ass (Kiang), Black-Necked Cranes and Marmots',
          'Arrive at stunning high-altitude lake of Tso Moriri (Korzok - 14,836 ft)',
          'Sunset reflections along the pristine mountain-fringed lake',
          'Overnight in Tso Moriri',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 8,
        title: 'Tso Moriri to Leh via Puga Geothermal Valley, Tsokar & Tanglang La — 220 km, 7-8 hrs',
        description: [
          'Transfer: Tso Moriri to Leh via Puga Valley, Tsokar Lake & Tanglang La Pass (220 km, 7-8 hrs)',
          'Breakfast with panoramic views of Tso Moriri',
          'Explore steaming geothermal sulphur springs in Puga Valley & salt lake Tsokar',
          'Cross mighty Tanglang La Pass (17,480 ft / 5,328 m)',
          'Scenic descent to Leh via Upshi & Karu for farewell dinner',
          'Overnight in Leh',
          'Meals: Breakfast & Dinner'
        ]
      },
      {
        day: 9,
        title: 'Departure from Leh — Fly Home',
        description: [
          'Transfer: Hotel in Leh to Leh Airport (IXL)',
          'Breakfast at hotel',
          'Transfer to Leh Airport with a heart full of high-altitude adventures',
          'Meals: Breakfast'
        ]
      }
    ],
    included: [
      'Stay for 8 nights – 3 nights in a hotel at Leh, 1 nights in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso 2 Nights in Hanle Homestay , 1 Night in Tso Moriri on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 9 )',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for  7 days (For Biking Option).',
      'Fuel for the bike(Leh to Leh)',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Change to- Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    stays: [
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar.',
      'Tso Moriri : Lake View Stay / Similar.'
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-24', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-31', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-14', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-28', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-12', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-26', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-09', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-23', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-06', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-20', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-04', spots: 10 }
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹29,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹26,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹30,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹28,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹44,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹41,499' }
    ],
    batchDates: [
      { month: 'May', ranges: ['16nd May - 24th May', '23rd May - 31st May ( Eid Holiday )'] },
      { month: 'June', ranges: ['6th June - 14th June', '20th June - 28th June'] },
      { month: 'July', ranges: ['4th July - 12th July', '18th July - 26th July'] },
      { month: 'Aug', ranges: ['1st Aug - 9th Aug', '15th Aug - 23rd Aug', '29th Aug - 6th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 20th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 4th Oct'] }
    ]
  },
  {
    id: '7',
    title: '12 Days Delhi - Leh - Delhi Group Trip with Hanle , Turtuk , Umling La  & Tso Moriri.',
    slug: 'delhi-leh-delhi-group-trip-hanle-turtuk-umling-la-tso-moriri',
    image: '/images/LL7.jpg',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',

    description: `Get ready for the ultimate adventure with this Ladakh Bike Trip or Leh Ladakh Road Trip, where you will ride through some of the highest motorable roads in the world! Whether you choose to conquer the rugged terrains on a bike or travel in a comfortable vehicle, this journey will take you through breathtaking landscapes, high mountain passes, and serene valleys.

Starting from the lush green hills of Manali, you will travel through the legendary Atal Tunnel, crossing into the remote and stunning lands of Lahaul Valley. Witness the beauty of Sarchu, Pangong Lake, Nubra Valley, and Tso Moriri, each offering unique landscapes, from cold deserts to crystal-clear lakes. Ride through the famous Khardung La, one of the highest motorable roads in the world, and reach the ultimate challenge—Umling La (5,640m), the highest motorable road on Earth!

Along the way, experience thrilling river crossings, witness Buddhist monasteries, spot rare Himalayan wildlife, and relax in traditional homestays. You can even ride camels in the sand dunes of Hunder and camp under the starry skies of Pangong.

This journey is not just about the road—it's about the adventure, the stories, and the unforgettable memories that come with it. If you crave excitement, this Leh Ladakh Trip Package is the experience of a lifetime!`,

    duration: 12,
    nights: 11,
    route: '1N Manali - 1N Sarchu - 1N Leh - 2N Nubra - 1N Pangong - 2N Hanle - 1N Leh - 1N Jispa',
    price: 38000,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',

    overviewPoints: [
      'Route: Delhi → Manali → Sarchu → Leh → Nubra Valley → Turtuk → Pangong Tso → Hanle → Umling La → Demchok → Tso Moriri → Leh → Jispa → Manali → Delhi',
      'Duration: 11 Nights / 12 Days.',
      'Trip Start: Delhi',
      'Bike Ride Starts From: Manali',
      'Trip End: Delhi',
      'Highest Point: Umling La (19,024 ft).',
      'Difficulty Level: Moderate - Difficult.',
      'Best Time to Visit: May to September.',
      'Major Highlights: Manali, Sarchu, Khardung La, Leh, Nubra Valley, Turtuk, Pangong Lake, Hanle, Umling La, Demchok, Tso Moriri, Jispa.'
    ],

    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Sanctuary & Indian Astronomical Observatory',
      'Turtuk Village & Tyakshi Indo-Pak Border',
      'Tso Moriri High-Altitude Sapphire Lake (14,836 ft)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Baralacha La, Tanglang La & Gata Loops 21 Hairpin Bends',
      'Atal Tunnel (9.02 km) & Sissu Waterfall',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Rezang La War Memorial & Changthang Wildlife'
    ],
    inclusionsSummary: {
      hotels: 7,
      transfers: 10,
      experiences: 31,
      meals: 20
    },
    summaryDetails: {
      transfers: [
        'Overnight AC Volvo coach transfer from Delhi / Chandigarh to Manali',
        'High-altitude mountain ride from Manali to Sarchu via Atal Tunnel & Baralacha La Pass (175 km, 7-8 hrs)',
        'Expedition ride from Sarchu to Leh via Gata Loops, Moore Plains & Tanglang La Pass (260 km, 7-8 hrs)',
        'Scenic ride from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Full-day excursion to Turtuk Village & Tyakshi Indo-Pak Border along Shyok River (200 km, 7-8 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Chushul & Rezang La (165 km, 8-9 hrs)',
        'Full-day excursion to Umling La Pass (19,024 ft) & Demchok Border (200 km roundtrip, 7-8 hrs)',
        'Scenic long-distance ride from Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
        'Return ride from Leh to Jispa via Tanglang La, Moore Plains & Baralacha La (260 km, 8-9 hrs)',
        'Scenic ride from Jispa to Manali via Sissu & Atal Tunnel (135 km, 4-5 hrs)',
        'Overnight AC Volvo coach transfer from Manali to Delhi'
      ],
      activities: [
        {
          city: 'Manali & Lahaul Valley',
          title: 'Gateway & High Mountain Passes',
          items: [
            'Hadimba Devi Temple visit amidst deodar forests',
            'Scenic hike to Jogini Waterfalls & Vashisht hot springs',
            'Passing through Atal Tunnel (9.02 km engineering marvel)',
            'Crossing Baralacha La Pass (16,043 ft / 4,890 m)',
            'Emerald Suraj Tal & Deepak Tal high-altitude lakes',
            'Sissu Waterfall view in Lahaul Valley'
          ]
        },
        {
          city: 'Leh & Manali Highway Circuit',
          title: 'Iconic Passes & Bends',
          items: [
            'Conquering 21 hairpin bends of Gata Loops (4,669 m)',
            'Crossing Nakee La (4,738 m) & Lachung La (5,065 m) passes',
            'Cruising across the vast 50 km Moore Plains (4,000+ m)',
            'Crossing Tanglang La Pass (17,480 ft / 5,328 m)',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar cultural walk & shopping'
          ]
        },
        {
          city: 'Nubra Valley & Turtuk',
          title: 'Dunes, Monasteries & Borderland',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Turtuk Village heritage walk & ancient wooden homes',
            'Balti cultural interaction & organic apricot tasting',
            'Turtuk Yabgo Royal Palace & Shyok War Memorial'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Sunset',
          items: [
            'Pangong Tso Lake (14,270 ft) turquoise-to-blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise photography at Pangong',
            'Lakeside bonfire evening under starry skies'
          ]
        },
        {
          city: 'Hanle, Umling La & Tso Moriri',
          title: 'World Record Pass, Dark Sky & Sapphire Lake',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,640 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La summit',
            'Demchok village & Indo-China border post exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Hanle Monastery (17th century) & Indian Astronomical Observatory',
            'Pristine Dark Sky Reserve stargazing & Milky Way spotting',
            'Tso Moriri high-altitude lake (14,836 ft) exploration',
            'Chumathang natural mineral hot springs visit'
          ]
        }
      ],
      accommodation: [
        { city: 'Manali (1 Night)', hotel: 'Standard / Deluxe Hotel' },
        { city: 'Sarchu (1 Night)', hotel: 'Deluxe Swiss Camps with attached washrooms' },
        { city: 'Leh (2 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (2 Nights)', hotel: 'Deluxe Swiss Camps / Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Cottages / Camps' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' },
        { city: 'Jispa (1 Night)', hotel: 'Riverside Camps / Hotel in Jispa' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '10 Dinners (Day 1 to Day 10)',
        '10 Breakfasts (Day 2 to Day 11)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 0,
        title: 'Departure From Delhi / Chandigarh to Manali',
        description: [
          'Transfer: Overnight AC Volvo Coach from Delhi / Chandigarh to Manali (530 km, 12-14 hrs)',
          'Report at Delhi / Chandigarh pickup point in the evening.',
          'Board the comfortable AC Volvo coach for Manali.',
          'Overnight semi-sleeper Volvo journey through the Himalayas.'
        ]
      },
      {
        day: 1,
        title: 'Arrival in Manali | Acclimatization & Local Exploration',
        description: [
          'Transfer: Manali bus stand to hotel in Manali',
          'Arrive in Manali (Valley of Gods) in the morning and transfer to your hotel.',
          'Check-in, relax, and freshen up after the overnight journey.',
          'Visit the historic Hadimba Devi Temple amidst towering deodar forests.',
          'Take a scenic hike to the breathtaking Jogini Waterfalls.',
          'Visit Vashisht Village to experience the natural healing sulphur hot springs.',
          'Stroll through Mall Road & Old Manali for local cafe hopping and shopping.',
          'Evening trip briefing, safety orientation, and riding gear allocation.',
          'Overnight in Manali.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Manali to Sarchu via Atal Tunnel & Baralacha La [175 km / 7-8 hrs]',
        description: [
          'Transfer: Manali to Sarchu via Atal Tunnel & Baralacha La Pass (175 km, 7-8 hrs)',
          'Early morning departure from Manali towards Sarchu via the Leh-Manali Highway.',
          'Drive through the engineering marvel, Atal Tunnel (9.02 km), entering Lahaul Valley.',
          'Cruise along the scenic Chandra River passing Keylong, Darcha, Patsio, and Zingzing Bar.',
          'Witness the emerald-green high altitude Suraj Tal Lake (source of the Bhaga River).',
          'Scale the challenging Baralacha La Pass (4,890 m / 16,043 ft).',
          'Arrive at the high-altitude windswept plains of Sarchu (4,290 m).',
          'Check-in to your deluxe Swiss camps and acclimatize under a starlit Himalayan sky.',
          'Overnight in Sarchu.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Sarchu to Leh via Gata Loops, Moore Plains & Tanglang La [260 km / 7-8 hrs]',
        description: [
          'Transfer: Sarchu to Leh via Gata Loops, Moore Plains & Tanglang La Pass (260 km, 7-8 hrs)',
          'Post-breakfast ride from Sarchu to Leh crossing the high-altitude border.',
          'Conquer the legendary 21 hairpin bends of Gata Loops (4,669 m).',
          'Cross the high mountain passes: Nakee La (4,738 m) and Lachung La (5,065 m).',
          'Stop for a hot lunch at the rugged settlement of Pang.',
          'Cruise through the picturesque Moore Plains – a 50 km straight plateau at 4,000+ m.',
          'Scale the second-highest pass on the highway, Tanglang La (5,328 m / 17,480 ft).',
          'Descend through Upshi and Karu along the Indus River valley to reach Leh.',
          'Check-in to your hotel in Leh, relax, and enjoy a warm dinner.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Leh to Nubra Valley via Khardung La & Diskit Monastery [125 km / 5-6 hrs]',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Morning visit to Shanti Stupa for panoramic 360-degree views of Leh town and the Stok range.',
          'Embark on a thrilling ride north towards Nubra Valley via Khardung La.',
          'Summit the world-renowned Khardung La Pass (5,359 m / 17,582 ft).',
          'Descend into the scenic Shyok Valley and reach Diskit.',
          'Visit the historic 14th-century Diskit Monastery and the towering 106-foot Maitreya Buddha.',
          'Ride to the white sand dunes of Hunder.',
          'Experience a double-humped Bactrian camel safari and desert ATV rides across the dunes.',
          'Check-in to your hotel/campsite in Nubra Valley for a cozy evening.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Turtuk Village Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Nubra Valley to Turtuk Village & Tyakshi Border excursion (200 km, 7-8 hrs)',
          'Morning drive towards Turtuk – India’s northernmost frontier village opened to tourists in 2010.',
          'Ride along the raging Shyok River through dramatic gorge landscapes.',
          'Explore Turtuk village, steeped in unique Balti heritage, apricot orchards, and wooden houses.',
          'Visit the historic Turtuk Yabgo Royal Palace and the Shyok War Memorial.',
          'Interact with friendly local villagers and taste organic fresh apricots and walnuts.',
          'Return to Nubra Valley by late afternoon.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Nubra Valley to Pangong Tso via Shyok River Route [160 km / 5-6 hrs]',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Morning departure from Nubra Valley towards the iconic Pangong Tso.',
          'Ride along the scenic Shyok River route through Agham and Shyok villages.',
          'First glimpse of the mesmerizing, color-changing turquoise waters of Pangong Lake (4,350 m / 14,270 ft).',
          'Stroll along the world’s highest saltwater lake and snap photos at the famous 3-Idiots movie point.',
          'Witness a magical Himalayan sunset painting the lake in shades of sapphire and amber.',
          'Check-in to lake-view deluxe cottages/camps for a serene bonfire evening.',
          'Overnight near Pangong Lake.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Pangong Tso to Hanle via Rezang La War Memorial [165 km / 8-9 hrs]',
        description: [
          'Transfer: Pangong Lake to Hanle via Chushul & Rezang La War Memorial (165 km, 8-9 hrs)',
          'Witness an unforgettable sunrise over the crystalline blue waters of Pangong Lake.',
          'Post-breakfast journey towards the remote astronomical paradise of Hanle.',
          'Ride past Chushul village and visit the legendary Rezang La War Memorial.',
          'Pay homage to the 114 brave soldiers of Charlie Company (1962 Sino-Indian War).',
          'Cross the Indus River via Loma Bridge and ride through the pristine Changthang Wildlife Sanctuary.',
          'Arrive in Hanle village, one of the world’s highest inhabited plateaus.',
          'Check-in to your traditional homestay and stargaze under India’s premier Dark Sky Reserve.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Hanle to Umling La Pass (19,024 ft) & Demchok Frontier Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok Frontier excursion roundtrip (200 km, 7-8 hrs)',
          'Post-breakfast adventure to conquer the highest motorable road on the planet.',
          'Ascend through Photi La Pass (5,524 m) across raw, lunar-like mountain terrain.',
          'Summit Umling La Pass at a record-shattering 19,024 ft (5,640 m) – higher than Everest Base Camp.',
          'Celebrate your achievement and click iconic milestone photos with your bike/group.',
          'Ride down towards Demchok, the last Indian border outpost on the Indo-China frontier.',
          'Visit the historic 17th-century Hanle Monastery and view the Indian Astronomical Observatory.',
          'Return to your Hanle homestay for a hearty local dinner.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 9,
        title: 'Hanle to Leh via Tso Moriri Lake [289 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
          'Morning departure from Hanle towards the pristine Tso Moriri Lake.',
          'Ride via Loma Bridge and Mahe along the turquoise Indus and Chumathang hot springs.',
          'Arrive at the majestic Tso Moriri (4,522 m / 14,836 ft), India’s largest and highest high-altitude wetland lake.',
          'Spot rare Himalayan migratory birds including the Black-necked Crane and Bar-headed Goose.',
          'Continue the scenic drive past Upshi, Karu, and Thiksey to arrive back in Leh.',
          'Check-in to your hotel in Leh, relax, and explore Leh Main Bazaar for souvenirs and cafes.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 10,
        title: 'Leh to Jispa via Tanglang La, Moore Plains & Baralacha La [260 km / 8-9 hrs]',
        description: [
          'Transfer: Leh to Jispa via Tanglang La, Moore Plains & Baralacha La Pass (260 km, 8-9 hrs)',
          'Morning departure from Leh on the return leg towards Jispa.',
          'Cross Tanglang La Pass (5,328 m) and cruise the vast 50 km stretch of Moore Plains.',
          'Traverse Lachung La (5,065 m) and Nakee La (4,738 m).',
          'Descend the hairpin turns of Gata Loops to Sarchu and continue towards Baralacha La (4,890 m).',
          'Pass the serene Deepak Tal and Suraj Tal lakes before descending through Darcha into Jispa.',
          'Check-in to your riverside campsite/hotel in Jispa along the Bhaga River.',
          'Overnight in Jispa.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 11,
        title: 'Jispa to Manali via Atal Tunnel | Departure to Delhi [135 km / 4-5 hrs]',
        description: [
          'Transfer: Jispa to Manali via Sissu & Atal Tunnel (135 km, 4-5 hrs) & Evening Volvo to Delhi',
          'Post-breakfast scenic ride from Jispa towards Manali.',
          'Drive through Keylong, Sissu waterfalls, and cross the engineering marvel of Atal Tunnel.',
          'Pass through Solang Valley and arrive in Manali by afternoon.',
          'Free time in Manali for last-minute shopping or relaxing at Old Manali cafes.',
          'Board the evening overnight Volvo coach back to Delhi.',
          'Overnight journey in Volvo.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 12,
        title: 'Arrival in Delhi | Trip Concludes',
        description: [
          'Arrive in Delhi in the morning.',
          'Trip concludes with lifelong memories of the ultimate Leh-Ladakh, Umling La & Changthang expedition.'
        ]
      }
    ],

    included: [
      'Volvo transfer from Delhi to Manali & back.',
      'Bike Rent for Sarchu to Sarchu (For Biking Option).',
      'Fuel for the bike as per the itinerary.',
      'Entire travel from Manali to Manali by tempo traveler/cab (For Tempo Traveler Option)',
      'Stay for 10 nights – 1 night in a hotel at Manali, 2 night in camps at Sarchu, 2 night in a hotel at Leh, 2 night in a hotel at Nubra Valley, 1 night in cottages at Pangong Tso, & 2 Nights in Hanle in Cottage/Homestay on triple sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 2 & Dinner Day 11 )',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Elbow Guards, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Team Captain throughout the trip.',
      'Mechanical Backup. Daily bike check up.',
      'Spare wheels will be carried in case of puncture so that you don\'t have to wait.',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Medical Kit & An Oxygen Cylinder 24X7 in the car in case of emergency.'
    ],

    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],

    stays: [
      'Manali : Hotel Conifer / Similar',
      'Sarchu : Deluxe Camp Stay',
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar',
      'Hanle : Aurora Cabins / Similar'
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹36,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹33,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹38,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹35,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹49,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹46,499' }
    ],

    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-27', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-17', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-15', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-12', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-23', spots: 10 }
    ],

    batchDates: [
      { month: 'May', ranges: ['16 May - 27 May', '23 May - 3 June'] },
      { month: 'June', ranges: ['6 June - 17 June', '20 June - 1 July'] },
      { month: 'July', ranges: ['4 July - 15 July', '18 July - 29 July'] },
      { month: 'Aug', ranges: ['1 Aug - 12 Aug', '15 Aug - 26 Aug', '29 Aug - 9 Sept'] },
      { month: 'Sept', ranges: ['12 Sept - 23 Sept', '26 Sept - 7 Oct'] }
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',

  },
  {
    id: '8',
    title: '12 Days Delhi - Leh - Srinagar Group Trip with Turtuk, Hanle, Umling La & Tso Moriri.',
    slug: 'delhi-leh-srinagar-group-trip-turtuk-hanle-umling-la-tso-moriri',
    image: '/images/LL10.PNG',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `This value-edition trip in the Himalayas is where you don’t just see Ladakh, you experience its highest roads and most untouched lakes. On this 11-day journey you will travel from Srinagar to Leh, deep into Hanle, all the way to Umling La - one of the highest motorable roads in the world, and to the stunning blue waters of Tso Moriri, before ending in Manali.


The trip begins in the green valleys of Srinagar and slowly climbs into the dramatic landscapes of Ladakh. You cross high mountain passes, drive through wide cold deserts, and witness changing colours of Pangong Lake. In Leh, you explore monasteries and local markets. In Hanle, you experience peaceful villages and clear night skies filled with stars.


The real highlight is the drive to Umling La, where the air feels thin and the views feel endless. Standing there is a moment you will never forget. Tso Moriri adds another magical touch, with its calm waters surrounded by mountains and very few crowds.


Long scenic drives, simple mountain stays, and raw landscapes make this journey special. If you are looking for a complete Ladakh trip package that covers Srinagar, Leh, Umling La, Tso Moriri, and Manali in one route, this adventure gives you the full Himalayan experience in its purest form.
`,

    duration: 12,
    nights: 11,
    route: '1N Manali - 1N Sarchu - 1N Leh - 2N Nubra - 1N Pangong - 2N Hanle - 1N Leh - 1N Kargil - 1N Srinagar',
    price: 38000,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',

    overviewPoints: [
      'Route: Delhi → Manali → Sarchu → Leh → Nubra Valley → Turtuk → Pangong → Hanle → Umling La → Demchok → Tso Moriri → Leh → Kargil → Srinagar',
      'Duration: 11 Nights / 12 Days.',
      'Trip Start: Delhi',
      'Bike Ride Starts From: Manali',
      'Trip End: Srinagar',
      'Highest Point: Umling La (19,024 ft).',
      'Difficulty Level: Moderate - Difficult.',
      'Best Time to Visit: May to September.',
      'Major Highlights: Manali, Sarchu, Khardung La, Leh, Nubra Valley, Turtuk, Pangong Lake, Hanle, Umling La, Demchok, Tso Moriri, Kargil, Srinagar.'
    ],

    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Sanctuary & Indian Astronomical Observatory',
      'Turtuk Village & Tyakshi Indo-Pak Border',
      'Tso Moriri High-Altitude Sapphire Lake (14,836 ft)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Zoji La Pass (3,528 m) & Kargil War Memorial Drass',
      'Baralacha La, Gata Loops & Moore Plains',
      'Dal Lake Srinagar & Sonamarg Meadows',
      'Diskit Monastery & 106 ft Maitreya Buddha'
    ],
    inclusionsSummary: {
      hotels: 8,
      transfers: 10,
      experiences: 36,
      meals: 21
    },
    summaryDetails: {
      transfers: [
        'Overnight AC Volvo coach transfer from Delhi / Chandigarh to Manali',
        'Mountain ride from Manali to Sarchu via Atal Tunnel & Baralacha La Pass (175 km, 7-8 hrs)',
        'Expedition ride from Sarchu to Leh via Gata Loops, Moore Plains & Tanglang La Pass (260 km, 7-8 hrs)',
        'Scenic ride from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Full-day excursion to Turtuk Village & Tyakshi Indo-Pak Border along Shyok River (200 km, 7-8 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Chushul & Rezang La (165 km, 8-9 hrs)',
        'Full-day excursion to Umling La Pass (19,024 ft) & Demchok Border (200 km roundtrip, 7-8 hrs)',
        'Scenic long-distance ride from Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
        'Scenic highway ride from Leh to Kargil via Lamayuru, Fotu La & Sangam (230 km, 7-8 hrs)',
        'Mountain ride from Kargil to Srinagar via Drass, Zoji La Pass & Sonamarg (200 km, 8-9 hrs)',
        'Hotel check-out and private transfer to Srinagar Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Manali & Lahaul Valley',
          title: 'Gateway & High Passes',
          items: [
            'Hadimba Devi Temple visit amidst deodar forests',
            'Scenic hike to Jogini Waterfalls & Vashisht hot springs',
            'Passing through Atal Tunnel (9.02 km engineering marvel)',
            'Crossing Baralacha La Pass (16,043 ft / 4,890 m)',
            'Emerald Suraj Tal & Deepak Tal high-altitude lakes'
          ]
        },
        {
          city: 'Leh & Manali Highway Circuit',
          title: 'Iconic Passes & Bends',
          items: [
            'Conquering 21 hairpin bends of Gata Loops (4,669 m)',
            'Crossing Nakee La (4,738 m) & Lachung La (5,065 m) passes',
            'Cruising across the vast 50 km Moore Plains (4,000+ m)',
            'Crossing Tanglang La Pass (17,480 ft / 5,328 m)',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar cultural walk & shopping'
          ]
        },
        {
          city: 'Nubra Valley & Turtuk',
          title: 'Dunes, Monasteries & Borderland',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Turtuk Village heritage walk & ancient wooden homes',
            'Balti cultural interaction & organic apricot tasting',
            'Turtuk Yabgo Royal Palace & Shyok War Memorial'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Sunset',
          items: [
            'Pangong Tso Lake (14,270 ft) turquoise-to-blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise photography at Pangong',
            'Lakeside bonfire evening under starry skies'
          ]
        },
        {
          city: 'Hanle, Umling La & Tso Moriri',
          title: 'World Record Pass, Dark Sky & Sapphire Lake',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,640 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La summit',
            'Demchok village & Indo-China border post exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Hanle Monastery (17th century) & Indian Astronomical Observatory',
            'Pristine Dark Sky Reserve stargazing & Milky Way spotting',
            'Tso Moriri high-altitude lake (14,836 ft) exploration',
            'Chumathang natural mineral hot springs visit'
          ]
        },
        {
          city: 'Kargil & Kashmir Valley',
          title: 'War Memorial, Zoji La & Dal Lake',
          items: [
            'Hall of Fame, Magnetic Hill & Sangam Confluence',
            'Lamayuru Monastery & ancient moonland terrain',
            'Kargil War Memorial at Drass (homage to 1999 heroes)',
            'Conquering legendary Zoji La Pass (3,528 m)',
            'Sonamarg alpine meadows & Thajiwas glacier views',
            'Dal Lake scenic boulevard & Shikara boat ride in Srinagar'
          ]
        }
      ],
      accommodation: [
        { city: 'Manali (1 Night)', hotel: 'Standard / Deluxe Hotel' },
        { city: 'Sarchu (1 Night)', hotel: 'Deluxe Swiss Camps with attached washrooms' },
        { city: 'Leh (2 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (2 Nights)', hotel: 'Deluxe Swiss Camps / Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Cottages / Camps' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' },
        { city: 'Kargil (1 Night)', hotel: 'Deluxe Hotel in Kargil' },
        { city: 'Srinagar (1 Night)', hotel: 'Deluxe Hotel / Premium Houseboat in Srinagar' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '11 Dinners (Day 1 to Day 11)',
        '11 Breakfasts (Day 2 to Day 12)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 0,
        title: 'Departure From Delhi / Chandigarh to Manali',
        description: [
          'Transfer: Overnight AC Volvo coach from Delhi / Chandigarh to Manali (530 km, 12-14 hrs)',
          'Report at Delhi / Chandigarh pickup point in the evening.',
          'Board the comfortable AC Volvo coach for Manali.',
          'Overnight semi-sleeper Volvo journey through the Himalayas.'
        ]
      },
      {
        day: 1,
        title: 'Arrival in Manali | Acclimatization & Local Exploration',
        description: [
          'Transfer: Manali bus stand to hotel in Manali',
          'Arrive in Manali (Valley of Gods) in the morning and transfer to your hotel.',
          'Check-in, relax, and freshen up after the overnight journey.',
          'Visit the historic Hadimba Devi Temple amidst towering deodar forests.',
          'Take a scenic hike to the breathtaking Jogini Waterfalls.',
          'Visit Vashisht Village to experience the natural healing sulphur hot springs.',
          'Stroll through Mall Road & Old Manali for local cafe hopping and shopping.',
          'Evening trip briefing, safety orientation, and riding gear allocation.',
          'Overnight in Manali.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Manali to Sarchu via Atal Tunnel & Baralacha La [175 km / 7-8 hrs]',
        description: [
          'Transfer: Manali to Sarchu via Atal Tunnel & Baralacha La Pass (175 km, 7-8 hrs)',
          'Early morning departure from Manali towards Sarchu via the Leh-Manali Highway.',
          'Drive through the engineering marvel, Atal Tunnel (9.02 km), entering Lahaul Valley.',
          'Cruise along the scenic Chandra River passing Keylong, Darcha, Patsio, and Zingzing Bar.',
          'Witness the emerald-green high altitude Suraj Tal Lake (source of the Bhaga River).',
          'Scale the challenging Baralacha La Pass (4,890 m / 16,043 ft).',
          'Arrive at the high-altitude windswept plains of Sarchu (4,290 m).',
          'Check-in to your deluxe Swiss camps and acclimatize under a starlit Himalayan sky.',
          'Overnight in Sarchu.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Sarchu to Leh via Gata Loops, Moore Plains & Tanglang La [260 km / 7-8 hrs]',
        description: [
          'Transfer: Sarchu to Leh via Gata Loops, Moore Plains & Tanglang La Pass (260 km, 7-8 hrs)',
          'Post-breakfast ride from Sarchu to Leh crossing the high-altitude border.',
          'Conquer the legendary 21 hairpin bends of Gata Loops (4,669 m).',
          'Cross the high mountain passes: Nakee La (4,738 m) and Lachung La (5,065 m).',
          'Stop for a hot lunch at the rugged settlement of Pang.',
          'Cruise through the picturesque Moore Plains – a 50 km straight plateau at 4,000+ m.',
          'Scale the second-highest pass on the highway, Tanglang La (5,328 m / 17,480 ft).',
          'Descend through Upshi and Karu along the Indus River valley to reach Leh.',
          'Check-in to your hotel in Leh, relax, and enjoy a warm dinner.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Leh to Nubra Valley via Khardung La & Diskit Monastery [125 km / 5-6 hrs]',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Morning visit to Shanti Stupa for panoramic 360-degree views of Leh town and the Stok range.',
          'Embark on a thrilling ride north towards Nubra Valley via Khardung La.',
          'Summit the world-renowned Khardung La Pass (5,359 m / 17,582 ft).',
          'Descend into the scenic Shyok Valley and reach Diskit.',
          'Visit the historic 14th-century Diskit Monastery and the towering 106-foot Maitreya Buddha.',
          'Ride to the white sand dunes of Hunder.',
          'Experience a double-humped Bactrian camel safari and desert ATV rides across the dunes.',
          'Check-in to your hotel/campsite in Nubra Valley for a cozy evening.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Turtuk Village Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Nubra Valley to Turtuk Village & Tyakshi Border excursion (200 km, 7-8 hrs)',
          'Morning drive towards Turtuk – India’s northernmost frontier village opened to tourists in 2010.',
          'Ride along the raging Shyok River through dramatic gorge landscapes.',
          'Explore Turtuk village, steeped in unique Balti heritage, apricot orchards, and wooden houses.',
          'Visit the historic Turtuk Yabgo Royal Palace and the Shyok War Memorial.',
          'Interact with friendly local villagers and taste organic fresh apricots and walnuts.',
          'Return to Nubra Valley by late afternoon.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Nubra Valley to Pangong Tso via Shyok River Route [160 km / 5-6 hrs]',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Morning departure from Nubra Valley towards the iconic Pangong Tso.',
          'Ride along the scenic Shyok River route through Agham and Shyok villages.',
          'First glimpse of the mesmerizing, color-changing turquoise waters of Pangong Lake (4,350 m / 14,270 ft).',
          'Stroll along the world’s highest saltwater lake and snap photos at the famous 3-Idiots movie point.',
          'Witness a magical Himalayan sunset painting the lake in shades of sapphire and amber.',
          'Check-in to lake-view deluxe cottages/camps for a serene bonfire evening.',
          'Overnight near Pangong Lake.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Pangong Tso to Hanle via Rezang La War Memorial [165 km / 8-9 hrs]',
        description: [
          'Transfer: Pangong Lake to Hanle via Chushul & Rezang La War Memorial (165 km, 8-9 hrs)',
          'Witness an unforgettable sunrise over the crystalline blue waters of Pangong Lake.',
          'Post-breakfast journey towards the remote astronomical paradise of Hanle.',
          'Ride past Chushul village and visit the legendary Rezang La War Memorial.',
          'Pay homage to the 114 brave soldiers of Charlie Company (1962 Sino-Indian War).',
          'Cross the Indus River via Loma Bridge and ride through the pristine Changthang Wildlife Sanctuary.',
          'Arrive in Hanle village, one of the world’s highest inhabited plateaus.',
          'Check-in to your traditional homestay and stargaze under India’s premier Dark Sky Reserve.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Hanle to Umling La Pass (19,024 ft) & Demchok Frontier Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok Frontier excursion roundtrip (200 km, 7-8 hrs)',
          'Post-breakfast adventure to conquer the highest motorable road on the planet.',
          'Ascend through Photi La Pass (5,524 m) across raw, lunar-like mountain terrain.',
          'Summit Umling La Pass at a record-shattering 19,024 ft (5,640 m) – higher than Everest Base Camp.',
          'Celebrate your achievement and click iconic milestone photos with your bike/group.',
          'Ride down towards Demchok, the last Indian border outpost on the Indo-China frontier.',
          'Visit the historic 17th-century Hanle Monastery and view the Indian Astronomical Observatory.',
          'Return to your Hanle homestay for a hearty local dinner.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 9,
        title: 'Hanle to Leh via Tso Moriri Lake [289 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
          'Morning departure from Hanle towards the pristine Tso Moriri Lake.',
          'Ride via Loma Bridge and Mahe along the turquoise Indus and Chumathang hot springs.',
          'Arrive at the majestic Tso Moriri (4,522 m / 14,836 ft), India’s largest and highest high-altitude wetland lake.',
          'Spot rare Himalayan migratory birds including the Black-necked Crane and Bar-headed Goose.',
          'Continue the scenic drive past Upshi, Karu, and Thiksey to arrive back in Leh.',
          'Check-in to your hotel in Leh, relax, and explore Leh Main Bazaar for souvenirs and cafes.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 10,
        title: 'Leh to Kargil via Hall of Fame, Magnetic Hill & Lamayuru [230 km / 7-8 hrs]',
        description: [
          'Transfer: Leh to Kargil via Lamayuru & Fotu La Pass (230 km, 7-8 hrs)',
          'Post-breakfast departure from Leh towards Kargil via the Leh-Srinagar Highway.',
          'Visit the Hall of Fame Museum, honoring the heroic soldiers of Ladakh.',
          'Seek blessings at Gurudwara Pathar Sahib, maintained by the Indian Army.',
          'Experience the gravity-defying phenomenon at Magnetic Hill.',
          'Marvel at Sangam – the dramatic confluence of the Indus and Zanskar rivers.',
          'Ride through the ancient moonscapes of Lamayuru and visit the historic Lamayuru Monastery.',
          'Scale Fotu La (4,108 m) and Namika La (3,700 m) passes to reach Kargil.',
          'Check-in to your hotel in Kargil for a relaxed evening.',
          'Overnight in Kargil.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 11,
        title: 'Kargil to Srinagar via Drass, Kargil War Memorial & Zoji La Pass [200 km / 8-9 hrs]',
        description: [
          'Transfer: Kargil to Srinagar via Drass, Zoji La Pass & Sonamarg (200 km, 8-9 hrs)',
          'Early morning departure from Kargil towards Srinagar.',
          'Stop at Drass – the second coldest inhabited place in the world and visit the Kargil War Memorial.',
          'Conquer the legendary, thrilling hairpin switchbacks of Zoji La Pass (3,528 m).',
          'Descend into Kashmir valley and admire the lush alpine meadows and glaciers of Sonamarg.',
          'Ride along the Sindh River valley and arrive in Srinagar by evening.',
          'Check-in to your hotel/houseboat in Srinagar and enjoy a traditional Kashmiri dinner.',
          'Overnight in Srinagar.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 12,
        title: 'Departure from Srinagar | Trip Concludes',
        description: [
          'Transfer: Hotel in Srinagar to Srinagar Airport (SXR)',
          'Post-breakfast check-out from your Srinagar hotel.',
          'Optional morning Shikara ride on the tranquil Dal Lake.',
          'Transfer to Srinagar Airport for your return flight.',
          'Trip concludes with unforgettable memories of the complete Manali-Leh-Srinagar grand expedition.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Volvo transfer from Delhi to Manali.',
      'Bike Rent for Sarchu to Srinagar (For Biking Option).',
      'Fuel for the bike as per the itinerary.',
      'Entire travel from Manali to Srinagar by tempo traveler/cab (For Tempo Traveler Option)',
      'Stay for 11 nights – 1 night in a hotel at Manali, 1 night in camps at Sarchu, 2 night in a hotel at Leh, 2 night in a hotel at Nubra Valley, 1 night in cottages at Pangong Tso, & 2 Nights in Hanle in Cottage/Homestay , 1 Night Hotel in Kargil , 1 Night Hotel in Srinagar on triple sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 2 & Dinner Day 12 )',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Elbow Guards, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Team Captain throughout the trip.',
      'Mechanical Backup. Daily bike check up.',
      'Spare wheels will be carried in case of puncture so that you don\'t have to wait.',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Medical Kit & An Oxygen Cylinder 24X7 in the car in case of emergency.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    stays: [
      'Manali : Hotel Conifer / Similar',
      'Sarchu : Deluxe Camp Stay',
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar.',
      'Kargil : Hotel Kargil Heights / Similar',
      'Srinagar : New Mamta / Similar'
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-27', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-06-04', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-18', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-07-02', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-16', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-30', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-13', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-27', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-10', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-24', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-08', spots: 10 }
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹37,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹34,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹39,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹36,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹51,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹48,499' }
    ],
    batchDates: [
      { month: 'May', ranges: ['16th May - 27th May', '23rd May - 4th June ( Eid Holiday )'] },
      { month: 'June', ranges: ['6th June - 18th June', '20th June - 2nd July'] },
      { month: 'July', ranges: ['4th July - 16th July', '18th July - 30th July'] },
      { month: 'Aug', ranges: ['1st Aug - 13th Aug', '15th Aug - 27th Aug', '29th Aug - 10th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 24th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 8th Oct'] }
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
  },
  {
    id: '9',
    title: '12 Days Srinagar - Leh - Delhi Group Trip with Hanle, Umling La & Tso Moriri.',
    slug: 'srinagar-leh-delhi-group-trip-hanle-umling-la-tso-moriri',
    image: '/images/LL11.PNG',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `

This value-edition trip in the Himalayas is where you don't just see Ladakh, you experience its highest roads and most untouched lakes. On this 11-day journey you will travel from Srinagar to Leh, deep into Hanle, all the way to Umling La - one of the highest motorable roads in the world, and to the stunning blue waters of Tso Moriri, before ending in Manali.

The trip begins in the green valleys of Srinagar and slowly climbs into the dramatic landscapes of Ladakh. You cross high mountain passes, drive through wide cold deserts, and witness changing colours of Pangong Lake. In Leh, you explore monasteries and local markets. In Hanle, you experience peaceful villages and clear night skies filled with stars.

The real highlight is the drive to Umling La, where the air feels thin and the views feel endless. Standing there is a moment you will never forget. Tso Moriri adds another magical touch, with its calm waters surrounded by mountains and very few crowds.

Long scenic drives, simple mountain stays, and raw landscapes make this journey special. If you are looking for a complete Ladakh trip package that covers Srinagar, Leh, Umling La, Tso Moriri, and Manali in one route, this adventure gives you the full Himalayan experience in its purest form.`,
    duration: 12,
    nights: 11,
    route: '1N Srinagar - 1N Kargil - 1N Leh - 1N Nubra - 1N Pangong - 2N Hanle - 1N Leh - 1N Jispa - 1N Manali',
    price: 0,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'India',
    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Sanctuary & Indian Astronomical Observatory',
      'Tso Moriri High-Altitude Sapphire Lake (14,836 ft)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Zoji La Pass (3,528 m) & Kargil War Memorial Drass',
      'Baralacha La, Tanglang La & Gata Loops',
      'Atal Tunnel (9.02 km) & Sissu Waterfall',
      'Dal Lake Srinagar & Sonamarg Meadows',
      'Diskit Monastery & 106 ft Maitreya Buddha'
    ],
    inclusionsSummary: {
      hotels: 8,
      transfers: 10,
      experiences: 33,
      meals: 20
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & private transfer from Srinagar Airport to hotel/houseboat',
        'Scenic mountain ride from Srinagar to Kargil via Sonamarg, Zoji La Pass & Drass (200 km, 8-9 hrs)',
        'Highway ride from Kargil to Leh via Fotu La, Lamayuru, Magnetic Hill & Sangam (230 km, 7-8 hrs)',
        'Scenic ride from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Chushul & Rezang La (165 km, 8-9 hrs)',
        'Full-day excursion to Umling La Pass (19,024 ft) & Demchok Border (200 km roundtrip, 7-8 hrs)',
        'Scenic long-distance ride from Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
        'High-pass ride from Leh to Jispa via Tanglang La, Moore Plains & Baralacha La (260 km, 8-9 hrs)',
        'Scenic ride from Jispa to Manali via Sissu & Atal Tunnel (135 km, 4-5 hrs)',
        'Overnight AC Volvo coach transfer from Manali to Delhi'
      ],
      activities: [
        {
          city: 'Kashmir Valley & Kargil',
          title: 'Dal Lake, Zoji La & War Memorial',
          items: [
            'Dal Lake boulevard stroll & scenic Shikara ride in Srinagar',
            'Sonamarg alpine meadows & Thajiwas glacier vistas',
            'Conquering legendary Zoji La Pass (3,528 m)',
            'Drass town & Kargil War Memorial homage (Operation Vijay)',
            'Lamayuru Monastery & ancient moonland terrain'
          ]
        },
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Magnetic Hill gravity-defying optical phenomenon',
            'Gurudwara Pathar Sahib & Sangam river confluence',
            'Hall of Fame War Memorial & Military Museum visit',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley',
          title: 'High Passes, Dunes & Monasteries',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Evening bonfire night under starry skies at Nubra camp'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Photography',
          items: [
            'Pangong Tso Lake (14,270 ft) multi-hued blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Hanle, Umling La & Tso Moriri',
          title: 'World Record Pass, Dark Sky & Sapphire Lake',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,640 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La summit',
            'Demchok village & Indo-China border post exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Hanle Monastery (17th century) & Indian Astronomical Observatory',
            'Pristine Dark Sky Reserve stargazing & Milky Way spotting',
            'Tso Moriri high-altitude lake (14,836 ft) exploration',
            'Chumathang natural mineral hot springs visit'
          ]
        },
        {
          city: 'Manali & Lahaul Valley',
          title: 'High Passes & Gateway',
          items: [
            'Conquering 21 hairpin bends of Gata Loops (4,669 m)',
            'Crossing Tanglang La (17,480 ft) & Baralacha La (16,043 ft) passes',
            'Cruising across the vast 50 km Moore Plains',
            'Passing through Atal Tunnel (9.02 km engineering marvel)',
            'Sissu Waterfall view in Lahaul Valley',
            'Hadimba Devi Temple, Jogini Waterfalls & Old Manali cafes'
          ]
        }
      ],
      accommodation: [
        { city: 'Srinagar (1 Night)', hotel: 'Deluxe Hotel / Premium Houseboat in Srinagar' },
        { city: 'Kargil (1 Night)', hotel: 'Deluxe Hotel in Kargil' },
        { city: 'Leh (2 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (1 Night)', hotel: 'Deluxe Swiss Camps / Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Cottages / Camps' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' },
        { city: 'Jispa (1 Night)', hotel: 'Riverside Camps / Hotel in Jispa' },
        { city: 'Manali (1 Night)', hotel: 'Standard / Deluxe Hotel in Manali' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '10 Dinners (Day 1 to Day 10)',
        '10 Breakfasts (Day 2 to Day 11)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Srinagar | Acclimatization & Dal Lake Exploration',
        description: [
          'Transfer: Srinagar Airport to hotel/houseboat in Srinagar',
          'Arrive at Srinagar Airport and transfer to your hotel/houseboat.',
          'Check-in, relax, and unpack amidst the scenic Kashmir valley.',
          'Optional serene Shikara ride on Dal Lake and stroll through local markets.',
          'Evening trip briefing, bike inspection/handover, and safety orientation.',
          'Overnight in Srinagar.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Srinagar to Kargil via Sonamarg, Zoji La Pass & Drass [200 km / 8-9 hrs]',
        description: [
          'Transfer: Srinagar to Kargil via Sonamarg, Zoji La Pass & Drass (200 km, 8-9 hrs)',
          'Morning departure from Srinagar towards Kargil.',
          'Ride through the lush green Sindh Valley and picturesque meadows of Sonamarg.',
          'Ascend and conquer the legendary Zoji La Pass (3,528 m).',
          'Stop at Drass – the world’s second coldest inhabited place, and visit the Kargil War Memorial.',
          'Pay homage to the heroes of Operation Vijay.',
          'Arrive in Kargil by evening and check-in to your hotel.',
          'Overnight in Kargil.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Kargil to Leh via Lamayuru, Fotu La, Magnetic Hill & Sangam [230 km / 7-8 hrs]',
        description: [
          'Transfer: Kargil to Leh via Lamayuru & Fotu La Pass (230 km, 7-8 hrs)',
          'Post-breakfast ride from Kargil to Leh via NH1.',
          'Cross the high-altitude passes: Fotu La (4,108 m) and Namika La (3,700 m).',
          'Marvel at the lunar-like landscapes of Lamayuru and visit Lamayuru Monastery.',
          'Witness the Sangam – confluence of Indus & Zanskar rivers.',
          'Experience the gravity-defying Magnetic Hill and visit Gurudwara Pathar Sahib.',
          'Visit the Hall of Fame War Memorial before arriving in Leh.',
          'Check-in to your Leh hotel for a cozy dinner.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Leh to Nubra Valley via Khardung La & Diskit Monastery [125 km / 5-6 hrs]',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Morning visit to Shanti Stupa for sweeping panoramic views of Leh town.',
          'Ride north to Nubra Valley via the world-renowned Khardung La Pass (5,359 m / 17,582 ft).',
          'Descend into Shyok Valley and visit the 14th-century Diskit Monastery with its 106 ft Maitreya Buddha.',
          'Ride to the cold desert dunes of Hunder.',
          'Enjoy double-humped Bactrian camel safaris and ATV rides amidst the dunes.',
          'Check-in to your deluxe campsite/hotel in Nubra Valley.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Pangong Tso via Shyok River Route [160 km / 5-6 hrs]',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Morning departure from Nubra Valley towards Pangong Tso.',
          'Ride along the rugged Shyok River route via Agham and Shyok villages.',
          'First glimpse of the magnificent, multi-hued Pangong Lake (4,350 m / 14,270 ft).',
          'Spend time walking along the lake shores and click photos at the famous 3-Idiots point.',
          'Witness a breathtaking Himalayan sunset over the turquoise waters.',
          'Check-in to your lake-view cottages/camps.',
          'Overnight near Pangong Lake.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Pangong Tso to Hanle via Rezang La War Memorial [165 km / 8-9 hrs]',
        description: [
          'Transfer: Pangong Lake to Hanle via Chushul & Rezang La War Memorial (165 km, 8-9 hrs)',
          'Witness an unforgettable sunrise over the crystalline blue waters of Pangong Lake.',
          'Post-breakfast journey towards the remote astronomical wonderland of Hanle.',
          'Pass Chushul village and pay homage at the Rezang La War Memorial.',
          'Cross the Loma Bridge over the Indus River into the pristine Changthang sanctuary.',
          'Arrive in Hanle village, check-in to your cozy homestay, and stargaze under India’s premier Dark Sky Reserve.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Hanle to Umling La Pass (19,024 ft) & Demchok Frontier Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok Frontier excursion roundtrip (200 km, 7-8 hrs)',
          'Post-breakfast adventure to summit the world’s highest motorable pass.',
          'Ascend through Photi La Pass (5,524 m) across lunar mountain terrains.',
          'Summit Umling La Pass at a record-shattering 19,024 ft (5,640 m).',
          'Celebrate the milestone and take victory photographs at the summit marker.',
          'Ride down towards Demchok, the last Indian border outpost on the Indo-China frontier.',
          'Visit the historic 17th-century Hanle Monastery and view the Indian Astronomical Observatory.',
          'Return to your Hanle homestay for dinner.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Hanle to Leh via Tso Moriri Lake [289 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
          'Morning departure from Hanle towards the pristine Tso Moriri Lake.',
          'Ride via Loma Bridge and Mahe along the turquoise Indus and Chumathang hot springs.',
          'Arrive at the majestic Tso Moriri (4,522 m / 14,836 ft), India’s highest and largest saltwater lake.',
          'Spot rare Himalayan migratory birds including the Black-necked Crane and Bar-headed Goose.',
          'Continue the scenic drive past Upshi, Karu, and Thiksey to arrive back in Leh.',
          'Check-in to your hotel in Leh, relax, and explore Leh Main Bazaar for souvenirs and cafes.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 9,
        title: 'Leh to Jispa via Tanglang La, Moore Plains & Baralacha La [260 km / 8-9 hrs]',
        description: [
          'Transfer: Leh to Jispa via Tanglang La, Moore Plains & Baralacha La Pass (260 km, 8-9 hrs)',
          'Morning departure from Leh on the return leg towards Jispa.',
          'Cross Tanglang La Pass (5,328 m) and cruise the vast 50 km stretch of Moore Plains.',
          'Traverse Lachung La (5,065 m) and Nakee La (4,738 m).',
          'Descend the hairpin turns of Gata Loops to Sarchu and continue towards Baralacha La (4,890 m).',
          'Pass the serene Deepak Tal and Suraj Tal lakes before descending through Darcha into Jispa.',
          'Check-in to your riverside campsite/hotel in Jispa along the Bhaga River.',
          'Overnight in Jispa.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 10,
        title: 'Jispa to Manali via Atal Tunnel & Solang Valley [135 km / 4-5 hrs]',
        description: [
          'Transfer: Jispa to Manali via Sissu & Atal Tunnel (135 km, 4-5 hrs)',
          'Post-breakfast scenic ride from Jispa towards Manali.',
          'Drive through Keylong, Sissu waterfalls, and cross the engineering marvel of Atal Tunnel.',
          'Pass through Solang Valley and arrive in Manali by afternoon.',
          'Check-in to your hotel in Manali and relax.',
          'Evening at leisure to explore Old Manali cafes and Mall Road.',
          'Overnight in Manali.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 11,
        title: 'Manali Local Exploration | Overnight Volvo to Delhi',
        description: [
          'Transfer: Manali bus stand to Delhi via overnight AC Volvo coach (530 km, 12-14 hrs)',
          'Morning at leisure in Manali.',
          'Explore Hadimba Devi Temple, Jogini Waterfalls, or Vashisht hot springs on your own.',
          'Stroll through Mall Road for last-minute souvenir shopping and dining.',
          'Evening reporting at Manali bus stand to board the overnight AC Volvo coach to Delhi.',
          'Overnight semi-sleeper Volvo journey.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 12,
        title: 'Arrival in Delhi | Trip Concludes',
        description: [
          'Arrive in Delhi in the morning.',
          'Trip concludes with lifelong memories of the Srinagar-Ladakh-Manali Grand Himalayan Expedition.'
        ]
      }
    ],
    included: [
      'Volvo transfer from Manali to Delhi.',
      'Bike Rent for Srinagar- Sarchu (For Biking Option).',
      'Fuel for the bike as per the itinerary.',
      'Entire travel from Srinagar to Manali by tempo traveler/cab (For Tempo Traveler Option)',
      'Stay for 10 nights – 1 night in a hotel at Manali, 1 night in camps at Sarchu, 2 night in a hotel at Leh, 1 night in a hotel at Nubra Valley, 1 night in cottages at Pangong Tso, & 2 Nights in Hanle in Cottage/Homestay , 1 Night Stay Kargil , 1 Night Hotel in Srinagar on triple sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 2 & Dinner Day 11 )',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Elbow Guards, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Team Captain throughout the trip.',
      'Mechanical Backup. Daily bike check up.',
      'Spare wheels will be carried in case of puncture so that you don\'t have to wait.',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Medical Kit & An Oxygen Cylinder 24X7 in the car in case of emergency.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    stays: [
      'Manali : Hotel Conifer / Similar',
      'Sarchu : Deluxe Camp Stay',
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar.',
      'Kargil : Hotel Kargil Heights / Similar.',
      'Srinagar : New Mamta / Similar.'
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹36,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹33,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹38,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹35,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹50,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹47,499' }
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-27', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-06-03', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-17', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-07-01', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-15', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-29', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-12', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-26', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-09', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-23', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-07', spots: 10 }
    ],
    batchDates: [
      { month: 'May', ranges: ['16th May - 27th May', '23rd May - 3rd June ( Eid Holiday )'] },
      { month: 'June', ranges: ['6th June - 17th June', '20th June - 1st July'] },
      { month: 'July', ranges: ['4th July - 15th July', '18th July - 29th July'] },
      { month: 'Aug', ranges: ['1st Aug - 12th Aug', '15th Aug - 26th Aug', '29th Aug - 9th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 23rd Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 7th Oct'] }
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.',
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
  },
  {
    id: 'WNDPI-WSP-001',
    title: '7 Days Perfect Winter Spiti Valley Group Trip Super Saver Budget.',
    slug: '7-days-perfect-winter-spiti-valley-group-trip-super-saver-budget',
    image: '/images/spiti1.JPG',
    destination: 'Spiti Valley',
    category: 'Spiti',
    description: `



Spiti Valley, literally meaning the land between the magnificent India & majestical Tibet. This place is the epitome of magic. From beautiful landscape to a rich culture heritage- there is nothing you cannot find here! Seperated from Lahaul Valley by the soaring Kunzum La at 4551m, Spiti valley is a must visit destination in the months of October, November & December.

Moonscapes to Marvel Scattered villages, Spiti valley will surely make you forget about any other panorama you’ve ever seen.

The whitewashed mud-brick homes along with the perched Key Monastery looks exceptionally out of the world!

Rediscovering vintage Spiti is the place to revive love for the long lost things. This could be sending a postcard from the highest post office in the World, or go fossil hunting in the villages of Hikkim and Langza respectively. Langza welcomes you with a life size golden statue of Buddha. The sedimentary rocks of this village hide remains of plants & marine life which are millions of years old. Go see for yourself if you’re lucky enough to spot one!

Contrary to all shades of grey and white, a turquoise ribbon of the Spiti River will meet you as your near-constant companion, running along a broad valley before turning south at Sumdo into the precipitous gorges of the Hangrang Valley. Adding a cherry on top of the cake- we witness the beautiful landscape of Kinnaur, explore the quaint villages of Chitkul & Kalpa before continuing the journey to Spiti.

The approaches to Spiti remain among the most rugged and scenically spectacular roads in India, and that is why we want you to book our Spiti Valley Packages for 2025 and take that epic road trip with us, that too in the winters! With a group of like minded travellers, exploring a place like Spiti becomes even more fun. It’s never a journey instead a voyage that we take at Wanderphilia!

`,

    duration: 7,
    nights: 6,
    price: 0,
    rating: 0,
    difficulty: 'Moderate',
    groupSize: 0,
    tripType: 'India',
    overviewPoints: [
      'Route: Delhi → Shimla  → Sangla → Chitkul  → Kalpa → Nako  → Tabo  → Dhankar Monastery  → Kaza  → Kalpa → Delhi',
      'Duration: 6 Nights / 7 Days',
      'Trip Start: Delhi',
      'Trip End: Delhi',
      'Difficulty Level: Easy to Moderate',
      'Best Time to Visit: Oct to May',
      'Major Highlights: Chitkul , Nako , Hikkim , Komic , Langza , Key Monastery , Chicham Bridge'
    ],


    note: [
      'Travellers residing outside Delhi are suggested to book trains/flights reaching Delhi not later than 4 PM on the trip start date. Similarly, on trip end date, book returning flight/trains leaving post 12 PM.',

      'Numerous factors such as weather, road conditions, the physical ability of participants etc. may cause itinerary change. We reserve the rights to change any schedule in the interest of safety, comfort and general wellbeing.',

      "The age limit of our group departures is 16 to 42 years due to the power packed itineraries that we provide to our travellers. We can customise trips for travellers beyond the mentioned age bracket.",

      "Dear traveller's In the event of extreme winter conditions, where snow may prevent the use of tempo travellers, we will opt for 4x4 vehicles to ensure safety and accessibility. Please note that any additional costs incurred for the 4x4 vehicle will be borne by the clients. Winter Spiti is known for snowfall, which may lead to route closures. Please be prepared for such adventures, as we will take the best possible alternatives in those situations to ensure a smooth journey."
    ],

    highlights: [
      'Chitkul',
      'Nako',
      'Hikkim',
      'Komic',
      'Langza',
      'Key Monastery',
      'Chicham Bridge'
    ],

    itinerary: [
      {
        day: 0,
        title: 'Departure from Delhi to Shimla | Overnight Volvo Journey',
        description: [
          'Report at Delhi pickup point in the evening.',
          'Board the comfortable AC Volvo coach for Shimla.',
          'Overnight semi-sleeper Volvo journey through Himachal foothills.'
        ]
      },
      {
        day: 1,
        title: 'Shimla to Sangla / Chitkul via Kinnaur Gate [220 km / 9-10 hrs]',
        description: [
          'Arrive in Shimla in the morning, freshen up, and have breakfast.',
          'Board private shared transfers and drive along the historic Hindustan-Tibet Highway.',
          'Pass scenic Apple country towns: Kufri, Narkanda, and Rampur Bushahr.',
          'Enter Kinnaur Valley crossing the iconic rock-cut "Kinnaur Gate" tunnel.',
          'Drive along the roaring Baspa River to reach the fairy-tale village of Sangla / Chitkul.',
          'Check-in to your cozy hotel/homestay for a traditional Kinnauri dinner.',
          'Overnight in Sangla / Chitkul.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Chitkul Excursion & Transfer to Kalpa | Kinner Kailash Views [70 km / 3-4 hrs]',
        description: [
          'Morning excursion to Chitkul – the last inhabited Indian village near the Indo-Tibet border.',
          'Walk along the crystalline Baspa River and visit the iconic "Hindustan Ka Aakhri Dhaba".',
          'Drive to Kalpa with jaw-dropping views of the sacred Kinner Kailash peak (6,050 m).',
          'Visit the dramatic cliff edge at Roghi Suicide Point.',
          'Explore Reckong Peo local market and taste fresh Kinnauri apples.',
          'Check-in to your hotel in Kalpa for a scenic sunset over Kinner Kailash.',
          'Overnight in Kalpa.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Kalpa to Tabo via Nako Lake & Gue Mummy [168 km / 7-8 hrs]',
        description: [
          'Post-breakfast drive deeper into the Trans-Himalayas towards Spiti Valley.',
          'Navigate the thrilling Ka Loops and arrive at the serene high-altitude Nako Lake & village.',
          'Cross the border check-post at Sumdo to officially enter Spiti Valley.',
          'Witness the sacred 500-year-old preserved natural mummy at Gue Village.',
          'Arrive at Tabo and explore the UNESCO World Heritage Tabo Monastery (founded in 996 AD).',
          'Check-in to your homestay/hotel in Tabo.',
          'Overnight in Tabo.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Tabo to Kaza via Dhankar Monastery, Key Monastery & Chicham Bridge [125 km / 6-7 hrs]',
        description: [
          'Morning departure from Tabo towards Kaza.',
          'Visit the cliff-hanging Dhankar Monastery perched dramatically over the confluence of Spiti & Pin rivers.',
          'Drive to the iconic 1,000-year-old Key Monastery – Spiti’s largest fortified Buddhist monastery.',
          'Interact with the lamas and savor a warm cup of herbal tea inside the monastery.',
          'Drive across the engineering marvel, Chicham Bridge – Asia’s highest suspension bridge over a 1,000 ft deep gorge.',
          'Arrive in Kaza, check-in to your hotel/homestay, and relax.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Kaza High-Altitude Village Circuit | Hikkim, Komic & Langza [80 km / 6-7 hrs]',
        description: [
          'Full-day high-altitude village exploration around Kaza.',
          'Visit Langza – the "Fossil Village" guarded by the majestic giant golden Buddha statue.',
          'Drive to Komic (4,587 m) – among the world’s highest motorable villages with a monastery.',
          'Visit Hikkim (4,400 m) and post a handwritten postcard to loved ones from the World’s Highest Post Office.',
          'Return to Kaza by late afternoon and explore Kaza Main Market and local cafes.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Kaza to Kalpa Return Drive [215 km / 7-8 hrs]',
        description: [
          'Early morning departure from Kaza beginning the return journey towards Kalpa.',
          'Drive along the turquoise Spiti River capturing stunning winter panoramic views.',
          'Pass through Sumdo, Nako, and Pooh along the rugged Hindustan-Tibet Highway.',
          'Arrive back in the peaceful hamlet of Kalpa by evening.',
          'Check-in to your hotel and unwind with a warm bonfire and dinner.',
          'Overnight in Kalpa.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Kalpa to Shimla | Overnight Volvo to Delhi [210 km / 8-9 hrs]',
        description: [
          'Post-breakfast scenic drive from Kalpa to Shimla.',
          'Descend through Rampur and Narkanda, arriving at Shimla by evening.',
          'Board the overnight AC Volvo coach back to Delhi.',
          'Overnight Volvo journey.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Arrival in Delhi | Trip Concludes',
        description: [
          'Arrive in Delhi in the morning (around 09:00 AM).',
          'Trip concludes with unforgettable memories of the winter wonderland in Spiti Valley.'
        ]
      }
    ],

    included: [
      'Volvo transfer from Delhi to Shimla & back.',
      '6 nights – 1 Night at Sangla ,2 Nights at Kalpa, 1 Night at Tabo, 2 Nights in Homestays at Kaza.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 7 )',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      '1 bonfire is included.'
    ],

    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.'
    ],

    stays: [
      'Sangla : Hotel Kamru / Similar',
      'Kalpa : Wanderers Homestay / Similar',
      'Tabo : Aema Inn / Similar.',
      'Kaza : Dragon Mud House / Similar'
    ],

    dates: [
      { startDate: '2026-10-17', endDate: '2026-10-23', spots: 10 },
      { startDate: '2026-10-24', endDate: '2026-10-30', spots: 10 },
      { startDate: '2026-10-31', endDate: '2026-11-06', spots: 10 },
      { startDate: '2026-11-07', endDate: '2026-11-13', spots: 10 },
      { startDate: '2026-11-14', endDate: '2026-11-20', spots: 10 },
      { startDate: '2026-11-21', endDate: '2026-11-27', spots: 10 },
      { startDate: '2026-11-28', endDate: '2026-12-04', spots: 10 },
      { startDate: '2026-12-05', endDate: '2026-12-11', spots: 10 },
      { startDate: '2026-12-12', endDate: '2026-12-18', spots: 10 },
      { startDate: '2026-12-19', endDate: '2026-12-25', spots: 10 },
      { startDate: '2026-12-24', endDate: '2026-12-30', spots: 10 },
      { startDate: '2026-12-26', endDate: '2027-01-01', spots: 10 }
    ],

    batchDates: [
      {
        month: 'October',
        ranges: [
          '17th Oct - 23rd Oct',
          '24th Oct - 30th Oct',
          '31st Oct - 06th Nov'
        ]
      },
      {
        month: 'November',
        ranges: [
          '07th Nov - 13th Nov',
          '14th Nov - 20th Nov',
          '21st Nov - 27th Nov',
          '28th Nov - 04th Dec'
        ]
      },
      {
        month: 'December',
        ranges: [
          '05th Dec - 11th Dec',
          '12th Dec - 18th Dec',
          '19th Dec - 25th Dec',
          '24th Dec - 30th Dec ( Christmas Special )',
          '26th Dec - 01st Jan ( New Year Special )'
        ]
      }
    ],

    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹21,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹19,499' },
    ],
  },
  {
    id: 'WNDPI-SSP-001',
    title: '8 Days Exclusive Summer Spiti Valley with Chandratal Group Road Trip.',
    slug: '8-days-exclusive-summer-spiti-valley-with-chandratal-group-road-trip',
    image: '/images/spiti2.JPG',
    destination: 'Spiti Valley',
    category: 'Spiti',
    description: `



Spiti Valley is a high altitude desert whose beauty unveils after a tough and tricky ride through the most challenging roads of Himalayas. If you feel the need for adrenaline, you got your share of dose right throughout your trip to Spiti.

As you leave behind the chaos of cities, Spiti Valley will happily embrace you into a zone of peace and love. Soak in the holy vibes at Key Monastery, which is an important place of pilgrimage for the Buddhist population residing in Spiti. Explore the long lost stories in the fossils of Langza Village and witness the grandeur of the golden statue of Buddha. Ride upto the highest post office in the world at Hikkim and send a postcard to your loved ones and also to yourself! In short, just forget about the metropolis life for a few days and spend some time in a natural retreat at this high altitude desert! 

`,
    duration: 8,
    nights: 7,
    price: 0,
    rating: 0,
    difficulty: 'Moderate',
    groupSize: 0,
    tripType: 'India',
    overviewPoints: [
      'Route: Delhi → Shimla  → Sangla → Chitkul  → Kalpa → Nako  → Tabo  → Dhankar Monastery  → Kaza  →Channdratal → Manali → Delhi. ',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Delhi',
      'Trip End: Delhi',
      'Difficulty Level: Easy to Moderate ',
      'Best Time to Visit: June to Oct',
      'Major Highlights: Chitkul , Nako , Hikkim , Komic , Langza , Key Monastery , Chicham Bridge'
    ],
    highlights: [
      'Chitkul',
      'Nako',
      'Hikkim',
      'Komic',
      'Langza',
      'Key Monastery',
      'Chicham Bridge'
    ], costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹23,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹21,499' },
    ],

    itinerary: [
      {
        day: 0,
        title: 'Departure from Delhi to Shimla | Overnight Volvo Journey',
        description: [
          'Report at Delhi pickup point in the evening.',
          'Board the comfortable AC Volvo coach for Shimla.',
          'Overnight semi-sleeper Volvo journey through Himachal foothills.'
        ]
      },
      {
        day: 1,
        title: 'Shimla to Chitkul / Sangla via Kinnaur Gate [220 km / 9-10 hrs]',
        description: [
          'Arrive in Shimla in the morning, freshen up, and enjoy breakfast at Narkanda.',
          'Drive along the Satluj River and the historic Hindustan-Tibet Highway.',
          'Pass through the majestic Kinnaur Gate rock tunnel into the Baspa Valley.',
          'Arrive in Chitkul / Sangla by evening and check-in to your riverside hotel/homestay.',
          'Overnight in Chitkul / Sangla.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Chitkul Exploration & Transfer to Kalpa | Kinner Kailash Views [80 km / 3-4 hrs]',
        description: [
          'Witness a stunning sunrise over the snow-capped Kinnauri peaks.',
          'Explore Chitkul – India’s last inhabited village before the Indo-Tibet frontier.',
          'Stroll along the pristine Baspa River and visit the iconic Last Dhaba of India.',
          'Drive to Kalpa with panoramic views of the sacred Kinner Kailash peak.',
          'Visit the dramatic Roghi Cliff Suicide Point and Reckong Peo market.',
          'Check-in to your hotel in Kalpa for sunset views.',
          'Overnight in Kalpa.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Kalpa to Tabo via Nako Lake & Gue Mummy [168 km / 7-8 hrs]',
        description: [
          'Post-breakfast journey from Kalpa towards the Trans-Himalayan Spiti Valley.',
          'Navigate the winding Ka Loops and stop at the holy Nako Lake & village.',
          'Cross the border check-post at Sumdo and visit the 500-year-old preserved mummy at Gue.',
          'Arrive at Tabo and explore the ancient 1,000-year-old UNESCO Tabo Monastery.',
          'Check-in to your homestay/hotel in Tabo.',
          'Overnight in Tabo.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Tabo to Kaza via Dhankar Monastery, Key Monastery & Chicham Bridge [125 km / 6-7 hrs]',
        description: [
          'Morning drive from Tabo towards Kaza.',
          'Explore Dhankar Monastery perched precariously on a jagged cliff overlooking the river confluence.',
          'Visit the iconic 11th-century Key Monastery – Spiti’s spiritual heart and largest monastery.',
          'Enjoy warm herbal butter tea with the resident Buddhist monks.',
          'Drive across Chicham Bridge – Asia’s highest suspension bridge spanning a 1,000 ft canyon.',
          'Arrive in Kaza and check-in to your hotel/homestay.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Kaza High-Altitude Village Circuit | Hikkim, Komic & Langza [80 km / 6-7 hrs]',
        description: [
          'Full-day high-altitude exploration around Kaza’s highest villages.',
          'Visit Langza – the "Fossil Village" under the gaze of the majestic golden Buddha statue.',
          'Drive up to Komic (4,587 m) – among the world’s highest motorable villages.',
          'Visit Hikkim (4,400 m) and send postcards from the World’s Highest Post Office.',
          'Return to Kaza by evening to explore the local market and enjoy cafe hopping.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Kaza to Chandratal Lake via Kunzum La Pass [95 km / 5-6 hrs]',
        description: [
          'Morning departure from Kaza towards the crescent-shaped Chandratal Lake.',
          'Drive past Losar – the last village of Spiti Valley, and cross the majestic Kunzum La Pass (4,551 m / 14,931 ft).',
          'Pay respects at Kunzum Mata Temple before descending towards Chandratal.',
          'Trek 1.5 km to the pristine turquoise waters of Chandratal (Moon Lake) reflecting Himalayan giants.',
          'Check-in to your deluxe alpine tents and stargaze under the brilliant Milky Way galaxy.',
          'Overnight in Chandratal Camps.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Chandratal to Manali via Batal, Chhatru & Atal Tunnel [95 km / 5-6 hrs]',
        description: [
          'Post-breakfast off-roading adventure from Chandratal to Manali.',
          'Navigate the rugged water crossings of Batal, Chhatru, and Gramphu along the Chandra River.',
          'Cross the engineering marvel, Atal Tunnel (9.02 km), entering the lush Kullu Valley.',
          'Arrive in Manali by afternoon and check-in to your hotel.',
          'Evening cafe crawl and live music experience in Old Manali.',
          'Overnight in Manali.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Manali Local Exploration | Overnight Volvo to Delhi',
        description: [
          'Morning at leisure in Manali.',
          'Visit Hadimba Devi Temple, Vashisht hot springs, and stroll through Mall Road.',
          'Evening reporting at Manali bus stand to board the overnight AC Volvo coach to Delhi.',
          'Overnight Volvo journey.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Arrival in Delhi | Trip Concludes [510 km / 10-11 hrs]',
        description: [
          'Arrive in Delhi in the morning (around 09:00 AM).',
          'Trip concludes with lifelong memories of the complete Spiti-Kinnaur-Chandratal Grand Circuit.'
        ]
      }
    ],

    included: [
      'Volvo transfer from Delhi to Shimla & back.',
      '7 nights – 1 Night at Sangla ,1 Nights at Kalpa, 1 Night at Tabo, 2 Nights in Homestays at Kaza , 1 Night Chandratal Lake , 1 Night Manali on triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 8 )',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      '1 bonfire is included.'
    ],

    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.'
    ],

    stays: [
      'Sangla : Hotel Kamru / Similar',
      'Kalpa : Wanderers Homestay / Similar',
      'Tabo : Aema Inn / Similar.',
      'Kaza : Dragon Mud House / Similar',
      'Chandratal : Saryu’s Camps / Similar',
      'Manali : Hotel Conifer / Similar.'
    ],

    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-15', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-29', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-13', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-27', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-10', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-24', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-07', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-21', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-05', spots: 0 }
    ],

    batchDates: [
      { month: 'June', ranges: ['6th June - 15th June', '20th June - 29th June'] },
      { month: 'July', ranges: ['4th July - 13th July', '18th July - 27th July'] },
      { month: 'Aug', ranges: ['1st Aug - 10th Aug', '15th Aug - 24th  Aug', '29th Aug - 7th Sept'] },
      { month: 'Sept', ranges: ['12th Sept - 21st Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 5th Oct'] }
    ]
  },
  {
    id: 'WNDPI-SSP-002',
    title: '7 Days Summer Spiti Valley with Chandratal Group Road Trip Super Saver Budget',
    slug: '7-days-summer-spiti-valley-with-chandratal-group-road-trip-super-saver-budget',
    image: '/images/spiti9.JPG',
    destination: 'Spiti Valley',
    category: 'Spiti',
    tripType: 'India',
    duration: 7,
    price: 0,
    rating: 4.7,
    difficulty: 'Moderate',
    groupSize: 12,
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-15', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-29', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-13', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-27', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-10', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-24', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-07', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-21', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-05', spots: 0 }
    ],

    overviewPoints: [
      "Route: Delhi → Shimla  → Sangla → Chitkul  → Kalpa → Nako  → Tabo  → Dhankar Monastery  → Kaza  →Channdratal → Manali → Delhi.",
      "Duration: 6 Nights / 7 Days.",
      "Trip Start: Delhi",
      "Trip End: Delhi",
      "Difficulty Level: Easy to Moderate .",
      "Best Time to Visit: June to September."
    ],

    highlights: [
      "Chitkul",
      "Nako",
      "Hikkim",
      "Komic",
      "Langza",
      "Key Monastery",
      "Chicham Bridge"
    ],

    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹21,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹19,499' },
    ],

    description: `Spiti Valley is a high altitude desert whose beauty unveils after a tough and tricky ride through the most challenging roads of Himalayas. If you feel the need for adrenaline, you got your share of dose right throughout your trip to Spiti.

As you leave behind the chaos of cities, Spiti Valley will happily embrace you into a zone of peace and love. Soak in the holy vibes at Key Monastery, which is an important place of pilgrimage for the Buddhist population residing in Spiti. Explore the long lost stories in the fossils of Langza Village and witness the grandeur of the golden statue of Buddha. Ride upto the highest post office in the world at Hikkim and send a postcard to your loved ones and also to yourself! In short, just forget about the metropolis life for a few days and spend some time in a natural retreat at this high altitude desert!`,

    itinerary: [
      {
        day: 0,
        title: 'Departure from Delhi to Shimla | Overnight Volvo Journey',
        description: [
          'Report at Delhi pickup point in the evening.',
          'Board the comfortable AC Volvo coach for Shimla.',
          'Overnight semi-sleeper Volvo journey through Himachal foothills.'
        ]
      },
      {
        day: 1,
        title: 'Shimla to Chitkul / Sangla via Kinnaur Gate [220 km / 9-10 hrs]',
        description: [
          'Arrive in Shimla in the morning, freshen up, and enjoy breakfast at Narkanda.',
          'Drive along the Satluj River and the historic Hindustan-Tibet Highway.',
          'Pass through the majestic Kinnaur Gate rock tunnel into the Baspa Valley.',
          'Arrive in Chitkul / Sangla by evening and check-in to your riverside hotel/homestay.',
          'Overnight in Chitkul / Sangla.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Chitkul Exploration & Transfer to Kalpa | Kinner Kailash Views [80 km / 3-4 hrs]',
        description: [
          'Witness a stunning sunrise over the snow-capped Kinnauri peaks.',
          'Explore Chitkul – India’s last inhabited village before the Indo-Tibet frontier.',
          'Stroll along the pristine Baspa River and visit the iconic Last Dhaba of India.',
          'Drive to Kalpa with panoramic views of the sacred Kinner Kailash peak.',
          'Visit the dramatic Roghi Cliff Suicide Point and Reckong Peo market.',
          'Check-in to your hotel in Kalpa for sunset views.',
          'Overnight in Kalpa.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Kalpa to Tabo via Nako Lake & Gue Mummy [168 km / 7-8 hrs]',
        description: [
          'Post-breakfast journey from Kalpa towards the Trans-Himalayan Spiti Valley.',
          'Navigate the winding Ka Loops and stop at the holy Nako Lake & village.',
          'Cross the border check-post at Sumdo and visit the 500-year-old preserved mummy at Gue.',
          'Arrive at Tabo and explore the ancient 1,000-year-old UNESCO Tabo Monastery.',
          'Check-in to your homestay/hotel in Tabo.',
          'Overnight in Tabo.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Tabo to Kaza via Dhankar Monastery, Key Monastery & Chicham Bridge [125 km / 6-7 hrs]',
        description: [
          'Morning drive from Tabo towards Kaza.',
          'Explore Dhankar Monastery perched precariously on a jagged cliff overlooking the river confluence.',
          'Visit the iconic 11th-century Key Monastery – Spiti’s spiritual heart and largest monastery.',
          'Enjoy warm herbal butter tea with the resident Buddhist monks.',
          'Drive across Chicham Bridge – Asia’s highest suspension bridge spanning a 1,000 ft canyon.',
          'Arrive in Kaza and check-in to your hotel/homestay.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Kaza High-Altitude Village Circuit | Hikkim, Komic & Langza [80 km / 6-7 hrs]',
        description: [
          'Full-day high-altitude exploration around Kaza’s highest villages.',
          'Visit Langza – the "Fossil Village" under the gaze of the majestic golden Buddha statue.',
          'Drive up to Komic (4,587 m) – among the world’s highest motorable villages.',
          'Visit Hikkim (4,400 m) and send postcards from the World’s Highest Post Office.',
          'Return to Kaza by evening to explore the local market and enjoy cafe hopping.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Kaza to Chandratal Lake via Kunzum La Pass [95 km / 5-6 hrs]',
        description: [
          'Morning departure from Kaza towards the crescent-shaped Chandratal Lake.',
          'Drive past Losar – the last village of Spiti Valley, and cross the majestic Kunzum La Pass (4,551 m / 14,931 ft).',
          'Pay respects at Kunzum Mata Temple before descending towards Chandratal.',
          'Trek 1.5 km to the pristine turquoise waters of Chandratal (Moon Lake) reflecting Himalayan giants.',
          'Check-in to your deluxe alpine tents and stargaze under the brilliant Milky Way galaxy.',
          'Overnight in Chandratal Camps.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Chandratal to Manali via Atal Tunnel | Departure to Delhi [95 km / 5-6 hrs]',
        description: [
          'Post-breakfast off-roading adventure from Chandratal to Manali via Batal & Atal Tunnel.',
          'Arrive in Manali by afternoon for brief exploration of Mall Road and cafes.',
          'Board the evening overnight AC Volvo coach back to Delhi.',
          'Overnight Volvo journey.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Arrival in Delhi | Trip Concludes [510 km / 10-11 hrs]',
        description: [
          'Arrive in Delhi in the morning (around 09:00 AM).',
          'Trip concludes with unforgettable memories of the Super Saver Spiti Valley & Chandratal road trip.'
        ]
      }
    ],

    included: [
      "Volvo transfer from Delhi to Shimla & back.",
      "6 nights – 1 Night at Sangla ,1 Nights at Kalpa, 1 Night at Tabo, 2 Nights in Homestays at Kaza , 1 Night Chandratal Lake triple/quad sharing basis.",
      "Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 7 )",
      "All inner line permits for the trip.",
      "Driver Night Charges, Toll Tax, Parking Charges, etc.",
      "Team Captain throughout the trip.",
      "An Oxygen Cylinder 24X7 in the car in case of emergency",
      "1 bonfire is included."
    ],

    notIncluded: [
      "GST (5%) is applicable extra.",
      "Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.",
      "Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges etc.",
      "Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)",
      "Anything not mentioned in the inclusions."
    ],

    stays: [
      "Sangla : Hotel Kamru / Similar",
      "Kalpa : Wanderers Homestay / Similar",
      "Tabo : Aema Inn / Similar.",
      "Kaza : Dragon Mud House / Similar",
      "Chandratal : Saryu’s Camps / Similar"
    ],

    batchDates: [
      {
        month: "June",
        ranges: [
          "6th June - 14th June",
          "20th June - 28th June"
        ]
      },
      {
        month: "July",
        ranges: [
          "4th July - 12th July",
          "18th July - 26th July"
        ]
      },
      {
        month: "Aug",
        ranges: [
          "1st Aug - 9th Aug",
          "15th Aug - 23rd Aug",
          "29th Aug - 6th Sept"
        ]
      },
      {
        month: "Sept",
        ranges: [
          "12th Sept - 20th Sept ( Ganesh Chaturthi Holiday )",
          "26th Sept - 4th Oct"
        ]
      }
    ]
  },
  {
    id: 'WNDPI-SSP-003',
    title: '5 Days Summer Spiti Valley Short Circuit with Chandratal Group Road Trip Super Saver Budget',
    slug: '5-days-summer-spiti-valley-short-circuit-with-chandratal-group-road-trip-super-saver-budget',
    image: '/images/spiti5.JPG',
    destination: 'Spiti Valley',
    category: 'Spiti',
    tripType: 'India',
    duration: 6,
    price: 0,
    rating: 4.6,
    difficulty: 'Moderate',
    groupSize: 12,
    overviewPoints: [
      'Route: Delhi - Manali - Kaza -Key Monastery - Hikkim - Komik - Langza - Chandratal Lake - Manali - Delhi ',
      'Duration: 4 Nights / 5 Days.',
      'Trip Start: Delhi',
      'Trip End: Delhi',
      'Difficulty Level: Easy to Moderate .',
      'Best Time to Visit: June to October.',
      'Major Highlights: Hikkim , Komic , Langza , Key Monastery , Chicham Bridge , Chandratal Lake.'
    ],
    highlights: [
      'Hikkim',
      'Komic',
      'Langza',
      'Key Monastery',
      'Chicham Bridge',
      'Chandratal Lake'
    ],

    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹17,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹15,499' },
    ],

    description: `Spiti- The middle-land between the lush green valleys and the cold mountain deserts of Himalayas. A Spiti Valley Trip is a traveler’s delight, thanks to the thrilling roadways and rustic landscapes. While most parts of India undergo unbearably high temperatures, the beauty of Spiti shines like a diamond under sun during peak summer months. The best time to visit Spiti is from June-September when the glacial lakes will welcome you in all their glory. It is now that you hit those roads with our Spiti Valley RoadTrip Package!

The treacherous curves that lead to the valley of Spiti from Manali will give you a dose of adventure and beauty all at once. This is your chance to experience the thrill of traveling through the famous Rohtang Pass. Don’t forget to notice your surroundings because a beautiful change is taking place in your surroundings. It is here you’ll notice landscapes change from shades of green to brown.

When you finally enter Spiti Valley you’ll realize that it is much more than just a picturesque place of Himalayas. There’s an abundance of rich Buddhist-Tibetan culture that resides in the serrated villages of Spiti. The Key Monastery is one fine example of architecture that makes you adore the concept of simplicity in Buddhism.

Other than the skies, there stands another blue marvel on your Trip to Spiti-The Chandratal Lake! Take your time to absorb peace at this splendid glacial lake and click some postcard-perfect shots here. Speaking of postcards, why not send a letter to your loved ones from the World’s highest post office! Pretty special right!

So now that you know what to expect on this voyage to the high altitude desert, pack your bags and book yourself a slot in our Spiti Roadtrip Package for 2026!`,
    itinerary: [
      {
        day: 0,
        title: 'Departure from Delhi to Manali | Overnight Volvo Journey',
        description: [
          'Report at Delhi pickup point in the evening.',
          'Board the comfortable AC semi-sleeper Volvo coach for Manali.',
          'Overnight Volvo journey through the Himalayas.'
        ]
      },
      {
        day: 1,
        title: 'Arrival in Manali | Acclimatization & Local Exploration',
        description: [
          'Arrive in Manali in the morning and transfer to your hotel.',
          'Check-in, freshen up, and acclimatize to the mountain elevation.',
          'Explore Hadimba Devi Temple amidst tall deodar woods, Vashisht hot springs, and Mall Road.',
          'Evening trip briefing and safety orientation with your trek captain.',
          'Overnight in Manali.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Manali to Kaza via Atal Tunnel, Kunzum La & Chicham Bridge [185 km / 6-7 hrs]',
        description: [
          'Early morning departure from Manali towards Kaza.',
          'Cross the engineering marvel, Atal Tunnel (9.02 km), entering the Lahaul Valley.',
          'Navigate the rugged mountain roads of Gramphu, Chhatru, and Batal.',
          'Ascend the mighty Kunzum La Pass (4,551 m / 14,931 ft) and pay homage at Kunzum Mata Temple.',
          'Drive across Chicham Bridge – Asia’s highest suspension bridge over a 1,000 ft deep gorge.',
          'Arrive in Kaza by evening and check-in to your hotel/homestay.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Kaza High-Altitude Circuit | Key Monastery, Hikkim, Komic & Langza [80 km / 6-7 hrs]',
        description: [
          'Full-day exploration of Spiti’s highest iconic villages and monasteries.',
          'Visit the 1,000-year-old Key Monastery perched atop a scenic mountain ridge.',
          'Enjoy warm herbal tea and interact with resident Buddhist monks.',
          'Visit Langza – the "Fossil Village" under the gaze of the giant golden Buddha statue.',
          'Drive to Komic (4,587 m) – one of the highest motorable villages in the world.',
          'Visit Hikkim (4,400 m) and post a handwritten letter from the World’s Highest Post Office.',
          'Return to Kaza by evening for local market shopping and cafe hopping.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Kaza to Chandratal Lake via Kunzum La Pass [95 km / 5-6 hrs]',
        description: [
          'Morning departure from Kaza towards the magical Chandratal Lake.',
          'Drive past Losar village and traverse the high Kunzum La Pass.',
          'Trek 1.5 km to the pristine crescent-shaped Chandratal (Moon Lake) at 14,000 ft.',
          'Witness the crystalline waters changing shades of sapphire, green, and turquoise.',
          'Check-in to your deluxe alpine campsite near the lake.',
          'Unwind under a brilliant canopy of a million stars and the Milky Way galaxy.',
          'Overnight in Chandratal Camps.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Chandratal to Manali via Atal Tunnel | Departure to Delhi [95 km / 5-6 hrs]',
        description: [
          'Post-breakfast scenic off-road drive from Chandratal back to Manali.',
          'Cross Batal, Chhatru, and re-enter Kullu Valley via Atal Tunnel.',
          'Arrive in Manali by afternoon with time for last-minute souvenir shopping.',
          'Board the evening overnight AC Volvo coach back to Delhi.',
          'Overnight Volvo journey.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Arrival in Delhi | Trip Concludes',
        description: [
          'Arrive in Delhi in the morning (around 09:00 AM).',
          'Trip concludes with unforgettable memories of the Spiti Valley Short Circuit adventure.'
        ]
      }
    ],
    included: [
      'Volvo transfer from Delhi to Shimla & back.',
      '4 nights – 1 Night Manali , 2 Nights in Homestays at Kaza , 1 Night Chandratal Lake triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 5 )',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      '1 bonfire is included.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.'
    ],
    stays: [
      'Manali : Hotel Conifer / Similar ',
      'Kaza : Dragon Mud House / Similar',
      'Chandratal : Saryu’s Camps / Similar'
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-12', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-26', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-10', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-24', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-07', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-21', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-04', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-18', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-02', spots: 0 }
    ],
    batchDates: [
      {
        month: 'June',
        ranges: ['6th June - 12 th June', '20th June - 26th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 10th July', '18th July - 24th July']
      },
      {
        month: 'Aug',
        ranges: ['1st Aug - 7th Aug', '15th Aug - 21th Aug', '29th Aug - 4th Sept']
      },
      {
        month: 'Sept',
        ranges: ['12th Sept - 18th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 2th Oct']
      }
    ]
  },
  {
    id: 'WNDPI-SSP-004',
    title: '9 Days Summer Spiti Valley Bike Road Trip with Chandratal Lake Group Trip',
    slug: '9-days-summer-spiti-valley-bike-road-trip-with-chandratal-lake-group-trip',
    image: '/images/spiti12.JPG',
    destination: 'Spiti Valley',
    category: 'Spiti',
    tripType: 'India',
    duration: 8,
    price: 0,
    rating: 4.6,
    difficulty: 'Moderate',
    groupSize: 12,
    overviewPoints: [
      'Route: Delhi - Tirthan Valley - Chitkul - Kalpa - Kaza - Key Monastery - Hikkim - Langza - Chandratal Lake - Manali - Delhi.',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Delhi',
      'Trip End: Delhi',
      'Difficulty Level: Easy to Moderate .',
      'Best Time to Visit: June to Oct.',
      'Major Highlights: Jibhi , Chitkul , Nako , Hikkim , Komic , Langza , Key Monastery , Chicham Bridge , Chandratal Lake.'
    ],
    highlights: [
      'Jibhi',
      'Chitkul',
      'Nako',
      'Hikkim',
      'Komic',
      'Langza',
      'Key Monastery',
      'Chicham Bridge',
      'Chandratal Lake'
    ],

    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹23,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹21,499' },

      { label: 'Dual Bike (Double Sharing)', value: '₹29,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹27,499' },

      { label: 'Solo Bike (Double Sharing)', value: '₹39,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹37,499' },
    ],


    description: `Challenging Terrains, high passes, exhilarating views and one hell of a machine is what all bikers dream of. If you too are one of those who have a passion to ride on seemingly endless roads, then perhaps a bike trip to Spiti Valley is all that you need.

Spiti Valley is a high altitude desert whose beauty unveils after a tough and tricky ride through the most challenging roads of Himalayas. If you feel the need for adrenaline, you got your share of dose right throughout your trip to Spiti.

A bike expedition to Spiti can give you the feel of riding through the passes of Leh Ladakh, as this place is popularly called the mini version of it! As you begin your journey to Spiti from Manali, you travel through the popular Rohtang Pass located in the Pir Panjal Range of Himalayas. This ride will feed your appetite for thrill and vast soul-satiating panoramas.

As you leave behind the chaos of cities, Spiti Valley will happily embrace you into a zone of peace and love. Soak in the holy vibes at Key Monastery, which is an important place of pilgrimage for the Buddhist population residing in Spiti. Explore the long lost stories in the fossils of Langza Village and witness the grandeur of the golden statue of Buddha. Ride upto the highest post office in the world at Hikkim and send a postcard to your loved ones and also to yourself! In short, just forget about the metropolis life for a few days and spend some time in a natural retreat at this high altitude desert!

Our Bikes are already vrooming and we are all set to take you to this less explored paradise through our Spiti Valley Tour Packages for 2026! Time to get #Spitified!`,
    itinerary: [
      {
        day: 0,
        title: 'Departure from Delhi to Tirthan Valley | Overnight Volvo Journey',
        description: [
          'Report at Delhi pickup point in the evening.',
          'Board the comfortable AC Volvo coach for Aut / Tirthan Valley.',
          'Overnight semi-sleeper Volvo journey through Himachal valleys.'
        ]
      },
      {
        day: 1,
        title: 'Arrival in Aut | Transfer to Jibhi & Bike Handover',
        description: [
          'Arrive at Aut in the morning and transfer to Jibhi / Gushaini in Tirthan Valley.',
          'Bikers collect their Royal Enfield motorcycles in Manali / Aut for bike allotment and test ride.',
          'Check-in to your riverside resort/wooden cottage in Jibhi.',
          'Short nature hike to the serene Jibhi Waterfall and explore pine-forested trails.',
          'Evening rider briefing, route orientation, and safety guidelines.',
          'Overnight in Jibhi / Tirthan Valley.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Jibhi to Chitkul via Kinnaur Gate [230 km / 10-11 hrs]',
        description: [
          'Early morning departure from Jibhi towards Chitkul via Rampur.',
          'Ride along the raging Satluj River entering the majestic Kinnaur Valley.',
          'Pass the iconic rock-cut Kinnaur Gate and ascend into the lush green Baspa Valley.',
          'Arrive at Chitkul – the last inhabited Indian village near the Indo-Tibet border.',
          'Check-in to your riverside campsite/hotel in Chitkul.',
          'Overnight in Chitkul.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Chitkul to Nako via Khab Sangam & Kalpa [80 km / 6-7 hrs]',
        description: [
          'Witness a glorious sunrise over the snow-capped Kinnauri peaks.',
          'Stroll along the crystal-clear Baspa River and visit the iconic Last Dhaba of India.',
          'Ride from Chitkul to Nako via Kalpa.',
          'Stop at Khab Sangam – the scenic confluence of the Spiti and Satluj rivers.',
          'Arrive in the picturesque high-altitude village of Nako and visit Nako Lake.',
          'Check-in to your hotel in Nako.',
          'Overnight in Nako.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Nako to Kaza via Tabo Monastery & Ka Loops [220 km / 8-9 hrs]',
        description: [
          'Post-breakfast ride from Nako to Kaza via Tabo.',
          'Cross the border post at Sumdo to enter the Spiti Valley.',
          'Navigate the winding Ka Loops and stop at the 1,000-year-old UNESCO World Heritage Tabo Monastery.',
          'Visit the cliff-hanging Dhankar Monastery overlooking the Spiti-Pin river confluence.',
          'Arrive in Kaza by evening and check-in to your hotel/homestay.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Kaza High-Altitude Circuit | Key Monastery, Chicham Bridge, Hikkim, Komic & Langza [80 km / 6-7 hrs]',
        description: [
          'Full-day high-altitude village circuit on your bikes around Kaza.',
          'Visit the iconic 1,000-year-old Key Monastery perched high on a hill cone.',
          'Drive across Chicham Bridge – Asia’s highest suspension bridge spanning a 1,000 ft canyon.',
          'Ride to Langza (Fossil Village) with its majestic golden Buddha statue.',
          'Scale the heights to Komic (4,587 m) – one of the highest motorable villages in the world.',
          'Visit Hikkim (4,400 m) to post letters from the World’s Highest Post Office.',
          'Return to Kaza by evening for local cafe hopping.',
          'Overnight in Kaza.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Kaza to Chandratal Lake via Kunzum La Pass [95 km / 5-6 hrs]',
        description: [
          'Morning departure from Kaza towards Chandratal Lake.',
          'Ride past Losar and conquer the rugged Kunzum La Pass (4,551 m / 14,931 ft).',
          'Pay homage at Kunzum Mata Temple before descending to the Moon Lake.',
          'Trek 1.5 km to the pristine crescent-shaped turquoise waters of Chandratal Lake.',
          'Check-in to your deluxe alpine campsite and stargaze under the brilliant Milky Way galaxy.',
          'Overnight in Chandratal Camps.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Chandratal to Manali via Batal, Chhatru & Atal Tunnel [111 km / 6-7 hrs]',
        description: [
          'Post-breakfast off-roading adventure from Chandratal to Manali.',
          'Conquer raw Himalayan water crossings at Batal, Chhatru, and Gramphu along the Chandra River.',
          'Ride through the engineering marvel, Atal Tunnel (9.02 km), entering the lush Kullu Valley.',
          'Arrive in Manali, handover your bikes, and check-in to your hotel.',
          'Evening cafe crawl and celebration dinner in Old Manali.',
          'Overnight in Manali.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Manali Local Exploration | Overnight Volvo to Delhi',
        description: [
          'Morning at leisure in Manali.',
          'Explore Hadimba Temple, Vashisht hot springs, and stroll through Mall Road for souvenirs.',
          'Evening reporting at Manali bus stand to board the overnight AC Volvo coach to Delhi.',
          'Overnight Volvo journey.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Arrival in Delhi | Trip Concludes [510 km / 10-11 hrs]',
        description: [
          'Arrive in Delhi in the morning (around 09:00 AM).',
          'Trip concludes with unforgettable memories of the ultimate Spiti Valley & Chandratal Bike Expedition.'
        ]
      }
    ],
    included: [
      'Volvo transfer from Delhi to Shimla & back.',
      '7 nights – 1 NIght Jibhi , 1 Night at Sangla ,1 Nights at Nako , 2 Nights in Homestays at Kaza , 1 Night Chandratal Lake , 1 Night Manali on triple/quad sharing basis.',
      'Bike Rent for 7 days (for biking option)',
      'Fuel Expenses for the bike from Manali to Manali',
      'Mechanical Backup',
      'Entire travel from Aut to Manali by tempo traveler/cab (For Tempo Traveler Option)',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 8 )',
      'All inner line permits for the trip.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves ( only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      '1 bonfire is included.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Any damage to the bike except engine damage must be borne by the client.',
      'Anything not mentioned in the inclusions.'
    ],
    stays: [
      'Jibhi : Red Apple Hotel / Similar',
      'Sangla : Hotel Kamru / Similar',
      'Kalpa : Wanderers Homestay / Similar',
      'Tabo : Aema Inn / Similar.',
      'Kaza : Dragon Mud House / Similar',
      'Chandratal : Saryu\'s Camps / Similar',
      'Manali : Hotel Conifer / Similar.'
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-15', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-29', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-13', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-27', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-10', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-24', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-07', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-21', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-05', spots: 0 }
    ],
    batchDates: [
      {
        month: 'June',
        ranges: ['6th June - 15th June', '20th June - 29th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 13th July', '18th July - 27th July']
      },
      {
        month: 'Aug',
        ranges: ['1st Aug - 10th Aug', '15th Aug - 24th Aug', '29th Aug - 7th Sept']
      },
      {
        month: 'Sept',
        ranges: ['12th Sept - 21st Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 5th Oct']
      }
    ]
  },
  {
    id: '15',
    title: '6 Nights / 7 Days Bhutan Group Road Trip',
    slug: 'bhutan-road-trip-package-27',
    image: '/images/bhutan-cover1.jpg',
    destination: 'Bhutan',
    category: 'Bhutan',
    tourType: 'Group',
    tripType: 'International',
    duration: 7,
    price: 0,
    rating: 4.6,
    difficulty: 'Moderate',
    groupSize: 12,
    overviewPoints: [
      'Route: Bagdogra → Phuntsholing → Thimphu → Punakha → Phobjikha Valley → Paro → Phuntsholing/Siliguri → Bagdogra.',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Bagdogra',
      'Trip End: Bagdogra',
      'Difficulty Level: Easy.',
      'Best Time to Visit: March - May & Sept - Oct.',
      'Major Highlights: Phobjikha Valley, Tiger Nest Monastery Paro, Hot Stone Bath Paro, Punakha Dzong, River Rafting in Punakha, Buddha Dordrenma Thimphu, Simply Bhutan, Chimi Lakhang Fertility Temple.'
    ],
    highlights: [
      'Phobjikha Valley',
      'Tiger Nest Monastery Paro',
      'Hot Stone Bath Paro',
      'Punakha Dzong',
      'River Rafting in Punakha',
      'Buddha Dordrenma Thimphu',
      'Simply Bhutan',
      'Chimi Lakhang Fertility Temple'
    ],

    costingDetails: [
      { label: 'Double Sharing Basis', value: '₹33,000' },
      { label: 'Triple Sharing Basis', value: '₹31,000' },
    ],


    description: `Begin in Bagdogra and journey through Bhutan’s most iconic destinations on this 7 Nights / 8 Days road trip. Travel from Phuentsholing to Thimphu, Punakha, Phobjikha Valley, and Paro before returning via Phuentsholing/Siliguri. Highlights include Tiger Nest Monastery, hot stone bath in Paro, Punakha Dzong, river rafting in Punakha, Buddha Dordrenma, Simply Bhutan, and Chimi Lakhang Fertility Temple.`,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bagdogra | Transfer to Phuentsholing',
        description: [
          'Arrive at Bagdogra Airport (IXB) / Hasimara Railway Station.',
          'Meet our representative and board your scenic transfer to the border town of Jaigaon.',
          'Complete immigration entry formalities and cross the grand Bhutan Gate into Phuentsholing.',
          'Check-in to your hotel in Phuentsholing and relax after your journey.',
          'Evening stroll around the clean streets and local markets of Phuentsholing.',
          'Overnight in Phuentsholing.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Phuentsholing to Thimphu via Chuzom River Confluence [165 km / 5-6 hrs]',
        description: [
          'Post-breakfast scenic road journey from Phuentsholing to Thimphu – capital city of Bhutan.',
          'Wind through mist-covered emerald hills, lush subtropical forests, and pristine waterfalls.',
          'Stop at the picturesque Chuzom Bridge – confluence of the Paro Chhu and Wang Chhu rivers.',
          'Admire the grand royal welcome portrait of the King and Queen of Bhutan.',
          'Arrive in Thimphu, the world’s only capital city without a single traffic light.',
          'Check-in to your hotel, followed by an evening walk through Norzin Lam and Clock Tower Square.',
          'Overnight in Thimphu.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Thimphu to Punakha Excursion | Dochula Pass, Chimi Lhakhang & Punakha Dzong [75 km / 3-4 hrs]',
        description: [
          'Morning drive from Thimphu towards the historic valley of Punakha.',
          'Ascend Dochula Pass (3,100 m) featuring 108 Druk Wangyal Chortens and panoramic Himalayan snow peaks.',
          'Sip hot butter tea at Dochula mountain cafe taking in the crisp mountain breeze.',
          'Embark on a pleasant nature hike through paddy fields to Chimi Lhakhang (Fertility Temple).',
          'Explore the majestic Punakha Dzong at the confluence of Pho Chhu and Mo Chhu rivers.',
          'Walk across the thrilling 160-meter Punakha Suspension Bridge hung over the azure river.',
          'Experience exciting river rafting on the gentle rapids of the Mo Chhu River.',
          'Return to Thimphu by evening.',
          'Overnight in Thimphu.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Thimphu Sightseeing to Paro | Buddha Point, Simply Bhutan & Hot Stone Bath [50 km / 1.5 hrs]',
        description: [
          'Morning visit to the magnificent Buddha Dordenma – a 169 ft bronze Buddha statue overlooking Thimphu.',
          'Experience living Bhutanese heritage, archery, and traditional folk dances at Simply Bhutan Living Museum.',
          'Scenic afternoon drive along the river valley to the historic valley town of Paro.',
          'Visit the ancient Rinpung Dzong (Paro Dzong) and take photos across the traditional wooden bridge.',
          'Check-in to your hotel/resort in Paro and enjoy a traditional hot stone herbal bath.',
          'Overnight in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Paro | Hike to the Iconic Taktsang (Tiger\'s Nest Monastery)',
        description: [
          'Early morning pilgrimage hike to the world-famous Paro Taktsang (Tiger’s Nest Monastery).',
          'Trek through aromatic blue pine forests draped in Spanish moss and colorful prayer flags.',
          'Climb 900 meters above the valley floor to the miraculous monastery clinging to a sheer cliff face.',
          'Explore sacred prayer caves, marvel at the sacred relics, and soak in profound spiritual tranquility.',
          'Descend back to the base and explore Paro Town for authentic handicraft shopping and souvenir cafes.',
          'Overnight in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Paro to Phuentsholing Return Scenic Drive [140 km / 4-5 hrs]',
        description: [
          'Post-breakfast scenic drive from Paro back towards the border town of Phuentsholing.',
          'Enjoy breathtaking views of cascading waterfalls, deep gorges, and traditional Bhutanese farmhouses.',
          'Arrive in Phuentsholing by evening, complete exit biometric stamps, and check-in to your hotel.',
          'Celebrate your memorable Bhutan expedition with a farewell group dinner.',
          'Overnight in Phuentsholing.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Phuentsholing to Bagdogra Airport | Departure',
        description: [
          'Post-breakfast check-out from your hotel.',
          'Transfer from Phuentsholing / Jaigaon to Bagdogra Airport (IXB).',
          'Trip concludes with cherished memories of the Land of the Thunder Dragon.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Nights accommodation on double sharing basis.',
      'Daily Breakfast & Dinner (Breakfast except Day 1 & Dinner except Day 7).',
      'River Rafting experience in Punakha.',
      'Traditional Bhutanese Hot Stone Bath in Paro.',
      'Comfortable 11 Seater Tata Winger for 6 days.',
      'Professional English speaking Bhutanese guide.',
      'Sustainable Development Fee (SDF) included.',
      'All tolls, parking and driver night charges.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any food or beverage not included in the package such as alcoholic drinks, mineral water, highway meals or refreshments.',
      'Any personal expenses such as tips to drivers, camera/video charges, laundry, telephone bills etc.',
      'Any cost arising due to natural calamities such as landslides or roadblocks.',
      'Anything not specifically mentioned in the inclusions.',
      'Cost arising due to any change in tourism policy between Bhutan and India.',
      'Cost arising due to change or delay in flight timings.',
      'Entry tickets to monuments or attractions are not included.',
      'Return Transfer from Siliguri Hotel to Airport is excluded. Self Conveyance to be arranged as per your flight timings.'
    ],
    stays: [
      'Phuntsholing : Lakhi Hotel / Similar',
      'Thimphu : Hotel White Tara / Similar',
      'Paro : Rema Resort / Similar',
      'Siliguri : Hotel Cinderella / Similar'
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-15', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-29', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-13', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-27', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-10', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-24', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-07', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-21', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-05', spots: 0 }
    ],

    batchDates: [
      {
        month: 'June',
        ranges: ['6th June - 12th June', '20th June - 26th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 10th July', '18th July - 24th July', '25th July - 31st July']
      },
      {
        month: 'Aug',
        ranges: ['1st Aug - 7th Aug', '8th Aug - 14th Aug', '15th Aug - 21st Aug', '29th Aug - 4th Sept']
      },
      {
        month: 'Sept',
        ranges: ['5th Sept - 11th Sept', '12th Sept - 18th Sept', '26th Sept - 2nd Oct']
      },
      {
        month: 'Oct',
        ranges: ['3rd Oct - 9th Oct', '10th Oct - 16th Oct', '24th Oct - 30th Oct', '31st Oct - 6th Nov']
      }
    ],


    paymentPolicy: [
      'At booking: 25% (non-refundable)',
      'Within 45 days: 50% (non-refundable)',
      'Within 30 days: 75% (non-refundable)',
      '20 days or less: 100% (forfeited)'
    ],

    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable',
      'Within 45 days: Minimum 50% deduction',
      'Within 30 days: Minimum 75% deduction',
      '20 days or less: 100% forfeited'
    ],

    note: [
      'Travellers residing outside Delhi are suggested to book trains/flights reaching Delhi not later than 4 PM on the trip start date. Similarly, on trip end date, book returning flight/trains leaving post 12 PM.',
      'Numerous factors such as weather, road conditions, the physical ability of participants etc. may cause itinerary change. We reserve the rights to change any schedule in the interest of safety, comfort and general wellbeing.',
      'The age limit of our group departures is 16 to 42 years due to the power packed itineraries that we provide to our travellers. We can customise trips for travellers beyond the mentioned age bracket.',
      'Dear traveller\'s In the event of extreme winter conditions, where snow may prevent the use of tempo travellers, we will opt for 4x4 vehicles to ensure safety and accessibility.',
      'Please note that any additional costs incurred for the 4x4 vehicle will be borne by the clients.',
      'Winter Spiti is known for snowfall, which may lead to route closures.',
      'Please be prepared for such adventures, as we will take the best possible alternatives in those situations to ensure a smooth journey.'
    ],
  },
  {
    id: '16',
    title: '7 Nights / 8 Days Bhutan Group Road Trip',
    slug: 'bhutan-road-trip-package-28',
    image: '/images/bhutan-cover2.jpg',
    destination: 'Bhutan',
    category: 'Bhutan',
    tourType: 'Group',
    tripType: 'International',
    duration: 8,
    price: 0,
    rating: 4.6,
    difficulty: 'Moderate',
    groupSize: 12,
    overviewPoints: [
      'Route: Bagdogra → Phuntsholing → Thimphu → Punakha → Phobjikha Valley → Paro → Phuntsholing/Siliguri → Bagdogra.',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Bagdogra',
      'Trip End: Bagdogra',
      'Difficulty Level: Easy.',
      'Best Time to Visit: March - May & Sept - Oct.',
      'Major Highlights: Phobjikha Valley, Tiger Nest Monastery Paro, Hot Stone Bath Paro, Punakha Dzong, River Rafting in Punakha, Buddha Dordrenma Thimphu, Simply Bhutan, Chimi Lakhang Fertility Temple.'
    ],
    highlights: [
      'Phobjikha Valley',
      'Tiger Nest Monastery Paro',
      'Hot Stone Bath Paro',
      'Punakha Dzong',
      'River Rafting in Punakha',
      'Buddha Dordrenma Thimphu',
      'Simply Bhutan',
      'Chimi Lakhang Fertility Temple'
    ],

    costingDetails: [
      { label: 'Double Sharing Basis', value: '₹33,000' },
      { label: 'Triple Sharing Basis', value: '₹31,000' },
    ],


    description: `Begin in Bagdogra and journey through Bhutan’s most iconic destinations on this 7 Nights / 8 Days road trip. Travel from Phuentsholing to Thimphu, Punakha, Phobjikha Valley, and Paro before returning via Phuentsholing/Siliguri. Highlights include Tiger Nest Monastery, hot stone bath in Paro, Punakha Dzong, river rafting in Punakha, Buddha Dordrenma, Simply Bhutan, and Chimi Lakhang Fertility Temple.`,

    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bagdogra | Transfer to Phuentsholing',
        description: [
          'Arrive at Bagdogra Airport (IXB) / Hasimara Railway Station.',
          'Meet our representative and board your scenic transfer to Jaigaon on the Indo-Bhutan border.',
          'Complete immigration entry formalities and step through the ornate Bhutan Gate into Phuentsholing.',
          'Check-in to your hotel in Phuentsholing and relax.',
          'Evening stroll around the peaceful border town.',
          'Overnight in Phuentsholing.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Phuentsholing to Thimphu via Chuzom Confluence [165 km / 5-6 hrs]',
        description: [
          'Post-breakfast scenic road journey from Phuentsholing to Thimphu.',
          'Ascend winding Himalayan roads through subtropical forests, misty valleys, and roadside waterfalls.',
          'Stop at the Chuzom River confluence (Paro Chhu & Wang Chhu) and view the welcoming portrait of the Bhutanese Monarchs.',
          'Arrive in Thimphu, the culturally rich capital of Bhutan.',
          'Check-in to your hotel and enjoy an evening stroll around Clock Tower Square and local handicraft bazaars.',
          'Overnight in Thimphu.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Thimphu to Punakha via Buddha Point, Dochula Pass & Punakha Dzong [75 km / 3-4 hrs]',
        description: [
          'Morning visit to the magnificent Buddha Dordenma (Buddha Point) for panoramic views of Thimphu valley.',
          'Scenic drive over Dochula Pass (3,100 m) featuring 108 Druk Wangyal Chortens and panoramic Himalayan vistas.',
          'Sip hot butter tea at Dochula pass cafe and capture memorable photographs.',
          'Descend into the subtropical valley of Punakha.',
          'Explore the majestic Punakha Dzong (Palace of Great Happiness) nestled between two rivers.',
          'Walk across the 160 m Punakha Suspension Bridge and experience thrilling river rafting on the Mo Chhu River.',
          'Check-in to your hotel/resort in Punakha.',
          'Overnight in Punakha.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Day Excursion to Phobjikha Valley | Gangtey Monastery & Nature Trail [80 km / 3 hrs]',
        description: [
          'Full-day scenic excursion to the pristine Phobjikha Valley (Gangtey Valley).',
          'Drive through dense oak and rhododendron forests to one of Bhutan’s most stunning glacial valleys.',
          'Visit the historic 17th-century Gangtey Monastery perched on a hilltop ridge.',
          'Take a scenic Gangtey Nature Trail hike across open alpine meadows and pine forests.',
          'Spot the rare and sacred Black-Necked Cranes (seasonal) at the conservation center.',
          'Return to Punakha by evening.',
          'Overnight in Punakha.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Punakha to Paro via Chimi Lhakhang & Rinpung Dzong [125 km / 3.5 hrs]',
        description: [
          'Post-breakfast departure from Punakha towards Paro.',
          'Hike through picturesque terraced paddy fields to visit Chimi Lhakhang (Fertility Temple).',
          'Continue scenic mountain drive along the river towards Paro.',
          'Visit the historic Rinpung Dzong (Paro Dzong) and the National Museum (Ta Dzong).',
          'Check-in to your Paro resort and rejuvenate with a traditional Bhutanese hot stone herbal bath.',
          'Overnight in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Paro | Hike to the Iconic Taktsang (Tiger\'s Nest Monastery)',
        description: [
          'Early morning pilgrimage hike to the legendary Paro Taktsang (Tiger’s Nest Monastery).',
          'Trek through aromatic blue pine forests adorned with fluttering prayer flags.',
          'Climb 900 meters above the valley floor to the sacred cliffside sanctuary.',
          'Explore ancient prayer caves and soak in profound spiritual serenity.',
          'Descend to the base and spend the evening shopping for souvenirs and cafe hopping in Paro Town.',
          'Overnight in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Paro to Siliguri via Phuentsholing [300 km / 8-9 hrs]',
        description: [
          'Post-breakfast return road journey from Paro through Phuentsholing to Siliguri.',
          'Enjoy breathtaking downhill Himalayan scenery and waterfall vistas.',
          'Cross the border back into India and arrive in Siliguri by evening.',
          'Check-in to your hotel in Siliguri and celebrate the journey with a farewell dinner.',
          'Overnight in Siliguri.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Siliguri to Bagdogra Airport | Departure',
        description: [
          'Post-breakfast check-out from your Siliguri hotel.',
          'Transfer to Bagdogra Airport (IXB) for your return flight.',
          'Trip concludes with lifelong memories of the mystical kingdom of Bhutan.',
          'Meals: Breakfast.'
        ]
      }
    ],

    included: [
      '7 Nights accommodation on double sharing basis.',
      'Daily Breakfast & Dinner (Breakfast except Day 1 & Dinner except Day 8).',
      'River Rafting experience in Punakha.',
      'Traditional Bhutanese Hot Stone Bath in Paro.',
      'Comfortable 11 Seater Tata Winger for 7 days.',
      'Professional English speaking Bhutanese guide.',
      'Sustainable Development Fee (SDF) included.',
      'All tolls, parking and driver night charges.'
    ],

    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any food or beverage not included in the package such as alcoholic drinks, mineral water, highway meals or refreshments.',
      'Any personal expenses such as tips to drivers, camera/video charges, laundry, telephone bills etc.',
      'Any cost arising due to natural calamities such as landslides or roadblocks.',
      'Anything not specifically mentioned in the inclusions.',
      'Cost arising due to any change in tourism policy between Bhutan and India.',
      'Cost arising due to change or delay in flight timings.',
      'Entry tickets to monuments or attractions are not included.',
      'Return Transfer from Siliguri Hotel to Airport is excluded. Self Conveyance to be arranged as per your flight timings.'
    ],

    stays: [
      'Phuntsholing : Lakhi Hotel / Similar',
      'Thimphu : Hotel White Tara / Similar',
      'Punakha : Dragon Nest Resort Punakha / Similar',
      'Paro : Rema Resort / Similar',
      'Siliguri : Hotel Cinderella / Similar'
    ],

    paymentPolicy: [
      'At booking: 25% (non-refundable)',
      'Within 45 days: 50% (non-refundable)',
      'Within 30 days: 75% (non-refundable)',
      '20 days or less: 100% (forfeited)'
    ],

    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable',
      'Within 45 days: Minimum 50% deduction',
      'Within 30 days: Minimum 75% deduction',
      '20 days or less: 100% forfeited'
    ],

    dates: [
      { startDate: '2025-06-10', endDate: '2025-06-16', spots: 12 },
      { startDate: '2025-07-15', endDate: '2025-07-21', spots: 10 }
    ],

    note: [
      'Travellers residing outside Delhi are suggested to book trains/flights reaching Delhi not later than 4 PM on the trip start date. Similarly, on trip end date, book returning flight/trains leaving post 12 PM.',
      'Numerous factors such as weather, road conditions, the physical ability of participants etc. may cause itinerary change. We reserve the rights to change any schedule in the interest of safety, comfort and general wellbeing.',
      'The age limit of our group departures is 16 to 42 years due to the power packed itineraries that we provide to our travellers. We can customise trips for travellers beyond the mentioned age bracket.',
      'Dear traveller\'s In the event of extreme winter conditions, where snow may prevent the use of tempo travellers, we will opt for 4x4 vehicles to ensure safety and accessibility.',
      'Please note that any additional costs incurred for the 4x4 vehicle will be borne by the clients.',
      'Winter Spiti is known for snowfall, which may lead to route closures.',
      'Please be prepared for such adventures, as we will take the best possible alternatives in those situations to ensure a smooth journey.'
    ]
  },
  {
    id: '17',
    title: 'Bhutan Road Trip Package',
    slug: 'bhutan-road-trip-package-29',
    image: '/images/bhutan-cover3.PNG',
    destination: 'Bhutan',
    category: 'Bhutan',
    tourType: 'Customized',
    description: `7 Nights / 8 Days Bhutan Road Trip Package from Bagdogra through Phuentsholing, Thimphu, Punakha, Paro and back. Enjoy cultural highlights, scenic drives, river rafting, traditional Bhutanese hospitality, and comfortable road travel with an expert guide.`,
    duration: 8,
    price: 36999,
    rating: 4.6,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'International',
    overviewPoints: [
      'Route: Bagdogra → Phuntsholing → Thimphu → Punakha → Phobjikha Valley → Paro → Phuntsholing/Siliguri → Bagdogra.',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Bagdogra',
      'Trip End: Bagdogra',
      'Difficulty Level: Easy.',
      'Best Time to Visit: March - May & Sept - Oct.',
      'Major Highlights: Phobjikha Valley, Tiger Nest Monastery Paro, Hot Stone Bath Paro, Punakha Dzong, River Rafting in Punakha, Buddha Dordrenma Thimphu, Simply Bhutan, Chimi Lakhang Fertility Temple.'
    ],
    highlights: [
      'Phobjikha Valley',
      'Tiger Nest Monastery Paro',
      'Hot Stone Bath Paro',
      'Punakha Dzong',
      'River Rafting in Punakha',
      'Buddha Dordrenma Thimphu',
      'Simply Bhutan',
      'Chimi Lakhang Fertility Temple'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bagdogra | Transfer to Phuentsholing',
        description: [
          'Arrive at Bagdogra Airport (IXB) / Hasimara Railway Station.',
          'Meet our representative and board your scenic transfer to Jaigaon on the Indo-Bhutan border.',
          'Complete immigration entry formalities and step through the ornate Bhutan Gate into Phuentsholing.',
          'Check-in to your hotel in Phuentsholing and relax.',
          'Evening stroll around the peaceful border town.',
          'Overnight in Phuentsholing.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Phuentsholing to Thimphu via Chuzom Confluence [165 km / 5-6 hrs]',
        description: [
          'Post-breakfast scenic road journey from Phuentsholing to Thimphu.',
          'Ascend winding Himalayan roads through subtropical forests, misty valleys, and roadside waterfalls.',
          'Stop at the Chuzom River confluence (Paro Chhu & Wang Chhu) and view the welcoming portrait of the Bhutanese Monarchs.',
          'Arrive in Thimphu, the culturally rich capital of Bhutan.',
          'Check-in to your hotel and enjoy an evening stroll around Clock Tower Square and local handicraft bazaars.',
          'Overnight in Thimphu.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Thimphu to Punakha via Buddha Point, Dochula Pass & Punakha Dzong [75 km / 3-4 hrs]',
        description: [
          'Morning visit to the magnificent Buddha Dordenma (Buddha Point) for panoramic views of Thimphu valley.',
          'Scenic drive over Dochula Pass (3,100 m) featuring 108 Druk Wangyal Chortens and panoramic Himalayan vistas.',
          'Sip hot butter tea at Dochula pass cafe and capture memorable photographs.',
          'Descend into the subtropical valley of Punakha.',
          'Explore the majestic Punakha Dzong (Palace of Great Happiness) nestled between two rivers.',
          'Walk across the 160 m Punakha Suspension Bridge and experience thrilling river rafting on the Mo Chhu River.',
          'Check-in to your hotel/resort in Punakha.',
          'Overnight in Punakha.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Day Excursion to Phobjikha Valley | Gangtey Monastery & Nature Trail [80 km / 3 hrs]',
        description: [
          'Full-day scenic excursion to the pristine Phobjikha Valley (Gangtey Valley).',
          'Drive through dense oak and rhododendron forests to one of Bhutan’s most stunning glacial valleys.',
          'Visit the historic 17th-century Gangtey Monastery perched on a hilltop ridge.',
          'Take a scenic Gangtey Nature Trail hike across open alpine meadows and pine forests.',
          'Spot the rare and sacred Black-Necked Cranes (seasonal) at the conservation center.',
          'Return to Punakha by evening.',
          'Overnight in Punakha.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Punakha to Paro via Chimi Lhakhang & Rinpung Dzong [125 km / 3.5 hrs]',
        description: [
          'Post-breakfast departure from Punakha towards Paro.',
          'Hike through picturesque terraced paddy fields to visit Chimi Lhakhang (Fertility Temple).',
          'Continue scenic mountain drive along the river towards Paro.',
          'Visit the historic Rinpung Dzong (Paro Dzong) and the National Museum (Ta Dzong).',
          'Check-in to your Paro resort and rejuvenate with a traditional Bhutanese hot stone herbal bath.',
          'Overnight in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Paro | Hike to the Iconic Taktsang (Tiger\'s Nest Monastery)',
        description: [
          'Early morning pilgrimage hike to the legendary Paro Taktsang (Tiger’s Nest Monastery).',
          'Trek through aromatic blue pine forests adorned with fluttering prayer flags.',
          'Climb 900 meters above the valley floor to the sacred cliffside sanctuary.',
          'Explore ancient prayer caves and soak in profound spiritual serenity.',
          'Descend to the base and spend the evening shopping for souvenirs and cafe hopping in Paro Town.',
          'Overnight in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Paro to Siliguri via Phuentsholing [300 km / 8-9 hrs]',
        description: [
          'Post-breakfast return road journey from Paro through Phuentsholing to Siliguri.',
          'Enjoy breathtaking downhill Himalayan scenery and waterfall vistas.',
          'Cross the border back into India and arrive in Siliguri by evening.',
          'Check-in to your hotel in Siliguri and celebrate the journey with a farewell dinner.',
          'Overnight in Siliguri.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Siliguri to Bagdogra Airport | Departure',
        description: [
          'Post-breakfast check-out from your Siliguri hotel.',
          'Transfer to Bagdogra Airport (IXB) for your return flight.',
          'Trip concludes with lifelong memories of the mystical kingdom of Bhutan.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '7 Nights accommodation on double sharing basis.',
      'Daily Breakfast & Dinner (Breakfast except Day 1 & Dinner except Day 8).',
      'River Rafting experience in Punakha.',
      'Traditional Bhutanese Hot Stone Bath in Paro.',
      'Comfortable 11 Seater Tata Winger for 7 days.',
      'Professional English speaking Bhutanese guide.',
      'Sustainable Development Fee (SDF) included.',
      'All tolls, parking and driver night charges.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any food or beverage not included in the package such as alcoholic drinks, mineral water, highway meals or refreshments.',
      'Any personal expenses such as tips to drivers, camera/video charges, laundry, telephone bills etc.',
      'Any cost arising due to natural calamities such as landslides or roadblocks.',
      'Anything not specifically mentioned in the inclusions.',
      'Cost arising due to any change in tourism policy between Bhutan and India.',
      'Cost arising due to change or delay in flight timings.',
      'Entry tickets to monuments or attractions are not included.',
      'Return Transfer from Siliguri Hotel to Airport is excluded. Self Conveyance to be arranged as per your flight timings.'
    ],
    stays: [
      'Phuntsholing : Lakhi Hotel / Similar',
      'Thimphu : Hotel White Tara / Similar',
      'Punakha : Dragon Nest Resort Punakha / Similar',
      'Paro : Rema Resort / Similar',
      'Siliguri : Hotel Cinderella / Similar'
    ],
    costingDetails: [
      { label: 'Double Sharing Basis', value: 'INR 36,999' },
      { label: 'Triple Sharing Basis', value: 'INR 34,999' }
    ],
    batchDates: [
      { month: 'June', ranges: ['6th June - 12th June', '20th June - 26th June'] },
      { month: 'July', ranges: ['4th July - 10th July', '18th July - 24th July', '25th July - 31st July'] },
      { month: 'Aug', ranges: ['1st Aug - 7th Aug', '8th Aug - 14th Aug', '15th Aug - 21st Aug', '29th Aug - 4th Sept'] },
      { month: 'Sept', ranges: ['5th Sept - 11th Sept', '12th Sept - 18th Sept', '26th Sept - 2nd Oct'] },
      { month: 'Oct', ranges: ['3rd Oct - 9th Oct', '10th Oct - 16th Oct', '24th Oct - 30th Oct', '31st Oct - 6th Nov'] }
    ],
    paymentPolicy: [
      'At booking: 25% (non-refundable)',
      'Within 45 days: 50% (non-refundable)',
      'Within 30 days: 75% (non-refundable)',
      '20 days or less: 100% (forfeited)'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable',
      'Within 45 days: Minimum 50% deduction',
      'Within 30 days: Minimum 75% deduction',
      '20 days or less: 100% forfeited'
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-12', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-26', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-10', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-24', spots: 0 },
      { startDate: '2026-07-25', endDate: '2026-07-31', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-07', spots: 0 },
      { startDate: '2026-08-08', endDate: '2026-08-14', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-21', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-04', spots: 0 },
      { startDate: '2026-09-05', endDate: '2026-09-11', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-18', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-02', spots: 0 },
      { startDate: '2026-10-03', endDate: '2026-10-09', spots: 0 },
      { startDate: '2026-10-10', endDate: '2026-10-16', spots: 0 },
      { startDate: '2026-10-24', endDate: '2026-10-30', spots: 0 },
      { startDate: '2026-10-31', endDate: '2026-11-06', spots: 0 }
    ],
    note: [
      'Travellers residing outside Delhi are suggested to book trains/flights reaching Delhi not later than 4 PM on the trip start date. Similarly, on trip end date, book returning flight/trains leaving post 12 PM.',
      'Numerous factors such as weather, road conditions, the physical ability of participants etc. may cause itinerary change. We reserve the rights to change any schedule in the interest of safety, comfort and general wellbeing.',
      'The age limit of our group departures is 16 to 42 years due to the power packed itineraries that we provide to our travellers. We can customise trips for travellers beyond the mentioned age bracket.',
      'Dear traveller\'s In the event of extreme winter conditions, where snow may prevent the use of tempo travellers, we will opt for 4x4 vehicles to ensure safety and accessibility.',
      'Please note that any additional costs incurred for the 4x4 vehicle will be borne by the clients.',
      'Winter Spiti is known for snowfall, which may lead to route closures.',
      'Please be prepared for such adventures, as we will take the best possible alternatives in those situations to ensure a smooth journey.'
    ]
  },
  {
    id: '18',
    title: 'Bhutan Road Trip Package',
    slug: 'bhutan-road-trip-package-30',
    image: '/images/bhutan-cover4.PNG',
    destination: 'Bhutan',
    category: 'Bhutan',
    tourType: 'Customized',
    description: `6 Nights / 7 Days Bhutan road trip from Bagdogra through Phuentsholing, Thimphu, Punakha, Paro, and back. Experience scenic drives, cultural temples, a hike to Tiger's Nest, river rafting, and traditional hot stone bath with expert guidance.`,
    duration: 7,
    price: 36999,
    rating: 4.6,
    difficulty: 'Moderate',
    groupSize: 12,
    tripType: 'International',
    overviewPoints: [
      'Route: Bagdogra → Phuntsholing → Thimphu → Punakha → Paro → Phuntsholing/Siliguri → Bagdogra.',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Bagdogra',
      'Trip End: Bagdogra',
      'Difficulty Level: Easy.',
      'Best Time to Visit: March - May & Sept - Oct.',
      'Major Highlights: Tiger Nest Monastery Paro, Hot Stone Bath Paro, Punakha Dzong, River Rafting in Punakha, Buddha Dordrenma Thimphu, Simply Bhutan, Chimi Lakhang Fertility Temple.'
    ],
    highlights: [
      'Tiger Nest Monastery Paro',
      'Hot Stone Bath Paro',
      'Punakha Dzong',
      'River Rafting in Punakha',
      'Buddha Dordrenma Thimphu',
      'Simply Bhutan',
      'Chimi Lakhang Fertility Temple'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bagdogra | Transfer to Phuentsholing',
        description: [
          'Meet our representative upon arrival at Bagdogra Airport (IXB).',
          'Board your transfer and drive towards the Indo-Bhutan border town of Jaigaon.',
          'Cross the border gate to enter Phuentsholing, Bhutan.',
          'Check in to your hotel and unwind after your journey.',
          'Spend the evening at leisure exploring the local Bhutanese border town.',
          'Overnight stay in Phuentsholing.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Phuentsholing to Thimphu | Scenic Himalayan Drive',
        description: [
          'Enjoy breakfast and complete the immigration permit formalities at the border.',
          'Embark on a scenic drive to Thimphu, passing winding mountain roads, broad-leaved forests, waterfalls, and quaint villages.',
          'Stop at the Chuzom Bridge to witness the confluence of the Paro and Thimphu rivers and the King & Queen portrait.',
          'Arrive in Thimphu by late afternoon and check in to your hotel.',
          'Spend the evening exploring the local Thimphu markets, handicraft emporiums, and clock tower square.',
          'Overnight stay in Thimphu.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Excursion to Punakha via Dochula Pass (3,100 m)',
        description: [
          'Relish breakfast and begin your day excursion towards the sub-tropical Punakha Valley (75 km).',
          'Ascend Dochula Pass (3,100 m) for panoramic Himalayan vistas and visit the 108 Druk Wangyal Chortens.',
          'Enjoy a warm cup of tea or coffee at the pass while admiring snow-peaked vistas.',
          'Descend into Punakha valley and embark on a short scenic walk through paddy fields to Chimi Lhakhang (the Fertility Temple).',
          'Return to Thimphu in the evening and relax at your hotel.',
          'Overnight stay in Thimphu.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Thimphu Sightseeing | Transfer to Paro',
        description: [
          'Wake up and enjoy a hearty breakfast at the hotel.',
          'Visit the colossal Buddha Dordenma (Buddha Point) for sweeping views of Thimphu Valley.',
          'Experience Bhutanese culture and living traditions at the Simply Bhutan living museum.',
          'Board your vehicle and proceed on a picturesque drive to Paro.',
          'Arrive in Paro, check in to your hotel, and spend a relaxing evening by the riverside.',
          'Overnight stay in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Paro Sightseeing | Hike to Tiger’s Nest (Taktsang)',
        description: [
          'Fuel up with breakfast and head to the trailhead for the iconic Taktsang Monastery (Tiger’s Nest).',
          'Trek 2–4 hours through fragrant pine forests and fluttering prayer flags up to the cliffside monastery (900 m above the valley floor).',
          'Explore the sacred caves, shrines, and breathtaking valley viewpoints.',
          'Hike down and return to Paro town for a traditional Bhutanese Hot Stone Bath experience.',
          'Spend your evening strolling through Paro’s quaint heritage street and souvenir shops.',
          'Overnight stay in Paro.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Paro to Phuentsholing | Scenic Return Descent',
        description: [
          'Savor breakfast with scenic mountain views and check out from your hotel.',
          'Board your transfer and enjoy a scenic descent back to Phuentsholing.',
          'Enjoy stopovers along the winding highway for photos and mountain vistas.',
          'Check in to your hotel upon reaching Phuentsholing.',
          'Spend your farewell evening exploring the border town markets and café hopping.',
          'Overnight stay in Phuentsholing.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Phuentsholing to Bagdogra Airport | Departure',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your transfer back to Bagdogra Airport (IXB) for your onward flight.',
          'Conclude your memorable Bhutan journey with unforgettable Himalayan memories.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Nights accommodation on double sharing basis.',
      'Daily Breakfast & Dinner (Breakfast except Day 1 & Dinner except Day 7).',
      'River Rafting experience in Punakha.',
      'Traditional Bhutanese Hot Stone Bath in Paro.',
      'Comfortable 11 Seater Tata Winger for 6 days.',
      'Professional English speaking Bhutanese guide.',
      'Sustainable Development Fee (SDF) included.',
      'All tolls, parking and driver night charges.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any food or beverage not included in the package such as alcoholic drinks, mineral water, highway meals or refreshments.',
      'Any personal expenses such as tips to drivers, camera/video charges, laundry, telephone bills etc.',
      'Any cost arising due to natural calamities such as landslides or roadblocks.',
      'Anything not specifically mentioned in the inclusions.',
      'Cost arising due to any change in tourism policy between Bhutan and India.',
      'Cost arising due to change or delay in flight timings.',
      'Entry tickets to monuments or attractions are not included.',
      'Return Transfer from Siliguri Hotel to Airport is excluded. Self Conveyance to be arranged as per your flight timings.'
    ],
    stays: [
      'Phuntsholing : Lakhi Hotel / Similar',
      'Thimphu : Hotel White Tara / Similar',
      'Paro : Rema Resort / Similar',
      'Siliguri : Hotel Cinderella / Similar'
    ],
    costingDetails: [
      { label: 'Double Sharing Basis', value: 'INR 36,999' },
      { label: 'Triple Sharing Basis', value: 'INR 34,999' }
    ],
    batchDates: [
      { month: 'June', ranges: ['6th June - 12th June', '20th June - 26th June'] },
      { month: 'July', ranges: ['4th July - 10th July', '18th July - 24th July', '25th July - 31st July'] },
      { month: 'Aug', ranges: ['1st Aug - 7th Aug', '8th Aug - 14th Aug', '15th Aug - 21st Aug', '29th Aug - 4th Sept'] },
      { month: 'Sept', ranges: ['5th Sept - 11th Sept', '12th Sept - 18th Sept', '26th Sept - 2nd Oct'] },
      { month: 'Oct', ranges: ['3rd Oct - 9th Oct', '10th Oct - 16th Oct', '24th Oct - 30th Oct', '31st Oct - 6th Nov'] }
    ],
    paymentPolicy: [
      'At booking: 25% (non-refundable)',
      'Within 45 days: 50% (non-refundable)',
      'Within 30 days: 75% (non-refundable)',
      '20 days or less: 100% (forfeited)'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable',
      'Within 45 days: Minimum 50% deduction',
      'Within 30 days: Minimum 75% deduction',
      '20 days or less: 100% forfeited'
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-12', spots: 0 },
      { startDate: '2026-06-20', endDate: '2026-06-26', spots: 0 },
      { startDate: '2026-07-04', endDate: '2026-07-10', spots: 0 },
      { startDate: '2026-07-18', endDate: '2026-07-24', spots: 0 },
      { startDate: '2026-07-25', endDate: '2026-07-31', spots: 0 },
      { startDate: '2026-08-01', endDate: '2026-08-07', spots: 0 },
      { startDate: '2026-08-08', endDate: '2026-08-14', spots: 0 },
      { startDate: '2026-08-15', endDate: '2026-08-21', spots: 0 },
      { startDate: '2026-08-29', endDate: '2026-09-04', spots: 0 },
      { startDate: '2026-09-05', endDate: '2026-09-11', spots: 0 },
      { startDate: '2026-09-12', endDate: '2026-09-18', spots: 0 },
      { startDate: '2026-09-26', endDate: '2026-10-02', spots: 0 },
      { startDate: '2026-10-03', endDate: '2026-10-09', spots: 0 },
      { startDate: '2026-10-10', endDate: '2026-10-16', spots: 0 },
      { startDate: '2026-10-24', endDate: '2026-10-30', spots: 0 },
      { startDate: '2026-10-31', endDate: '2026-11-06', spots: 0 }
    ],
    note: [
      'Travellers residing outside Delhi are suggested to book trains/flights reaching Delhi not later than 4 PM on the trip start date. Similarly, on trip end date, book returning flight/trains leaving post 12 PM.',
      'Numerous factors such as weather, road conditions, the physical ability of participants etc. may cause itinerary change. We reserve the rights to change any schedule in the interest of safety, comfort and general wellbeing.',
      'The age limit of our group departures is 16 to 42 years due to the power packed itineraries that we provide to our travellers. We can customise trips for travellers beyond the mentioned age bracket.',
      'Dear traveller\'s In the event of extreme winter conditions, where snow may prevent the use of tempo travellers, we will opt for 4x4 vehicles to ensure safety and accessibility.',
      'Please note that any additional costs incurred for the 4x4 vehicle will be borne by the clients.',
      'Winter Spiti is known for snowfall, which may lead to route closures.',
      'Please be prepared for such adventures, as we will take the best possible alternatives in those situations to ensure a smooth journey.'
    ]
  },
  {
    id: '19',
    title: '6 Days Ultimate Adventurous Himachal Group Trip',
    slug: '6-days-ultimate-adventurous-himachal-group-trip',
    image: '/images/himachal.jpg',
    destination: 'Himachal Pradesh',
    region: 'Himachal',
    category: 'Himachal',
    description: `Get away from the bustle of the city and set off on a once-in-a-lifetime Himalayan journey across Himachal Pradesh's stunning scenery. This trip offers the ideal fusion of adventure, nature, culture, and leisure, from the lively streets of Manali and the snow-covered splendor of Sissu to the hippy vibes of Kasol and the unspoiled charm of Jibhi. 
Experience thrilling river rafting, discover hidden Himalayan towns, go through enchanted forests to the mysterious Serolsar Lake, see the engineering marvel of the Atal Tunnel, and spend your evenings relaxing at picturesque mountain cafés with other tourists.
This trip promises lifelong experiences, whether you're an action seeker, a nature lover, or just someone looking to unplug and rejuvenate.`,
    duration: 6,
    nights: 5,
    price: 15500,
    rating: 4.8,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'India',
    highlights: [
      'Delhi → Manali → Sissu → Kasol → Jibhi → Serolsar Lake → Delhi',
      'Beautiful Scenic Trek To Jogni Waterfall',
      'Atal Tunnel & Sissu Valley Exploration',
      'River Rafting Experience on Beas River',
      'Discover Tosh, Kalga, and Pulga in Parvati Valley',
      'Jibhi Waterfall & Mini Thailand Trek',
      'Trek toward Serolsar Lake from Jalori Pass'
    ],
    itinerary: [
      {
        day: 0,
        title: 'Delhi to Manali | Overnight Volvo Journey',
        description: [
          'Assemble at the designated pickup point in Delhi by evening.',
          'Meet your trip captain and fellow travelers for a brief trip orientation.',
          'Board your comfortable AC Volvo bus and begin the overnight journey to Himachal Pradesh.',
          'Enjoy the scenic drive as you transition from city lights to Himalayan foothills.',
          'Overnight journey in Volvo bus.'
        ]
      },
      {
        day: 1,
        title: 'Arrival in Manali | Jogini Waterfall & Old Manali Exploration',
        description: [
          'Arrive in Manali in the morning and transfer to your hotel for check-in and relaxation.',
          'Drive towards Vashisht village and embark on an easy 1.5–2 hour trek to Jogini Waterfall.',
          'Admire the cascading waterfall surrounded by lush pine forests, apple orchards, and valley views.',
          'Visit the historic 16th-century wooden Hadimba Devi Temple set amidst tall deodars.',
          'Stroll through Old Manali’s vibrant lanes, exploring quirky cafés, live music spots, and local markets.',
          'Overnight stay in Manali.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Manali – Atal Tunnel – Sissu Valley – Solang Valley',
        description: [
          'Enjoy breakfast and set out for a scenic high-altitude mountain expedition.',
          'Drive through the iconic Atal Tunnel (10,000+ ft) into the dramatic Lahaul Valley.',
          'Explore the postcard-perfect village of Sissu, marveling at the cascading Sissu Waterfall and glaciers.',
          'Stop at Solang Valley on your return for thrilling adventure activities like paragliding, zorbing, and quad biking.',
          'Return to Manali by evening and unwind with your group.',
          'Overnight stay in Manali.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Manali to Kasol en route Beas River Rafting & Manikaran',
        description: [
          'Have breakfast and check out from Manali to begin your journey to Parvati Valley.',
          'Experience thrilling white-water river rafting on the gushing Beas River (optional/direct pay).',
          'Visit the revered Manikaran Sahib Gurudwara and witness the natural hot sulfur springs.',
          'Drive into Kasol, check in to your stay, and soak in the vibrant backpacker culture.',
          'Spend the evening café hopping, shopping at local flea markets, and chilling beside the Parvati River.',
          'Overnight stay in Kasol.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Parvati Valley Exploration | Tosh, Kalga & Chalal',
        description: [
          'Wake up to the sounds of the rushing Parvati River and enjoy breakfast.',
          'Drive to Barshaini, the gateway to Parvati Valley’s traditional mountain hamlets.',
          'Hike up to the picturesque village of Tosh for stunning snow-capped mountain views and wooden house architecture.',
          'Explore the serene pine-shaded trails of Kalga and Pulga (Fairy Forest).',
          'Take a leisurely evening walk to Chalal village before returning to Kasol for dinner.',
          'Overnight stay in Kasol.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Kasol to Jibhi via Banjar Valley | Jibhi Waterfall & Mini Thailand',
        description: [
          'Savor breakfast, check out from Kasol, and drive through the Aut tunnel towards Banjar Valley.',
          'Arrive in the peaceful hamlet of Jibhi and check in to your traditional wooden stay.',
          'Take an easy stroll to the serene Jibhi Waterfall nestled among pine woods and wooden footbridges.',
          'Trek down through the forest trail to the picturesque freshwater rock pools of Mini Thailand.',
          'Spend the evening relaxing at cozy local cafes and enjoying peaceful riverside vibes.',
          'Overnight stay in Jibhi.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Jalori Pass & Serolsar Lake Trek | Overnight Volvo to Delhi',
        description: [
          'Enjoy an early breakfast and check out from your stay in Jibhi.',
          'Drive up to Jalori Pass (10,800 ft) for sweeping 360-degree views of the Himalayas.',
          'Embark on an easy 5–6 km scenic forest trek through oak and pine woods to mystical Serolsar Lake.',
          'Spend tranquil moments at the sacred lake and visit the revered Budhi Nagin Temple.',
          'Trek back to Jalori Pass, board your transfer to Aut, and catch your overnight AC Volvo bus to Delhi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Arrival in Delhi | Trip Concludes',
        description: [
          'Arrive back in Delhi early in the morning.',
          'Bid farewell to your travel companions and take home memories of your unforgettable Himachal adventure.'
        ]
      }
    ],
    included: [
      'Volvo Transfers from Delhi to Himachal & Back',
      'Tempo Traveller / Sumo for Entire Sightseeing',
      '5 Nights Accommodation on Triple / Quad Sharing Accommodation',
      'Daily Breakfast & Dinner (Breakfast excluded on Day 1 and Dinner excluded on Day 6)',
      'All Inner Line Permits',
      'Driver Allowance & Night Charges',
      'Toll Tax, Parking Charges & State Taxes',
      'Experienced Trip Captain Throughout the Journey',
      'One Bonfire Evening.'
    ],
    notIncluded: [
      'GST (5%) Extra',
      'Lunches and Additional Meals',
      'Mineral Water, Soft Drinks & Alcoholic Beverages',
      'Personal Expenses & Shopping',
      'Entry Fees to Monuments & Attractions',
      'Camera & Video Charges',
      'River Rafting and Other Adventure Activities',
      'Expenses Due to Natural Calamities, Roadblocks, Landslides or Weather Conditions',
      'Anything Not Specifically Mentioned Under Inclusions'
    ],
    overviewPoints: [
      'Route: Delhi → Manali → Sissu → Kasol → Jibhi → Serolsar Lake      → Delhi',
      'Duration: 5 Nights / 6 Days',
      'Trip Start Point: Delhi',
      'Trip End Point: Delhi',
      'Difficulty Level: Easy to Moderate',
      'Best Time to Visit: May – July & November – March',
      'Stay Plan: 2N Manali • 2N Kasol • 1N Jibhi',
      'Cost: 15,500 TS , 16,500/- DS'
    ],
    stays: [
      'Manali: Hotel Conifer/Related',
      'Kasol: The Royal Orchard Kasol/Related',
      'Jibhi: Red Apple Hotel/Related'
    ],
    costingDetails: [
      { label: 'Triple Sharing (TS)', value: '₹15,500' },
      { label: 'Double Sharing (DS)', value: '₹16,500' }
    ],
    batchDates: [
      {
        month: 'June',
        ranges: ['6th June - 12th June', '20th June - 26th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 10th July', '18th July - 24th July']
      },
      {
        month: 'Aug',
        ranges: ['1st Aug - 7th Aug', '15th Aug - 21st  Aug', '29th Aug - 4th Sept']
      },
      {
        month: 'Sept',
        ranges: ['12th Sept - 18th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 5th Oct']
      }
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-12', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-26', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-10', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-24', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-07', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-21', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-04', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-18', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-05', spots: 10 }
    ]
  },
  {
    id: '20',
    title: '5 Days Offbeat Himachal Group Trip',
    slug: '5-days-offbeat-himachal-group-trip',
    image: '/images/himachal.jpg',
    destination: 'Himachal Pradesh',
    region: 'Himachal',
    category: 'Himachal',
    description: `On this carefully constructed 5-Day Offbeat Group Adventure, escape the everyday and see the unspoiled charm of Himachal Pradesh. This trip offers the perfect balance of nature, adventure, culture, and leisure, from the tranquil forests of Jibhi and the clear waters of Serolsar Lake to the energetic streets of Manali, the stunning scenery of Sissu, and the hippy vibes of Kasol. Travel with like-minded adventurers and take in breathtaking mountain drives, secret waterfalls, lakes tucked away in cedar forests, quaint cafés, local communities, river rafting activities, and breathtaking Himalayan sunsets.`,
    duration: 5,
    nights: 4,
    price: 13500,
    rating: 4.8,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'India',
    highlights: [
      'Delhi → Aut  → Jibhi → Serolsar Lake → Manali → Sissu  → Kasol → Delhi.',
      'Manali , Sissu , Atal Tunnel , Kasol , Chalal Trek , Jibhi , Serolsar Lake.',
      'Jibhi Local Exploration & Jibhi Waterfall',
      'Trek to Serolsar Lake & 360 Degree View Point',
      'Atal Tunnel & Sissu Valley Exploration',
      'Kasol Cafe Hopping & Chalal Village Trek'
    ],
    itinerary: [
      {
        day: 0,
        title: 'Delhi to Aut | Overnight Himalayan Escape',
        description: [
          'Assemble at the designated pickup point in Delhi by evening.',
          'Meet your trip captain and fellow travelers for a brief trip briefing.',
          'Board your comfortable AC Volvo bus and begin your overnight journey to Himachal Pradesh.',
          'Enjoy the scenic drive transitioning from urban lights to the tranquil Himalayan foothills.',
          'Overnight journey in Volvo bus.'
        ]
      },
      {
        day: 1,
        title: 'Arrival at Aut | Transfer to Jibhi & Local Exploration',
        description: [
          'Arrive at Aut in the morning and board your transfer towards the scenic Banjar Valley.',
          'Check in to your cozy wooden cottage/stay in Jibhi and freshen up.',
          'Take a relaxing nature walk to the picturesque Jibhi Waterfall surrounded by wooden bridges and lush pine forest.',
          'Trek to the natural rock pool formation at Mini Thailand for crystal-clear waters and photography.',
          'Spend the evening café hopping, exploring local handicrafts, and relaxing amidst quiet riverside vibes.',
          'Overnight stay in Jibhi.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Trek to Serolsar Lake & 360-Degree Himalayan Viewpoint',
        description: [
          'Wake up to crisp mountain air and enjoy breakfast.',
          'Drive up to Jalori Pass (10,800 ft), admiring sweeping views of cedar-covered slopes and snow-capped peaks.',
          'Embark on an easy-to-moderate 5–6 km trek through dense oak and rhododendron forest to Serolsar Lake.',
          'Visit the holy Budhi Nagin Temple beside the pristine lake and hike to the 360° viewpoint for panoramic vistas.',
          'Trek back to Jalori Pass and return to Jibhi for a cozy evening around a bonfire.',
          'Overnight stay in Jibhi.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Jibhi to Manali via Kullu Valley | Hadimba Temple & Old Manali',
        description: [
          'Savor breakfast, check out from Jibhi, and embark on a scenic drive to Manali along the Beas River.',
          'Stop in Kullu Valley for an exhilarating white-water river rafting session on the Beas River (optional/direct pay).',
          'Reach Manali and check in to your hotel to freshen up.',
          'Visit the iconic Hadimba Devi Temple nestled in ancient deodar woods.',
          'Spend your evening café hopping in Old Manali, enjoying live music, and strolling along Mall Road.',
          'Overnight stay in Manali.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Manali – Atal Tunnel – Sissu Valley – Kasol',
        description: [
          'Enjoy breakfast and get ready for a spectacular high-altitude road adventure.',
          'Pass through the engineering wonder Atal Tunnel into the dramatic landscapes of Lahaul Valley.',
          'Explore the enchanting Himalayan hamlet of Sissu, taking in the roaring waterfall and glacier views.',
          'Drive towards the Parvati Valley and reach Kasol by late afternoon.',
          'Check in to your riverside stay and spend the evening exploring Kasol’s bohemian cafes, German bakeries, and flea markets.',
          'Overnight stay in Kasol.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Manikaran Sahib & Chalal Trek | Overnight Volvo to Delhi',
        description: [
          'Have breakfast and check out from your hotel.',
          'Visit the sacred Manikaran Sahib Gurudwara and experience the natural hot sulfur springs.',
          'Embark on a scenic pine-forest walk along the Parvati River to the peaceful hamlet of Chalal.',
          'Spend your last hours shopping for souvenirs and chilling by the river in Kasol.',
          'Board your evening AC Volvo bus back to Delhi with unforgettable mountain memories.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Volvo transfers from Delhi and back',
      'Tempo Traveller / Sumo for all sightseeing and transfers',
      '4 Nights accommodationTriple/Quad sharing accommodation',
      'Daily Breakfast & Dinner (Except Dinner on Departure Day)',
      'All inner-line permits required for the trip',
      'Driver allowance, toll taxes and parking charges',
      'Experienced Trip Captain throughout the journey',
      'One Bonfire Evening.'
    ],
    notIncluded: [
      'GST (5%) extra',
      ' Lunches and personal food expenses',
      'Mineral water, beverages and alcoholic drinks',
      'River rafting charges and adventure activities not mentioned',
      'Personal expenses, tips and shopping',
      'Monument entry tickets, camera fees etc.',
      'Expenses arising from natural calamities, road closures, weather conditions or unforeseen circumstances',
      'Anything not specifically mentioned under inclusions'
    ],
    overviewPoints: [
      'Route: Delhi → Aut  → Jibhi → Serolsar Lake → Manali → Sissu  → Kasol → Delhi.',
      'Duration: 4 Nights / 5 Days.',
      'Trip Start: Delhi',
      'Trip End: Delhi',
      'Difficulty Level: Easy to Moderate.',
      'Best Time to Visit: Summer May to July & Winters Nov - March.',
      'Major Highlights: Manali , Sissu , Atal Tunnel , Kasol , Chalal Trek , Jibhi , Serolsar Lake.',
      'Trip Cost : 13,500/- TS , 14,500 DS'
    ],
    thingsToCarry: [
      'Warm jacket & fleece layer',
      'Comfortable trekking shoes',
      'Thermal wear (winter departures)',
      'Sunglasses & sunscreen',
      'Personal medicines',
      'Power bank',
      'Water bottle',
      'Backpack/daypack',
      'Raincoat/Poncho (during monsoon)',
      'Valid Government ID Proof'
    ],
    stays: [
      'Jibhi: 2 Nights',
      'Manali: 1 Night',
      'Kasol: 1 Night'
    ],
    costingDetails: [
      { label: 'Triple Sharing (TS)', value: '₹13,500' },
      { label: 'Double Sharing (DS)', value: '₹14,500' }
    ],
    batchDates: [
      {
        month: 'June',
        ranges: ['6th June - 11th June', '20th June - 25th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 9th July', '18th July - 23rd July']
      },
      {
        month: 'Aug',
        ranges: ['1st Aug - 6th Aug', '15th Aug - 20nd  Aug', '29th Aug - 3rd Sept']
      },
      {
        month: 'Sept',
        ranges: ['12th Sept - 17th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 4th Oct']
      }
    ],
    dates: [
      { startDate: '2026-06-06', endDate: '2026-06-11', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-25', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-09', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-23', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-06', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-20', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-03', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-17', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-04', spots: 10 }
    ]
  },
  {
    id: '21',
    title: 'Mesmerising Himachal Family Getaway | 7 days & 6  nights',
    slug: 'mesmerising-himachal-family-getaway-7-days-6-nights',
    image: '/images/himachal.jpg',
    destination: 'Himachal Pradesh',
    region: 'Himachal',
    category: 'Himachal',
    description: `Snow-capped Dhauladhar peaks, fluttering monastery prayer flags, the cascading Bhagsunag Waterfall, and the serene Golden Temple of Amritsar come together to create an unforgettable Himachal Pradesh getaway. Commence your journey in Amritsar by witnessing the tranquil Golden Temple, which is a representation of peace and spirituality. Later, observe the thrilling and historically significant Beating Retreat Ceremony at the Wagah Border, which will encourage a patriotic spirit. After that, you travel to the scenic hill towns of Dalhousie and Dharamshala. Explore the magnificent meadows of Khajjiar, popularly referred to as the "Mini Switzerland of India," where you may relax in the middle of nature or take part in thrilling adventure sports. Proceed to Dharamshala, the tranquil "Little Lhasa," in which the Dalai Lama resides. See the serene Tibetan monastery, the enchanting Bhagsunag Waterfall, and the holy Chamunda Devi Temple in Kangra to receive blessings. This Dharamshala–Dalhousie retreat promises wonderful experiences amid stunning surroundings, offering the ideal balance of adventure, leisure, and spiritual zen. Embark on this captivating adventure from Amritsar and make lifelong memories.`,
    duration: 7,
    nights: 6,
    price: 0,
    showGetQuoteOnly: true,
    rating: 4.8,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'India',
    highlights: [
      'Golden Temple',
      'Attari Border',
      'Khajjair',
      'Dalhousie',
      'Dharamshala',
      'Mcleodganj'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Amritsar | Golden Temple & Wagah Border Ceremony',
        description: [
          'Meet our representative upon arrival at Amritsar Airport or Railway Station and transfer to your hotel.',
          'Check in, freshen up, and prepare for an enriching cultural and spiritual tour.',
          'Visit the peaceful and radiant Golden Temple (Harmandir Sahib), the spiritual center of Sikhism.',
          'Drive to the Attari-Wagah Border in the afternoon to witness the patriotic Beating Retreat Ceremony.',
          'Return to Amritsar city in the evening for dinner and overnight rest.',
          'Overnight stay in Amritsar.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Amritsar to Dalhousie (200 km / 5–6 hrs)',
        description: [
          'Savor breakfast at the hotel and complete check-out formalities.',
          'Embark on a scenic uphill road journey towards the colonial hill retreat of Dalhousie.',
          'Arrive in Dalhousie, surrounded by towering pine trees and Dhauladhar views, and check in to your hotel.',
          'Spend a leisurely evening relaxing in the cool mountain climate.',
          'Overnight stay in Dalhousie.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Dalhousie Sightseeing & Khajjiar (Mini Switzerland) Excursion',
        description: [
          'Enjoy breakfast and head out for a full-day excursion to the picturesque Khajjiar meadows.',
          'Stroll around Khajjiar lake, surrounded by dense deodars, and enjoy optional activities like zorbing and horse riding.',
          'Visit Panchpula Waterfalls, Subhash Baoli, and the historic St. John’s Church.',
          'Spend the evening browsing local handicraft stalls and street cafes along Gandhi Chowk and Mall Road.',
          'Overnight stay in Dalhousie.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Dalhousie to Dharamshala (120 km / 4–5 hrs)',
        description: [
          'Relish breakfast, check out from the hotel, and start your scenic drive to Dharamshala.',
          'Enjoy sweeping valley panoramas as you approach the hillside sanctuary in the Kangra Valley.',
          'Arrive in Dharamshala, check in to your hotel, and relax amid tranquil pine forests.',
          'Spend the evening at leisure exploring quaint mountain cafes and local markets.',
          'Overnight stay in Dharamshala.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Dharamshala & McLeod Ganj Full-Day Sightseeing',
        description: [
          'Enjoy a wholesome breakfast and set out for full-day sightseeing across Dharamshala and McLeod Ganj.',
          'Visit the sacred Tsuglagkhang Complex (Dalai Lama Temple) and Namgyal Monastery.',
          'Explore Bhagsunag Temple and hike to the cascading Bhagsunag Waterfall.',
          'Visit St. John in the Wilderness Church, scenic Dal Lake, and Naddi Viewpoint for sunset over Dhauladhar peaks.',
          'Stop for photos outside the picturesque HPCA Dharamshala Cricket Stadium (subject to accessibility).',
          'Overnight stay in Dharamshala.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Dharamshala to Amritsar (200 km / 5–6 hrs)',
        description: [
          'Check out after breakfast and embark on the return drive to Amritsar.',
          'Arrive in Amritsar by late afternoon and check in to your hotel.',
          'Spend your evening exploring local Punjabi street food, shopping for phulkari work, or taking an evening stroll near the illuminated Golden Temple.',
          'Overnight stay in Amritsar.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Amritsar Departure | Tour Concludes',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Transfer to Amritsar Airport or Railway Station for your onward journey.',
          'Depart with fond memories of a spiritually enriching and scenic Himalayan family holiday.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Night’s accommodation in deluxe category hotels on double sharing basis',
      'Daily breakfast & dinner',
      'Breakfast from Day 2 to Day 7',
      'Dinner from Day 1 to Day 6',
      'Private transportation from Amritsar to Amritsar',
      'Experienced chauffeur-cum-driver',
      'Toll taxes',
      'Driver allowances and night charges',
      'Parking charges',
      'All sightseeing as per itinerary by private vehicle'
    ],
    notIncluded: [
      'GST @ 5% extra',
      'Airfare / Train tickets',
      'Lunches and en-route meals',
      'Mineral water, beverages, alcoholic drinks and snacks',
      'Monument entry fees',
      'Camera and video camera charges',
      'Adventure activities and personal expenses',
      'Tips and porterage charges',
      'Expenses arising due to natural calamities, landslides, road blockages, weather conditions or unforeseen circumstances',
      'Medical and travel insurance',
      'Anything not specifically mentioned under "Package Inclusions"'
    ],
    overviewPoints: [
      'Route: Amritsar → Dalhousie  → Khajjair → Dalhousie  → Dharamshala → Mcleod Ganj  → Amritsar.',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Amritsar',
      'Trip End: Amritsar',
      'Difficulty Level: Easy.',
      'Best Time to Visit: Sumer May to July , Winters Nov - March.'
    ],
    thingsToCarry: [
      'Authentic Government ID Card',
      'Comfortable warm clothing like woollen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      '3-litre water bladder or water bottle'
    ],
    travelEssentials: [
      {
        title: 'Clothes',
        items: [
          'A sun cap and a woollen cap',
          'UV protected sunglasses',
          'One cotton long sleeve and 2 short sleeve t-shirts'
        ]
      }
    ],
    stays: [
      'Amritsar : Sarovar Portico / Similar',
      'Dalhousie : Hotel Nature Valley Inn / Similar',
      'Dharamshala : Hotel Indraprastha Resort & Spa / Similar'
    ],
    dates: []
  },
  {
    id: '22',
    title: '6 Days Wonderful Kashmir Group Trip',
    slug: '6-days-wonderful-kashmir-group-trip',
    image: '/images/kashmir.jpg',
    destination: 'Kashmir',
    region: 'Kashmir',
    category: 'Kashmir',
    description: 'All inclusive curated Best OffBeat Kashmir Group & customised Tour Packages 2026 covering Gurez Valley , Pahalgam , Doodhpathri , Bangus Valley , Aru Valley , Betaab Valley , Yusmarg , Chatpal , Dal Lake , Gulmarg , Srinagar , Chandanwari.',
    duration: 6,
    nights: 5,
    price: 21499,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'India',
    overviewPoints: [
      'Route: Srinagar → Gulmarg  → Pahalgam → Sonmarg → Thajiwas Glacier → Srinagar.',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Srinagar',
      'Trip End: Srinagar',
      'Difficulty Level: Easy.',
      'Best Time to Visit: Summer May to July & Winters Nov - March.',
      'Major Highlights: Dal Lake , Gulmarg Gondola Ride  , Aru Valley , Betaab Valley , Sonmarg Thajiwas Glacier..',
      'Trip Cost : 21,499/- (Triple Sharing) , 23,499 (Double Sharing)'
    ],
    highlights: [
      'Dal Lake',
      'Gulmarg Gondola Ride',
      'Aru Valley',
      'Betaab Valley',
      'Sonmarg Thajiwas Glacier'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Srinagar | Dal Lake, Mughal Gardens & Sunset Shikara Ride',
        description: [
          'Meet our representative upon arrival at Srinagar Airport (SXR) and transfer to your hotel.',
          'Check in, freshen up, and take in the serene mountain surroundings.',
          'Explore the historic Mughal Gardens: Shalimar Bagh, Nishat Bagh, and Chashme Shahi overlooking Dal Lake.',
          'Enjoy an enchanting 1-hour sunset Shikara ride across the tranquil waters of Dal Lake.',
          'Glide past floating markets and ornate houseboats with the Pir Panjal mountain range in the backdrop.',
          'Return to your hotel for dinner and overnight rest.',
          'Overnight stay in Srinagar.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Srinagar to Gulmarg via Tangmarg | Gondola Cable Car Ride',
        description: [
          'Enjoy breakfast, check out from Srinagar, and drive to the alpine wonderland of Gulmarg (55 km / 2 hrs).',
          'Ascend via the world-famous Gulmarg Gondola Cable Car (Phase 1) for panoramic views of snow-capped peaks.',
          'Check in to your hotel in Gulmarg and relax amidst the meadows.',
          'Spend your afternoon exploring Khilanmarg (optional pony ride) or strolling through pine-fringed cafes.',
          'Return to your hotel in the evening for dinner.',
          'Overnight stay in Gulmarg.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Gulmarg to Pahalgam via Avantipur Ruins (140 km / 4 hrs)',
        description: [
          'Savor breakfast, check out from Gulmarg, and proceed on a scenic drive to Pahalgam (Valley of Shepherds).',
          'En route, explore the 9th-century Avantipur Ruins dedicated to Lord Vishnu and Lord Shiva.',
          'Drive along the sparkling Lidder River and check in to your hotel in Pahalgam.',
          'Spend the evening at leisure exploring Pahalgam’s pine forests, local saffron markets, and riverside trails.',
          'Overnight stay in Pahalgam.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Pahalgam Valleys Excursion (Aru, Betaab & Chandanwari) | Transfer to Srinagar',
        description: [
          'Wake up to mountain views and enjoy breakfast.',
          'Board local union vehicles to explore the scenic trio: Aru Valley, Betaab Valley, and Chandanwari.',
          'Walk through pristine meadows at Aru Valley, explore the Bollywood famous Betaab Valley, and witness glacier viewpoints at Chandanwari.',
          'Complete your sightseeing and drive back towards Srinagar (90 km / 3 hrs).',
          'Check in to your hotel in Srinagar and unwind.',
          'Overnight stay in Srinagar.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Excursion to Sonmarg & Thajiwas Glacier | Traditional Houseboat Stay',
        description: [
          'Enjoy a hearty breakfast and depart on a scenic day excursion to Sonmarg (Meadow of Gold).',
          'Drive along the cascading Sindh River flanked by towering Himalayan mountains.',
          'Arrive in Sonmarg and take an optional pony trek or walk to the foot of Thajiwas Glacier.',
          'Spend time playing in the snow and taking in dramatic mountain landscapes.',
          'Drive back to Srinagar in the evening and check in to a traditional Kashmiri Houseboat on Dal Lake.',
          'Enjoy a special Kashmiri dinner on board the houseboat.',
          'Overnight stay in Srinagar Houseboat.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Srinagar Departure | Valley Farewell',
        description: [
          'Relish breakfast on the houseboat deck and complete check-out formalities.',
          'Board your transfer to Srinagar Airport (SXR) for your return flight.',
          'Conclude your heavenly Kashmir holiday with memories to cherish for a lifetime.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Entire travel as per the itinerary in a private vehicle',
      'Accommodation for 5 Nights on a Double/ Triple Sharing Basis (1 night in Srinagar in Houseboat, 2 nights in Srinagar in a hotel, 1 night in Pahalgam in a hotel, 1 night in Gulmarg in a hotel)',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 6 )',
      'Driver Charges, Permits, Tolls, Fuel & Parking charges',
      'Shikara Ride (1 Hr Shikara Ride)',
      'Internal transfer to Aru Valley, Betaab Valley and Chandanwari',
      'Gondola Cable Car Phase 1 tickets. ( Gondola ride tickets are subject to availability)',
      'Team Captain throughout the trip',
      'Medical kit',
      'All inner line permit if anything is applicable',
      'Mughal Gardens entry tickets',
      'Entry tickets to Aru Valley, Betaab Valley and Chandanwari',
      'Airport pick-up'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any other food or beverage charges that are not included in the package.',
      'Any other costing involved due to any kind of natural calamity, forced circumstances, which are out of our control.',
      'Any other expense not mentioned in the inclusion column.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, laundry, telephone bills, tips, etc',
      'Airport drop not included',
      'Pony Rides are not included',
      'Any other adventure activities which is not mentioned in the inclusions'
    ],
    stays: [
      'Srinagar : Hotel Central Park / Similar',
      'Gulmarg : Shaw Inn By Stay Pattern / Similar',
      'Pahalgham : Hotel The Pahalgam Shore / Similar',
      'Srinagar Houseboat : Akbar House Boat / Similar.'
    ],
    note: [
      'Numerous factors such as extreme weather conditions, road conditions, the physical ability of participants etc. may lead to changes in itinerary. We reserve the rights to change any schedule in the interest of safety, comfort and general wellbeing of guests.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customise trips for travellers beyond the mentioned age bracket.',
      'Gondola ride tickets are subject to availability. In the event of ticket unavailability, Wanderphilia will not be held liable. We will make every effort to provide you with an alternate option.',
      'Kindly schedule flights arriving in Srinagar before 11:30 AM as our local sightseeing tour commences at 01:00 PM.',
      'We can swap the Pahalgam stay with Gulmarg and vice versa based on weather conditions and hotel availability. This way, there will be no change in the sightseeing options, as the number of nights at each destination will remain the same.',
      'Airport pickup is at a fixed time (depending on the majority of arrival time of the group members).'
    ],
    batchDates: [
      { month: 'June', ranges: ['20th June - 25th June'] },
      { month: 'July', ranges: ['4th July - 9th July', '18th July - 23rd July'] },
      { month: 'August', ranges: ['1st Aug - 8th Aug', '15th Aug - 20th  Aug', '29th Aug - 2nd Sept'] },
      { month: 'September', ranges: ['12th Sept - 17th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 4th Oct'] }
    ],
    costingDetails: [
      { label: 'Triple Sharing (TS)', value: '₹21,499' },
      { label: 'Double Sharing (DS)', value: '₹23,499' }
    ],
    dates: [
      { startDate: '2026-06-20', endDate: '2026-06-25', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-09', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-23', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-08', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-20', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-02', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-17', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-04', spots: 10 }
    ]
  },
  {
    id: '23',
    title: '7 Days Exclusive Singapore with Universal Studios',
    slug: '7-days-exclusive-singapore-with-universal-studios',
    image: '/images/singapore.png',
    destination: 'Singapore',
    region: 'Singapore',
    category: 'Singapore',
    description: 'Arrive in Singapore and enjoy a comfortable private transfer to your hotel Mi Rochor. Explore Universal Studios, Sentosa Cable Car, SEA Aquarium, Harry Potter: Visions of Magic, Wings of Time Show, Singapore Flyer, Gardens by the Bay Flower Dome & Cloud Forest, Night Safari, and River Wonders.',
    duration: 7,
    nights: 6,
    price: 64999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'International',
    highlights: [
      'Universal Studios',
      'Sentosa Cable Car',
      'Harry Porter Vision Of Magic',
      'Guided Singapore City Tour',
      'Singapore Flyer',
      'Singapore River Wonders',
      'Singapore Night Safari',
      'Gardens By The Bay'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Welcome to Singapore | Gardens by the Bay (Flower Dome & Cloud Forest)',
        description: [
          'Arrive at Singapore Changi Airport (SIN) and meet our representative for your private transfer.',
          'Check in to Hotel Mi Rochor and relax comfortably after your flight.',
          'Head out in the evening to visit the world-renowned Gardens by the Bay.',
          'Explore the climate-controlled Flower Dome and witness the dramatic indoor waterfall inside Cloud Forest.',
          'Experience the mesmerizing Garden Rhapsody light and sound show at the Supertree Grove.',
          'Overnight stay in Singapore.'
        ]
      },
      {
        day: 2,
        title: 'Guided Singapore City Tour | Singapore Flyer & Marina Bay Sands',
        description: [
          'Enjoy a lavish breakfast at the hotel.',
          'Embark on a guided half-day city tour visiting Merlion Park, Civic District, Esplanade, and Singapore River.',
          'Soar above the city aboard the iconic Singapore Flyer for 360-degree panoramic skyline views.',
          'Visit the Marina Bay Sands SkyPark Observation Deck for breathtaking views over Marina Bay.',
          'Stroll along the waterfront promenade and watch the Spectra Light & Water Show.',
          'Overnight stay in Singapore.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Universal Studios Singapore | Full-Day Theme Park Adventure',
        description: [
          'Fuel up with breakfast and take your private transfer to Resorts World Sentosa.',
          'Spend an action-packed full day exploring the 6 themed zones of Universal Studios Singapore.',
          'Enjoy thrilling rides including Battlestar Galactica, Transformers The Ride 3D, and Jurassic Park Rapids Adventure.',
          'Experience live street performances and character meet-and-greets across Hollywood Boulevard and Minion Land.',
          'Board your private transfer back to the hotel in the evening.',
          'Overnight stay in Singapore.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Sentosa Island Discovery | Cable Car, S.E.A. Aquarium & Wings of Time',
        description: [
          'Relish breakfast and board the scenic Mount Faber Cable Car to Sentosa Island.',
          'Explore the deep blue at S.E.A. Aquarium, home to over 100,000 marine animals and majestic manta rays.',
          'Experience the spellbinding Harry Potter: Visions of Magic interactive exhibition.',
          'Spend the afternoon relaxing along the sandy shores of Siloso and Palawan beaches.',
          'Watch the spectacular Wings of Time multi-sensory night show featuring laser displays, fountains, and pyrotechnics.',
          'Overnight stay in Singapore.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Mandai Wildlife Reserve | River Wonders & Night Safari',
        description: [
          'Savor breakfast and enjoy a relaxed morning at the hotel.',
          'Head to Mandai Wildlife Reserve in the afternoon to visit River Wonders.',
          'Walk through the Giant Panda Forest to see Kai Kai & Jia Jia, and ride the Amazon River Quest boat.',
          'As darkness falls, embark on the world-famous Night Safari tram journey through nocturnal wildlife habitats.',
          'Watch the Creatures of the Night presentation and walk along the illuminated Leopard Trail.',
          'Overnight stay in Singapore.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Leisure Day | Shopping, Cultural Heritage & Local Flavours',
        description: [
          'Enjoy breakfast at your own pace.',
          'Spend the day exploring vibrant heritage quarters: Chinatown, Little India, and Arab Street (Haji Lane).',
          'Indulge in premier retail shopping along Orchard Road and Bugis Street.',
          'Taste authentic Singaporean delicacies like Hainanese Chicken Rice, Laksa, and Chili Crab at iconic hawker centres.',
          'Visit the lush UNESCO World Heritage Singapore Botanic Gardens for a peaceful evening walk.',
          'Overnight stay in Singapore.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Jewel Changi & Departure | Farewell Singapore',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your private transfer to Singapore Changi Airport.',
          'Visit Jewel Changi to witness the world’s tallest indoor waterfall (HSBC Rain Vortex) and lush canopy park.',
          'Board your return flight home carrying unforgettable Singapore memories.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Nights Accommodation in 4 Star Hotel Mi Rochor.',
      'Private Airport Transfers',
      'Universal Studios Entry Tickets.',
      'Sentosa Cable Car , Sea Aquarium & Wings of Time Show 7:40 Show Entry Tickets',
      'Harry Potter Vision Of Magic Entry Tickets',
      'Guided City Tour with Singapore flyer',
      'Marina Bay Sky Deck Entry Tickets',
      'Gardens By The Bay Cloud Forest , Flower Dome & Jurassic World',
      'River Wonders & Night Safari Entry Tickets',
      'All Sightseeing On Private Basis.'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions',
      'Security deposit at the hotel',
      'Round trip flight'
    ],
    overviewPoints: [
      'Route: Singapore City Tour → Marina Bay Sands → Universal Studios → Sentosa Island → Mandai Wildlife → Leisure Day',
      'Duration: 6 Nights / 7 Days',
      'Trip Start: Singapore Airport',
      'Trip End: Singapore Airport',
      'Difficulty Level: Easy',
      'Best Time to Visit: Year-round',
      'Stays: Hotel Mi Rochor / Similar',
      'Cost: 64,999/-'
    ],
    stays: [
      'Hotel Mi Rochor / Similar'
    ],
    costingDetails: [
      { label: 'Per Person Price', value: '₹64,999' }
    ],
    dates: []
  },
  {
    id: '24',
    title: '7 Days Exclusive Sikkim with Gangtok Pelling Darjeeling',
    slug: '7-days-exclusive-sikkim-with-gangtok-pelling-darjeeling',
    image: '/images/sikkim.png',
    destination: 'Sikkim',
    region: 'Sikkim',
    category: 'Sikkim',
    description: 'Explore Gangtok, Baba Mandir, Tsogmo Lake, Pelling, and Darjeeling in this 7-day exclusive tour of Sikkim.',
    duration: 7,
    nights: 6,
    price: 24999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'India',
    overviewPoints: [
      'Route: Bagdogra/NJP Railway Station → Gangtok  → Baba Mandir → Tsogmo Lake → Pelling → Darjeeling → Bagdogra.',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Bagdogra/NJP Railway Station',
      'Trip End: Bagdogra/NJP Railway Station',
      'Best Time to Visit: Summer May to July Winter November - February'
    ],
    highlights: [
      'Baba Mandir',
      'Tsogmo Lake',
      'Nathula Pass',
      'Chardham Namchi',
      'Ravangla Park',
      'India’s first Skywalk at around 7,000 ft',
      'Tiger Hill',
      'Batasia Loop'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Bagdogra / NJP | Transfer to Gangtok (125 km / 5 hrs)',
        description: [
          'Meet our representative upon arrival at Bagdogra Airport (IXB) or NJP Railway Station.',
          'Board your transfer and embark on a scenic drive along the Teesta River flanked by tea gardens and lush hills.',
          'Reach Gangtok by afternoon and complete hotel check-in formalities.',
          'Spend the evening strolling through MG Marg for local momos, tea, and souvenirs.',
          'Overnight stay in Gangtok.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Excursion to Tsomgo Lake & Baba Mandir | Optional Nathula Pass',
        description: [
          'Relish an early breakfast and drive towards the high-altitude glacial Tsomgo Lake (12,313 ft).',
          'Admire the serene lake with its changing hues, snow-covered mountains, and optional yak rides.',
          'Proceed further up to the revered Baba Harbhajan Singh Mandir (13,200 ft).',
          'Optionally visit the Indo-China border at Nathula Pass (14,140 ft, subject to permit & availability).',
          'Drive back to Gangtok in the late afternoon and unwind at your hotel.',
          'Overnight stay in Gangtok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok to Pelling via Namchi Char Dham & Ravangla Buddha Park',
        description: [
          'Enjoy breakfast, check out from Gangtok, and visit the peaceful hilltop Enchey Monastery.',
          'Receive blessings from the monks before beginning your scenic drive into West Sikkim.',
          'En route, visit the Siddheshwar Dham (Char Dham) in Namchi and the monumental Buddha Park in Ravangla.',
          'Arrive in Pelling by late afternoon and check in to your resort.',
          'Spend a quiet evening enjoying panoramic views of Mount Kanchenjunga.',
          'Overnight stay in Pelling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Pelling Sightseeing & Skywalk Experience | Rabdentse Ruins',
        description: [
          'Fuel up with breakfast and set out for full-day sightseeing across Pelling.',
          'Walk on India’s first Glass Skywalk at 7,000 ft beneath the towering Chenrezig Statue.',
          'Visit the 17th-century Pemayangtse Monastery and take a peaceful 15-minute forest walk to ancient Rabdentse Ruins.',
          'Visit the sacred Khecheopalri Lake, Rimbi Waterfalls, Orange Gardens, and Kanchenjunga Falls.',
          'Return to your hotel in the evening and relax amidst mountain tranquility.',
          'Overnight stay in Pelling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Pelling to Darjeeling | The Queen of Hills (100 km / 4 hrs)',
        description: [
          'Savor breakfast, check out from Pelling, and begin your scenic drive into West Bengal\'s Queen of Hills.',
          'Wind through tea estates like Happy Valley and lush green mountain slopes.',
          'Arrive in Darjeeling by afternoon and check in to your hillside hotel.',
          'Spend the evening walking around Mall Road and Chowrasta, sipping world-famous Darjeeling tea.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Darjeeling Sunrise at Tiger Hill & Full-Day Local Sightseeing',
        description: [
          'Depart early around 4:00 AM for Tiger Hill to witness the golden sunrise over Mt. Kanchenjunga and Mt. Everest.',
          'Stop on the return drive at Batasia Loop to view the spiral toy train track and the Gorkha War Memorial.',
          'Return to the hotel for breakfast, followed by visits to the Himalayan Mountaineering Institute (HMI), Padmaja Naidu Zoo, and Tenzing Rock.',
          'Visit the Japanese Peace Pagoda and Tibetan Refugee Self-Help Centre.',
          'Enjoy an optional heritage Toy Train joy ride in the afternoon.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Darjeeling to Bagdogra / NJP | Departure',
        description: [
          'Enjoy a leisurely breakfast overlooking the misty hills and check out from your hotel.',
          'Board your transfer back to Bagdogra Airport (IXB) or NJP Railway Station.',
          'Depart with unforgettable memories of the Eastern Himalayas.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Nights Accommodation As Mentioned In Hotel Section',
      'Transportation in Innova ( Or As Per the group size )',
      'Meal Plan Breakfast & Dinner ( Except for Breakfast Day 1 & Dinner Day 7  ',
      'Exclusive Non AC vehicle for transfers & sightseeing. Vehicle will not be at disposal it will be available to guest as per itinerary only (point to point basis).',
      'All Permit Fees & Hotel Taxes (as per itinerary)',
      'Rates are valid for INDIAN NATIONALS only'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Vehicle and Permit charges for the visit to Nathu-La Pass',
      'Any kind of food and beverages that is not included in the package like alcohol drinks, mineral water, meals/refreshment/lunches on the highway.',
      'Any personal expense like tip to the drivers, entry to the monuments. monasteries, camera/video camera charges, laundry, telephone bills, tips etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne by the customer on the spot)',
      'Anything not mentioned in the inclusion.',
      'Air fares/Train Tickets'
    ],
    stays: [
      'Gangtok : Udaan Keepsa Hotel / Similar',
      'Pelling : Udaan Pinecrest / Similar',
      'Darjeeling : Anutri Hill Resort / Similar'
    ],
    note: 'Valid ID proof (Voter ID / Passport / Driving Licence). PAN Card & Aadhar Card is not acceptable. In case of a child below 18 years bring Aadhar or Birth Certificate. 4 Passport sized photographs of each person.',
    thingsToCarry: [
      'Authentic Government ID Card (Voter ID, Passport, or Driving License)',
      'Comfortable warm clothing like woolen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    costingDetails: [
      { label: 'Price Starting at', value: '₹24,999/-' },
      { label: 'Get Quote Option', value: 'Contact Us' }
    ],
    dates: []
  },
  {
    id: '25',
    title: '5 Days Romantic Getaway Gangtok & Darjeeling Couple Special',
    slug: '5-days-romantic-getaway-gangtok-darjeeling-couple-special',
    image: '/images/sikkim.png',
    destination: 'Sikkim',
    region: 'Sikkim',
    category: 'Sikkim',
    description: 'Experience a romantic 5-day getaway in Gangtok and Darjeeling, customized specifically for couples.',
    duration: 5,
    nights: 4,
    price: 21999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 2,
    tripType: 'India',
    overviewPoints: [
      'Route: Bagdogra/NJP Railway Station → Gangtok  → Baba Mandir → Tsogmo Lake → Darjeeling → Bagdogra/NJP Railway Station.',
      'Duration: 4 Nights / 5 Days.',
      'Trip Start: Bagdogra/NJP Railway Station',
      'Trip End: Bagdogra/NJP Railway Station',
      'Best Time to Visit: Summer May to July Winter November - February'
    ],
    highlights: [
      'Baba Mandir',
      'Tsogmo Lake',
      'Nathula Pass',
      'Tiger Hill',
      'Batasia Loop'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Bagdogra / NJP | Transfer to Gangtok (125 km / 5 hrs)',
        description: [
          'Meet our representative upon arrival at Bagdogra Airport (IXB) or NJP Railway Station.',
          'Embark on a scenic drive along the winding Teesta River and lush green Himalayan foothills.',
          'Arrive in Gangtok by afternoon and complete hotel check-in formalities.',
          'Spend a cozy evening taking a leisurely stroll hand-in-hand along the pedestrianized MG Marg.',
          'Overnight stay in Gangtok.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Excursion to Tsomgo Lake & Baba Mandir | Optional Nathula Pass',
        description: [
          'Savor an early breakfast and set out towards the high-altitude glacial Tsomgo Lake (12,313 ft).',
          'Admire panoramic snow-capped mountain views and enjoy a romantic walk along the lake perimeter.',
          'Visit the revered Baba Harbhajan Singh Mandir (13,200 ft).',
          'Optionally visit Nathula Pass at the Indo-China border (14,140 ft, subject to permit & availability).',
          'Return to Gangtok by evening for dinner and relaxation.',
          'Overnight stay in Gangtok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok to Darjeeling | The Queen of Hills (100 km / 4 hrs)',
        description: [
          'Relish breakfast, check out from Gangtok, and journey towards the romantic hill town of Darjeeling.',
          'Drive past sprawling emerald tea estates like Happy Valley and mist-shrouded valleys.',
          'Arrive in Darjeeling, check in to your hotel, and relax with panoramic valley views.',
          'Spend your evening exploring Chowrasta Mall Road and sampling fresh Darjeeling tea at cozy heritage cafes.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Tiger Hill Sunrise & Full-Day Darjeeling Sightseeing',
        description: [
          'Wake up early around 4:00 AM for a sunrise drive to Tiger Hill, watching dawn illuminate Mt. Kanchenjunga in gold.',
          'Stop at Batasia Loop to view the spiral heritage track and the Gorkha War Memorial.',
          'Return for breakfast, then visit Himalayan Mountaineering Institute, Padmaja Naidu Zoo, and Japanese Peace Pagoda.',
          'Optionally board the iconic Darjeeling Himalayan Toy Train for a romantic joy ride.',
          'Spend your farewell evening soaking in sunset views over the tea plantations.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Darjeeling to Bagdogra / NJP | Departure',
        description: [
          'Savor breakfast with mountain views and complete check-out formalities.',
          'Board your private transfer back to Bagdogra Airport (IXB) or NJP Railway Station.',
          'Conclude your romantic Himalayan vacation with memories to cherish forever.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '4 Nights Accommodation As Mentioned In Hotel Section',
      'Transportation in Innova ( Or As Per the group size )',
      'Meal Plan Breakfast & Dinner ( Except for Breakfast Day 1 & Dinner Day 7  ',
      'Exclusive Non AC vehicle for transfers & sightseeing. Vehicle will not be at disposal it will be available to guest as per itinerary only (point to point basis).',
      'All Permit Fees & Hotel Taxes (as per itinerary)',
      'Rates are valid for INDIAN NATIONALS only'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Vehicle and Permit charges for the visit to Nathu-La Pass',
      'Any kind of food and beverages that is not included in the package like alcohol drinks, mineral water, meals/refreshment/lunches on the highway.',
      'Any personal expense like tip to the drivers, entry to the monuments. monasteries, camera/video camera charges, laundry, telephone bills, tips etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne by the customer on the spot)',
      'Anything not mentioned in the inclusion.',
      'Air fares/Train Tickets'
    ],
    stays: [
      'Gangtok : Udaan Keepsa Hotel / Similar',
      'Darjeeling : Anutri Hill Resort / Similar'
    ],
    note: 'Note:- Valid ID proof (Voter ID / Passport / Driving Licence). PAN Card & Aadhar Card is not acceptable. In case of a child below 18 years bring Aadhar or Birth Certificate. 4 Passport sized photographs of each person.',
    thingsToCarry: [
      'Authentic Government ID Card (Voter ID, Passport, or Driving License)',
      'Comfortable warm clothing like woolen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    costingDetails: [
      { label: 'Price Starting at', value: '₹21,999/-' },
      { label: 'Get Quote Option', value: 'Contact Us' }
    ],
    dates: []
  },
  {
    id: '26',
    title: '7 Days Wonderful Sikkim Darjeeling with Mirik',
    slug: '7-days-wonderful-sikkim-darjeeling-with-mirik',
    image: '/images/sikkim.png',
    destination: 'Sikkim',
    region: 'Sikkim',
    category: 'Sikkim',
    description: 'Discover Sikkim and Darjeeling, including a beautiful day excursion to the peaceful lakeside town of Mirik.',
    duration: 7,
    nights: 6,
    price: 25499,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'India',
    overviewPoints: [
      'Route: Bagdogra/NJP Railway Station → Gangtok  → Baba Mandir → Tsogmo Lake → Pelling → Darjeeling → Bagdogra.',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Bagdogra/NJP Railway Station',
      'Trip End: Bagdogra/NJP Railway Station',
      'Best Time to Visit: Summer May to July Winter November - February'
    ],
    highlights: [
      'Baba Mandir',
      'Tsogmo Lake',
      'Nathula Pass',
      'Chardham Namchi',
      'Ravangla Park',
      'India’s first Skywalk at around 7,000 ft',
      'Tiger Hill',
      'Batasia Loop',
      'Mirik'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Bagdogra / NJP | Transfer to Gangtok (125 km / 5 hrs)',
        description: [
          'Meet our representative upon arrival at Bagdogra Airport (IXB) or NJP Railway Station.',
          'Embark on a scenic drive along the Teesta River towards Gangtok.',
          'Reach Gangtok by afternoon and complete hotel check-in formalities.',
          'Spend the evening at leisure exploring MG Marg, savoring hot momos, and enjoying local markets.',
          'Overnight stay in Gangtok.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Excursion to Tsomgo Lake & Baba Mandir | Optional Nathula Pass',
        description: [
          'Fuel up with breakfast and head towards the sacred high-altitude glacial Tsomgo Lake (12,313 ft).',
          'Admire the sparkling alpine lake surrounded by steep snow-clad peaks.',
          'Visit the revered Baba Harbhajan Singh Mandir (13,200 ft).',
          'Optionally visit the Indo-China border at Nathula Pass (14,140 ft, subject to permit & availability).',
          'Return to Gangtok in the late afternoon for dinner and rest.',
          'Overnight stay in Gangtok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok to Pelling via Namchi Char Dham & Ravangla Buddha Park',
        description: [
          'Enjoy breakfast, check out from Gangtok, and visit Enchey Monastery for monk blessings.',
          'Drive into West Sikkim with stops at Namchi Siddheshwar Dham (Char Dham) and Ravangla Buddha Park.',
          'Arrive in Pelling by late afternoon and check in to your hotel.',
          'Spend a peaceful evening enjoying spectacular views of Mt. Kanchenjunga.',
          'Overnight stay in Pelling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Pelling Sightseeing & Skywalk | Transfer to Darjeeling (100 km / 4 hrs)',
        description: [
          'Enjoy breakfast and head out to explore Pelling’s top attractions.',
          'Experience walking across India’s first Glass Skywalk at 7,000 ft beneath the Chenrezig Statue.',
          'Visit the 17th-century Pemayangtse Monastery and take a short forest trail walk to Rabdentse Ruins.',
          'Visit Khecheopalri Lake, Rimbi Falls, and Orange Gardens before driving towards Darjeeling.',
          'Reach Darjeeling by evening and check in to your hotel.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Day Excursion to Mirik Lake & Tea Gardens',
        description: [
          'Relish breakfast and proceed on a picturesque 2-hour day excursion to the tranquil lake town of Mirik.',
          'Stroll around Sumendu (Mirik) Lake and cross the arched footbridge surrounded by pine groves.',
          'Enjoy an optional boating experience on the lake or relax at lakeside cafes.',
          'Visit sprawling tea estates stretching across emerald rolling hills.',
          'Drive back to Darjeeling in the late afternoon and spend the evening exploring Chowrasta.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Tiger Hill Sunrise & Full-Day Darjeeling Sightseeing',
        description: [
          'Depart early around 4:00 AM for Tiger Hill to watch the golden sunrise over Mt. Kanchenjunga.',
          'Stop at Batasia Loop and the Gorkha War Memorial on your scenic return drive.',
          'Return for breakfast, then visit the Himalayan Mountaineering Institute, Zoo, and Japanese Peace Pagoda.',
          'Optionally ride the world-renowned Darjeeling Himalayan Toy Train.',
          'Spend your final evening shopping for tea and souvenirs along Mall Road.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Darjeeling to Bagdogra / NJP | Departure',
        description: [
          'Enjoy breakfast with mountain views and complete check-out formalities.',
          'Board your transfer back to Bagdogra Airport (IXB) or NJP Railway Station.',
          'Conclude your wonderful Sikkim, Darjeeling, and Mirik tour.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Nights Accommodation As Mentioned In Hotel Section',
      'Transportation in Innova ( Or As Per the group size )',
      'Meal Plan Breakfast & Dinner ( Except for Breakfast Day 1 & Dinner Day 7  ',
      'Exclusive Non AC vehicle for transfers & sightseeing. Vehicle will not be at disposal it will be available to guest as per itinerary only (point to point basis).',
      'All Permit Fees & Hotel Taxes (as per itinerary)',
      'Rates are valid for INDIAN NATIONALS only'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Vehicle and Permit charges for the visit to Nathu-La Pass',
      'Any kind of food and beverages that is not included in the package like alcohol drinks, mineral water, meals/refreshment/lunches on the highway.',
      'Any personal expense like tip to the drivers, entry to the monuments. monasteries, camera/video camera charges, laundry, telephone bills, tips etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne by the customer on the spot)',
      'Anything not mentioned in the inclusion.',
      'Air fares/Train Tickets'
    ],
    stays: [
      'Gangtok : Udaan Keepsa Hotel / Similar',
      'Pelling : Udaan Pinecrest / Similar',
      'Darjeeling : Anutri Hill Resort / Similar'
    ],
    note: 'Note:- Valid ID proof (Voter ID / Passport / Driving Licence). PAN Card & Aadhar Card is not acceptable. In case of a child below 18 years bring Aadhar or Birth Certificate. 4 Passport sized photographs of each person.',
    thingsToCarry: [
      'Authentic Government ID Card (Voter ID, Passport, or Driving License)',
      'Comfortable warm clothing like woolen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    costingDetails: [
      { label: 'Price Starting at', value: '₹25,499/-' },
      { label: 'Get Quote Option', value: 'Contact Us' }
    ],
    dates: []
  },
  {
    id: '27',
    title: '10 Days Offbeat & Adventure Sikkim Wanderphilia Exclusive',
    slug: '10-days-offbeat-adventure-sikkim-wanderphilia-exclusive',
    image: '/images/sikkim.png',
    destination: 'Sikkim',
    region: 'Sikkim',
    category: 'Sikkim',
    description: 'An ultimate 10-day offbeat adventure through Sikkim including Lachen, Lachung, Gurudongmar Lake, and Zuluk along the Old Silk Route.',
    duration: 11,
    nights: 10,
    price: 45499,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'India',
    overviewPoints: [
      'Route: Bagdogra/NJP Railway Station → Gangtok  → Lachen → Lachung → Gangtook → Zuluk → Baba Mandir → Tsogmo Lake → Darjeeling → Bagdogra/NJP Railway Station.',
      'Duration: 9 Nights / 10 Days.',
      'Trip Start: Bagdogra/NJP Railway Station',
      'Trip End: Bagdogra/NJP Railway Station',
      'Best Time to Visit: Summer May to July Winter November - February'
    ],
    highlights: [
      'Gurudongmar Lake',
      'Yumthang Valley',
      'Baba Mandir',
      'Tsogmo Lake',
      'Nathula Pass',
      'Zuluk',
      'Tiger Hill',
      'Batasia Loop'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Bagdogra / NJP | Transfer to Gangtok (125 km / 5 hrs)',
        description: [
          'Meet our representative upon arrival at Bagdogra Airport (IXB) or NJP Railway Station.',
          'Embark on a scenic drive along the Teesta River towards Gangtok.',
          'Reach Gangtok by late afternoon and check in to your hotel.',
          'Spend the evening at leisure exploring MG Marg, savoring local snacks and tea.',
          'Overnight stay in Gangtok.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Excursion to Tsomgo Lake & Baba Mandir | Optional Nathula Pass',
        description: [
          'Savor an early breakfast and drive towards the high-altitude glacial Tsomgo Lake (12,313 ft).',
          'Admire the serene lake with its changing hues, snow-covered mountains, and optional yak rides.',
          'Proceed further up to the revered Baba Harbhajan Singh Mandir (13,200 ft).',
          'Optionally visit the Indo-China border at Nathula Pass (14,140 ft, subject to permit & availability).',
          'Drive back to Gangtok by evening and relax at your hotel.',
          'Overnight stay in Gangtok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok to Lachen | Gateway to North Sikkim (120 km / 6 hrs)',
        description: [
          'Enjoy breakfast, check out from Gangtok, and start your scenic drive into North Sikkim.',
          'Pass scenic landmarks including Seven Sisters Waterfalls, Naga Falls, and Singhik Viewpoint.',
          'Stop at Chungthang, the confluence of Lachen Chu and Lachung Chu rivers.',
          'Arrive in the remote alpine village of Lachen (8,838 ft) by evening and check in to your hotel.',
          'Overnight stay in Lachen.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Lachen to Gurudongmar Lake (17,800 ft) | Transfer to Lachung',
        description: [
          'Wake up early around 4:00 AM and embark on an exhilarating drive towards sacred Gurudongmar Lake.',
          'Pass through the cold desert landscape of Thangu Valley and Chopta Valley.',
          'Witness the breathtaking turquoise waters of Gurudongmar Lake, surrounded by snow-capped peaks.',
          'Return to Lachen for lunch, check out, and drive towards the picturesque village of Lachung (8,610 ft).',
          'Check in to your hotel in Lachung and enjoy a peaceful evening by the river.',
          'Overnight stay in Lachung.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Excursion to Yumthang Valley (Valley of Flowers) | Optional Zero Point',
        description: [
          'Relish breakfast and head out to explore the stunning Yumthang Valley (11,800 ft).',
          'Walk across colorful rhododendron sanctuaries, alpine meadows, and hot sulfur springs.',
          'Optionally drive further up to Zero Point (Yumesamdong, 15,300 ft) where the road ends near snowfields.',
          'Return to Lachung by afternoon and spend the evening relaxing.',
          'Overnight stay in Lachung.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Lachung to Gangtok (120 km / 6 hrs)',
        description: [
          'Have breakfast, check out from Lachung, and begin your return drive down to Gangtok.',
          'Enjoy picturesque waterfall stops along the Teesta River valley.',
          'Arrive in Gangtok by late afternoon and check in to your hotel.',
          'Spend the evening relaxing or shopping for local Sikkimese handicrafts along MG Marg.',
          'Overnight stay in Gangtok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Gangtok to Zuluk via Old Silk Route (90 km / 4 hrs)',
        description: [
          'Enjoy breakfast, check out, and drive towards the historic Old Silk Route.',
          'Pass through Rongli permit checkpoint and drive through the dense pine forests of Padamchen.',
          'Arrive in the remote mountain hamlet of Zuluk (9,400 ft) and check in to your homestay.',
          'Witness the sunset over winding Himalayan valleys and experience the profound stillness of the mountains.',
          'Overnight stay in Zuluk.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Zuluk to Pelling via Thambi Viewpoint & Lungthung (160 km / 7 hrs)',
        description: [
          'Wake up early for sunrise at Thambi Viewpoint (11,200 ft), witnessing the 32 hairpin loops and Mt. Kanchenjunga in gold.',
          'Drive past Lungthung and descend into West Sikkim through Ravangla.',
          'Arrive in Pelling by late afternoon and check in to your resort.',
          'Spend a quiet evening taking in panoramic views of the Kanchenjunga range.',
          'Overnight stay in Pelling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 9,
        title: 'Pelling Sightseeing & Skywalk | Transfer to Darjeeling (100 km / 4 hrs)',
        description: [
          'Enjoy breakfast and visit the Glass Skywalk at 7,000 ft beneath the monumental Chenrezig Statue.',
          'Visit the 17th-century Pemayangtse Monastery and take a short forest walk to Rabdentse Ruins.',
          'Drive towards Darjeeling through rolling tea estates like Happy Valley.',
          'Reach Darjeeling by evening, check in to your hotel, and stroll through Chowrasta.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 10,
        title: 'Tiger Hill Sunrise & Full-Day Darjeeling Sightseeing',
        description: [
          'Depart early at 4:00 AM for Tiger Hill to watch the golden sunrise over Mt. Kanchenjunga and Mt. Everest.',
          'Stop at Batasia Loop and the Gorkha War Memorial on your return drive.',
          'Return for breakfast, then visit Himalayan Mountaineering Institute, Zoo, and Japanese Peace Pagoda.',
          'Optionally ride the historic Darjeeling Himalayan Toy Train.',
          'Spend your final evening enjoying local tea and cafe hopping along Mall Road.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 11,
        title: 'Darjeeling to Bagdogra / NJP | Departure',
        description: [
          'Savor breakfast overlooking misty hills and complete check-out formalities.',
          'Board your transfer back to Bagdogra Airport (IXB) or NJP Railway Station.',
          'Conclude your grand 11-day Sikkim, North Sikkim, Silk Route & Darjeeling expedition.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '10 Nights Accommodation As Mentioned In Hotel Section',
      'Transportation in Innova/Xylo ( Or As Per the group size )',
      'Meal Plan Breakfast & Dinner ( Except for Breakfast Day 1 & Dinner Day 11  ',
      'Exclusive Non AC vehicle for transfers & sightseeing. The vehicle will not be at disposal; it will be available to guests as per itinerary only (point to point basis).',
      'All Permit Fees & Hotel Taxes (as per itinerary)',
      'Rates are valid for INDIAN NATIONALS only'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Vehicle and Permit charges for the visit to Nathu-La Pass and Zero Point.',
      'Any kind of food and beverages that is not included in the package like alcohol drinks, mineral water, meals/refreshment/lunches on the highway.',
      'Any personal expense like tip to the drivers, entry to the monuments. monasteries, camera/video camera charges, laundry, telephone bills, tips etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne by the customer on the spot)',
      'Anything not mentioned in the inclusion.',
      'Air fares/Train Tickets'
    ],
    stays: [
      'Gangtok : Udaan Keepsa Hotel / Similar',
      'Lachen : Rufina Blue Pine Lachen / Similar',
      'Lachung : Magellan’s The Golden Bridge / Similar',
      'Zuluk : Voyage Glenz Resort / Similar',
      'Pelling : Udaan Pinecrest / Similar',
      'Darjeeling : Anutri Hill Resort / Similar'
    ],
    note: 'Note:- Valid ID proof (Voter ID / Passport / Driving Licence). PAN Card & Aadhar Card is not acceptable. In case of a child below 18 years bring Aadhar or Birth Certificate. 4 Passport sized photographs of each person.',
    thingsToCarry: [
      'Authentic Government ID Card (Voter ID, Passport, or Driving License)',
      'Comfortable warm clothing like woolen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    costingDetails: [
      { label: 'Price Starting at', value: '₹45,499/-' },
      { label: 'Get Quote Option', value: 'Contact Us' }
    ],
    dates: []
  },
  {
    id: '28',
    title: '8 Days Unseen Sikkim Escape Zuluk , Aritar & Rishikhola with Darjeeling',
    slug: '8-days-unseen-sikkim-escape-zuluk-aritar-rishikhola-with-darjeeling',
    image: '/images/sikkim.png',
    destination: 'Sikkim',
    region: 'Sikkim',
    category: 'Sikkim',
    description: 'An ultimate 8-day unseen Sikkim escape through Zuluk, Aritar, Rishikhola, and Darjeeling along the Old Silk Route.',
    duration: 8,
    nights: 7,
    price: 29499,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 15,
    tripType: 'India',
    overviewPoints: [
      'Route: Bagdogra/NJP Railway Station → Gangtok  → Zuluk → Aritar → Rishikhola → Darjeeling → Bagdogra/NJP Railway Station.',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Bagdogra/NJP Railway Station',
      'Trip End: Bagdogra/NJP Railway Station',
      'Best Time to Visit: Summer May to July Winter November - February'
    ],
    highlights: [
      'Lampokhari Lake',
      'Nathang Valley',
      'Baba Mandir',
      'Tsogmo Lake',
      'Nathula Pass',
      'Zuluk',
      'Tiger Hill',
      'Batasia Loop'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Bagdogra / NJP | Transfer to Gangtok (125 km / 5 hrs)',
        description: [
          'Meet our representative upon arrival at Bagdogra Airport (IXB) or NJP Railway Station.',
          'Embark on a scenic drive along the Teesta River towards Gangtok.',
          'Reach Gangtok by late afternoon and complete hotel check-in formalities.',
          'Spend the evening at leisure exploring MG Marg, sampling local street food and tea.',
          'Overnight stay in Gangtok.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Excursion to Tsomgo Lake & Baba Mandir | Optional Nathula Pass',
        description: [
          'Savor an early breakfast and head towards the sacred high-altitude glacial Tsomgo Lake (12,313 ft).',
          'Admire the serene lake with its changing hues, snow-covered mountains, and optional yak rides.',
          'Proceed further up to the revered Baba Harbhajan Singh Mandir (13,200 ft).',
          'Optionally visit the Indo-China border at Nathula Pass (14,140 ft, subject to permit & availability).',
          'Drive back to Gangtok by evening and relax at your hotel.',
          'Overnight stay in Gangtok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Gangtok to Zuluk via Old Silk Route (90 km / 4 hrs)',
        description: [
          'Enjoy breakfast, check out, and drive towards the historic Old Silk Route.',
          'Pass through Rongli permit checkpoint and drive through the dense pine forests of Padamchen.',
          'Arrive in the remote mountain hamlet of Zuluk (9,400 ft) and check in to your homestay.',
          'Witness the sunset over winding Himalayan valleys and experience the profound stillness of the mountains.',
          'Overnight stay in Zuluk.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Zuluk to Aritar via Thambi Viewpoint & Nathang Valley (45 km / 2 hrs)',
        description: [
          'Wake up before dawn and drive up to Thambi View Point (11,200 ft) for a golden sunrise over Mt. Kanchenjunga.',
          'Admire the famous 32 hairpin turns of the Silk Route snaking through the valley.',
          'Drive through Nathang Valley (13,500 ft), known as the "Ladakh of the East," and pass Lungthung and Eagle\'s Nest Bunker.',
          'Descend into the tranquil lakeside village of Aritar and check in to your stay.',
          'Spend a quiet evening taking in the village charm.',
          'Overnight stay in Aritar.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Aritar to Rishikhola | Riverside Retreat (20 km / 1 hr)',
        description: [
          'Enjoy breakfast and visit Lampokhari Lake (emerald boot-shaped lake) surrounded by pine trees.',
          'Visit the historic Aritar Monastery before checking out and driving towards Rishikhola.',
          'Descend into the secluded riverside valley of Rishikhola along the Sikkim-Bengal border.',
          'Check in to your eco-cottage right beside the rushing Rishi River.',
          'Spend the afternoon dipping your feet in the river, birdwatching, and relaxing in nature.',
          'Overnight stay in Rishikhola.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Rishikhola to Darjeeling | The Queen of Hills (80 km / 4 hrs)',
        description: [
          'Wake up to the soothing sounds of the river and enjoy a fresh riverside breakfast.',
          'Check out and begin your ascent towards Darjeeling through rolling tea gardens.',
          'Arrive in Darjeeling by afternoon and check in to your hotel.',
          'Spend the evening exploring Chowrasta, Mall Road, and local handicraft shops.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Tiger Hill Sunrise & Full-Day Darjeeling Sightseeing',
        description: [
          'Depart early at 4:00 AM for Tiger Hill to watch the golden sunrise over Mt. Kanchenjunga and Mt. Everest.',
          'Stop at Batasia Loop and the Gorkha War Memorial on your return drive.',
          'Return for breakfast, then visit Himalayan Mountaineering Institute, Zoo, and Japanese Peace Pagoda.',
          'Optionally ride the historic Darjeeling Himalayan Toy Train.',
          'Spend your final evening enjoying local tea and cafe hopping along Mall Road.',
          'Overnight stay in Darjeeling.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Darjeeling to Bagdogra / NJP | Departure',
        description: [
          'Savor breakfast with mountain views and complete check-out formalities.',
          'Board your transfer back to Bagdogra Airport (IXB) or NJP Railway Station.',
          'Conclude your offbeat Silk Route, Aritar, Rishikhola & Darjeeling vacation.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '7 Nights Accommodation As Mentioned In Hotels.',
      'Transportation in Innova/Xylo ( Or As Per the group size )',
      'Meal Plan Breakfast & Dinner ( Except for Breakfast Day 1 & Dinner Day 11  ',
      'Exclusive Non AC vehicle for transfers & sightseeing. The vehicle will not be at disposal; it will be available to guests as per itinerary only (point to point basis).',
      'All Permit Fees & Hotel Taxes (as per itinerary)',
      'Rates are valid for INDIAN NATIONALS only'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Vehicle and Permit charges for the visit to Nathu-La Pass and Zero Point.',
      'Any kind of food and beverages that is not included in the package like alcohol drinks, mineral water, meals/refreshment/lunches on the highway.',
      'Any personal expense like tip to the drivers, entry to the monuments. monasteries, camera/video camera charges, laundry, telephone bills, tips etc.',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne by the customer on the spot)',
      'Anything not mentioned in the inclusion.',
      'Air fares/Train Tickets'
    ],
    stays: [
      'Gangtok : Udaan Keepsa Hotel / Similar',
      'Zuluk : Voyage Glenz Resort / Similar',
      'Aritar : Eco Log Hut Resort / Similar',
      'Rishikhola : Rose Dell Inn / Similar',
      'Darjeeling : Anutri Hill Resort / Similar'
    ],
    note: 'Note:- Valid ID proof (Voter ID / Passport / Driving Licence). PAN Card & Aadhar Card is not acceptable. In case of a child below 18 years bring Aadhar or Birth Certificate. 4 Passport sized photographs of each person.',
    thingsToCarry: [
      'Authentic Government ID Card (Voter ID, Passport, or Driving License)',
      'Comfortable warm clothing like woolen socks, cap, fleece jackets or warmers, down jacket, toiletries.',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    costingDetails: [
      { label: 'Price Starting at', value: '₹29,499/-' },
      { label: 'Get Quote Option', value: 'Contact Us' }
    ],
    dates: []
  },
  {
    id: '29',
    title: '9 Days Exclusive Leh - Leh Group Trip with Turtuk , Hanle , Umling La & Tso Moriri.',
    slug: '9-days-exclusive-leh-leh-group-trip-with-turtuk-hanle-umling-la-tso-moriri',
    image: '/images/LL6.jpg',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `This 9 Nights - 10 Days Leh to Leh Umling La adventure is one of the most exciting ways to explore Ladakh’s famous high roads, valleys and wide open skies. Starting and ending in Leh, you will ride through Sham Valley, cross Khardung La - one of the highest motorable passes in the world and reach the beautiful Nubra Valley with its cold desert and sand dunes.
The trip takes you next to the stunning Pangong Tso Lake, where the water changes colour as the sun moves across the sky. After Pangong, you continue towards Hanle, a quiet village surrounded by mountains and clear night skies. Then comes the most exciting part - a full-day ride to Umling La, the highest motorable pass on Earth with huge views that feel like the world is right under your feet. Feel the adrenaline as you pass the iconic Rezang La War Memorial and camp under the starry skies at Hanle, home to India’s highest space observatory. But the crown jewel? Reaching Umling-La — the world’s highest motorable pass at 5640 meters! 
Throughout these 10 days, you will travel on thrilling roads, stay in simple and comfortable places, share stories around a bonfire, and see landscapes that change from green valleys to rocky mountains and blue lakes. This tour gives you the real feel of Ladakh’s nature and open roads, without extra frills - just great routes, great views and great memories.`,
    duration: 10,
    nights: 9,
    route: '2N Leh - 2N Nubra - 1N Pangong - 2N Hanle - 1N Tso Moriri - 1N Leh',
    price: 28499,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 15,
    tripType: 'India',
    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Reserve & Indian Astronomical Observatory',
      'Turtuk Village & Tyakshi Indo-Pak Border',
      'Tso Moriri High-Altitude Sapphire Lake (14,836 ft)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Puga Valley Geothermal Sulphur Springs & Chumathang',
      'Rezang La War Memorial & Changthang Wildlife',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Magnetic Hill, Hall of Fame & Sangam Point'
    ],
    inclusionsSummary: {
      hotels: 5,
      transfers: 9,
      experiences: 27,
      meals: 18
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & private airport transfer to hotel in Leh',
        'Leh local sightseeing excursion to Sham Valley, Magnetic Hill, Gurudwara & Sangam',
        'Scenic mountain drive from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Full-day excursion to Turtuk Village & Tyakshi Indo-Pak Border along Shyok River (200 km, 7-8 hrs)',
        'Drive from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan drive from Pangong Lake to Hanle via Chushul & Rezang La (165 km, 8-9 hrs)',
        'Full-day excursion to Umling La Pass (19,024 ft) & Demchok Border (200 km roundtrip, 7-8 hrs)',
        'Scenic high-altitude drive from Hanle to Tso Moriri via Mahe Bridge (160 km, 5-6 hrs)',
        'Scenic drive from Tso Moriri back to Leh via Puga Valley, Chumathang & Upshi (220 km, 6-7 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley & Turtuk',
          title: 'High Passes, Dunes & Balti Heritage',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Turtuk Village heritage walk & ancient wooden houses',
            'Balti cultural interaction & organic apricot tasting',
            'Turtuk Yabgo Royal Palace & Shyok War Memorial'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Sunset',
          items: [
            'Pangong Tso Lake (14,270 ft) turquoise-to-blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Hanle & Umling La',
          title: 'World Record Pass & Dark Sky',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,640 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La summit',
            'Demchok village & Indo-China border post exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Hanle Monastery (17th century) & Indian Astronomical Observatory',
            'Pristine Dark Sky Reserve stargazing & Milky Way spotting'
          ]
        },
        {
          city: 'Tso Moriri & Puga Valley',
          title: 'Pristine Sapphire Lake & Geothermal Vents',
          items: [
            'Tso Moriri high-altitude lake (14,836 ft) & Korzok village walk',
            'Puga Valley bubbling geothermal sulphur vents & steam geysers',
            'Chumathang natural mineral hot springs visit',
            'Changthang wildlife spotting (Tibetan Wild Ass / Kiang, Marmots)'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (2 Nights)', hotel: 'Deluxe Swiss Camps / Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Cottages / Camps' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' },
        { city: 'Tso Moriri (1 Night)', hotel: 'Deluxe Lake View Camps / Guesthouse in Korzok' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '9 Dinners (Day 1 to Day 9)',
        '9 Breakfasts (Day 2 to Day 10)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh | Acclimatization & Evening Market Walk',
        description: [
          'Transfer: Kushok Bakula Rimpochee Airport (IXL) to hotel in Leh',
          'Arrive at Kushok Bakula Rimpochee Airport (Leh) with spectacular views over the snow-clad Himalayas.',
          'Meet our representative and transfer to your hotel in Leh.',
          'Check-in and rest for complete acclimatization to high altitude (3,500 m).',
          'Take a light evening stroll around Leh Main Bazaar and Tibetan market.',
          'Trip briefing and orientation session with your tour leader.',
          'Overnight in Leh.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Leh to Sham Valley Excursion | Sangam, Magnetic Hill & Hall of Fame',
        description: [
          'Transfer: Leh local sightseeing excursion circuit (approx 70 km roundtrip)',
          'Morning drive towards Sham Valley for local sightseeing along the Indus River.',
          'Visit the peaceful Shanti Stupa for panoramic 360-degree views of Leh valley.',
          'Witness the dramatic Sangam – confluence of the emerald Indus and muddy Zanskar rivers.',
          'Experience the gravity-defying phenomenon at Magnetic Hill.',
          'Seek blessings at Gurudwara Pathar Sahib, dedicated to Guru Nanak Dev Ji.',
          'Visit the Hall of Fame War Memorial museum honoring brave Indian Army soldiers.',
          'Evening at leisure for cafe hopping and shopping in Leh market.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La & Diskit Monastery [125 km / 5-6 hrs]',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Morning departure from Leh towards the stunning Nubra Valley.',
          'Scale the legendary Khardung La Pass (5,359 m / 17,582 ft) – among the world’s highest motorable roads.',
          'Descend into the scenic Shyok Valley to arrive at Diskit.',
          'Visit the 14th-century Diskit Monastery and marvel at the 106-foot Maitreya Buddha statue.',
          'Explore the cold desert sand dunes of Hunder.',
          'Enjoy double-humped Bactrian camel safaris and optional ATV rides across the white dunes.',
          'Check-in to your deluxe campsite/hotel in Nubra Valley.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Nubra Valley to Turtuk Village Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Nubra Valley to Turtuk Village & Tyakshi Border excursion (200 km, 7-8 hrs)',
          'Morning scenic ride along the Shyok River towards Turtuk Village.',
          'Explore India’s northernmost border village, steeped in unique Balti culture and traditions.',
          'Walk through ancient stone alleys, lush apricot orchards, and traditional wooden homes.',
          'Visit the historic Turtuk Yabgo Royal Palace and the Shyok War Memorial.',
          'Taste organic local apricots and walnuts while interacting with friendly locals.',
          'Return to your Nubra Valley hotel/camp by evening.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Pangong Tso via Shyok River Route [160 km / 5-6 hrs]',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Morning departure from Nubra Valley towards the iconic Pangong Tso.',
          'Ride along the offbeat Shyok River route through Agham and Shyok villages.',
          'Behold the breathtaking first view of Pangong Lake (4,350 m / 14,270 ft) changing colors from turquoise to deep blue.',
          'Walk along the shore of the world’s highest saltwater lake and visit the 3-Idiots movie point.',
          'Witness an unforgettable sunset over the shimmering Himalayan waters.',
          'Check-in to your lake-view deluxe cottages/camps for a cozy night under the stars.',
          'Overnight near Pangong Lake.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Pangong Tso to Hanle via Rezang La War Memorial [165 km / 8-9 hrs]',
        description: [
          'Transfer: Pangong Lake to Hanle via Chushul & Rezang La War Memorial (165 km, 8-9 hrs)',
          'Witness a magical sunrise over the tranquil waters of Pangong Tso.',
          'Post-breakfast journey towards the remote astronomical hub of Hanle.',
          'Pass Chushul village and pay homage at the Rezang La War Memorial.',
          'Cross the Loma Bridge on the Indus River into the pristine Changthang Wildlife Sanctuary.',
          'Arrive in Hanle village, one of the world’s highest inhabited plateaus.',
          'Check-in to your traditional homestay and stargaze under India’s premier Dark Sky Reserve.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Hanle to Umling La Pass (19,024 ft) & Demchok Frontier Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok Frontier excursion roundtrip (200 km, 7-8 hrs)',
          'Early morning expedition to conquer the highest motorable road on Earth.',
          'Ascend through Photi La Pass (5,524 m) across rugged, moon-like high-altitude desert.',
          'Summit Umling La Pass at an astounding 19,024 ft (5,640 m) – higher than Everest Base Camp.',
          'Celebrate the milestone achievement with group photographs at the iconic summit board.',
          'Ride down towards Demchok, the last Indian border outpost on the Indo-China LAC.',
          'Visit the historic 17th-century Hanle Monastery overlooking the vast valley.',
          'Return to your homestay in Hanle for a warm local dinner.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Hanle to Tso Moriri Lake via Mahe Bridge [160 km / 5-6 hrs]',
        description: [
          'Transfer: Hanle to Tso Moriri Lake via Mahe Bridge (160 km, 5-6 hrs)',
          'Morning departure from Hanle towards the remote high-altitude gem, Tso Moriri.',
          'Ride across the pristine Changthang plateau via Mahe Bridge.',
          'Arrive at the spellbinding Tso Moriri Lake (4,522 m / 14,836 ft), surrounded by snow-capped peaks.',
          'Spot rare wildlife including Kiangs (Tibetan wild ass), Marmots, and migratory Black-necked Cranes.',
          'Walk along the serene shores of Karzok village.',
          'Check-in to your hotel/campsite overlooking the cobalt-blue lake.',
          'Overnight in Tso Moriri.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 9,
        title: 'Tso Moriri to Leh via Puga Geothermal Valley & Chumathang [220 km / 6-7 hrs]',
        description: [
          'Transfer: Tso Moriri to Leh via Puga Valley, Chumathang & Upshi (220 km, 6-7 hrs)',
          'Post-breakfast ride from Tso Moriri back to Leh via Puga Valley and Chumathang.',
          'Witness the surreal geothermal landscape of Puga Valley with bubbling sulphur mud pools and hot geysers.',
          'Stop at Chumathang hot springs along the Indus River.',
          'Drive through the scenic Indus gorge passing Upshi, Karu, and Thiksey.',
          'Arrive in Leh by late afternoon and check-in to your hotel.',
          'Spend your final evening shopping for Pashmina shawls, souvenirs, and dining at local cafes.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 10,
        title: 'Departure from Leh | Trip Concludes',
        description: [
          'Transfer: Hotel in Leh to Kushok Bakula Rimpochee Airport (IXL)',
          'Post-breakfast check-out from your Leh hotel.',
          'Transfer to Kushok Bakula Rimpochee Airport for your return flight.',
          'Trip concludes with lifelong memories of the ultimate Leh-Ladakh, Umling La & Changthang grand expedition.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Stay for 9 nights – 3 nights in a hotel at Leh, 2 nights in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso 2 Nights in Hanle Homestay , 1 Night in Tso Moriri on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 10 )',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for  8 days (For Biking Option).',
      'Fuel for the bike(Leh to Leh) ',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    stays: [
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar.',
      'Tso Moriri : Lake View Stay / Similar.'
    ],
    batchDates: [
      {
        month: 'May',
        ranges: ['16nd May - 25th May', '23rd May - 1st June ( Eid Holiday )']
      },
      {
        month: 'June',
        ranges: ['6th June - 15th June', '20th June - 29th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 13th July', '18th July - 27th July']
      },
      {
        month: 'August',
        ranges: ['1st Aug - 10th Aug', '15th Aug - 24th Aug', '29th Aug - 7th Sept']
      },
      {
        month: 'September',
        ranges: ['12th Sept - 21st Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 5th Oct']
      }
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-25', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-06-01', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-15', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-29', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-13', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-27', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-10', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-24', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-07', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-21', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-05', spots: 10 }
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹31,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹28,499' },
      { label: 'Dual Bike (Double Sharing)', value: '₹32,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹30,499' },
      { label: 'Solo Bike (Double Sharing)', value: '₹46,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹43,499' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.'
  },
  {
    id: '30',
    title: '9 Days Leh - Leh Bike Group Trip with Hanle , Umling La  & Tso Moriri.',
    slug: '9-days-leh-leh-bike-group-trip-with-turtuk-hanle-umling-la-tso-moriri',
    image: '/images/LL6.jpg',
    destination: 'Leh Ladakh',
    category: 'Leh Ladakh',
    description: `This 8 Nights - 9 Days Leh to Leh Umling La adventure is one of the most exciting ways to explore Ladakh’s famous high roads, valleys and wide open skies. Starting and ending in Leh, you will ride through Sham Valley, cross Khardung La - one of the highest motorable passes in the world and reach the beautiful Nubra Valley with its cold desert and sand dunes.
The trip takes you next to the stunning Pangong Tso Lake, where the water changes colour as the sun moves across the sky. After Pangong, you continue towards Hanle, a quiet village surrounded by mountains and clear night skies. Then comes the most exciting part - a full-day ride to Umling La, the highest motorable pass on Earth with huge views that feel like the world is right under your feet. Feel the adrenaline as you pass the iconic Rezang La War Memorial and camp under the starry skies at Hanle, home to India’s highest space observatory. But the crown jewel? Reaching Umling-La — the world’s highest motorable pass at 5640 meters! 
Throughout these 7 days, you will travel on thrilling roads, stay in simple and comfortable places, share stories around a bonfire, and see landscapes that change from green valleys to rocky mountains and blue lakes. This tour gives you the real feel of Ladakh’s nature and open roads, without extra frills - just great routes, great views and great memories.`,
    duration: 9,
    nights: 8,
    route: '2N Leh - 2N Nubra - 1N Pangong - 2N Hanle - 1N Leh',
    price: 26499,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 15,
    tripType: 'India',
    highlights: [
      'Umling La Pass (19,024 ft / 5,798 m — World’s Highest Motorable Road)',
      'Hanle Dark Sky Reserve & Indian Astronomical Observatory',
      'Turtuk Village & Tyakshi Indo-Pak Border',
      'Tso Moriri High-Altitude Sapphire Lake (14,836 ft)',
      'Pangong Tso Lake & 3-Idiots Point',
      'Khardung La Pass (17,582 ft / 5,359 m)',
      'Rezang La War Memorial & Changthang Wildlife',
      'Diskit Monastery & 106 ft Maitreya Buddha',
      'Hunder Sand Dunes Bactrian Camel Safari',
      'Magnetic Hill, Hall of Fame & Sangam Point'
    ],
    inclusionsSummary: {
      hotels: 4,
      transfers: 8,
      experiences: 26,
      meals: 16
    },
    summaryDetails: {
      transfers: [
        'Meet Wanderphilia representative & transfer to hotel in Leh',
        'Leh local sightseeing ride to Sham Valley, Magnetic Hill, Gurudwara & Sangam',
        'High-altitude mountain ride from Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
        'Full-day ride to Turtuk Village & Tyakshi Indo-Pak Border along Shyok River (200 km, 7-8 hrs)',
        'Off-road ride from Nubra Valley to Pangong Lake via rugged Shyok River route (160 km, 5-6 hrs)',
        'Trans-Himalayan ride from Pangong Lake to Hanle via Chushul & Rezang La (165 km, 8-9 hrs)',
        'Full-day excursion to Umling La Pass (19,024 ft) & Demchok Border (200 km roundtrip, 7-8 hrs)',
        'Scenic long-distance ride from Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
        'Hotel check-out and private transfer to Leh Airport as per flight schedule'
      ],
      activities: [
        {
          city: 'Leh & Around',
          title: 'Sightseeing & Heritage',
          items: [
            'Hall of Fame War Memorial & Military Museum visit',
            'Magnetic Hill gravity-defying optical phenomenon',
            'Sacred Gurudwara Pathar Sahib shrine visit',
            'Sangam Point — Confluence of Indus & Zanskar rivers',
            'Shanti Stupa panoramic sunset view over Leh Valley',
            'Leh Main Bazaar & Tibetan market cultural walk'
          ]
        },
        {
          city: 'Nubra Valley & Turtuk',
          title: 'High Passes, Dunes & Balti Heritage',
          items: [
            'Crossing Khardung La Pass (17,582 ft / 5,359 m)',
            'Diskit Monastery & giant 106 ft Maitreya Buddha Statue',
            'Double-humped Bactrian camel safari on Hunder Sand Dunes',
            'ATV quad biking on Hunder cold desert dunes',
            'Turtuk Village heritage walk & ancient wooden homes',
            'Balti cultural interaction & organic apricot tasting',
            'Turtuk Yabgo Royal Palace & Shyok War Memorial'
          ]
        },
        {
          city: 'Pangong Lake',
          title: 'High-Altitude Lake & Sunset',
          items: [
            'Pangong Tso Lake (14,270 ft) turquoise-to-blue water viewing',
            'Iconic 3-Idiots movie point photography session',
            'Lakeside sunset & sunrise reflections photography',
            'Lakeside stargazing under crystal-clear night skies'
          ]
        },
        {
          city: 'Hanle & Umling La',
          title: 'World Record Pass & Dark Sky',
          items: [
            'Conquering Umling La Pass (19,024 ft / 5,640 m) — World’s Highest Motorable Road',
            'World record milestone photoshoot at Umling La summit',
            'Demchok village & Indo-China border post exploration',
            'Rezang La War Memorial homage (1962 heroics)',
            'Hanle Monastery (17th century) & Indian Astronomical Observatory',
            'Pristine Dark Sky Reserve stargazing & Milky Way spotting'
          ]
        },
        {
          city: 'Tso Moriri & Changthang',
          title: 'Pristine Sapphire Lake & Hot Springs',
          items: [
            'Tso Moriri high-altitude lake (14,836 ft) exploration',
            'Chumathang natural mineral hot springs visit',
            'Changthang wildlife spotting (Tibetan Wild Ass / Kiang, Marmots)'
          ]
        }
      ],
      accommodation: [
        { city: 'Leh (3 Nights)', hotel: 'Standard / Deluxe Hotel with modern amenities' },
        { city: 'Nubra Valley (2 Nights)', hotel: 'Deluxe Swiss Camps / Resort in Hunder' },
        { city: 'Pangong Tso (1 Night)', hotel: 'Deluxe Lakeside Cottages / Camps' },
        { city: 'Hanle (2 Nights)', hotel: 'Traditional Stargazing Homestay / Guesthouse' }
      ],
      meals: [
        'Daily buffet breakfast and dinner as per itinerary',
        '8 Dinners (Day 1 to Day 8)',
        '8 Breakfasts (Day 2 to Day 9)',
        'Welcome tea and morning / evening tea during stays'
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Leh | Acclimatization & Evening Market Walk',
        description: [
          'Transfer: Leh Airport to hotel in Leh',
          'Arrive at Leh Airport with stunning aerial views of the snow-capped Himalayan ranges.',
          'Meet our tour executive and transfer to your hotel in Leh.',
          'Check-in, relax, and rest for full acclimatization to high altitude (3,500 m).',
          'Take a gentle evening stroll around Leh Main Bazaar and Tibetan market.',
          'Briefing and orientation session with your trip leader.',
          'Overnight in Leh.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Leh to Sham Valley Excursion | Sangam, Magnetic Hill & Hall of Fame',
        description: [
          'Transfer: Leh local sightseeing ride circuit (approx 70 km roundtrip)',
          'Morning ride towards Sham Valley along the Indus River.',
          'Visit the peaceful Shanti Stupa for panoramic 360-degree views of Leh valley.',
          'Witness the dramatic Sangam – confluence of the emerald Indus and muddy Zanskar rivers.',
          'Experience the gravity-defying phenomenon at Magnetic Hill.',
          'Seek blessings at Gurudwara Pathar Sahib, dedicated to Guru Nanak Dev Ji.',
          'Visit the Hall of Fame War Memorial museum honoring the Indian Army martyrs.',
          'Evening free for cafe hopping and shopping in Leh market.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Leh to Nubra Valley via Khardung La & Diskit Monastery [125 km / 5-6 hrs]',
        description: [
          'Transfer: Leh to Nubra Valley via Khardung La Pass (125 km, 5-6 hrs)',
          'Morning departure from Leh towards the magical Nubra Valley.',
          'Scale the legendary Khardung La Pass (5,359 m / 17,582 ft).',
          'Descend into the scenic Shyok Valley to arrive at Diskit.',
          'Visit the 14th-century Diskit Monastery and the towering 106-foot Maitreya Buddha.',
          'Ride to the cold desert sand dunes of Hunder.',
          'Enjoy double-humped Bactrian camel safaris and ATV rides across the white dunes.',
          'Check-in to your deluxe campsite/hotel in Nubra Valley.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Nubra Valley to Turtuk Village Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Nubra Valley to Turtuk Village & Tyakshi Border excursion (200 km, 7-8 hrs)',
          'Morning scenic ride along the Shyok River towards Turtuk Village.',
          'Explore India’s northernmost frontier village, steeped in unique Balti heritage.',
          'Walk through stone alleys, apricot orchards, and traditional wooden homes.',
          'Visit the historic Turtuk Yabgo Royal Palace and Shyok War Memorial.',
          'Taste organic local apricots and walnuts while interacting with friendly locals.',
          'Return to your Nubra Valley hotel/camp by evening.',
          'Overnight in Nubra Valley.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Nubra Valley to Pangong Tso via Shyok River Route [160 km / 5-6 hrs]',
        description: [
          'Transfer: Nubra Valley to Pangong Lake via Shyok River route (160 km, 5-6 hrs)',
          'Morning departure from Nubra Valley towards the iconic Pangong Tso.',
          'Ride along the offbeat Shyok River route through Agham and Shyok villages.',
          'First glimpse of the magnificent, multi-hued Pangong Lake (4,350 m / 14,270 ft).',
          'Walk along the shore of the world’s highest saltwater lake and visit the 3-Idiots movie point.',
          'Witness a breathtaking sunset painting the lake in shades of sapphire and amber.',
          'Check-in to lake-view deluxe cottages/camps.',
          'Overnight near Pangong Lake.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 6,
        title: 'Pangong Tso to Hanle via Rezang La War Memorial [165 km / 8-9 hrs]',
        description: [
          'Transfer: Pangong Lake to Hanle via Chushul & Rezang La War Memorial (165 km, 8-9 hrs)',
          'Witness a magical sunrise over the tranquil blue waters of Pangong Tso.',
          'Post-breakfast journey towards the remote astronomical hub of Hanle.',
          'Pass Chushul village and pay homage at the Rezang La War Memorial.',
          'Cross the Loma Bridge over the Indus River into the pristine Changthang sanctuary.',
          'Arrive in Hanle village, one of the world’s highest inhabited plateaus.',
          'Check-in to your traditional homestay and stargaze under India’s premier Dark Sky Reserve.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Hanle to Umling La Pass (19,024 ft) & Demchok Frontier Excursion [200 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Umling La Pass & Demchok Frontier excursion roundtrip (200 km, 7-8 hrs)',
          'Early morning expedition to conquer the highest motorable road on Earth.',
          'Ascend through Photi La Pass (5,524 m) across raw, lunar-like high-altitude desert.',
          'Summit Umling La Pass at a record-shattering 19,024 ft (5,640 m).',
          'Celebrate the milestone achievement with photos at the iconic summit marker.',
          'Ride down towards Demchok, the last Indian border outpost on the Indo-China frontier.',
          'Visit the historic 17th-century Hanle Monastery overlooking the valley.',
          'Return to your homestay in Hanle for a warm local dinner.',
          'Overnight in Hanle.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 8,
        title: 'Hanle to Leh via Tso Moriri Lake & Chumathang [289 km / 7-8 hrs]',
        description: [
          'Transfer: Hanle to Leh via Tso Moriri Lake & Chumathang (289 km, 7-8 hrs)',
          'Morning departure from Hanle towards the pristine Tso Moriri Lake.',
          'Ride via Loma Bridge and Mahe along the turquoise Indus and Chumathang hot springs.',
          'Arrive at the majestic Tso Moriri (4,522 m / 14,836 ft), India’s highest and largest saltwater lake.',
          'Spot rare Himalayan wildlife including Kiangs, Marmots, and migratory Black-necked Cranes.',
          'Continue the scenic drive past Upshi, Karu, and Thiksey to arrive back in Leh.',
          'Check-in to your hotel in Leh, relax, and explore Leh Main Bazaar for souvenirs and cafes.',
          'Overnight in Leh.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 9,
        title: 'Departure from Leh | Trip Concludes',
        description: [
          'Transfer: Hotel in Leh to Leh Airport (IXL)',
          'Post-breakfast check-out from your Leh hotel.',
          'Transfer to Kushok Bakula Rimpochee Airport for your return flight.',
          'Trip concludes with unforgettable memories of the Leh-Ladakh, Umling La & Changthang expedition.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Stay for 8 nights – 3 nights in a hotel at Leh, 2 nights in a Hotel at Nubra Valley, 1 night in camps at Pangong Tso 2 Nights in Hanle Homestay on a triple/quad sharing basis.',
      'Breakfast & Dinner ( Breakfast except for Day 1 & Dinner Day 9 )',
      'Entire travel from Leh to Leh by tempo traveler/cab (For Tempo Traveler Option)',
      'Bike Rent for  7 days (For Biking Option).',
      'Fuel for the bike(Leh to Leh) ',
      'Riding Gears – Helmet (Standard Size 58 - 60 cms), Riding Gloves (only for riders), Riding Jackets, Knee Pads (Though it is recommended you carry your own helmet for comfort)',
      'Mechanical Backup.',
      'Driver Night Charges, Toll Tax, Parking Charges, etc.',
      'Team Captain throughout the trip.',
      'An Oxygen Cylinder 24X7 in the car in case of emergency',
      'Airport pick or drop. (Private taxi won\'t be provided, taxis will be available on pre-decided slots time as per the Flights timings of combined group).',
      'All inner line permits for the trip - Environmental fees as applicable.'
    ],
    notIncluded: [
      'GST (5%) is applicable extra.',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
      'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges, camel safari, river rafting, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions.',
      'Any damage to the bike except engine damage must be borne by the client.',
      'INR 5,000/- as security for the bike.'
    ],
    stays: [
      'Leh : The Kaal Hotel / Hotel Zanang / Similar',
      'Nubra : Hideout Camps / Similar',
      'Pangong : Snow Pine Cottages / Similar.',
      'Hanle : Aurora Cabins / Similar.',
      'Tso Moriri : Lake View Stay / Similar.'
    ],
    batchDates: [
      {
        month: 'May',
        ranges: ['16nd May - 24th May', '23rd May - 31st May ( Eid Holiday )']
      },
      {
        month: 'June',
        ranges: ['6th June - 14th June', '20th June - 28th June']
      },
      {
        month: 'July',
        ranges: ['4th July - 12th July', '18th July - 27th July']
      },
      {
        month: 'August',
        ranges: ['1st Aug - 9th Aug', '15th Aug - 23rd Aug', '29th Aug - 6th Sept']
      },
      {
        month: 'September',
        ranges: ['12th Sept - 20th Sept ( Ganesh Chaturthi Holiday )', '26th Sept - 4th Oct']
      }
    ],
    dates: [
      { startDate: '2026-05-16', endDate: '2026-05-24', spots: 10 },
      { startDate: '2026-05-23', endDate: '2026-05-31', spots: 10 },
      { startDate: '2026-06-06', endDate: '2026-06-14', spots: 10 },
      { startDate: '2026-06-20', endDate: '2026-06-28', spots: 10 },
      { startDate: '2026-07-04', endDate: '2026-07-12', spots: 10 },
      { startDate: '2026-07-18', endDate: '2026-07-26', spots: 10 },
      { startDate: '2026-08-01', endDate: '2026-08-09', spots: 10 },
      { startDate: '2026-08-15', endDate: '2026-08-23', spots: 10 },
      { startDate: '2026-08-29', endDate: '2026-09-06', spots: 10 },
      { startDate: '2026-09-12', endDate: '2026-09-20', spots: 10 },
      { startDate: '2026-09-26', endDate: '2026-10-04', spots: 10 }
    ],
    costingDetails: [
      { label: 'Tempo Traveller (Double Sharing)', value: '₹29,499' },
      { label: 'Tempo Traveller (Triple Sharing)', value: '₹26,499' },
      { label: 'Dual Bike (Double Sharing)', value: '₹30,499' },
      { label: 'Dual Bike (Triple Sharing)', value: '₹28,499' },
      { label: 'Solo Bike (Double Sharing)', value: '₹44,499' },
      { label: 'Solo Bike (Triple Sharing)', value: '₹41,499' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Authentic government ID card.',
      'Comfortable warm clothing including woolen socks, cap, fleece jacket, warmers, down jacket, and toiletries.',
      'Sunscreen & lip balm with good UV protection sunglasses.',
      'Personal medicines (if any) and altitude sickness medicines.',
      'Power banks (no electricity at Pangong Tso).',
      'Post-paid phone numbers only; most areas are no network zones.'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'Rucksack or day pack',
          '3-litre water bladder or water bottle',
          'Sun cap and woolen cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Gears',
        items: [
          'Helmet',
          'Riding gloves',
          'Riding jacket',
          'Knee pads'
        ]
      },
      {
        title: 'Clothes',
        items: [
          '1 cotton long sleeve',
          '2 short sleeve T-shirts',
          '1 fleece jacket',
          '1 heavy jacket or down jacket',
          '4 sets of undergarments',
          '2 pairs of socks',
          'Small towel',
          'Rain jacket or poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Above-the-ankle waterproof breathable hiking boots',
          'Flip flops or sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'One strip of Diamox',
          'Glucose powder',
          'Medicines for headache, diarrhoea, motion and altitude sickness',
          'Dettol, bandages, cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste and toothbrush',
          'Paper soap or sanitizer',
          'Sunscreen SPF40+',
          'Lip balm',
          'Cold cream',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: 'NOTE: INR 5,000/- needs to be submitted as security for the bike before the start of the trip. Any damage to the bike, except engine damage, has to be borne directly by the client.'
  },
  {
    id: '31',
    title: '7 Days Exclusive Thailand Full Moon Party Group Tour',
    slug: '7-days-exclusive-thailand-full-moon-party-group-tour',
    image: '/images/thailand-full-moon-party.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Experience the ultimate tropical adventure with our 7 Days Exclusive Thailand Full Moon Party Group Tour. This journey takes you through Krabi's stunning limestone cliffs, the world-famous Full Moon Party in Koh Phangan, the vibrant fire shows on Koh Samui's beaches, and the beautiful Phi Phi Islands in Phuket. Enjoy high-speed boat rides, snorkeling in crystal-clear waters, and dance under the moonlit sky with travelers from all over the world. This is the perfect blend of natural beauty, tropical island hopping, and legendary nightlife.`,
    duration: 7,
    nights: 6,
    price: 45999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    highlights: [
      'Krabi',
      '4 Island',
      'Koh Samui',
      'Koh Phangan',
      'Phuket',
      'Phi Phi Island'
    ],
    overviewPoints: [
      'Route: Krabi → Koh Samui → Koh Phangan → Phuket',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Phuket (Transfer to Krabi).',
      'Trip End: Phuket.',
      'Major Highlights: Krabi 4 Island Tour, Koh Phangan Full Moon Party, Koh Samui Beach Fire Show, Phi Phi Island Speedboat Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Phuket | Transfer to Krabi & Leisure',
        description: [
          'Arrive at Phuket International Airport (HKT) and complete immigration formalities.',
          'Meet our representative and board your scenic transfer to Krabi.',
          'Check in to your hotel in Krabi and freshen up after your flight.',
          'Spend the evening at leisure relaxing at Ao Nang Beach or exploring local night markets.',
          'Overnight stay in Krabi.'
        ]
      },
      {
        day: 2,
        title: 'Krabi 4 Islands Tour by Longtail Boat with Beach Lunch',
        description: [
          'Enjoy breakfast at the hotel and transfer to the pier for your island hopping adventure.',
          'Board a traditional longtail boat to explore Phra Nang Cave Beach, Tup Island, Poda Island, and Chicken Island.',
          'Swim and snorkel in crystal-clear waters, witness sandbars during low tide, and admire limestone cliffs.',
          'Relish a delicious local lunch on the beach at Poda Island.',
          'Return to the mainland in the late afternoon and enjoy evening cafe hopping.',
          'Overnight stay in Krabi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Krabi to Koh Samui | World-Famous Koh Phangan Full Moon Party',
        description: [
          'Have breakfast, check out from Krabi, and transfer by coach and ferry to tropical Koh Samui.',
          'Check in to your hotel in Koh Samui, freshen up, and get ready for the party of a lifetime.',
          'Board your evening ferry transfer to Haad Rin Beach on Koh Phangan.',
          'Dance the night away under the full moon with world-class DJs, neon body paint, and beachside music.',
          'Enjoy the legendary Full Moon Party till dawn.',
          'Overnight Full Moon Party experience at Koh Phangan.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Koh Phangan to Koh Samui | Beach Fire Show & Nightlife',
        description: [
          'Board your return morning ferry back to Koh Samui and transfer to your hotel.',
          'Relish a hearty breakfast and rest after the high-energy party night.',
          'Spend a leisurely afternoon lounging by the pool or enjoying a traditional Thai massage.',
          'In the evening, head to the beach club to witness an electrifying Thai Beach Fire Show.',
          'Sip tropical cocktails and enjoy Samui’s vibrant seaside nightlife.',
          'Overnight stay in Koh Samui.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Koh Samui to Phuket via Donsak Pier',
        description: [
          'Enjoy breakfast, check out from your hotel, and board the ferry to Donsak Pier on the mainland.',
          'Board your comfortable transfer and drive across scenic landscapes to Phuket (4–5 hrs).',
          'Arrive in Phuket, check in to your hotel, and unwind.',
          'Spend the evening exploring Patong Beach, Bangla Road nightlife, or local seafood stalls.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Full-Day Phi Phi Islands Speedboat Tour with Buffet Lunch',
        description: [
          'Wake up early, enjoy breakfast, and transfer to the marina.',
          'Board your high-speed boat to the world-famous Phi Phi Islands archipelago.',
          'Cruise past iconic Maya Bay, Loh Samah Bay, Viking Cave, and Monkey Beach.',
          'Savor a scrumptious buffet lunch at a beachfront restaurant on Phi Phi Don.',
          'Snorkel among vibrant coral reefs and exotic marine life at Koh Khai Nok.',
          'Return to Phuket by evening for your farewell night.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 7,
        title: 'Phuket Airport Transfer | Departure',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your transfer to Phuket International Airport (HKT) for your return flight.',
          'Conclude your epic Thailand Full Moon Party vacation with unforgettable memories.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 nights’ accommodation with breakfast.',
      'All transportation by A/c Vehicles on a shared basis.',
      "Krabi's Four Island tour with Long Tail Boat and local lunch.",
      'Overnight Full-Moon Party at Koh Phangan.',
      'Fire show on the beach.',
      'Full Day Phi Phi Island Tour from Speed Boat with Local Lunch.',
      '24*7 on-call travel assistance.',
      'Airport pick-up and drop transfers.',
      'Services of the tour manager.'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions.',
      'Security deposit at the hotel.',
      'Round trip flight is not included.',
      'National park fees of 4 Island Tour and Phi Phi Island are not included in the package. Customers will have to pay THB 400 per person on the spot.'
    ],
    stays: [
      'Krabi: Deluxe Room on sharing basis / Similar',
      'Koh Samui: Deluxe Room on sharing basis / Similar',
      'Phuket: Deluxe Room on sharing basis / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['29th July - 4th Aug']
      },
      {
        month: 'August',
        ranges: ['26th Aug - 1st Sept']
      },
      {
        month: 'September',
        ranges: ['24th Sept - 30th Sept']
      },
      {
        month: 'October',
        ranges: ['25th Oct - 31st Oct']
      },
      {
        month: 'November',
        ranges: ['22nd Nov - 28th Nov']
      }
    ],
    dates: [
      { startDate: '2026-07-29', endDate: '2026-08-04', spots: 12 },
      { startDate: '2026-08-26', endDate: '2026-09-01', spots: 12 },
      { startDate: '2026-09-24', endDate: '2026-09-30', spots: 12 },
      { startDate: '2026-10-25', endDate: '2026-10-31', spots: 12 },
      { startDate: '2026-11-22', endDate: '2026-11-28', spots: 12 }
    ],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹45,999' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India.',
      'Sunscreen & lip balm, Good U/V protection sunglasses.',
      'Personal Medicines (if any).'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'A sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40, lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '32',
    title: 'Exclusive 7 Nights 8 Days Thailand Honeymoon Package – A Perfect Romantic Getaway',
    slug: 'exclusive-7-nights-8-days-thailand-honeymoon-package',
    image: '/images/thailand-honeymoon.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on a perfect romantic getaway with our Wanderphilia Exclusive 7 Nights 8 Days Thailand Honeymoon Package. Discover the serene beauty of Krabi's limestone cliffs, watch a dazzling cabaret show in Phuket, explore the pristine Phi Phi Islands by speedboat, and enjoy a romantic Chao Phraya River dinner cruise under Bangkok's night sky. Designed for couples seeking both adventure and relaxation, this honeymoon tour combines breathtaking scenic beauty with premium tropical stays, ensuring romantic memories you will cherish forever.`,
    duration: 8,
    nights: 7,
    price: 45999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 2,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Krabi',
      '4 Island',
      'Phuket',
      'Phi Phi Island',
      'Bangkok Evening Dinner Cruise',
      'Bangkok City & Temple Tour'
    ],
    overviewPoints: [
      'Route: Krabi → Phuket → Bangkok',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Phuket.',
      'Trip End: Bangkok.',
      'Major Highlights: Krabi 4 Island Speedboat Tour, Phuket City Tour, Siam Cabaret Show, Chao Phraya Dinner Cruise, Bangkok Temple Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Phuket | Transfer to Krabi & Leisure',
        description: [
          'Arrive at Phuket International Airport (HKT) and meet your representative.',
          'Enjoy a scenic 3-hour private transfer to Krabi along tropical coastlines.',
          'Check in to your romantic resort in Krabi and freshen up.',
          'Spend a leisurely evening strolling along Ao Nang beach and enjoying sunset cocktails.',
          'Overnight stay in Krabi.'
        ]
      },
      {
        day: 2,
        title: 'Krabi 4 Islands Speedboat Tour with Beachside Lunch',
        description: [
          'Savor breakfast at your resort before heading to the pier.',
          'Board a speedboat to explore Phra Nang Cave Beach, Tup Island, Chicken Island, and Poda Island.',
          'Swim and snorkel in emerald waters and walk along the scenic sandbar during low tide.',
          'Enjoy a romantic lunch on the white sandy beaches of Poda Island.',
          'Return to your resort by late afternoon to relax.',
          'Overnight stay in Krabi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Krabi to Phuket | Siam Niramit / Cabaret Show',
        description: [
          'Enjoy breakfast, check out from Krabi, and take your scenic private transfer to Phuket.',
          'Arrive in Phuket and check in to your deluxe honeymoon resort.',
          'Spend the afternoon relaxing by the pool or enjoying couples’ spa treatments.',
          'In the evening, watch the dazzling Siam Cabaret Show featuring stunning costumes and stage performances.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Phi Phi Islands Speedboat Excursion with Buffet Lunch',
        description: [
          'Wake up early and enjoy breakfast before transferring to the marina.',
          'Cruise on a high-speed boat to the stunning Phi Phi Islands.',
          'Visit world-famous Maya Bay, Viking Cave, and pristine Monkey Beach.',
          'Relish a delicious buffet lunch at a beachfront restaurant on Phi Phi Don.',
          'Enjoy snorkeling among colorful reefs and turquoise waters at Khai Island.',
          'Return to Phuket in the evening for dinner at your leisure.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 5,
        title: 'Phuket City & Cultural Sightseeing Tour',
        description: [
          'Have breakfast at the resort and set out for a guided Phuket city tour.',
          'Admire sweeping coastal panoramas from Karon Viewpoint and Promthep Cape.',
          'Visit the revered Wat Chalong Temple and marvel at the 45-meter Big Buddha statue.',
          'Walk through Old Phuket Town admiring Sino-Portuguese heritage architecture.',
          'Spend a romantic evening at leisure watching the sunset over Patong Beach.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Flight to Bangkok | Luxury Chao Phraya River Dinner Cruise',
        description: [
          'Enjoy breakfast, check out from Phuket, and transfer to Phuket Airport for your flight to Bangkok.',
          'Arrive at Bangkok Airport, meet our representative, and transfer to your luxury hotel.',
          'Check in and freshen up before your evening romantic experience.',
          'Board a luxury cruise on the Chao Phraya River for an exquisite buffet dinner under the illuminated Bangkok skyline.',
          'Enjoy live music, traditional Thai dance, and iconic views of Wat Arun lit up at night.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 7,
        title: 'Bangkok City & Iconic Temple Tour',
        description: [
          'Relish breakfast and embark on a guided Bangkok city and heritage tour.',
          'Visit the Temple of the Golden Buddha (Wat Traimit) and the Temple of the Reclining Buddha (Wat Pho).',
          'Stop at the Gems Gallery for authentic Thai gemstones and jewelry.',
          'Spend the afternoon and evening shopping at ICONSIAM or exploring vibrant night markets.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Bangkok Departure | Farewell Thailand',
        description: [
          'Savor breakfast at the hotel and complete check-out formalities.',
          'Board your private transfer to Bangkok Airport (BKK/DMK) for your flight home.',
          'Conclude your romantic Thailand honeymoon with unforgettable memories.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '02 Nights Krabi accommodation',
      '03 Nights Phuket accommodation',
      '02 Nights Bangkok accommodation',
      'Krabi 4 Island Tour with Lunch',
      'Siam Cabaret Show Phuket',
      'Phi Phi island tour with lunch',
      'Phuket city tour',
      'Cruise Dinner at Chao Phraya River',
      'Bangkok City and Temple Tour',
      'Transfer: Airport - Krabi - Phuket - Airport',
      'Transfer: Bangkok Airport to Hotel - Airport'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions.',
      'Security deposit at the hotel.',
      'Round trip flight is not included.',
      'National park fees of 4 Island Tour and Phi Phi Island are not included in the package. Customers will have to pay THB 400 per person on the spot.'
    ],
    stays: [
      'Krabi: Deluxe Room / Similar',
      'Phuket: Deluxe Room / Similar',
      'Bangkok: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹45,999' }
    ],
    paymentPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    cancellationPolicy: [
      'At booking: 25% booking advance is non-refundable.',
      'Within 45 days: Minimum 50% deduction.',
      'Within 30 days: Minimum 75% deduction.',
      '20 days or less: 100% forfeited.'
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India.',
      'Sunscreen & lip balm, Good U/V protection sunglasses.',
      'Personal Medicines (if any).'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'A sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40, lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '33',
    title: 'Wanderphilia Exclusive 5 Nights 6 Days Krabi Phuket Thailand Romantic Escape',
    slug: 'wanderphilia-exclusive-5-nights-6-days-krabi-phuket-thailand-romantic-escape',
    image: '/images/thailand-romantic-escape.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on an unforgettable romantic escape to Thailand with our Wanderphilia Exclusive 5 Nights 6 Days Krabi Phuket package. Discover Krabi's stunning limestone cliffs, explore the pristine Phi Phi Islands by speedboat, watch a dazzling cabaret show, and experience the cultural charm of Phuket. Perfectly curated for couples seeking romance, adventure, and relaxation, this package includes luxury transfers, premium accommodation, guided island tours, and wonderful romantic memories to cherish for a lifetime.`,
    duration: 6,
    nights: 5,
    price: 35999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 2,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Krabi',
      '4 Island',
      'Phuket',
      'Phi Phi Island',
      'Phuket City Tour'
    ],
    overviewPoints: [
      'Route: Krabi → Phuket',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Phuket.',
      'Trip End: Phuket.',
      'Major Highlights: Krabi 4 Island Speedboat Tour, Siam Cabaret Show, Phi Phi Island Tour, Phuket City Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Phuket | Transfer to Krabi & Leisure',
        description: [
          'Arrive at Phuket International Airport (HKT) and meet our representative.',
          'Board your scenic private transfer to Krabi (approx. 3 hrs).',
          'Check in to your romantic resort in Krabi and freshen up.',
          'Spend a relaxed evening walking along Ao Nang beach and taking in the tropical sea breeze.',
          'Overnight stay in Krabi.'
        ]
      },
      {
        day: 2,
        title: 'Krabi 4 Islands Speedboat Tour with Beachside Lunch',
        description: [
          'Enjoy breakfast at your resort before heading to the pier.',
          'Board a speedboat to explore Phra Nang Cave Beach, Tup Island, Chicken Island, and Poda Island.',
          'Swim, snorkel in turquoise waters, and walk along the scenic sandbar during low tide.',
          'Savor a delicious picnic lunch on the sandy shores of Poda Island.',
          'Return to your resort by late afternoon to relax.',
          'Overnight stay in Krabi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Krabi to Phuket | Siam Cabaret Show',
        description: [
          'Savor breakfast, check out from Krabi, and take your private transfer to Phuket.',
          'Arrive in Phuket, check in to your deluxe hotel, and relax.',
          'In the evening, watch the dazzling Siam Cabaret Show with spectacular choreography, music, and vibrant costumes.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Phi Phi Islands Speedboat Excursion with Buffet Lunch',
        description: [
          'Wake up early and enjoy breakfast before transferring to the marina.',
          'Board your speedboat to explore the world-famous Phi Phi Islands.',
          'Cruise past iconic Maya Bay, Viking Cave, and pristine Monkey Beach.',
          'Enjoy a buffet lunch at a beachfront restaurant on Phi Phi Don.',
          'Snorkel among colorful coral reefs and marine life at Khai Island.',
          'Return to Phuket in the evening for leisure.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 5,
        title: 'Phuket City & Cultural Sightseeing Tour',
        description: [
          'Have breakfast at the hotel and embark on a guided Phuket city tour.',
          'Admire coastal panoramas from Karon Viewpoint and Promthep Cape.',
          'Visit the historic Wat Chalong Temple and the monumental Big Buddha statue.',
          'Explore the charming heritage shophouses of Old Phuket Town.',
          'Spend your final romantic evening at leisure exploring Patong night markets.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Phuket Airport Transfer | Departure',
        description: [
          'Savor breakfast at the hotel and complete check-out formalities.',
          'Board your private transfer to Phuket International Airport (HKT) for your onward flight.',
          'Conclude your romantic Krabi & Phuket escape with beautiful memories.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '02 Nights Krabi accommodation',
      '03 Nights Phuket accommodation',
      'Krabi 4 Island Tour with Lunch',
      'Siam Cabaret Show Phuket',
      'Phi Phi island tour with lunch',
      'Phuket city tour',
      'Transfer: Airport -Krabi - Phuket - Airport'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions',
      'Security deposit at the hotel.',
      'Round trip flight is not included.',
      'National park fees of 4 Island Tour and Phi Phi Island are not included in the package. Customers will have to pay THB 400 per person on the spot.'
    ],
    stays: [
      'Krabi: Deluxe Room / Similar',
      'Phuket: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹35,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '34',
    title: 'Wanderphilia Exclusive 5 Nights 6 Days Thailand Phuket Bangkok Couple Leisure Getaway',
    slug: 'wanderphilia-exclusive-5-nights-6-days-thailand-phuket-bangkok-couple-leisure-getaway',
    image: '/images/thailand-couple-leisure.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on a perfect couple's getaway to Thailand with our Wanderphilia Exclusive 5 Nights 6 Days Phuket Bangkok Leisure Package. Experience a dazzling cabaret show in Phuket, explore the breathtaking Phi Phi Islands by speedboat, enjoy a romantic evening dinner cruise down the Chao Phraya River, and embark on a guided city and temple tour of Bangkok. This package is ideal for couples seeking a blend of tropical relaxation and cultural wonders.`,
    duration: 6,
    nights: 5,
    price: 35999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 2,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Phuket',
      'Phi Phi Island',
      'Bangkok Evening Dinner Cruise',
      'Bangkok City & Temple Tour'
    ],
    overviewPoints: [
      'Route: Phuket → Bangkok',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Phuket.',
      'Trip End: Bangkok.',
      'Major Highlights: Simon Cabaret Show, Phi Phi Island Tour, Chao Phraya Dinner Cruise, Bangkok City & Temple Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Phuket. Cabaret Show in the evening.',
        description: [
          'Arrive at Phuket International Airport, complete immigration, and meet our local tour representative.',
          'Board your private transfer and drive through scenic coastal roads to your Phuket hotel.',
          'Check in to your hotel and unwind after your journey.',
          'In the evening, attend the world-renowned Simon Cabaret Show featuring glamorous musical acts and stunning sets.',
          'Overnight stay in Phuket.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Phi Phi Island Tour.',
        description: [
          'Enjoy a delightful tropical breakfast at the hotel before morning pickup.',
          'Transfer to the pier and board a high-speed speedboat towards the world-famous Phi Phi Islands.',
          'Cruise across azure waters and visit iconic Maya Bay, surrounded by soaring limestone cliffs.',
          'Discover hidden sea caves and take romantic beachside strolls along soft white sands of Monkey Beach.',
          'Relish a delicious buffet lunch on the island and enjoy swimming and snorkeling in turquoise waters.',
          'Board your speedboat back to the mainland pier and transfer to your hotel.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Phuket City Tour. Evening at Leisure.',
        description: [
          'Savor breakfast at the hotel and set out on a comprehensive guided Phuket city tour.',
          'Drive up to Karon Viewpoint to take in panoramic vistas of Kata Noi, Kata, and Karon beaches.',
          'Visit the revered Wat Chalong Temple and marvel at the colossal 45-meter Big Buddha statue.',
          'Spend the evening at leisure exploring Patong nightlife, vibrant street markets, or relaxing on the beach.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Phuket to Bangkok. Evening Dinner Cruise.',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Transfer to Phuket Airport and board your scheduled domestic flight to Bangkok.',
          'Arrive in Bangkok, meet your representative, and transfer to your hotel for check-in.',
          'In the evening, embark on a luxury Chao Phraya River Dinner Cruise featuring live entertainment.',
          'Savor a lavish international buffet dinner while admiring Bangkok’s illuminated riverfront palaces and temples.',
          'Transfer back to your hotel after the cruise.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Bangkok City Tour and Temple Tour.',
        description: [
          'Wake up to breakfast at the hotel and depart for a guided Bangkok city & temple tour.',
          'Visit Wat Traimit (Temple of the Golden Buddha) and Wat Phra Kaew (Temple of the Emerald Buddha).',
          'Explore the world-famous Gems Gallery to witness artisanal Thai jewelry craftsmanship.',
          'Spend the evening exploring vibrant night bazaars, street food stalls, or luxury shopping malls at leisure.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Departure. Take back a lot of romantic memories.',
        description: [
          'Enjoy breakfast at the hotel and pack your bags for departure.',
          'Complete check-out formalities and board your transfer to Suvarnabhumi / Don Mueang International Airport.',
          'Board your flight back home carrying cherished memories of your romantic Thailand getaway.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '03 Nights Phuket accommodation',
      '02 Nights Bangkok accommodation',
      'Siam Cabaret Show Phuket',
      'Phi Phi island tour with lunch',
      'Phuket city tour',
      'Cruise Dinner at Chopraya River',
      'Bangkok City and Temple Tour',
      'Transfer: Airport -Krabi - Phuket - Airport',
      'Transfer: Bangkok Airport to Hotel - Airport'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions',
      'Security deposit at the hotel.',
      'Round trip flight is not included.',
      'National park fees of 4 Island Tour and Phi Phi Island are not included in the package. Customers will have to pay THB 400 per person on the spot.'
    ],
    stays: [
      'Phuket: Deluxe Room / Similar',
      'Bangkok: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹35,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '35',
    title: 'Wanderphilia Exclusive 8 Nights 9 Days Whole Of Thailand Bangkok Pattaya Phuket Perfect Couple Trip',
    slug: 'wanderphilia-exclusive-8-nights-9-days-whole-of-thailand-bangkok-pattaya-phuket-perfect-couple-trip',
    image: '/images/thailand-whole-couple.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on the ultimate romantic getaway with our Wanderphilia Exclusive 8 Nights 9 Days Whole of Thailand Honeymoon Package. This comprehensive couple's tour takes you through the beautiful sights of Pattaya, the bustling capital of Bangkok, and the tropical paradise of Phuket. Enjoy the stunning Alcazar Show, speed boat transfers to Coral Island, botanical gardens in Nong Nooch Village, a full day at Safari World, a scenic dinner cruise on Chao Phraya River, wat and temple tours, a Simon Cabaret show, and exploring Phi Phi Islands. Perfect for couples desiring the complete Thailand experience.`,
    duration: 9,
    nights: 8,
    price: 55999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 2,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Pattaya',
      'Alcazar Show',
      'Coral Island',
      'Nong Nooch Village',
      'Full Day Bangkok Safari with Marine Park',
      'Bangkok Evening Dinner Cruise',
      'Bangkok City & Temple Tour',
      'Phuket',
      'Siam Niramit Show',
      'Phi Phi Island'
    ],
    overviewPoints: [
      'Route: Pattaya → Bangkok → Phuket',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Bangkok.',
      'Trip End: Phuket.',
      'Major Highlights: Alcazar Show, Coral Island speedboat tour, Nong Nooch Village, Safari World & Marine Park, Chao Phraya Dinner Cruise, Bangkok Temple Tour, Simon Cabaret Show, Phi Phi Island Speedboat Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Bangkok. Transfer to Pattaya and Evening Alcazar Show.',
        description: [
          'Arrive at Bangkok International Airport, complete customs formalities, and meet our tour representative.',
          'Board your comfortable transfer for a scenic 2-hour drive along the eastern seaboard to Pattaya.',
          'Check in to your Pattaya hotel and relax after your journey.',
          'In the evening, head out for the world-famous Alcazar Cabaret Show featuring 17 grand cultural acts, dazzling costumes, and state-of-the-art light and sound.',
          'Return to your hotel after the spectacular performance.',
          'Overnight stay in Pattaya.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Coral Island Tour. Spend the Evening at Pattaya Night Street.',
        description: [
          'Enjoy an energizing breakfast at the hotel before morning pickup.',
          'Transfer to Pattaya beach pier and board a high-speed speedboat to Coral Island (Koh Larn).',
          'Arrive at Tawaen Beach, sink your feet into powdery white sand, and enjoy swimming in crystal-clear waters.',
          'Optionally participate in thrilling watersports like parasailing, jet skiing, banana boat rides, or sea walking.',
          'Savor a delicious Indian lunch before cruising back to the Pattaya mainland.',
          'Spend your evening exploring Pattaya Walking Street with its energetic night markets, live music, and dining hubs.',
          'Overnight stay in Pattaya.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Nong Nooch Village Tour.',
        description: [
          'Relish breakfast at your hotel and board your transfer to Nong Nooch Tropical Botanical Garden.',
          'Explore landscaped themed gardens including the French Garden, Stonehenge Garden, and Dinosaur Valley.',
          'Watch captivating Thai cultural dance performances, martial arts demonstrations, and the famous elephant show.',
          'Enjoy a leisurely paddle boat ride on the lake or stroll through the colorful orchid nursery.',
          'Return to your hotel in Pattaya for an evening at leisure.',
          'Overnight stay in Pattaya.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Pattaya to Bangkok. City Tour and Evening Dinner Cruise.',
        description: [
          'Have breakfast at the hotel, check out, and board your transfer to Bangkok.',
          'Upon arrival, embark on a guided temple tour visiting Wat Traimit (Golden Buddha) and Wat Pho (Reclining Buddha).',
          'Visit the renowned Gems Gallery to witness Thai gemstone artistry.',
          'Check in to your Bangkok hotel and relax.',
          'In the evening, board a luxury Chao Phraya River Dinner Cruise featuring live entertainment and an international buffet.',
          'Admire illuminated Bangkok landmarks like Wat Arun and the Grand Palace from the open-air deck.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Full Day at the Safari World and Marine Park.',
        description: [
          'Enjoy breakfast at the hotel and set off for an action-packed day at Safari World and Marine Park.',
          'Drive through the open-air Safari Park to spot lions, zebras, giraffes, and rhinos roaming freely.',
          'Proceed to the Marine Park to witness exciting live shows including Dolphin Shows, Sea Lion shows, and the Hollywood Stunt Show.',
          'Relish a delicious buffet lunch served within the park complex.',
          'Visit the bird aviary and feed giraffes at the elevated feeding terrace.',
          'Return to your Bangkok hotel in the late afternoon for evening leisure.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'Bangkok to Phuket. Cabaret Show in the evening.',
        description: [
          'Have breakfast at the hotel, check out, and transfer to the airport for your flight to Phuket.',
          'Arrive at Phuket International Airport, meet your representative, and transfer to your Phuket hotel.',
          'Complete check-in formalities and spend the afternoon unwinding.',
          'In the evening, attend the dazzling Simon Cabaret Show, Phuket’s premier transvestite theatrical performance.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Phi Phi Island Tour.',
        description: [
          'Enjoy breakfast at the hotel and transfer to the pier for your Phi Phi Islands speedboat excursion.',
          'Glide across the turquoise Andaman Sea towards Maya Bay, Loh Samah Bay, and Viking Cave.',
          'Visit Monkey Beach to spot playful wild macaques on the shore.',
          'Swim, snorkel among vibrant coral reefs, and savor a buffet lunch at Phi Phi Don.',
          'Return by speedboat to Phuket and transfer back to your hotel.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 8,
        title: 'Phuket City Tour. Evening at Leisure.',
        description: [
          'Savor breakfast at the hotel and set out on a guided sightseeing tour across Phuket.',
          'Take in sweeping panoramic views from Karon Viewpoint and visit the iconic 45m-tall Big Buddha.',
          'Explore the sacred Wat Chalong Temple and marvel at Sino-Portuguese heritage architecture in Old Phuket Town.',
          'Spend the evening relaxing on Patong Beach or exploring Bangla Road and night markets.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Departure. Take back a lot of romantic memories.',
        description: [
          'Enjoy your final breakfast at the hotel and pack your luggage.',
          'Complete check-out and board your scheduled transfer to Phuket International Airport.',
          'Board your flight back home filled with unforgettable memories of your comprehensive Thailand journey.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '03 Nights Pattaya accommodation',
      '02 Nights Bangkok accommodation',
      '03 Nights Phuket accommodation',
      'Alcazar shows',
      'Coral Island with lunch',
      'Nong Nooch Village tour',
      'Bangkok City and Temple (Golden Buddha & Reclining Buddha) tour',
      'Dinner Cruise Chao River',
      'Safari world with Marine Park tour with lunch',
      'Simon Cabaret Show Phuket',
      'Phi Phi island tour with lunch',
      'Phuket city tour',
      'Transfer: Airport - Pattaya - Bangkok - Airport - Phuket - Airport PVT'
    ],
    notIncluded: [
      'Airfare, advised separately',
      'Any Expenses of a personal nature',
      'Any meals not explicitly mentioned in the itinerary',
      'GST & TCS as applicable extra',
      'National Park Fee'
    ],
    stays: [
      'Pattaya: Deluxe Room / Similar',
      'Bangkok: Deluxe Room / Similar',
      'Phuket: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹55,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '36',
    title: 'Wanderphilia Exclusive 6 Nights 7 Days Thailand Bangkok Pattaya Perfect Family Getaway',
    slug: 'wanderphilia-exclusive-6-nights-7-days-thailand-bangkok-pattaya-perfect-family-getaway',
    image: '/images/thailand-family-getaway.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on the perfect family getaway to Thailand with our Wanderphilia Exclusive 6 Nights 7 Days Bangkok Pattaya Package. Create lifelong family memories as you enjoy Pattaya's famous Alcazar Show, explore Coral Island by speedboat, wander Nong Nooch Village botanical gardens, spend full days at Safari World & Marine Park and Dream World theme park, experience a scenic dinner cruise on Chao Phraya River, and enjoy a guided wat and temple tour of Bangkok.`,
    duration: 7,
    nights: 6,
    price: 30999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 4,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Pattaya',
      'Alcazar Show',
      'Coral Island Tour',
      'Nong Nooch Village',
      'Full Day Bangkok Safari with Marine Park',
      'Full Day Dream World',
      'Bangkok Evening Dinner Cruise',
      'Bangkok City & Temple Tour'
    ],
    overviewPoints: [
      'Route: Pattaya → Bangkok',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Bangkok.',
      'Trip End: Bangkok.',
      'Major Highlights: Alcazar Show, Coral Island speedboat tour, Nong Nooch Village, Safari World & Marine Park, Dream World Amusement Park, Chao Phraya Dinner Cruise, Bangkok Temple Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Bangkok. Transfer to Pattaya and Evening Alcazar Show.',
        description: [
          'Arrive at Bangkok Airport, complete immigration formalities, and meet our representative.',
          'Board your private transfer and drive 2 hours through scenic coastal highways to Pattaya.',
          'Check in to your Pattaya hotel and unwind after your journey.',
          'In the evening, attend the world-famous Alcazar Cabaret Show with 17 spectacular cultural acts, dazzling stage designs, and grand costumes.',
          'Overnight stay in Pattaya.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Coral Island Tour. Spend the Evening at Pattaya Night Street.',
        description: [
          'Enjoy an early breakfast at the hotel before morning pickup.',
          'Transfer to Pattaya beach pier and board a speedboat to Coral Island (Koh Larn).',
          'Arrive at Tawaen Beach to relax on white sands or swim in clear turquoise waters.',
          'Optionally participate in exciting watersports like parasailing, sea walking, or banana boat rides.',
          'Savor a delicious Indian lunch on the island before returning by speedboat to the mainland.',
          'Spend the evening exploring Pattaya’s vibrant walking street, beach promenade, and night markets.',
          'Overnight stay in Pattaya.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Nong Nooch Village Tour.',
        description: [
          'Relish a hearty breakfast at your hotel and board transfers to Nong Nooch Tropical Botanical Garden.',
          'Explore world-class landscaped gardens including the French Garden, Stonehenge Garden, and Dinosaur Valley.',
          'Watch captivating Thai cultural dance performances, traditional martial arts, and the famous elephant talent show.',
          'Enjoy paddle boating on the scenic lake or stroll through colorful orchid and bonsai exhibits.',
          'Return to Pattaya in the late afternoon with the evening free at leisure.',
          'Overnight stay in Pattaya.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Pattaya to Bangkok. City Tour and Evening Dinner Cruise.',
        description: [
          'Have breakfast at the hotel, check out, and board your comfortable transfer to Bangkok.',
          'Upon arrival in Bangkok, embark on a guided temple tour visiting Wat Traimit (Golden Buddha) and Wat Pho (Reclining Buddha).',
          'Visit the renowned Gems Gallery to browse exquisite handcrafted jewelry.',
          'Check in to your Bangkok hotel and relax.',
          'In the evening, board a luxury Chao Phraya River Dinner Cruise featuring live entertainment and an international buffet.',
          'Admire illuminated Bangkok landmarks along the riverfront under the night sky.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 5,
        title: 'Full Day at the Safari World and Marine Park.',
        description: [
          'Enjoy breakfast at the hotel and set off for an exciting family day at Safari World and Marine Park.',
          'Drive through the open Safari Park and witness lions, tigers, zebras, and giraffes in open habitats.',
          'Explore Marine Park to watch thrilling live shows including Dolphin Shows, Sea Lion spectacles, and the Hollywood Stunt Show.',
          'Relish a delicious buffet lunch inside the park complex.',
          'Hand-feed giraffes at the elevated feeding platform and explore the tropical aviary.',
          'Return to your Bangkok hotel in the evening.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'Full-Day Tour of Dream World.',
        description: [
          'Have breakfast at the hotel and transfer to Dream World Amusement Park for a thrilling day with family.',
          'Experience adrenaline-pumping rides including Sky Coaster, Speed Mouse, Grand Canyon, Super Splash, and Space Mountain.',
          'Meet beloved cartoon characters in fantasy zones and explore the magical Snow Town with sub-zero snow slides.',
          'Enjoy a delightful buffet lunch at the park restaurant.',
          'Cool off on family-friendly water attractions and canyon splashes before transferring back to the hotel.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 7,
        title: 'Departure. Take back a lot of romantic memories.',
        description: [
          'Enjoy breakfast at the hotel and pack your bags.',
          'Complete check-out formalities and board your scheduled transfer to Bangkok Airport.',
          'Depart for home carrying wonderful memories of your fun-filled Thailand family vacation.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '03 Nights Pattaya accommodation',
      '03 Nights Bangkok accommodation',
      'Alcazar shows',
      'Coral Island with lunch',
      'Nong Nooch Village tour',
      'Bangkok City and Temple (Golden Buddha & Reclining Buddha) tour',
      'Dinner Cruise Chao Phraya River',
      'Safari world with Marine Park tour with lunch',
      'Dream World with Lunch',
      'Transfer: Airport - Pattaya - Bangkok - Airport PVT'
    ],
    notIncluded: [
      'Airfare, advised separately',
      'Any Expenses of a personal nature',
      'Any meals not explicitly mentioned in the itinerary',
      'GST & TCS as applicable extra',
      'National Park Fee'
    ],
    stays: [
      'Pattaya: Deluxe Room / Similar',
      'Bangkok: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹30,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '37',
    title: 'Wanderphilia Exclusive 4 Nights 5 Days Thailand Exclusive Phuket Perfect Family Leisure Trip',
    slug: 'wanderphilia-exclusive-4-nights-5-days-thailand-exclusive-phuket-perfect-family-leisure-trip',
    image: '/images/thailand-phuket-family.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Experience the ultimate family vacation with our Wanderphilia Exclusive 4 Nights 5 Days Thailand Exclusive Phuket Family Leisure Trip. Take in spectacular views from the Big Buddha and Promthep Cape on a guided city tour, discover the breathtaking Phi Phi Islands by speedboat with a local lunch, and get up close with big cats at the Phuket Tiger Kingdom. Perfect for families looking for a mixture of adventure and tropical relaxation.`,
    duration: 5,
    nights: 4,
    price: 25999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 4,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Phuket',
      'City Tour with Big Buddha',
      'Promthep Cape Phuket',
      'Phi Phi Island Tour',
      'Visit Tiger Kingdom'
    ],
    overviewPoints: [
      'Route: Phuket',
      'Duration: 4 Nights / 5 Days.',
      'Trip Start: Phuket.',
      'Trip End: Phuket.',
      'Major Highlights: Big Buddha City Tour, Promthep Cape, Phi Phi Islands Speedboat Tour, Tiger Kingdom (Medium Tiger Zone).'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Phuket. Day at leisure.',
        description: [
          'Arrive at Phuket International Airport, complete customs and immigration, and meet our tour representative.',
          'Board your private transfer and drive to your hotel in Phuket.',
          'Check in to your hotel and unwind in the tropical setting.',
          'Spend the rest of the day at leisure exploring local cafes or relaxing by the beach.',
          'Overnight stay in Phuket.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Phuket City Tour. Evening at Leisure.',
        description: [
          'Enjoy a leisurely breakfast at your hotel before setting out on a guided Phuket city tour.',
          'Visit Karon Viewpoint for sweeping panoramic views over Kata Noi, Kata, and Karon beaches.',
          'Explore the sacred Wat Chalong Temple and marvel at the 45-meter-tall Big Buddha on Nakkerd Hill.',
          'Admire vibrant Sino-Portuguese heritage architecture and colorful murals in Old Phuket Town.',
          'Visit Promthep Cape, Phuket’s southernmost viewpoint, famous for stunning ocean scenery.',
          'Spend the evening relaxing at Patong or exploring night markets.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Phi Phi Island Tour with Local Lunch',
        description: [
          'Have breakfast at the hotel and transfer to the pier for your Phi Phi Islands speedboat excursion.',
          'Cruise through crystal-clear waters to Maya Bay, surrounded by towering limestone cliffs.',
          'Visit Viking Cave, Loh Samah Bay, and Monkey Beach to observe playful monkeys along the sand.',
          'Relish a delicious buffet lunch on Phi Phi Don Island.',
          'Swim and snorkel among colorful coral reefs and exotic marine life before returning by speedboat to the pier.',
          'Transfer back to your hotel for an evening at leisure.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 4,
        title: 'Visit Tiger Kingdom (Medium Tiger Zone). Evening at Leisure.',
        description: [
          'Savor breakfast at the hotel and depart for a thrilling visit to Tiger Kingdom Phuket.',
          'Enter the Medium Tiger Zone under professional handler guidance to observe, pet, and take memorable photos with majestic big cats.',
          'Learn about tiger conservation initiatives and captive care standards.',
          'Browse the on-site souvenir shop and relax at the garden cafe.',
          'Return to your hotel with the remainder of the day free for beach activities or shopping.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Departure. Take back a lot of happy memories.',
        description: [
          'Enjoy breakfast at the hotel and pack your luggage.',
          'Complete check-out formalities and board your scheduled transfer to Phuket International Airport.',
          'Depart for home carrying wonderful tropical memories of your Phuket family holiday.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '4 nights’ accommodation with breakfast.',
      'All transportation by A/c Vehicles on a shared basis.',
      'Phuket City tour with shared transfers.',
      'Full Day Phi Phi Island Tour with Lunch by Speed boat (Excluding National Park Fee)',
      'Half day Tiger Kingdom tour with shared Transfer (Medium Tiger)',
      '24*7 on-call travel assistance.',
      'Airport pick-up and drop transfers.'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions.',
      'Security deposit at the hotel',
      'Round trip flight'
    ],
    stays: [
      'Phuket: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹25,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '38',
    title: 'Wanderphilia Exclusive 5 Nights 6 Days Thailand Bangkok Pattaya Relaxed Family Trip',
    slug: 'wanderphilia-exclusive-5-nights-6-days-thailand-bangkok-pattaya-relaxed-family-trip',
    image: '/images/thailand-bangkok-pattaya-family.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on a relaxed family getaway to Thailand with our Wanderphilia Exclusive 5 Nights 6 Days Bangkok Pattaya Family Package. Perfect for families looking to create wonderful memories, this tour features Pattaya's famous Alcazar Show, a speedboat tour to Coral Island, a full day exploring Safari World and Marine Park, and a city and temple tour of Bangkok. Enjoy a blend of leisure, entertainment, and sightseeing designed to keep all family members engaged and relaxed.`,
    duration: 6,
    nights: 5,
    price: 30999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 4,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Pattaya',
      'Alcazar Show',
      'Coral Island Tour',
      'Full Day Bangkok Safari with Marine Park',
      'Bangkok City & Temple Tour'
    ],
    overviewPoints: [
      'Route: Pattaya → Bangkok',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Bangkok.',
      'Trip End: Bangkok.',
      'Major Highlights: Coral Island speedboat tour, Safari World & Marine Park, Bangkok City & Temple Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Bangkok. Transfer to Pattaya.',
        description: [
          'Arrive at Bangkok Airport, complete customs and immigration, and meet our tour representative.',
          'Board your private transfer and enjoy a scenic 2-hour drive to the vibrant coastal resort city of Pattaya.',
          'Check in to your Pattaya hotel and relax after your journey.',
          'Spend the evening at leisure exploring local cafes, Pattaya beach, or relaxing at the hotel.',
          'Overnight stay in Pattaya.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Coral Island Tour. Spend the Evening at Pattaya Night Street.',
        description: [
          'Enjoy breakfast at the hotel and transfer to Pattaya pier.',
          'Board a high-speed speedboat and cruise across turquoise waters to Coral Island (Koh Larn).',
          'Relax on the sandy shores of Tawaen Beach or swim in clear emerald waters.',
          'Optionally participate in thrilling watersports including parasailing, jet skiing, and sea walking.',
          'Savor a delicious Indian lunch before returning by speedboat to the mainland.',
          'Spend the evening exploring Pattaya’s bustling walking street and night bazaar.',
          'Overnight stay in Pattaya.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Day at leisure (Free Day to Explore the city)',
        description: [
          'Wake up to a leisurely breakfast at the hotel with the entire day free at your own pace.',
          'Optionally visit iconic landmarks like the Big Buddha Temple (Wat Phra Yai) or the Sanctuary of Truth.',
          'Relax by the hotel swimming pool or indulge in shopping at Central Festival Mall.',
          'In the evening, optionally attend the famous Alcazar Show or explore lively local eateries.',
          'Overnight stay in Pattaya.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Pattaya to Bangkok. En route Bangkok City Tour.',
        description: [
          'Have breakfast at the hotel, complete check-out, and board your transfer to Bangkok.',
          'Upon arrival, embark on a city tour visiting Wat Traimit (Golden Buddha) and Wat Pho (Reclining Buddha).',
          'Visit the World Gems Collection gallery to see handcrafted jewelry and gemstone exhibits.',
          'Check in to your Bangkok hotel and enjoy the rest of the day exploring the city at leisure.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Full Day at the Safari World and Marine Park.',
        description: [
          'Enjoy breakfast at the hotel and depart for a full-day adventure at Safari World & Marine Park.',
          'Take a safari drive through open landscapes to see zebras, giraffes, lions, and exotic African wildlife.',
          'Watch entertaining marine shows including the Dolphin Show, Sea Lion Show, and stunt performances.',
          'Relish a delicious buffet lunch served within the park.',
          'Visit the tropical bird aviary and feed giraffes from the raised observation terrace.',
          'Transfer back to your Bangkok hotel in the late afternoon.',
          'Overnight stay in Bangkok.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'Departure. Take back a lot of happy memories.',
        description: [
          'Enjoy breakfast at the hotel and pack your bags.',
          'Complete check-out formalities and board your transfer to Bangkok Airport.',
          'Board your flight back home with wonderful memories of your relaxed Thailand family holiday.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '03 Nights Pattaya accommodation',
      '02 Nights Bangkok accommodation',
      'Coral Island with lunch',
      'Bangkok City and Temple (Golden Buddha & Reclining Buddha) tour',
      'Safari world with Marine Park tour with lunch',
      'Transfer: Airport - Pattaya - Bangkok - Airport PVT'
    ],
    notIncluded: [
      'Airfare, advised separately',
      'Any Expenses of a personal nature',
      'Any meals not explicitly mentioned in the itinerary',
      'GST & TCS as applicable extra',
      'National Park Fee'
    ],
    stays: [
      'Pattaya: Deluxe Room / Similar',
      'Bangkok: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹30,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '39',
    title: 'Wanderphilia Exclusive 5 Nights 6 Days Krabi Phuket Thailand Romantic Escape',
    slug: 'wanderphilia-exclusive-6-nights-7-days-krabi-phuket-thailand-romantic-escape',
    image: '/images/thailand-krabi-phuket-romantic.png',
    destination: 'Thailand',
    category: 'Thailand',
    description: `Embark on a beautiful tropical romance with our Wanderphilia Exclusive 5 Nights 6 Days Krabi Phuket Thailand Romantic Escape. Specially crafted for couples, this tour features a speedboat trip exploring Krabi's 4 Islands, a morning city tour of Krabi's natural and cultural landmarks, speedboat excursion of the scenic Phi Phi Islands with a local lunch, and a guided Phuket city tour. Enjoy premium beach stays and custom transfers, creating memories of a lifetime with your partner.`,
    duration: 7,
    nights: 6,
    price: 30999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 2,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Krabi',
      '4 Island',
      'Phi Phi Island',
      'Phuket City Tour'
    ],
    overviewPoints: [
      'Route: Krabi → Phuket',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Phuket.',
      'Trip End: Phuket.',
      'Major Highlights: Krabi 4 Island speedboat tour, Krabi City Tour, Phi Phi Islands Speedboat Tour, Phuket City Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Phuket. Transfer to Krabi.',
        description: [
          'Arrive at Phuket International Airport, complete customs and immigration, and meet our representative.',
          'Board your comfortable air-conditioned transfer for a scenic 3-hour drive along the Andaman coast to Krabi.',
          'Check in to your resort in Krabi and unwind after your journey.',
          'Spend the evening at leisure strolling along Ao Nang beach or enjoying a seaside cafe.',
          'Overnight stay in Krabi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: '4 Island Tour by Speed Boat.',
        description: [
          'Enjoy breakfast at the resort and transfer to the pier for your Krabi 4 Islands speedboat tour.',
          'Visit Phra Nang Cave Beach with its Princess Cave shrine and towering limestone cliffs.',
          'Walk along the famous sandbar connecting Tup Island and Mor Island at low tide.',
          'Admire Chicken Island’s unique rock formation and snorkel in vibrant coral reefs.',
          'Relax and enjoy a packed picnic lunch on the pristine white sands of Poda Island.',
          'Return by speedboat to the pier and transfer back to your resort.',
          'Overnight stay in Krabi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Krabi Half Day Morning City Tour. Evening at leisure.',
        description: [
          'Savor breakfast at the resort and embark on a guided morning city tour of Krabi.',
          'Admire views of Khao Khanab Nam limestone peaks rising over the Krabi River.',
          'Stop at the iconic Giant Mud Crabs sculpture along the mangrove waterfront for photos.',
          'Visit Wat Sai Thai with its historic 150-year-old reclining Buddha under a limestone cliff.',
          'Visit the revered Tiger Cave Temple (Wat Tham Suea) nestled within lush ancient rainforests.',
          'Return to your resort and enjoy the afternoon and evening at leisure.',
          'Overnight stay in Krabi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Transfer from Krabi to Phuket. Day at leisure.',
        description: [
          'Enjoy breakfast at the resort, check out, and board your transfer to Phuket.',
          'Enjoy the scenic 2-to-3-hour overland drive across southern Thailand’s tropical countryside.',
          'Arrive in Phuket, check in to your hotel, and relax.',
          'Spend the rest of the day exploring Phuket’s beaches or relaxing by the pool.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Phi Phi Island Tour.',
        description: [
          'Enjoy breakfast at the hotel and transfer to the pier for your Phi Phi Islands speedboat excursion.',
          'Cruise to Maya Bay, Viking Cave, and Loh Samah Bay surrounded by sheer karst cliffs.',
          'Stroll along Monkey Beach and observe wild monkeys in their natural coastal habitat.',
          'Relish a delicious buffet lunch at Phi Phi Don Island.',
          'Swim and snorkel in warm crystal-clear waters before returning to the Phuket mainland.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'Phuket City Tour. Evening at Leisure.',
        description: [
          'Savor breakfast at the hotel and depart for a guided Phuket highlights tour.',
          'Take in panoramic ocean views from Karon Viewpoint and visit the majestic Big Buddha.',
          'Visit the historic Wat Chalong Temple and admire Sino-Portuguese heritage buildings in Old Phuket Town.',
          'Spend your final evening shopping for souvenirs or enjoying Patong’s lively nightlife.',
          'Overnight stay in Phuket.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Departure. Take back a lot of romantic memories.',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your scheduled transfer to Phuket International Airport.',
          'Depart for home carrying unforgettable romantic memories of your Krabi and Phuket escape.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '3 nights’ accommodation with breakfast in Krabi Hotel.',
      '3 nights’ accommodation with breakfast in Phuket Hotel.',
      'All transportation by A/c Vehicles on a shared basis.',
      'Four Island tour with speed boat on a shared basis.',
      'Half day Krabi Morning City Tour with shared transfers',
      'Krabi hotel to Phuket hotel transfers.',
      'Phuket City tour with shared transfers.',
      'Full Day Phi Phi Island Tour with Lunch by Speed boat (Excluding National Park Fee)',
      '24*7 on-call travel assistance.',
      'Airport pick-up and drop transfers.'
    ],
    notIncluded: [
      'Any expense of a personal nature.',
      'Any meals not explicitly mentioned in the itinerary.',
      'GST and TCS as applicable extra.',
      'Any change in itinerary due to unforeseen conditions',
      'Security deposit at the hotel.',
      'Round trip flight is not included.',
      'National park fees of 4 Island Tour and Phi Phi Island are not included in the package. Customers will have to pay THB 400 per person on the spot.'
    ],
    stays: [
      'Krabi: Deluxe Room / Similar',
      'Phuket: Deluxe Room / Similar'
    ],
    batchDates: [],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing (Per Person)', value: '₹30,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Travel Essentials',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle',
          'a sun cap',
          'UV protected sunglasses'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'National Park Fees during 4 Island and Phi Phi Island tours are not included in the package. Customers will have to pay THB 400 per person on the spot.',
      'Koh Phangan Fullmoon party expenses are on your own. 200 THB per person.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Thailand.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'Phuket arrival time should be 10:00 Am and Departure Flight time from Phuket should be after 02:00 Pm.',
      'Rates are not valid for Festival Duration like Diwali, Dussehra, Christmas, and New Year'
    ]
  },
  {
    id: '61',
    title: 'Exclusive Vietnam Group Trip 7 Nights / 8 Days',
    slug: 'exclusive-vietnam-group-trip-7n-8d',
    image: '/images/vietnam.png',
    images: [
      '/images/vietnam.png',
      '/images/vietnam-sapa.png',
      '/images/vietnam2.jpg',
      '/images/vietnam3.jpg',
      '/images/vietnam4.jpg'
    ],
    destination: 'Vietnam',
    category: 'Vietnam',
    description: 'Embark on an unforgettable 8-day journey across Vietnam from Hanoi and Sapa in the northern mountains to the coastal beauty of Da Nang and Hoi An, and the bustling energy of Ho Chi Minh City. Experience Hanoi Old Quarters with a cyclo tour and Train Street, marvel at the Trang An boat ride and Mua Cave in Ninh Binh, ride the SP3 luxury overnight train to Sapa, and experience the thrilling Rong May Glass Bridge, Rainbow Slide, Alpine Coaster, and Fansipan Peak cable car. Discover Hoi An ancient town, take a coconut basket ride, explore Ba Na Hills with the iconic Golden Hands Bridge, crawl through the historic Cu Chi Tunnels with AK-47 shooting, and savor authentic egg coffee in Saigon.',
    duration: 8,
    nights: 7,
    route: '2N Hanoi - 2N Sapa - 2N Danang - 1N Ho Chi Minh',
    price: 57499,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    inclusionsSummary: {
      cities: 4,
      hotels: 4,
      transfers: 14,
      experiences: 9,
      meals: 8,
      visa: true,
      tripGuide: true,
    },
    highlights: [
      'Hanoi Old Quarters & Cyclo Tour',
      'Ninh Binh Trang An Boat Ride & Mua Cave',
      'Luxury Overnight Train to Sapa',
      'Rong May Glass Bridge & Alpine Coaster',
      'Fansipan Peak Cable Car & Muong Hoa Train',
      'Hoi An Ancient Town & Lantern Boat Ride',
      'Ba Na Hills & Golden Bridge',
      'Cu Chi Tunnels with AK-47 Shooting',
      'Apartment Cafe Egg Coffee & Bui Vien Street'
    ],
    overviewPoints: [
      'Route: 2N Hanoi - 2N Sapa - 2N Danang - 1N Ho Chi Minh',
      'Duration: 7 Nights / 8 Days',
      'Trip Start: Hanoi',
      'Trip End: Ho Chi Minh',
      'Major Highlights: Hanoi Old Quarters & Cyclo Tour, Ninh Binh Trang An Boat Ride & Mua Cave, Luxury Overnight Train & Sleeper Bus, Sapa Rong May Glass Bridge & Alpine Coaster, Fansipan Peak Cable Car, Hoi An Ancient Town & Lantern Boat Ride, Ba Na Hills & Golden Bridge, Cu Chi Tunnels with AK-47 Shooting.'
    ],
    summaryDetails: {
      accommodation: [
        { city: 'Hanoi', hotel: 'Babylon Grand Hotel / Similar' },
        { city: 'Sapa', hotel: 'Sapa Relax Hotel / Similar' },
        { city: 'Hoi An', hotel: 'Vinh Hung Old Town Hotel / Similar' },
        { city: 'Da Nang', hotel: 'Merry Hotel / Similar' },
        { city: 'Ho Chi Minh', hotel: 'Liberty Green Hotel / Similar' }
      ],
      meals: [
        '7 Breakfast'
      ],
      transfers: [
        'Airport & Sightseeing in Private Mini Bus.',
        'Hanoi - Sapa By Luxury Train',
        'Sapa - Hanoi By Sleeper Bus'
      ],
      activities: [
        {
          city: 'Hanoi',
          items: [
            'Hanoi Guided City Tour Old Quarters',
            'Nin Binh Experience - Trang An Boat Ride , Visit Mua Cave View point , Hoa Lu Ancient Capital',
            'Experience Hanoi on Cycle ( Hanoi Cyclo Tour )',
            'Evening Visit Train Street & Famous Beer Experience.'
          ]
        },
        {
          city: 'Sapa',
          items: [
            'Rong May Glass Bridge Experience with Ziplining',
            'Rainbow Slide & Alpine Coaters Ride Experience ( Experience worth Remembering )',
            'Cat Cat Village Trail',
            'Fansipan Peak with Moung Hua Train & Cable Car Experience'
          ]
        },
        {
          city: 'Da Nang',
          items: [
            'Visit Ancient Town Hoi An',
            'Iconic Coconut Basket Ride',
            'Experience Hoi An Town On Bicycle',
            'Evening Experience Lantern Boat Ride',
            'Visit Bana Hill Cable Car, Golden Bridge, Fantasy Park & French Village.',
            'Danang City Tour'
          ]
        },
        {
          city: 'Ho Chi Minh',
          items: [
            'Visit Cu Chi Tunnel & Experience - Ak 47 Shooting.',
            'Visit Apartment Cafe Experience Best Egg Coffee at Poo Cafe',
            'Night enjoy at Bui Vein Walking Street.'
          ]
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Hanoi Arrival , Hanoi City Tour , Evening visit Train Street & Beer Street',
        description: [
          'Accommodation : Babylon Grand Hotel',
          'Arrive in Hanoi',
          'Transfer to Hotel In Central Hanoi OLD QUATER',
          'Guided City Tour',
          'Evening Old Quarter Cycle Tour & Train Street',
          'Experience most lively street Of Hanoi Beer Street',
          'Overnight in Hanoi'
        ]
      },
      {
        day: 2,
        title: 'Ninh - Binh - Trang An - Mua Cave , Overnight Train to Sapa',
        description: [
          'Enjoy Early Morning Breakfast',
          'Day Trip to Ninh Binh',
          'Experience most iconic Boat Ride Trang An',
          'Visit Ancient Capital Hou Lu',
          'Evening experience sunset from Mua Cave',
          'Later Experience Overnight Train Journey to Sapa',
          'Hanoi → Sapa: SP3 Overnight Train — 22:00–05:55 hrs',
          'Overnight in Train',
          'Meal : ( Breakfast )'
        ]
      },
      {
        day: 3,
        title: 'Sapa Rong May Glass Bridge , Rainbow Slide , Alpine Coaster & Cat Cat Village',
        description: [
          'Arrive Early Morning around 5 am in Sapa',
          'Early Hotel Check in Relax &  Rest',
          'After Breakfast Later in Afternoon Visit Muong Hoa Glass Bridge',
          'Experience Most iconic Rainbow Slide Alpine Coaster',
          'Cat Cat Village Beautiful Trail',
          'Evening at Leisure Explore Cafe Shopping Street',
          'Overnight in Sapa',
          'Meals : Breakfast'
        ]
      },
      {
        day: 4,
        title: 'Fansipan Peak with Muong Hoa Train & Cable Car , Sleeper Bus Transfer from Sapa - Hanoi',
        description: [
          'Early Morning Breakfast',
          'After Breakfast visit Fansipan Peak ( Roof of Indochina )',
          'Muong Hoa Train & Cable Car',
          'Later Board your Sleeper Bus To Hanoi',
          'Reach Hanoi by Evening & evening at leisure enjoy nightlife in Hanoi.',
          'Overnight in Hanoi.',
          'Meals : ( Breakfast )'
        ]
      },
      {
        day: 5,
        title: 'Hanoi to Danang , Hoi An ancient town Exploration',
        description: [
          'Early Morning Packed Breakfast',
          'Transfer to Airport & catch flight for Danang',
          'Arrive in Danang Board your Transfer for Hoi An ( Most Iconic Ancient Town of Vietnam )',
          'Enjoy Coconut Basket Ride',
          'Experience Hoi An Lantern Village Paddling on Cycle',
          'Evening Lantern Boat Ride Experience',
          'Overnight in Danang',
          'Meals ( Breakfast )'
        ]
      },
      {
        day: 6,
        title: 'Visit Bana Hill Cable Car, Golden Bridge, Fantasy Park & French Village & Visit Dragon Bridge.',
        description: [
          'Relaxing Morning Breakfast',
          'Visit Bana Hills Two Way Cable Car',
          'Golden Hands Bridge',
          'Fantasy Park',
          'Visit French Village',
          'Relaxing Evening on the beach Explore Cafes & Nightlife',
          'Overnight in Danang.',
          'Meals : ( Breakfast )'
        ]
      },
      {
        day: 7,
        title: 'Early Morning Flight Danang to Ho Chi Minh , Cu Chi Tunnel',
        description: [
          'After Breakfast Transfer To Airport',
          'Arrive in Ho Chi Minh',
          'Visit Cu Chi Tunnel Experience Riffle Shooting',
          'Cafe Hopping visit Apartment Cafe',
          'Evening at Leisure at Bui Vien Street',
          'Overnight in Ho Chi Minh',
          'Meals : ( Breakfast )'
        ]
      },
      {
        day: 8,
        title: 'Your amazing adventure comes to an end with unforgettable memories to take Home',
        description: [
          'Airport Transfer fixed timing as per Group Departure.'
        ]
      }
    ],
    included: [
      'Ground transfer by Private minibus, joining sleeping bus & luxury train as mentioned',
      'Wanderphilia Guide plus local guide.',
      'Guided Hanoi city tour',
      'Hanoi Cycle Tour',
      'Ninh Binh Trang An boattrip, Mua Cave',
      'Rong May Glass brigde, Cat Cat village, slide Alpine Coaster in Sapa',
      'Cable car Fansifan with roundtrip Muong hoa train',
      'Hoi An Cocunut basket ride explore hoi by cycle evening lattern boat ride experience',
      'Visit Bana Hill Cable Car, Golden Bridge, Fantasy Park & French Village & Visit Dragon Bridge',
      'Cu Chi Tunnel with AK 47 Shoooting tour',
      'Water on tours ( 2bottle/pax.day)',
      'Hotels accommodation with Breakfast ( Double & Triple Sharing )',
      'One way train ticket for overnight (4berth/cabin)',
      'One way by sleeping day bus from Sapa to Hanoi ( single cabin)',
      'Vietnam E Visa'
    ],
    notIncluded: [
      'Meals as mentioned above',
      'Compjlsory tipping for guide & driver: 3usd/pax/day',
      'Governmnet Taxes & Charges',
      'Domestic flight',
      'Visa Fee',
      'Ohters items not mentioned above'
    ],
    stays: [
      'Hanoi: Babylon Grand Hotel / Similar',
      'Sapa: Sapa Relax Hotel / Similar',
      'Hoi An: Vinh Hung Old Town Hotel / Similar',
      'Da Nang: Merry Hotel / Similar',
      'Ho Chi Minh: Liberty Green Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'October',
        ranges: ['2nd - 9th Oct']
      },
      {
        month: 'November',
        ranges: ['14th - 21st Nov', '24th - 30th Nov']
      },
      {
        month: 'December',
        ranges: ['12th - 19th December', '19th - 25th Dec', '27th Dec - 2nd Jan']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Triple Sharing', value: '₹57,499' },
      { label: 'Double Sharing', value: '₹57,499' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'A sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Warm layer/jacket for Sapa & Fansipan Peak',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Comfortable Walking/Hiking shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder / Electrolytes',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of SPF 40, lip balm, cold creams',
          'Body spray',
          'Universal power adapter'
        ]
      }
    ],
    paymentPolicy: [
      '50% advance payment is required to confirm the booking and secure all travel services.',
      'Balance 50% payment must be received at least 15 days prior to departure.',
      'All bookings are subject to availability and confirmation from respective suppliers at the time of payment.',
      'Any increase in taxes, government levies, fuel surcharges, or currency fluctuations before final payment may be charged additionally.'
    ],
    paymentTerms: [
      '50% advance payment is required to confirm the booking and secure all travel services.',
      'Balance 50% payment must be received at least 15 days prior to departure.',
      'All bookings are subject to availability and confirmation from respective suppliers at the time of payment.',
      'Any increase in taxes, government levies, fuel surcharges, or currency fluctuations before final payment may be charged additionally.'
    ],
    cancellationPolicy: [
      'More than 30 days before departure – Cancellation charges as per actual expenses incurred and supplier policies.',
      '30 to 16 days before departure – 50% of the total package cost.',
      '15 to 08 days before departure – 75% of the total package cost.',
      '07 days or less before departure / No Show – 100% of the total package cost.'
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '62',
    title: 'Simply Epic Vietnam Group Trip 6 Nights / 7 Days',
    slug: 'simply-epic-vietnam-group-trip-6n-7d',
    image: '/images/vietnam.png',
    images: [
      '/images/vietnam.png',
      '/images/vietnam2.jpg',
      '/images/vietnam3.jpg',
      '/images/vietnam4.jpg',
      '/images/vietnam-sapa.png'
    ],
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Discover the vibrant essence of Vietnam on this epic 7-day journey connecting Hanoi, Da Nang, Hoi An, and Ho Chi Minh City. Cruise through the breathtaking emerald waters of Ha Long Bay, ride the famous cyclos in Hanoi Old Quarter, experience the thrills of Ba Na Hills and Golden Bridge, paddle through coconut waterways in Hoi An, crawl into the historic Cu Chi Tunnels with live AK-47 shooting, and explore the peaceful floating waterways of the Mekong Delta.",
    duration: 7,
    nights: 6,
    price: 57499,
    rating: 4.9,
    route: '2N Hanoi - 2N Danang - 2N Ho Chi Minh',
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    inclusionsSummary: {
      hotels: 3,
      transfers: 9,
      experiences: 8,
      meals: 8,
      visa: true,
      tripGuide: true,
    },
    highlights: [
      'Hanoi Old Quarter & Train Street',
      'Halong Bay Day Cruise with Lunch & High Tea',
      'Hanoi Cyclo Tour & Ta Hien Beer Street',
      'Hoi An Ancient Town, Coconut Basket Ride & Lantern Boat',
      'Ba Na Hills, Golden Bridge & Fantasy Park',
      'Dragon Bridge & Danang City Exploration',
      'Cu Chi Tunnels with AK-47 Shooting Experience',
      'Apartment Cafe & Egg Coffee at Poo Cafe',
      'Bui Vien Walking Street Nightlife',
      'Guided Mekong Delta Excursion'
    ],
    overviewPoints: [
      'Route: 2N Hanoi - 2N Danang - 2N Ho Chi Minh',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Ho Chi Minh City.',
      'Summary: 3 Cities, 9 Transfers, 8 Experiences, 8 Meals (6 Breakfast, 1 Lunch, 1 High Tea), Visa, Trip Guide.',
      'Major Highlights: Hanoi Guided City Tour & Cyclo ride, Halong Bay Day Cruise, Hoi An Coconut Basket Boat & Lanterns, Ba Na Hills & Golden Bridge, Cu Chi Tunnels with AK-47 Shooting, Mekong Delta Tour & Saigon Nightlife.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hanoi Arrival, Hanoi City Tour, Evening visit Train Street & Beer Street',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, meet your tour representative, and transfer to your hotel in central Hanoi Old Quarter.',
          'Check in at Babylon Grand Hotel / Similar and refresh.',
          'Embark on a guided city tour of Hanoi Old Quarters.',
          'Experience Hanoi on a traditional Cyclo tour through bustling French-colonial streets.',
          'Visit the iconic Hanoi Train Street and experience famous Vietnamese coffee / drinks.',
          'Experience the most lively street of Hanoi - Ta Hien Beer Street in the evening.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Halong Bay Day Cruise Experience',
        description: [
          'Enjoy an early morning breakfast at the hotel.',
          'Depart on a full-day excursion to UNESCO-listed Halong Bay.',
          'Board a premium day cruise and glide through breathtaking limestone karsts and emerald waters.',
          'Relish a delicious seafood buffet lunch on board with afternoon sunset high tea.',
          'Enjoy kayaking or bamboo boat rowing through hidden lagoons and sea caves.',
          'Return to Hanoi in the evening for leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast, Lunch & Evening High Tea.'
        ]
      },
      {
        day: 3,
        title: 'Hanoi to Da Nang Flight, Hoi An Ancient Town Exploration',
        description: [
          'Enjoy early morning packed breakfast and transfer to Noi Bai Airport for your flight to Da Nang.',
          'Arrive in Da Nang and board your transfer for Hoi An (most iconic ancient town of Vietnam).',
          'Enjoy the iconic Coconut Basket Boat ride in Cam Thanh water coconut forest.',
          'Experience Hoi An Lantern Village paddling on bicycle past centuries-old merchant houses.',
          'In the evening, take a magical lantern boat ride along the Hoai River.',
          'Transfer and check-in to Merry Hotel / Similar in Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Visit Ba Na Hills Cable Car, Golden Bridge, Fantasy Park, French Village & Dragon Bridge',
        description: [
          'Relaxing morning breakfast at the hotel.',
          'Visit Ba Na Hills via two-way world-record cable car ride.',
          'Walk across the world-famous Golden Bridge held aloft by giant stone hands.',
          'Explore Fantasy Park, French Village, Le Jardin D’Amour flower gardens, and Debay Wine Cellar.',
          'Visit the iconic Dragon Bridge and Danang city sights.',
          'Relaxing evening on the beach; explore cafes and nightlife.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Early Morning Flight Da Nang to Ho Chi Minh, Cu Chi Tunnel & Cafe Hopping',
        description: [
          'After breakfast, transfer to Da Nang Airport for your flight to Ho Chi Minh City (Saigon).',
          'Arrive in Ho Chi Minh and transfer to visit the historic Cu Chi Tunnels.',
          'Crawl through the historic underground military network and experience live AK-47 / rifle shooting.',
          'Enjoy cafe hopping in Saigon, visit the famous Apartment Cafe, and experience authentic Egg Coffee at Poo Cafe.',
          'Evening at leisure to immerse in the electrifying nightlife at Bui Vien Walking Street.',
          'Check in at Liberty Green Hotel / Similar.',
          'Overnight stay in Ho Chi Minh.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Mekong Delta Excursion - Ho Chi Minh City Exploration & Leisure',
        description: [
          'Enjoy a relaxing early morning breakfast at the hotel.',
          'Embark on a guided tour to the fertile Mekong Delta, cruising through lush tropical canals and orchards.',
          'Experience local fruit orchards, honey farms, and traditional folk music.',
          'Return to Ho Chi Minh City for a guided city tour and leisure time for shopping at Ben Thanh Market.',
          'Evening at leisure to enjoy Saigon’s vibrant rooftop lounges and street food.',
          'Overnight stay in Ho Chi Minh.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Departure from Ho Chi Minh - Amazing Adventure Concludes',
        description: [
          'Enjoy breakfast at the hotel and complete check-out.',
          'Airport transfer at scheduled group departure timing.',
          'Fly back home with unforgettable memories and stories of an epic Vietnam journey.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Ground transfer by Private minibus as mentioned in the program',
      'Wanderphilia Guide plus local English-speaking guide',
      'Guided Hanoi city tour of Old Quarters',
      'Hanoi Cycle Tour (Cyclo)',
      'Full Day Halong Bay Day Cruise with Lunch & Sunset High Tea',
      'Hoi An Coconut basket ride, explore Hoi An by bicycle, and evening lantern boat ride experience',
      'Visit Ba Na Hills Cable Car, Golden Bridge, Fantasy Park & French Village & Visit Dragon Bridge',
      'Cu Chi Tunnel Tour with AK-47 Shooting experience',
      'Guided Mekong Delta Tour',
      'Bottles of water on tours (2 bottles/pax/day)',
      '06 Nights Hotel accommodation with daily Breakfast (Double & Triple Sharing)',
      'Vietnam E-Visa',
      'Fixed Airport Pickup & Drop transfers as per group timings'
    ],
    notIncluded: [
      'Meals other than those mentioned above (Lunch & Dinner)',
      'Compulsory tipping for guide & driver: $3 USD/pax/day',
      'Government Taxes & Charges (GST & TCS as applicable extra)',
      'Domestic flights (Hanoi to Da Nang & Da Nang to Ho Chi Minh) and International airfare',
      'Visa stamping / embassy fees if applicable beyond standard e-visa service',
      'Single supplement for solo room occupancy',
      'Personal expenses, laundry, telephone calls, drinks, and other items not mentioned above'
    ],
    stays: [
      'Hanoi: Babylon Grand Hotel / Similar',
      'Da Nang: Merry Hotel / Similar',
      'Ho Chi Minh: Liberty Green Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'October',
        ranges: ['2nd Oct - 8th Oct']
      },
      {
        month: 'November',
        ranges: ['14th Nov - 20th Nov', '24th Nov - 29th Nov']
      },
      {
        month: 'December',
        ranges: ['12th Dec - 18th Dec', '19th Dec - 24th Dec', '28th Dec - 3rd Jan']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹57,499' },
      { label: 'Triple Sharing Rate', value: '₹57,499' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    cancellationPolicy: [
      'More than 30 days before departure – Cancellation charges as per actual expenses incurred and supplier policies.',
      '30 to 16 days before departure – 50% of the total package cost.',
      '15 to 08 days before departure – 75% of the total package cost.',
      '07 days or less before departure / No Show – 100% of the total package cost.'
    ],
    note: [
      '50% advance payment is required to confirm the booking and secure all travel services.',
      'Balance 50% payment must be received at least 15 days prior to departure.',
      'All bookings are subject to availability and confirmation from respective suppliers at the time of payment.',
      'Any increase in taxes, government levies, fuel surcharges, or currency fluctuations before final payment may be charged additionally.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.'
    ]
  },
  {
    id: '63',
    title: 'Vietnam Beyond Amazing Group Trip 9 Nights / 10 Days',
    slug: 'vietnam-beyond-amazing-group-trip-9n-10d',
    image: '/images/vietnam.png',
    gallery: [
      '/images/vietnam.png',
      '/images/vietnam-sapa.png',
      '/images/vietnam2.jpg',
      '/images/vietnam3.jpg',
      '/images/vietnam4.jpg'
    ],
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Embark on an unforgettable 10-day journey across Vietnam's most iconic destinations: Hanoi, Sapa, Da Nang, Hoi An, Ho Chi Minh City, and Phu Quoc Island. From the misty heights of Fansipan and Rong May Glass Bridge to the sun-kissed beaches, Venice canal rides, and cable cars of Phu Quoc, experience the perfect blend of adventure, culture, theme parks, and tropical bliss.",
    duration: 10,
    nights: 9,
    price: 71499,
    rating: 4.9,
    route: '2N Hanoi - 2N Sapa - 2N Danang - 1N Ho Chi Minh - 2N Phu Quoc',
    difficulty: 'Easy to Moderate',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    inclusionsSummary: {
      hotels: 5,
      transfers: 20,
      experiences: 14,
      meals: 9,
      visa: true,
      tripGuide: true,
    },
    highlights: [
      'Hanoi Guided Old Quarter Tour & Cyclo Experience',
      'Ninh Binh Trang An Boat Ride, Mua Cave & Hoa Lu Capital',
      'SP3 Overnight Luxury Train from Hanoi to Sapa',
      'Rong May Glass Bridge, Ziplining, Rainbow Slide & Alpine Coaster',
      'Cat Cat Village Cultural Trail',
      'Fansipan Peak Summit with Muong Hoa Mountain Train & Cable Car',
      'Hoi An Ancient Town, Coconut Basket Boat & Evening Lantern Boat',
      'Ba Na Hills Two-Way Cable Car, Golden Hands Bridge & French Village',
      'Cu Chi Tunnels with AK-47 Rifle Shooting Experience',
      'Saigon Apartment Cafe & Bui Vien Walking Street',
      'Phu Quoc 3-Island Speedboat Tour (Gam Ghi, Xuong & May Rut)',
      'Hon Thom Longest Over-Sea Cable Car & Aquatopia Water Park',
      'VinWonders Premier Theme Park & Grand World Venice Boat Ride',
      'Kiss Bridge & Sunset Town'
    ],
    overviewPoints: [
      'Route: 2N Hanoi - 2N Sapa - 2N Danang - 1N Ho Chi Minh - 2N Phu Quoc',
      'Duration: 9 Nights / 10 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Phu Quoc.',
      'Summary: 5 Cities, 20 Transfers, 14 Experiences, 9 Meals (9 Breakfast), Vietnam E-Visa, Trip Guide.',
      'Major Highlights: Ninh Binh Trang An & Mua Cave, Overnight Train to Sapa, Rong May Glass Bridge & Alpine Coaster, Fansipan Peak, Ba Na Hills & Golden Bridge, Hoi An Basket Boat & Lanterns, Cu Chi Tunnels with AK-47 Shooting, Phu Quoc 3-Island Speedboat Tour, Hon Thom Cable Car, VinWonders & Grand World Venice.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hanoi Arrival, Hanoi City Tour, Evening visit Train Street & Beer Street',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, meet your tour representative, and transfer to your hotel in central Hanoi Old Quarter.',
          'Check in at La Siene / Babylon Grand Hotel / Similar and refresh.',
          'Embark on a guided city tour of Hanoi Old Quarters.',
          'Experience Hanoi on a traditional Cyclo tour (Hanoi Cyclo Tour) through bustling streets.',
          'Visit the iconic Hanoi Train Street and enjoy famous Vietnamese coffee/drinks.',
          'Experience the most lively street of Hanoi - Ta Hien Beer Street in the evening.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh - Trang An - Mua Cave, Overnight Train to Sapa',
        description: [
          'Enjoy an early morning breakfast at the hotel.',
          'Depart on a scenic day trip to Ninh Binh, often called the "Ha Long Bay on land".',
          'Experience the iconic Trang An boat ride through mystical limestone caves and emerald waterways.',
          'Visit the ancient capital of Hoa Lu and learn about Vietnam\'s royal history.',
          'Climb up to Mua Cave viewpoint to witness a stunning panoramic sunset over Tam Coc.',
          'Return to Hanoi and transfer to Hanoi Railway Station.',
          'Board the SP3 Luxury Overnight Train to Sapa (22:00 - 05:55 hrs, 4-berth shared cabin).',
          'Overnight journey on the train.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Sapa Rong May Glass Bridge, Rainbow Slide, Alpine Coaster & Cat Cat Village',
        description: [
          'Arrive early morning around 5:00 AM at Lao Cai / Sapa.',
          'Transfer and early check-in at Sapa Village Hotel / Similar to relax and rest.',
          'Enjoy breakfast at the hotel.',
          'In the afternoon, visit the Rong May Glass Bridge suspended above breathtaking mountain valleys with optional ziplining.',
          'Experience the thrilling Rainbow Slide and the exhilarating Alpine Coaster ride.',
          'Explore the picturesque Cat Cat Village cultural trail, water wheels, and H\'Mong artisan shops.',
          'Spend the evening at leisure exploring Sapa town\'s vibrant cafe and shopping streets.',
          'Overnight stay in Sapa.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Fansipan Peak with Muong Hoa Train & Cable Car, Sleeper Bus Transfer to Hanoi',
        description: [
          'Enjoy an early morning breakfast with mountain views.',
          'Board the Muong Hoa mountain train and scenic Cable Car up to Fansipan Peak (the "Roof of Indochina" at 3,143m).',
          'Explore the cloud-kissed pagoda complex, giant Buddha statue, and panoramic summit viewpoints.',
          'Descend back to Sapa town and prepare for departure.',
          'Board your comfortable Single Cabin Sleeper Bus for the journey back to Hanoi.',
          'Arrive in Hanoi by evening, check into your hotel (La Siene / Similar), and enjoy the buzzing Hanoi nightlife at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Hanoi to Da Nang Flight, Hoi An Ancient Town Exploration',
        description: [
          'Enjoy early morning packed breakfast and transfer to Noi Bai Airport for your flight to Da Nang.',
          'Arrive in Da Nang and board your transfer to Hoi An (Vietnam\'s most iconic UNESCO ancient town).',
          'Enjoy the world-famous Coconut Basket Boat ride with spinning boat performances in Cam Thanh water coconut forest.',
          'Experience Hoi An Ancient Town and Lantern Village paddling on a bicycle.',
          'In the evening, take a magical lantern boat ride along the illuminated Hoai River and release a wish lantern.',
          'Transfer and check-in to Sepon Blue Hotel / Similar in Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Ba Na Hills Cable Car, Golden Hands Bridge, Fantasy Park & French Village, Dragon Bridge',
        description: [
          'Enjoy a hearty morning breakfast at your hotel.',
          'Depart for Ba Na Hills and ride the world-record two-way cable car offering breathtaking rainforest views.',
          'Walk across the world-famous Golden Hands Bridge held aloft by colossal stone hands.',
          'Explore the romantic French Village, European-style gardens, and enjoy rides at Fantasy Park.',
          'Return to Da Nang in the evening. Visit the iconic Dragon Bridge and relax on My Khe Beach with cafes and nightlife.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Early Morning Flight Da Nang to Ho Chi Minh City, Cu Chi Tunnels & Saigon Exploration',
        description: [
          'Enjoy breakfast and transfer to Da Nang International Airport for your flight to Ho Chi Minh City (Saigon).',
          'Arrive in Ho Chi Minh City and proceed on an excursion to the historic Cu Chi Tunnels network.',
          'Explore secret trap doors, underground living bunkers, and experience live AK-47 rifle shooting.',
          'Return to the city for cafe hopping at the trendy 9-story Apartment Cafe and savor authentic Vietnamese egg coffee at Poo Cafe.',
          'Check in at Liberty Green Park Hotel / Similar.',
          'Spend the vibrant night at leisure soaking in the energy of Bui Vien Walking Street.',
          'Overnight stay in Ho Chi Minh City.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Flight from Ho Chi Minh to Phu Quoc Island, 3-Island Speedboat Tour & Hon Thom Cable Car',
        description: [
          'Enjoy breakfast and transfer to Tan Son Nhat Airport for your morning flight to tropical Phu Quoc Island.',
          'Arrive in Phu Quoc and check in at Gaia Hotel / Similar.',
          'Embark on an exhilarating 3-Island Speedboat Tour visiting Gam Ghi Island, Xuong Island, and May Rut Island for snorkeling and crystal-clear waters.',
          'Ride the Hon Thom Cable Car - the world\'s longest 3-wire over-sea cable car with panoramic ocean views.',
          'Have fun at Aquatopia Water Park on Pineapple Island.',
          'In the evening, take stunning sunset photos on the architectural marvel Kiss Bridge and explore Mediterranean Sunset Town.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Adventure Filled Day in Phu Quoc: VinWonders & Grand World Venice Experience',
        description: [
          'Enjoy a relaxing morning breakfast at the hotel.',
          'Spend the day exploring VinWonders Phu Quoc - Vietnam\'s largest and premier world-class theme park featuring thrilling roller coasters, water parks, and Neptune Palace Aquarium.',
          'In the evening, visit Grand World Phu Quoc (the "Sleepless City").',
          'Experience a romantic Venice Gondola Boat Ride along the charming canals, visit the Teddy Bear Museum, and watch the spectacular Tinh Hoa Vietnam cultural live show.',
          'Explore local night markets and vibrant seaside nightlife at leisure.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 10,
        title: 'Phu Quoc Departure - Unforgettable Memories',
        description: [
          'Enjoy your final breakfast in tropical paradise.',
          'Check out from the hotel and enjoy some leisure time for last-minute souvenir shopping or beach relaxation.',
          'Transfer to Phu Quoc International Airport as per fixed group departure timing for your flight back home.',
          'Your amazing Vietnam adventure concludes with unforgettable memories and lifelong friendships!',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Ground transfers by Private Minibus for airport and sightseeing in each city',
      'Hanoi to Sapa Luxury SP3 Overnight Train Ticket (4-berth shared AC cabin)',
      'Sapa to Hanoi Single Cabin Sleeper Bus transfer',
      'Wanderphilia Trip Guide plus professional local English-speaking guides throughout',
      'Guided Hanoi City Tour (Old Quarter & French Quarter)',
      'Traditional Hanoi Cyclo Tour experience',
      'Ninh Binh full-day tour: Trang An boat ride, Mua Cave viewpoint, and Hoa Lu ancient capital',
      'Sapa Rong May Glass Bridge ticket with ziplining experience',
      'Rainbow Slide & Alpine Coaster rides in Sapa',
      'Cat Cat Village cultural trail & entry fee',
      'Fansipan Peak Cable Car round-trip tickets & Muong Hoa Mountain Train ticket',
      'Hoi An Ancient Town tour, Cam Thanh Coconut Basket Boat ride, and bicycle paddling',
      'Magical evening Lantern Boat ride in Hoi An with flower lantern release',
      'Ba Na Hills round-trip Cable Car, Golden Hands Bridge, French Village & Fantasy Park entry',
      'Da Nang city tour with Dragon Bridge visit',
      'Cu Chi Tunnels guided tour with AK-47 live rifle shooting experience',
      'Saigon Cafe Hopping at Apartment Cafe with signature Egg Coffee',
      'Phu Quoc South Island 3-Island Speedboat Tour (Gam Ghi, Xuong & May Rut) with snorkeling gear',
      'Hon Thom longest over-sea Cable Car ride & Aquatopia Water Park entry ticket',
      'Kiss Bridge entry & Sunset Town Mediterranean exploration',
      'VinWonders Phu Quoc Theme Park all-access entry ticket',
      'Grand World Phu Quoc Venice Gondola Boat Ride & Tinh Hoa Vietnam show experience',
      '9 Nights Hotel Accommodation (Double & Triple Sharing): 2N Hanoi, 2N Sapa, 2N Da Nang, 1N Ho Chi Minh, 2N Phu Quoc',
      'Daily Breakfast (9 Breakfasts)',
      'Complimentary 2 bottles of mineral water per person per day during sightseeing',
      'Vietnam Single-Entry Tourist E-Visa assistance & processing fee'
    ],
    notIncluded: [
      'Domestic flights (Hanoi to Da Nang, Da Nang to Ho Chi Minh, Ho Chi Minh to Phu Quoc)',
      'International flight tickets to/from Vietnam',
      'Lunch and Dinner (except where specified)',
      'Mandatory tipping for guide & driver: 3 USD per person per day',
      '5% GST + TCS as applicable on international bookings',
      'Personal expenses like laundry, room service, drinks, shopping, telephone charges',
      'Any optional activities, water sports, or camera fees not specified in inclusions',
      'Travel insurance (highly recommended)'
    ],
    accommodations: [
      {
        city: 'Hanoi',
        hotel: 'La Siene Hotel / Babylon Grand Hotel / Similar',
        nights: '2 Nights'
      },
      {
        city: 'Sapa',
        hotel: 'Sapa Village Hotel / Similar',
        nights: '2 Nights'
      },
      {
        city: 'Da Nang',
        hotel: 'Sepon Blue Hotel / Similar',
        nights: '2 Nights'
      },
      {
        city: 'Ho Chi Minh City',
        hotel: 'Liberty Green Park Hotel / Similar',
        nights: '1 Night'
      },
      {
        city: 'Phu Quoc',
        hotel: 'Gaia Hotel Phu Quoc / Similar',
        nights: '2 Nights'
      }
    ],
    sharingPrices: [
      {
        type: 'Triple Sharing',
        price: 71499
      },
      {
        type: 'Double Sharing',
        price: 71499
      }
    ],
    batches: [
      {
        date: '01 Oct - 10 Oct',
        year: '2026',
        available: true,
        status: 'Available'
      },
      {
        date: '13 Nov - 22 Nov',
        year: '2026',
        available: true,
        status: 'Available'
      },
      {
        date: '20 Nov - 29 Nov',
        year: '2026',
        available: true,
        status: 'Available'
      },
      {
        date: '11 Dec - 20 Dec',
        year: '2026',
        available: true,
        status: 'Available'
      },
      {
        date: '18 Dec - 28 Dec',
        year: '2026',
        available: true,
        status: 'Available'
      },
      {
        date: '26 Dec - 04 Jan',
        year: '2026-27',
        available: true,
        status: 'Available'
      }
    ],
    stays: [
      'Hanoi: La Siene / Babylon Grand Hotel / Similar',
      'Sapa: Sapa Village / Similar',
      'Da Nang: Sepon Blue / Similar',
      'Ho Chi Minh: Liberty Green Park / Similar',
      'Phu Quoc: Gaia / Similar'
    ],
    batchDates: [
      {
        month: 'October',
        ranges: ['1st Oct - 10th Oct']
      },
      {
        month: 'November',
        ranges: ['13th Nov - 22nd Nov', '20th Nov - 29th Nov']
      },
      {
        month: 'December',
        ranges: ['11th Dec - 20th Dec', '18th Dec - 28th Dec', '26th Dec - 4th Jan']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹71,499' },
      { label: 'Triple Sharing Rate', value: '₹71,499' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Swimwear for Phu Quoc & Aquatopia water park',
      'Warm layer / light jacket for Fansipan & Sapa',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley or backpack (40-60L) with one cabin bag',
          'Daypack (15-20L) for day excursions',
          'Waterproof phone pouch for boat rides & snorkeling'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'Sun cap and UV protected sunglasses',
          'Breathable cotton shirts and shorts',
          'Light jacket / fleece for Sapa & Fansipan peak',
          'Swimwear / beachwear for Phu Quoc',
          'Modest clothing covering shoulders and knees for temples and Pagodas',
          'Rain poncho or compact umbrella'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Comfortable walking shoes or sneakers',
          'Water sandals or flip-flops for beach & boat rides'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Personal prescribed medication',
          'Motion sickness pills, headache and pain relief',
          'Oral rehydration salts (ORS)',
          'Bandages and antiseptic cream'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'Toothpaste, toothbrush & toiletries',
          'Hand sanitizer or paper soap',
          'Sunscreen SPF 50+, moisturizer, insect repellent spray',
          'Universal travel adapter and high-capacity power bank'
        ]
      }
    ],
    thingsToPack: [
      {
        category: 'Luggage & Bags',
        items: [
          'Backpack (40-60L) or Trolley Bag',
          'Daypack (15-20L) for daily excursions & boat trips',
          'Waterproof cover for backpack / dry bag'
        ]
      },
      {
        category: 'Clothing & Footwear',
        items: [
          'Comfortable breathable cotton t-shirts and shorts',
          'Light jacket / fleece & layers for cooler Sapa weather and Fansipan Peak',
          'Modest clothing covering knees and shoulders for temple & cave visits',
          'Swimwear / beachwear for Phu Quoc & Aquatopia water park',
          'Comfortable walking/trekking shoes & sandals'
        ]
      },
      {
        category: 'Electronics & Essentials',
        items: [
          'Universal power adapter & power bank',
          'Waterproof phone pouch for basket boat & island speedboat tours',
          'Personal medication & first aid kit',
          'Sunscreen (SPF 50+), sunglasses, and sun hat',
          'Insect repellent'
        ]
      }
    ],
    cancellationPolicy: [
      'More than 30 days before departure – Cancellation charges as per actual expenses incurred and supplier policies.',
      '30 to 16 days before departure – 50% of the total package cost.',
      '15 to 08 days before departure – 75% of the total package cost.',
      '07 days or less before departure / No Show – 100% of the total package cost.'
    ],
    note: [
      '50% advance payment is required to confirm the booking and secure all travel services.',
      'Balance 50% payment must be received at least 15 days prior to departure.',
      'All bookings are subject to availability and confirmation from respective suppliers at the time of payment.',
      'Any increase in taxes, government levies, fuel surcharges, or currency fluctuations before final payment may be charged additionally.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.'
    ]
  },
  {
    id: '40',
    title: '9 Days Exclusive Vietnam with Phu Quoc Group Trip',
    slug: 'vietnam-phu-quoc-group-trip',
    image: '/images/vietnam.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Experience the ultimate 9-day journey through the wonders of Vietnam and the tropical paradise of Phu Quoc. Discover the historic charm of Hanoi, explore the misty peaks and glass bridges of Sapa, marvel at the Golden Bridge and Ba Na Hills in Da Nang, step back in time at Hoi An Ancient Town, and unwind with theme parks and island hopping on the pristine beaches of Phu Quoc.",
    duration: 9,
    nights: 8,
    price: 62499,
    rating: 4.9,
    route: '2N Hanoi - 2N Sapa - 2N Danang - 2N Phu Quoc',
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    inclusionsSummary: {
      hotels: 4,
      transfers: 17,
      experiences: 11,
      meals: 8,
      visa: true,
      tripGuide: true,
    },
    highlights: [
      'Hanoi Old Quarter & Train Street',
      'Ninh Binh Trang An Boat Ride & Mua Cave',
      'SP3 Luxury Overnight Train to Sapa',
      'Rong May Glass Bridge, Rainbow Slide & Alpine Coaster',
      'Cat Cat Village & Fansipan Peak Cable Car',
      'Hoi An Ancient Town, Coconut Basket Ride & Lantern Boat',
      'Ba Na Hills, Golden Bridge, Fantasy Park & French Village',
      'South Phu Quoc 3 Island Tour by Speed Boat',
      'Hon Thom Longest Cable Car & Aquatopia Water Park',
      'Kiss Bridge & Sunset Town',
      'VinWonders Theme Park & Grand World Venice Boat Ride'
    ],
    overviewPoints: [
      'Route: 2N Hanoi - 2N Sapa - 2N Danang - 2N Phu Quoc',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Phu Quoc.',
      'Summary: 4 Cities, 17 Transfers, 11 Experiences, 8 Meals, Visa, Trip Guide.',
      'Major Highlights: Hanoi Train Street & Beer Street, Ninh Binh Trang An & Mua Cave, Sapa Glass Bridge & Alpine Coaster, Fansipan Peak, Hoi An Ancient Town & Lantern Boat, Ba Na Hills & Golden Bridge, Phu Quoc 3-Island Speedboat, Hon Thom Cable Car, Kiss Bridge, VinWonders & Grand World.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hanoi Arrival, Hanoi City Tour, Evening visit Train Street & Beer Street',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, meet your tour representative, and transfer to your hotel in central Hanoi Old Quarter.',
          'Check in at Babylon Grand Hotel / Similar and refresh.',
          'Embark on a guided city tour of Hanoi Old Quarters.',
          'Experience Hanoi on a traditional Cyclo tour through bustling French-colonial streets.',
          'Visit the iconic Hanoi Train Street and experience famous Vietnamese coffee / drinks.',
          'Experience the most lively nightlife street of Hanoi - Ta Hien Beer Street.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh - Trang An - Mua Cave, Overnight Train to Sapa',
        description: [
          'Enjoy an early morning breakfast at the hotel.',
          'Embark on a full-day excursion to Ninh Binh, often called the "Ha Long Bay on Land".',
          'Experience the iconic Trang An boat ride through emerald waterways and majestic karst caves.',
          'Visit the ancient capital of Hoa Lu and learn about Vietnam’s royal dynasties.',
          'Hike up to the panoramic viewpoint at Mua Cave to capture a breathtaking sunset.',
          'Later, transfer back to Hanoi and board the SP3 Luxury Overnight Train to Sapa (22:00 – 05:55 hrs).',
          'Overnight journey in 4-berth air-conditioned sleeper train cabin.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Sapa Rong May Glass Bridge, Rainbow Slide, Alpine Coaster & Cat Cat Village',
        description: [
          'Arrive early morning around 5:00 AM in Sapa, transfer to hotel, early check-in, relax & rest.',
          'After breakfast, visit the thrilling Rong May Glass Bridge with optional ziplining.',
          'Experience the iconic Rainbow Slide & Alpine Coaster ride amidst the misty mountains.',
          'Trek down the scenic trail to Cat Cat Village, home to the Black H’mong ethnic community, with traditional water wheels and waterfalls.',
          'Evening at leisure to explore Sapa shopping streets, night cafes, and markets.',
          'Overnight stay in Sapa.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Fansipan Peak with Muong Hoa Train & Cable Car, Sleeper Bus Transfer from Sapa to Hanoi',
        description: [
          'Enjoy an early morning breakfast with mountain views.',
          'After breakfast, visit Fansipan Peak ("Roof of Indochina" at 3,143m) taking the Muong Hoa mountain train & Sun World cable car.',
          'Marvel at the giant Buddha statue, cloud ocean, and sweeping views of Hoang Lien Son range.',
          'Later, board your sleeper bus transfer from Sapa to Hanoi.',
          'Reach Hanoi by evening and spend time at leisure enjoying nightlife in Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Hanoi to Da Nang Flight, Hoi An Ancient Town Exploration',
        description: [
          'Enjoy early morning packed breakfast and transfer to Noi Bai Airport for your flight to Da Nang.',
          'Arrive in Da Nang and board your transfer for Hoi An (most iconic ancient town of Vietnam).',
          'Enjoy the iconic Coconut Basket Boat ride in Cam Thanh water coconut forest.',
          'Experience Hoi An Lantern Village paddling on bicycle past centuries-old merchant houses.',
          'In the evening, take a magical lantern boat ride along the Hoai River.',
          'Transfer and check-in to your hotel in Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Visit Ba Na Hills Cable Car, Golden Bridge, Fantasy Park, French Village & Dragon Bridge',
        description: [
          'Relaxing morning breakfast at the hotel.',
          'Visit Ba Na Hills via two-way world-record cable car ride.',
          'Walk across the world-famous Golden Bridge held aloft by giant stone hands.',
          'Explore Fantasy Park, French Village, Le Jardin D’Amour flower gardens, and Debay Wine Cellar.',
          'Visit the iconic Dragon Bridge in Da Nang.',
          'Relaxing evening on the beach; explore cafes and nightlife.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Flight to Phu Quoc Island, 3 Island Speedboat Tour, Hon Thom Cable Car & Kiss Bridge',
        description: [
          'After breakfast, transfer to Da Nang Airport for your flight to Phu Quoc Island.',
          'Arrive in Phu Quoc and embark on the South Island 3-Island Speedboat Tour (Gam Ghi Island, Xuong Island & May Rut Island).',
          'Snorkel pristine coral reefs, swim, and relax on white sand beaches.',
          'Experience the world’s longest over-sea cable car — Hon Thom Cable Car — and visit Aquatopia Water Park.',
          'In the evening, visit and take photos on the iconic Kiss Bridge.',
          'Spend time at leisure exploring Sunset Town.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Adventure in Phu Quoc: VinWonders Theme Park & Grand World',
        description: [
          'After a relaxing morning breakfast at the resort.',
          'Visit VinWonders, Vietnam’s premier theme park with thrilling coasters, water park, and giant aquarium.',
          'In the evening, visit Grand World Phu Quoc—"The Sleepless City".',
          'Experience the Venice Gondola Boat Ride, Teddy Bear Museum, and watch the Tinh Hoa Vietnam / Fountain Show.',
          'Explore local nightlife and enjoy the evening at leisure.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Departure from Phu Quoc - Amazing Adventure Concludes',
        description: [
          'Enjoy your final breakfast at the resort and complete check-out.',
          'Board scheduled airport transfer as per group departure timing.',
          'Depart Vietnam with unforgettable memories and stories to take home.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Ground transfer by Private minibus, joining sleeping bus & luxury train as mentioned',
      'Wanderphilia Guide plus local guide',
      'Guided Hanoi city tour of Old Quarters',
      'Hanoi Cycle Tour (Cyclo)',
      'Ninh Binh Trang An boat trip, Mua Cave & Hoa Lu Ancient Capital',
      'Rong May Glass Bridge, Cat Cat Village trail, slide & Alpine Coaster in Sapa',
      'Cable car Fansipan with roundtrip Muong Hoa train',
      'Hoi An Coconut basket ride, explore Hoi An by cycle, and evening lantern boat ride experience',
      'Visit Ba Na Hills Cable Car, Golden Bridge, Fantasy Park & French Village & Visit Dragon Bridge',
      '3 Island Tour in Phu Quoc by Speed Boat (Gam Ghi Island, Xuong Island & May Rut Island)',
      'Hon Thom Cable Car Experience & visit Aquatopia Water Park',
      'Kiss Bridge visit & Sunset Town exploration',
      'VinWonders Theme Park entry ticket',
      'Grand World Phu Quoc visit with Venice Boat Ride & Tinh Hoa Show experience',
      'Bottles of water on tours (2 bottles/pax/day)',
      'Hotels accommodation with daily Breakfast (Double & Triple Sharing)',
      'One way train ticket for overnight (4-berth/cabin SP3)',
      'One way by sleeping day bus from Sapa to Hanoi (single cabin)',
      'Vietnam E-Visa'
    ],
    notIncluded: [
      'Meals other than those mentioned in the itinerary (Lunch & Dinner)',
      'Compulsory tipping for guide & driver: $3 USD/pax/day',
      'Government Taxes & Charges (GST & TCS as applicable extra)',
      'Domestic flights (Hanoi to Da Nang & Da Nang to Phu Quoc) and International flights',
      'Visa stamping / embassy fees if applicable beyond standard e-visa service',
      'Single supplement for solo room occupancy',
      'Personal expenses, laundry, telephone calls, drinks, and other items not mentioned above'
    ],
    stays: [
      'Hanoi: La Siene / Babylon Grand Hotel / Similar',
      'Sapa: Sapa Village / Similar',
      'Da Nang: Sepon Blue / Similar',
      'Phu Quoc: Gaia / Similar'
    ],
    batchDates: [
      {
        month: 'October',
        ranges: ['2nd Oct - 10th Oct']
      },
      {
        month: 'November',
        ranges: ['14th Nov - 22nd Nov', '21st Nov - 29th Nov']
      },
      {
        month: 'December',
        ranges: ['12th Dec - 20th Dec', '19th Dec - 27th Dec', '26th Dec - 3rd Jan']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹62,499' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    cancellationPolicy: [
      'More than 30 days before departure – Cancellation charges as per actual expenses incurred and supplier policies.',
      '30 to 16 days before departure – 50% of the total package cost.',
      '15 to 08 days before departure – 75% of the total package cost.',
      '07 days or less before departure / No Show – 100% of the total package cost.'
    ],
    note: [
      '50% advance payment is required to confirm the booking and secure all travel services.',
      'Balance 50% payment must be received at least 15 days prior to departure.',
      'All bookings are subject to availability and confirmation from respective suppliers at the time of payment.',
      'Any increase in taxes, government levies, fuel surcharges, or currency fluctuations before final payment may be charged additionally.',
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '41',
    title: '9 Days Best Of Vietnam with Sapa Group Trip',
    slug: 'best-of-vietnam-with-sapa-group-trip',
    image: '/images/vietnam-sapa.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Embark on the ultimate 9-day journey through the natural, cultural, and historical highlights of Vietnam. Hike through the stunning rice terraces of Sapa and learn about mountain cultures in Cat Cat Village. Climb Fansipan peak on the legendary cable car and enjoy views from the Glass Bridge. Explore Hanoi's historic landmarks, and cruise past limestone karsts on a luxury Ha Long Bay cruise. Travel south to Da Nang, step on the famous Golden Bridge at Ba Na Hills, take traditional basket boat rides, stroll Hoi An Ancient Town's lantern-lit streets, and explore Ho Chi Minh City's landmarks and the historic Cu Chi Tunnels. A comprehensive journey through Vietnam's best landmarks.",
    duration: 9,
    nights: 8,
    price: 69999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    inclusionsSummary: {
      hotels: 4,
      transfers: 14,
      experiences: 9,
      meals: 8,
      visa: true,
      tripGuide: true,
    },
    highlights: [
      'Hanoi',
      'Sapa',
      'Ha Long Bay Luxury Cruise',
      'Danang',
      'Golden Bridge',
      'Fantasy Park',
      'Ho Chi Minh City',
      'Bana Hills',
      'Cu Chi Tunnel'
    ],
    overviewPoints: [
      'Route: Hanoi → Sapa → Hanoi → Ha Long Bay → Da Nang → Hoi An → Ba Na Hills → Ho Chi Minh City',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Ho Chi Minh City.',
      'Major Highlights: Fansipan Peak & Glass Bridge in Sapa, Hanoi City Tour, Ha Long Bay Day Cruise, Ba Na Hills & Golden Bridge, Coconut Forest, Hoi An Ancient Town & Lantern Boat Ride, Saigon City Sightseeing, and Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival In Hanoi & Transfer To Sapa | Evening At Leisure',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete immigration, and meet our tour representative.',
          'Board your scheduled luxury limousine / sleeper bus for a scenic highland journey to Sapa.',
          'Wind through lush pine-covered valleys, misty peaks, and terraced rice hillsides.',
          'Arrive in Sapa mountain town, check in to your hotel, and relax.',
          'Spend the evening at leisure exploring Sapa Town square, the Stone Church, and cozy alpine cafes.',
          'Overnight stay in Sapa.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Sapa Sightseeing Tour | Fansipan Peak, Glass Bridge & Cat Cat Village',
        description: [
          'Enjoy breakfast at the hotel and set off for Fansipan Peak—the "Roof of Indochina" at 3,143m.',
          'Ride the Sun World cable car soaring high above the Muong Hoa Valley to reach the summit.',
          'Explore grand pagodas, the giant bronze Buddha, and panoramic viewing platforms on the peak.',
          'Visit the Rong May Glass Bridge and gaze down through glass walkways into sheer mountain canyons.',
          'Trek down through the picturesque Hmong tribal hamlet of Cat Cat Village with its cascades and waterwheels.',
          'Return to Sapa town in the late afternoon for evening leisure.',
          'Overnight stay in Sapa.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Sapa To Hanoi | Hanoi Half-Day City Tour',
        description: [
          'Savor breakfast at the hotel, check out, and board your return limousine/sleeper transfer to Hanoi.',
          'Arrive in Hanoi in the afternoon, check in to your hotel, and set out for a guided city tour.',
          'Visit the historic Ho Chi Minh Complex, Ba Dinh Square, and the unique lotus-shaped One Pillar Pagoda.',
          'Explore the Temple of Literature, Vietnam’s first national university dating back to 1070.',
          'Stroll around Hoan Kiem Lake, cross the red Huc Bridge to Ngoc Son Temple, and explore the bustling 36 Old Quarter streets.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Ha Long Bay | Luxury Day Cruise, Kayaking & Buffet Lunch.',
        description: [
          'Enjoy an early breakfast at the hotel and board transfers across the Red River Delta to Tuan Chau Marina.',
          'Embark on a luxury day cruise across UNESCO-listed Ha Long Bay amidst soaring limestone pillars.',
          'Savor a lavish seafood and Vietnamese buffet lunch served in the panoramic dining salon.',
          'Kayak or take a bamboo sampan through tranquil lagoons, sea grottoes, and limestone arches.',
          'Relax on the open sun deck for a lively sunset party with music, refreshments, and sea breezes.',
          'Disembark at the marina and transfer back to Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 5,
        title: 'Hanoi To Da Nang | Evening At Leisure.',
        description: [
          'Have breakfast at the hotel, complete check-out, and transfer to Hanoi Airport.',
          'Board your domestic flight to Da Nang (approx. 1 hour 20 minutes).',
          'Arrive in Da Nang, meet your local guide, and transfer to your coastal hotel for check-in.',
          'Spend the afternoon relaxing on white sandy shores of My Khe Beach.',
          'In the evening, stroll along the Han River waterfront to witness the illuminated Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang | Marble Mountain, Coconut Forest, Hoi An Ancient Town & Lantern Boat Ride',
        description: [
          'Enjoy breakfast at the hotel and depart for the sacred Marble Mountains.',
          'Climb stone steps to explore Huyen Khong Cave, Tam Thai Pagoda, and panoramic coastal viewpoints.',
          'Proceed to Cam Thanh Coconut Village and board traditional spinning bamboo basket boats through nipa palm canals.',
          'Head into UNESCO World Heritage town of Hoi An, walking past Chinese Assembly Halls and the Japanese Covered Bridge.',
          'At dusk, board a wooden lantern boat on the Hoai River to release candlelit flower lanterns.',
          'Return to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Ba Na Hills Day Trip | Cable Car, Golden Bridge, Fantasy Park & French Village.',
        description: [
          'Savor breakfast at the hotel and journey to the base of Ba Na Hills.',
          'Ride the world-record cable car over lush rainforests and waterfalls up to the mountain resort.',
          'Walk across the world-famous Golden Hands Bridge held aloft by colossal stone hands.',
          'Explore the French Village, Le Jardin D’Amour flower gardens, and Linh Ung Pagoda.',
          'Enjoy free access to rides, 4D/5D attractions, and arcade games at Fantasy Park.',
          'Descend by cable car in the late afternoon and return to Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Da Nang To Ho Chi Minh City | Evening At Leisure.',
        description: [
          'Have breakfast at the hotel, complete check-out, and transfer to Da Nang Airport.',
          'Board your flight to Ho Chi Minh City (Saigon).',
          'Arrive in Saigon, meet your representative, and transfer to your central hotel for check-in.',
          'Spend the evening strolling along Nguyen Hue Walking Street, admiring Saigon Opera House and the French colonial City Hall.',
          'Optionally visit Bui Vien Walking Street to experience Saigon’s energetic nightlife.',
          'Overnight stay in Ho Chi Minh City.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Explore Cu Chi Tunnels | Depart With A Lot Of Happy Memories',
        description: [
          'Enjoy breakfast at the hotel and check out of your room.',
          'Depart for the historic Cu Chi Tunnels, an immense 250km underground network from the Vietnam War.',
          'Crawl through preserved tunnels, see hidden trapdoors, field hospitals, and weapon workshops.',
          'Optionally test your aim at the firing range with historic AK-47 rifles.',
          'Transfer directly to Tan Son Nhat International Airport in Ho Chi Minh City for your onward flight.',
          'Depart with memories of an unforgettable journey from North to South Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '08 Nights Accommodation based on double/twin sharing room as per the itinerary',
      'A total of 9 meals included Breakfast from Day 2 to Day 9 and Lunch on Day 4',
      'Hanoi to Sapa & Sapa to Hanoi VIA Sleeper or Limo Bus',
      'Sun World Fansipan Legend With Cable car ticket',
      'Glass Bridge Ticket',
      'Cat Cat Village Tour',
      'Half-day Hanoi City tour',
      'Halong Bay day tour with onboard Cruise Lunch and Kayaking',
      'Full Day Bana - Hill Tour with Cable Car and tickets to Golden Bridge, French Village, Fantasy Park (with rides)',
      'Hoi An Ancient Town Tour',
      'Basket Boat Ride in Coconut Forest and Lantern boat ride on Hoai River',
      'Cu Chi Tunnels Tour',
      'All entrance fees and sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per program',
      'Local English-speaking guides in Vietnam',
      'Bottles of mineral water on tour day.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Sapa: Deluxe Room / Similar',
      'Hanoi: Deluxe Room / Similar',
      'Da Nang: Deluxe Room / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['10th July - 18th July', '24th July - 1st Aug']
      },
      {
        month: 'August',
        ranges: ['13th Aug - 21st Aug', '21st Aug - 29th Aug']
      },
      {
        month: 'September',
        ranges: ['11th Sept - 19th Sept', '25th Sept - 3rd Oct']
      },
      {
        month: 'October',
        ranges: ['2nd Oct - 10th Oct', '16th Oct - 24th Oct']
      },
      {
        month: 'November',
        ranges: ['5th Nov - 13th Nov', '13th Nov - 21st Nov', '20th Nov - 27th Nov']
      },
      {
        month: 'December',
        ranges: ['3rd Dec - 11th Dec', '11th - 19th Dec']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹69,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '42',
    title: '8 Days Highlights of Vietnam with Sapa Group Trip',
    slug: 'highlights-of-vietnam-with-sapa-group-trip',
    image: '/images/vietnam-highlights.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Embark on an incredible 8-day group trip highlighting the very best of Vietnam. Hike the scenic, mist-shrouded hills of Sapa and experience traditional Hmong culture in Cat Cat Village. Climb Fansipan peak on the legendary cable car, explore the historic Old Quarter and Ho Chi Minh Complex in Hanoi, and cruise the breathtaking karsts of Ha Long Bay on a luxury day cruise. Travel south to Da Nang, stroll down lantern-lit canals in the UNESCO World Heritage town of Hoi An, and step onto the famous Golden Bridge at Ba Na Hills. A perfect adventure covering Vietnam's top landmarks.",
    duration: 8,
    nights: 7,
    price: 59999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    inclusionsSummary: {
      hotels: 4,
      transfers: 14,
      experiences: 9,
      meals: 8,
      visa: true,
      tripGuide: true,
    },
    highlights: [
      'Hanoi',
      'Sapa',
      'Ha Long Bay Luxury Cruise',
      'Danang',
      'Golden Bridge',
      'Fantasy Park',
      'Hoi An Ancient Town',
      'Bana Hills'
    ],
    overviewPoints: [
      'Route: Hanoi → Sapa → Hanoi → Ha Long Bay → Da Nang → Hoi An → Ba Na Hills',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Da Nang.',
      'Major Highlights: Fansipan Peak & Glass Bridge in Sapa, Hanoi City Tour, Ha Long Bay Luxury Day Cruise, Marble Mountains, Coconut Village Basket Boat, Hoi An Ancient Town & Lantern Boat Ride, Golden Bridge & Ba Na Hills.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival In Hanoi & Transfer To Sapa | Evening At Leisure',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete immigration, and meet our tour representative.',
          'Board your scheduled luxury limousine / sleeper bus for a scenic highland journey to Sapa.',
          'Wind through lush pine-covered valleys, misty peaks, and terraced rice hillsides.',
          'Arrive in Sapa mountain town, check in to your hotel, and relax.',
          'Spend the evening at leisure exploring Sapa Town square, the Stone Church, and cozy alpine cafes.',
          'Overnight stay in Sapa.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Sapa Sightseeing Tour | Fansipan Peak, Glass Bridge & Cat Cat Village',
        description: [
          'Enjoy breakfast at the hotel and set off for Fansipan Peak—the "Roof of Indochina" at 3,143m.',
          'Ride the Sun World cable car soaring high above the Muong Hoa Valley to reach the summit.',
          'Explore grand pagodas, the giant bronze Buddha, and panoramic viewing platforms on the peak.',
          'Visit the Rong May Glass Bridge and gaze down through glass walkways into sheer mountain canyons.',
          'Trek down through the picturesque Hmong tribal hamlet of Cat Cat Village with its cascades and waterwheels.',
          'Return to Sapa town in the late afternoon for evening leisure.',
          'Overnight stay in Sapa.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Sapa To Hanoi | Hanoi Half-Day City Tour',
        description: [
          'Savor breakfast at the hotel, check out, and board your return limousine/sleeper transfer to Hanoi.',
          'Arrive in Hanoi in the afternoon, check in to your hotel, and set out for a guided city tour.',
          'Visit the historic Ho Chi Minh Complex, Ba Dinh Square, and the unique lotus-shaped One Pillar Pagoda.',
          'Explore the Temple of Literature, Vietnam’s first national university dating back to 1070.',
          'Stroll around Hoan Kiem Lake, cross the red Huc Bridge to Ngoc Son Temple, and explore the bustling 36 Old Quarter streets.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Ha Long Bay | Luxury Day Cruise, Kayaking & Buffet Lunch.',
        description: [
          'Enjoy an early breakfast at the hotel and board transfers across the Red River Delta to Tuan Chau Marina.',
          'Embark on a luxury day cruise across UNESCO-listed Ha Long Bay amidst soaring limestone pillars.',
          'Savor a lavish seafood and Vietnamese buffet lunch served in the panoramic dining salon.',
          'Kayak or take a bamboo sampan through tranquil lagoons, sea grottoes, and limestone arches.',
          'Relax on the open sun deck for a lively sunset party with music, refreshments, and sea breezes.',
          'Disembark at the marina and transfer back to Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 5,
        title: 'Hanoi To Da Nang | Evening At Leisure.',
        description: [
          'Have breakfast at the hotel, complete check-out, and transfer to Hanoi Airport.',
          'Board your domestic flight to Da Nang (approx. 1 hour 20 minutes).',
          'Arrive in Da Nang, meet your local guide, and transfer to your coastal hotel for check-in.',
          'Spend the afternoon relaxing on white sandy shores of My Khe Beach.',
          'In the evening, stroll along the Han River waterfront to witness the illuminated Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang | Marble Mountain, Coconut Forest, Hoi An Ancient Town & Lantern Boat Ride',
        description: [
          'Enjoy breakfast at the hotel and depart for the sacred Marble Mountains.',
          'Climb stone steps to explore Huyen Khong Cave, Tam Thai Pagoda, and panoramic coastal viewpoints.',
          'Proceed to Cam Thanh Coconut Village and board traditional spinning bamboo basket boats through nipa palm canals.',
          'Head into UNESCO World Heritage town of Hoi An, walking past Chinese Assembly Halls and the Japanese Covered Bridge.',
          'At dusk, board a wooden lantern boat on the Hoai River to release candlelit flower lanterns.',
          'Return to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Ba Na Hills Day Trip | Cable Car, Golden Bridge, Fantasy Park & French Village.',
        description: [
          'Savor breakfast at the hotel and journey to the base of Ba Na Hills.',
          'Ride the world-record cable car over lush rainforests and waterfalls up to the mountain resort.',
          'Walk across the world-famous Golden Hands Bridge held aloft by colossal stone hands.',
          'Explore the French Village, Le Jardin D’Amour flower gardens, and Linh Ung Pagoda.',
          'Enjoy free access to rides, 4D/5D attractions, and arcade games at Fantasy Park.',
          'Descend by cable car in the late afternoon and return to Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Depart With A Lot Of Happy Memories',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your scheduled transfer to Da Nang International Airport for your departure flight.',
          'Depart Vietnam with lifelong memories of northern mountains, misty peaks, limestone bays, and ancient lantern-lit towns.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '07 Nights Accommodation based on double/twin sharing room as per the itinerary',
      'A total of 8 meals included Breakfast from Day 2 to Day 8 and Lunch on Day 2',
      'Hanoi to Sapa & Sapa to Hanoi VIA Sleeper or Limo Bus',
      'Sun World Fansipan Legend With Cable car ticket',
      'Glass Bridge Ticket',
      'Cat Cat Village Tour',
      'Half-day Hanoi City tour',
      'Halong Bay day tour with Sunset party and Kayaking',
      'Marble Mountains Tour',
      'Coconut Village Tour with Basket Boat ride',
      'Hoi An Ancient Town Tour',
      'Lantern boat ride on Hoai River',
      'Full Day Bana Hill Tour with Cable Car and tickets to Golden Bridge, French Village, Fantasy Park (with rides)',
      'Sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per the program',
      'Local English-speaking guides in Vietnam',
      'Bottles of mineral water on the tour day',
      'Fixed Airport Pick-up & Drop-off'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Sapa: Deluxe Room / Similar',
      'Hanoi: Deluxe Room / Similar',
      'Da Nang: Deluxe Room / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['10th July - 17th July', '24th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['13th Aug - 20th Aug', '21st Aug - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['11th Sept - 18th Sept', '25th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['2nd Oct - 11th Oct', '16th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['5th Nov - 12th Nov', '13th Nov - 20th Nov', '20th Nov - 27th Nov']
      },
      {
        month: 'December',
        ranges: ['3rd Dec - 10th Dec', '11th - 18th Dec']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹59,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '43',
    title: '11 Days Wonders Of Vietnam with Sapa & Phu Quoc Group Trip',
    slug: 'wonders-of-vietnam-with-sapa-and-phu-quoc-group-trip',
    image: '/images/vietnam-wonders.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Experience the ultimate 11-day group trip covering the complete wonders of Vietnam. Explore Sapa's misty peaks, climb Fansipan Legend on the scenic cable car, walk Sapa's Glass Bridge, and stroll the paths of Cat Cat Village. Experience Hanoi's historic landmarks and cruise through Ha Long Bay's dramatic karsts on a luxury day cruise. Take a flight to Da Nang, visit the Marble Mountains, ride basket boats in Coconut Forest, walk through lantern-lined streets in Hoi An, and step on the famous Golden Bridge at Ba Na Hills. Continue to Phu Quoc Island to relax on Long Beach, visit Grand World, and take speedboat hopping tours of the southern islands and Aquatopia waterpark. A comprehensive, power-packed travel adventure.",
    duration: 11,
    nights: 10,
    price: 82999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    highlights: [
      'Hanoi',
      'Sapa',
      'Ha Long Bay Luxury Cruise',
      'Danang',
      'Golden Bridge',
      'Fantasy Park',
      'Ho Chi Minh City',
      'Bana Hills',
      'Phu Quoc'
    ],
    overviewPoints: [
      'Route: Hanoi → Sapa → Hanoi → Ha Long Bay → Da Nang → Hoi An → Ba Na Hills → Phu Quoc',
      'Duration: 10 Nights / 11 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Phu Quoc.',
      'Major Highlights: Fansipan Legend & Glass Bridge in Sapa, Hanoi City Tour, Ha Long Bay Luxury Day Cruise, Golden Bridge & Ba Na Hills, Coconut Forest & Hoi An Lantern Boat Ride, Phu Quoc 4-Islands Tour & Aquatopia Water Park.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival In Hanoi & Transfer To Sapa | Evening At Leisure',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete immigration, and meet our representative.',
          'Board your scheduled luxury limousine / sleeper bus for a scenic highland journey to Sapa.',
          'Travel through misty mountain valleys and terraced rice hillsides of the Hoang Lien Son range.',
          'Arrive in Sapa, check in to your hotel, and relax.',
          'Spend the evening at leisure exploring Sapa Town square, the Stone Church, and local alpine cafes.',
          'Overnight stay in Sapa.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Sapa Sightseeing Tour | Fansipan Peak, Glass Bridge & Cat Cat Village',
        description: [
          'Enjoy breakfast at the hotel and set off for Fansipan Peak—the "Roof of Indochina" at 3,143m.',
          'Ride the Sun World cable car soaring over the misty Muong Hoa Valley to reach the summit.',
          'Explore grand pagodas, the giant bronze Buddha, and scenic summit platforms.',
          'Visit the Rong May Glass Bridge for exhilarating views looking down into sheer mountain gorges.',
          'Trek down through the picturesque Hmong tribal village of Cat Cat with its waterfalls and waterwheels.',
          'Return to Sapa town for an evening at leisure.',
          'Overnight stay in Sapa.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Sapa To Hanoi | Hanoi Half-Day City Tour',
        description: [
          'Savor breakfast at the hotel, check out, and board your return limousine/sleeper transfer to Hanoi.',
          'Arrive in Hanoi, check in to your hotel, and embark on a guided cultural city tour.',
          'Visit the historic Ho Chi Minh Complex, Ba Dinh Square, and the lotus-shaped One Pillar Pagoda.',
          'Explore the Temple of Literature, Vietnam’s ancient first imperial university.',
          'Stroll around Hoan Kiem Lake, cross the red Huc Bridge to Ngoc Son Temple, and explore the bustling 36 Old Quarter streets.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Ha Long Bay | Luxury Day Cruise, Kayaking & Buffet Lunch.',
        description: [
          'Enjoy an early breakfast at the hotel and board transfers across the Red River Delta to Tuan Chau Marina.',
          'Board a luxury day cruise and glide through UNESCO-listed Ha Long Bay surrounded by thousands of limestone karsts.',
          'Savor a lavish seafood and Vietnamese buffet lunch in the panoramic dining salon.',
          'Kayak or take a bamboo sampan through hidden emerald lagoons and sea caves.',
          'Enjoy an upper-deck sunset party with music, refreshments, and sea breezes before returning to the pier.',
          'Transfer back to Hanoi in the evening.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 5,
        title: 'Hanoi To Da Nang | Evening At Leisure.',
        description: [
          'Have breakfast at the hotel, complete check-out, and transfer to Hanoi Airport.',
          'Board your short domestic flight to the coastal city of Da Nang.',
          'Meet your local guide upon arrival and transfer to your beachfront hotel for check-in.',
          'Spend the afternoon relaxing on white sandy shores of My Khe Beach.',
          'In the evening, stroll along the Han River waterfront to view the illuminated Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang | Marble Mountain, Coconut Forest, Hoi An Ancient Town & Lantern Boat Ride',
        description: [
          'Enjoy breakfast at the hotel and depart for the sacred Marble Mountains.',
          'Climb stone steps to explore Huyen Khong Cave, Tam Thai Pagoda, and panoramic coastal viewpoints.',
          'Proceed to Cam Thanh Coconut Village and board traditional spinning bamboo basket boats through nipa palm canals.',
          'Head into UNESCO World Heritage town of Hoi An, walking past Chinese Assembly Halls and the Japanese Covered Bridge.',
          'At dusk, board a wooden lantern boat on the Hoai River to release candlelit flower lanterns.',
          'Return to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Ba Na Hills Day Trip | Cable Car, Golden Bridge, Fantasy Park & French Village.',
        description: [
          'Savor breakfast at the hotel and journey to the base of Ba Na Hills.',
          'Ride the world-record cable car over lush rainforests and waterfalls up to the mountain resort.',
          'Walk across the world-famous Golden Hands Bridge held aloft by colossal stone hands.',
          'Explore the French Village, Le Jardin D’Amour flower gardens, and Linh Ung Pagoda.',
          'Enjoy free access to rides, 4D/5D attractions, and arcade games at Fantasy Park.',
          'Descend by cable car in the late afternoon and return to Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Da Nang To Phu Quoc | Island Leisure.',
        description: [
          'Have breakfast at the hotel, complete check-out, and transfer to Da Nang Airport.',
          'Board your domestic flight to Phu Quoc Island, the tropical pearl of southern Vietnam.',
          'Arrive at Phu Quoc Airport, transfer to your beach resort, and complete check-in.',
          'Spend the afternoon sunbathing on Long Beach or enjoying the resort swimming pool.',
          'In the evening, visit Duong Dong Night Market to sample fresh grilled seafood and island delicacies.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: '4 Islands Tour with Cable Car and Aquatopia Water Park.',
        description: [
          'Enjoy a tropical breakfast at the resort before morning pickup.',
          'Board a high-speed speedboat to explore southern islands: Gam Ghi, Xuong, May Rut, and Thom Island.',
          'Snorkel among pristine coral reefs in crystal-clear waters and relax on May Rut Beach.',
          'Relish a delicious island lunch with fresh local specialties.',
          'Arrive at Thom Island to enjoy exhilarating slides and wave pools at Aquatopia Water Park.',
          'Ride the world’s longest over-sea cable car back to An Thoi harbour with spectacular 360-degree ocean panoramas.',
          'Transfer back to your resort for evening leisure.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 10,
        title: 'Day at Leisure. Optional Tour to Vin Wonders and Vinpearl Safari Park.',
        description: [
          'Wake up to a leisurely breakfast at the resort with the day free to explore at your own pace.',
          'Optionally visit Vinpearl Safari, Vietnam’s premier open wildlife sanctuary, to view lions, rhinos, and giraffes.',
          'Optionally explore VinWonders theme park with its giant Neptune palace aquarium and rollercoasters.',
          'In the evening, optionally visit Grand World Phu Quoc to stroll illuminated Venetian canals and watch the water show.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 11,
        title: 'Departure from Phu Quoc. Depart with a lot of happy memories.',
        description: [
          'Enjoy your final tropical breakfast at the resort and complete check-out.',
          'Board your scheduled transfer to Phu Quoc International Airport for your departure flight.',
          'Depart Vietnam with unforgettable memories of mountains, bays, heritage towns, and tropical islands.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '10 Nights Accommodation based on double/twin sharing room as per the itinerary',
      'A total of 11 meals included Breakfast from Day 2 to Day 11 and Lunch on Day 4',
      'Hanoi to Sapa & Sapa to Hanoi VIA Sleeper or Limo Bus',
      'Sun World Fansipan Legend With Cable car ticket',
      'Glass Bridge Ticket',
      'Cat Cat Village Tour',
      'Half-day Hanoi City tour',
      'Halong Bay day tour with onboard Cruise Lunch and Kayaking',
      'Marble Mountains Tour',
      'Coconut Village Tour with Basket Boat ride',
      'Hoi An Ancient Town Tour',
      'Lantern boat ride on Hoai River',
      'Full Day Bana Hill Tour with Cable Car and tickets to Golden Bridge, French Village, Fantasy Park (with rides)',
      '4 Island Hopping Tour (cable car ticket and speedboat included) + Aquatopia waterpark',
      'Sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per the program',
      'Local English-speaking guides in Vietnam',
      'Bottles of mineral water on the tour day',
      'Fixed Airport Pick-up & Drop-off'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Sapa: Deluxe Room / Similar',
      'Hanoi: Deluxe Room / Similar',
      'Da Nang: Deluxe Room / Similar',
      'Phu Quoc: Deluxe Room / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['10th July - 20th July', '24th July - 3rd Aug']
      },
      {
        month: 'August',
        ranges: ['13th Aug - 23rd Aug', '21st Aug - 31st Aug']
      },
      {
        month: 'September',
        ranges: ['11th Sept - 21st Sept', '25th Sept - 5th Oct']
      },
      {
        month: 'October',
        ranges: ['2nd Oct - 12th Oct', '16th Oct - 26th Oct']
      },
      {
        month: 'November',
        ranges: ['5th Nov - 15th Nov', '13th Nov - 21st Nov', '20th Nov - 30th Nov']
      },
      {
        month: 'December',
        ranges: ['3rd Dec - 13th Dec', '11th - 21st Dec']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹82,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '44',
    title: '7 Days Backpacking Vietnam with Hanoi , Ha Long Bay , Da Nang , Saigon Group Trip',
    slug: 'backpacking-vietnam-with-hanoi-ha-long-bay-da-nang-saigon-group-trip',
    image: '/images/vietnam-backpacking.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: "Join the ultimate 7-day backpacking group adventure across Vietnam. Start in the historic streets of Hanoi with a half-day city tour, see the famous Train Street, and cruise the emerald waters of Ha Long Bay on a luxury cruise. Travel south to Da Nang, climb the Marble Mountains, ride traditional basket boats, and walk the romantic lantern-lit streets of Hoi An. Explore Saigon (Ho Chi Minh City) and discover the historic Cu Chi Tunnels before departing. Perfect for budget-conscious explorers and backpackers looking to experience Vietnam's top highlights.",
    duration: 7,
    nights: 6,
    price: 32999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    highlights: [
      'Hanoi',
      'Ha Long Bay Luxury Cruise',
      'Danang',
      'Golden Bridge',
      'Fantasy Park',
      'Latern on Boat Tour',
      'Hoi An Ancient Tour',
      'Bana Hills',
      'Cu Chi Tunnel'
    ],
    overviewPoints: [
      'Route: Hanoi → Ha Long Bay → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City)',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Ha Long Bay Luxury Day Cruise, Marble Mountains, Coconut Forest & Hoi An Lantern Boat Ride, Saigon City Exploration, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi - Half-Day City Tour',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete customs, and meet our tour representative.',
          'Transfer to your central accommodation, check in, and refresh.',
          'Visit Tran Quoc Pagoda on West Lake and pass by the historic Ho Chi Minh Mausoleum complex.',
          'Experience the buzz of Hanoi Train Street, watching trains rumble past cozy trackside cafes.',
          'Stroll through the lively alleys of Hanoi Old Quarter and experience the nightlife on Ta Hien Beer Street.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ha Long Bay Luxury Cruise - Kayaking & Sunset Party',
        description: [
          'Enjoy breakfast and travel along the expressway to Tuan Chau Marina.',
          'Board a luxury day cruise across UNESCO World Heritage Ha Long Bay surrounded by towering limestone karsts.',
          'Savor a delicious seafood and Vietnamese buffet lunch on board.',
          'Kayak or take a bamboo sampan through hidden lagoons and sea caves.',
          'Enjoy an energetic upper-deck sunset party with music, refreshments, and panoramic bay views.',
          'Disembark at the marina and transfer back to Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Transfer from Hanoi to Da Nang. Day at Leisure.',
        description: [
          'Have breakfast, complete check-out, and transfer to Hanoi Airport.',
          'Board your short 1.5-hour domestic flight to the coastal city of Da Nang.',
          'Arrive in Da Nang, transfer to your hotel, and check in.',
          'Spend the afternoon relaxing on the sands of My Khe Beach.',
          'In the evening, stroll along the Han River to view the iconic Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Full Day Trip to Marble Mountain, Hoi An Ancient Town and Lantern on Boat Tour.',
        description: [
          'Enjoy breakfast and set out for the limestone peaks of the Marble Mountains.',
          'Climb to explore Huyen Khong Cave sanctuary, Tam Thai Pagoda, and panoramic coastal lookouts.',
          'Proceed to Cam Thanh Coconut Village for a fun spinning bamboo basket boat ride.',
          'Explore UNESCO-listed Hoi An Ancient Town, crossing the 17th-century Japanese Bridge and viewing historic merchant houses.',
          'At dusk, board a traditional wooden boat on the Hoai River to release glowing flower lanterns.',
          'Return to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Day Trip - Golden Bridge, Fantasy Park & French Village',
        description: [
          'Savor breakfast at the hotel and transfer to the base of Ba Na Hills.',
          'Ride the world-record cable car soaring above lush mountain rainforests and waterfalls.',
          'Walk along the breathtaking Golden Hands Bridge held high by giant stone hands.',
          'Explore the European-inspired French Village, Debay Wine Cellar, and Le Jardin D’Amour flower gardens.',
          'Enjoy indoor attractions, games, and 4D/5D theaters at Fantasy Park.',
          'Descend by cable car and return to Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang to Saigon. Spend the day at Leisure.',
        description: [
          'Have breakfast, complete check-out, and transfer to Da Nang Airport.',
          'Board your domestic flight to Ho Chi Minh City (Saigon).',
          'Arrive in Saigon, meet your representative, and transfer to your accommodation.',
          'Spend the afternoon and evening at leisure exploring Nguyen Hue Walking Street and the French colonial Opera House.',
          'Optionally visit Bui Vien Walking Street to experience Saigon’s buzzing nightlife.',
          'Overnight stay in Saigon.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Visit Cu Chi Tunnels | Depart with a lot of happy memories.',
        description: [
          'Enjoy breakfast and check out of your accommodation.',
          'Drive to the historic Cu Chi Tunnels network used during the Vietnam War.',
          'Crawl through preserved tunnels, see hidden trapdoors, underground bunkers, and weapon displays.',
          'Transfer directly to Tan Son Nhat International Airport in Ho Chi Minh City for your departure flight.',
          'Depart Vietnam with incredible memories of your backpacking journey from North to South.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '06 Nights Accommodation in hostel',
      'A total of 7 meals included Breakfast from Day 2 to Day 7 and Lunch on Day 2.',
      'Half-day Hanoi City tour',
      'Halong Bay day tour with onboard Cruise Lunch and Kayaking',
      'Full Day Bana - Hill Tour with Cable Car and tickets to Golden Bridge, French Village, Fantasy Park (with rides)',
      'Hoi An Ancient Town Tour',
      'Basket Boat Ride in Coconut Forest and Lantern boat ride on Hoai River',
      'Cu Chi Tunnels Tour',
      'All entrance fees and sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per program',
      'Local English-speaking guides in Vietnam',
      'Bottles of mineral water on tour day'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hostel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 18th July', '26th July - 1st Aug']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 21st Aug', '23rd Aug - 29th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 19th Sept', '27th Sept - 3rd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 10th Oct', '18th Oct - 24th Oct']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹32,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '45',
    title: '7 Days Mesmerising Vietnam Group Trip',
    slug: 'mesmerising-vietnam-group-trip',
    image: '/images/vietnam-mesmerising.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Uncover the magic of Vietnam on this mesmerising 7-day group trip. Stroll through Hanoi's historic Old Quarter and see the famous Train Street. Cruise past majestic limestone karsts and islets on a luxury Ha Long Bay day tour, including kayaking and a sunset party. Fly south to Da Nang, step onto the stunning Golden Bridge held by giant stone hands at Ba Na Hills, explore the caves of Marble Mountain, and experience a lantern boat ride in the UNESCO World Heritage town of Hoi An. End your adventure in Saigon (Ho Chi Minh City) with a trip through the historic Cu Chi Tunnels. The perfect balance of history, scenery, and culture.`,
    duration: 7,
    nights: 6,
    price: 47999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    highlights: [
      'Hanoi',
      'Ha Long Bay Luxury Cruise',
      'Danang',
      'Golden Bridge',
      'Fantasy Park',
      'Bana Hills',
      'Cu Chi Tunnel'
    ],
    overviewPoints: [
      'Route: Hanoi → Ha Long Bay → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City)',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Ha Long Bay Luxury Day Cruise, Marble Mountains, Coconut Forest & Hoi An Lantern Boat Ride, Ba Na Hills & Golden Bridge, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi - Half-Day City Tour',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete customs, and meet our representative.',
          'Transfer to your central hotel, check in, and refresh.',
          'Visit Tran Quoc Pagoda on West Lake and pass by the historic Ho Chi Minh Mausoleum complex.',
          'Experience the buzz of Hanoi Train Street, watching trains rumble past cozy trackside cafes.',
          'Stroll through the lively alleys of Hanoi Old Quarter and experience the nightlife on Ta Hien Beer Street.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ha Long Bay Luxury Cruise - Kayaking & Sunset Party',
        description: [
          'Enjoy breakfast and travel along the expressway to Tuan Chau Marina.',
          'Board a luxury day cruise across UNESCO World Heritage Ha Long Bay surrounded by towering limestone karsts.',
          'Savor a delicious seafood and Vietnamese buffet lunch on board.',
          'Kayak or take a bamboo sampan through hidden lagoons and sea caves.',
          'Enjoy an energetic upper-deck sunset party with music, refreshments, and panoramic bay views.',
          'Disembark at the marina and transfer back to Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Transfer from Hanoi to Da Nang. Day at Leisure.',
        description: [
          'Have breakfast, complete check-out, and transfer to Hanoi Airport.',
          'Board your short 1.5-hour domestic flight to the coastal city of Da Nang.',
          'Arrive in Da Nang, transfer to your hotel, and check in.',
          'Spend the afternoon relaxing on the sands of My Khe Beach.',
          'In the evening, stroll along the Han River to view the iconic Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Full Day Trip to Marble Mountain, Hoi An Ancient Town and Lantern on Boat Tour.',
        description: [
          'Enjoy breakfast and set out for the limestone peaks of the Marble Mountains.',
          'Climb to explore Huyen Khong Cave sanctuary, Tam Thai Pagoda, and panoramic coastal lookouts.',
          'Proceed to Cam Thanh Coconut Village for a fun spinning bamboo basket boat ride.',
          'Explore UNESCO-listed Hoi An Ancient Town, crossing the 17th-century Japanese Bridge and viewing historic merchant houses.',
          'At dusk, board a traditional wooden boat on the Hoai River to release glowing flower lanterns.',
          'Return to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Day Trip - Golden Bridge, Fantasy Park & French Village',
        description: [
          'Savor breakfast at the hotel and transfer to the base of Ba Na Hills.',
          'Ride the world-record cable car soaring above lush mountain rainforests and waterfalls.',
          'Walk along the breathtaking Golden Hands Bridge held high by giant stone hands.',
          'Explore the European-inspired French Village, Debay Wine Cellar, and Le Jardin D’Amour flower gardens.',
          'Enjoy indoor attractions, games, and 4D/5D theaters at Fantasy Park.',
          'Descend by cable car and return to Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang to Saigon. Spend the day at Leisure.',
        description: [
          'Have breakfast, complete check-out, and transfer to Da Nang Airport.',
          'Board your domestic flight to Ho Chi Minh City (Saigon).',
          'Arrive in Saigon, meet your representative, and transfer to your hotel.',
          'Spend the afternoon and evening at leisure exploring Nguyen Hue Walking Street and the French colonial Opera House.',
          'Optionally visit Bui Vien Walking Street to experience Saigon’s buzzing nightlife.',
          'Overnight stay in Saigon.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Cu Chi Tunnels and Departure',
        description: [
          'Enjoy breakfast and check out of your hotel.',
          'Drive to the historic Cu Chi Tunnels network used during the Vietnam War.',
          'Crawl through preserved tunnels, see hidden trapdoors, underground bunkers, and weapon displays.',
          'Transfer directly to Tan Son Nhat International Airport in Ho Chi Minh City for your departure flight.',
          'Depart Vietnam with incredible memories of your journey from Hanoi to Saigon.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '06 Nights Accommodation based on double/twin sharing room with daily buffet breakfast',
      'A total of 7 meals included Breakfast from Day 2 to Day 7 and Lunch on Day 2.',
      'Half-day Hanoi City tour',
      'Halong Bay day tour with onboard Cruise Lunch and Kayaking',
      'Full Day Bana - Hill Tour with Cable Car and tickets to Golden Bridge, French Village, Fantasy Park (with rides)',
      'Hoi An Ancient Town Tour',
      'Basket Boat Ride in Coconut Forest and Lantern boat ride on Hoai River',
      'Cu Chi Tunnels Tour',
      'All entrance fees and sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per program',
      'Local English-speaking guides in Vietnam.',
      'Bottles of mineral water on tour day'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 18th July', '26th July - 1st Aug']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 21st Aug', '23rd - 29th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 19th Sept', '27th Sept - 3rd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 10th Oct', '18th Oct - 24th Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 13th Nov', '15th Nov - 21st Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹47,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '46',
    title: '6 Days Best of Vietnam Group Trip',
    slug: 'best-of-vietnam-group-trip',
    image: '/images/vietnam-best.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Experience the highlights of Vietnam in 6 days. Walk through the bustling historic streets of Hanoi and check out the famous Train Street. Board a luxury day cruise to sail past the limestone islands of Ha Long Bay, go kayaking, and enjoy a sunset party. Travel to Da Nang, step onto the famous Golden Bridge at Ba Na Hills, take a basket boat ride in Cam Thanh Coconut Village, and wander the historic lantern-lit streets of Hoi An Ancient Town. The perfect introductory trip to Vietnam's north and central wonders.`,
    duration: 6,
    nights: 5,
    price: 36999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 16,
    tripType: 'International',
    showGetQuoteOnly: false,
    highlights: [
      'Hanoi',
      'Ha Long Bay Luxury Cruise',
      'Danang',
      'Golden Bridge',
      'Fantasy Park',
      'Hoi An',
      'Bana Hills'
    ],
    overviewPoints: [
      'Route: Hanoi → Ha Long Bay → Da Nang → Hoi An → Ba Na Hills',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Da Nang.',
      'Major Highlights: Hanoi Train Street & City Tour, Ha Long Bay Luxury Day Cruise, Marble Mountains, Coconut Village Basket Boat Tour, Hoi An Ancient Town & Lantern Boat Ride, Ba Na Hills & Golden Bridge.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi - Half-Day City Tour',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete immigration, and meet our tour representative.',
          'Transfer to your hotel in central Hanoi, check in, and refresh.',
          'Visit Tran Quoc Pagoda on West Lake and pass by the historic Ho Chi Minh Mausoleum complex.',
          'Experience the buzz of Hanoi Train Street, watching trains rumble past cozy trackside cafes.',
          'Stroll through the lively alleys of Hanoi Old Quarter and experience the nightlife on Ta Hien Beer Street.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ha Long Bay Luxury Cruise - Kayaking & Sunset Party',
        description: [
          'Enjoy breakfast and travel along the expressway to Tuan Chau Marina.',
          'Board a luxury day cruise across UNESCO World Heritage Ha Long Bay surrounded by towering limestone karsts.',
          'Savor a delicious seafood and Vietnamese buffet lunch on board.',
          'Kayak or take a bamboo sampan through hidden lagoons and sea caves.',
          'Enjoy an energetic upper-deck sunset party with music, refreshments, and panoramic bay views.',
          'Disembark at the marina and transfer back to Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Transfer from Hanoi to Da Nang. Day at Leisure.',
        description: [
          'Have breakfast, complete check-out, and transfer to Hanoi Airport.',
          'Board your short 1.5-hour domestic flight to the coastal city of Da Nang.',
          'Arrive in Da Nang, transfer to your hotel, and check in.',
          'Spend the afternoon relaxing on the sands of My Khe Beach.',
          'In the evening, stroll along the Han River to view the iconic Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Full Day Trip to Marble Mountain, Hoi An Ancient Town and Lantern on Boat Tour.',
        description: [
          'Enjoy breakfast and set out for the limestone peaks of the Marble Mountains.',
          'Climb to explore Huyen Khong Cave sanctuary, Tam Thai Pagoda, and panoramic coastal lookouts.',
          'Proceed to Cam Thanh Coconut Village for a fun spinning bamboo basket boat ride.',
          'Explore UNESCO-listed Hoi An Ancient Town, crossing the 17th-century Japanese Bridge and viewing historic merchant houses.',
          'At dusk, board a traditional wooden boat on the Hoai River to release glowing flower lanterns.',
          'Return to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Day Trip - Golden Bridge, Fantasy Park & French Village',
        description: [
          'Savor breakfast at the hotel and transfer to the base of Ba Na Hills.',
          'Ride the world-record cable car soaring above lush mountain rainforests and waterfalls.',
          'Walk along the breathtaking Golden Hands Bridge held high by giant stone hands.',
          'Explore the European-inspired French Village, Debay Wine Cellar, and Le Jardin D’Amour flower gardens.',
          'Enjoy indoor attractions, games, and 4D/5D theaters at Fantasy Park.',
          'Descend by cable car and return to Da Nang.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Departure from Da Nang. Take back a lot of happy memories.',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your scheduled transfer to Da Nang International Airport for your departure flight.',
          'Depart Vietnam with incredible memories of Hanoi, Ha Long Bay, Ba Na Hills, and Hoi An.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '05 Nights Accommodation based on double/twin sharing room with daily buffet breakfast',
      'A total of 6 meals included Breakfast from Day 2 to Day 6 and Lunch on Day 2.',
      'Half-day Hanoi City tour.',
      'Halong Bay day tour with Sunset party and Kayaking.',
      'Marble Mountains Tour.',
      'Coconut Village Tour with Basket Boat ride.',
      'Hoi An Ancient Town Tour.',
      'Lantern boat ride on Hoai River.',
      'Full Day Bana Hill Tour with Cable Car and tickets to Golden Bridge, French Village, Fantasy Park (with rides).',
      'Sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per the program.',
      'Local English-speaking guides in Vietnam.',
      'Bottles of mineral water on the tour day.',
      'Fixed Airport Pickup & Drop.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹36,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '47',
    title: '6 Days Romantic Escape Vietnam Couple Special',
    slug: 'romantic-escape-vietnam-couple-special',
    image: '/images/vietnam-couple.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Indulge in a romantic 6-day couple's getaway discovering the charm and natural beauty of Vietnam. Begin with Hanoi's historic landmarks and unique Train Street. Take a peaceful boat ride through the scenic Hoa Lu and Tam Coc caves of Ninh Binh, often called the "Halong Bay on Land." Spend a magical night cruising along Halong Bay on a luxurious overnight cruise, kayaking through caves and watching the sunset. Fly to Saigon (Ho Chi Minh City) to explore the vibrant city life and take a scenic boat trip down the iconic Mekong Delta. A perfect, intimate escape tailored for couples.`,
    duration: 6,
    nights: 5,
    price: 35999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ninh Binh',
      'Saigao',
      'Mekong Delta'
    ],
    overviewPoints: [
      'Route: Hanoi → Ninh Binh → Halong Bay → Saigon (Ho Chi Minh City) → Mekong Delta',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Hoa Lu & Tam Coc Caves in Ninh Binh, Halong Bay Luxury Overnight Cruise, Mekong Delta Scenic Boat Ride.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi - Half-Day City Tour',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi, complete immigration, and meet our tour representative.',
          'Transfer to your romantic central hotel, check in, and refresh.',
          'Visit Tran Quoc Pagoda on West Lake and view the historic Ho Chi Minh Mausoleum complex.',
          'Experience the buzz of Hanoi Train Street, enjoying a cup of egg coffee beside the tracks.',
          'Enjoy a 1-hour romantic cyclo ride through the 36 Old Quarter streets and explore Ta Hien Beer Street.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Full Day Tour To Ninh Binh – Hoa Lu – Tam Coc',
        description: [
          'Enjoy breakfast at the hotel and take a scenic drive south through rural landscapes to Ninh Binh.',
          'Board a traditional sampan boat for a serene cruise through the three limestone caves of Tam Coc ("Halong Bay on Land").',
          'Glide past emerald rivers, towering karst formations, and lush paddy fields.',
          'Relish a delicious local Vietnamese lunch at a riverside restaurant.',
          'Explore Hoa Lu, the 10th-century ancient capital of Vietnam, visiting the historic Dinh and Le king temples.',
          'Visit peaceful Bich Dong Pagoda built into a limestone cliff face before returning to Hanoi.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Transfer from Hanoi to Halong Bay. Overnight Stay on Cruise.',
        description: [
          'Enjoy breakfast at the hotel and travel through the scenic Red River Delta to Tuan Chau Marina.',
          'Board a luxury boutique overnight cruise across the emerald waters of UNESCO-listed Ha Long Bay.',
          'Relish a gourmet seafood lunch on board as you sail past towering limestone islands.',
          'Kayak or take a bamboo boat through hidden sea caves and swim in secluded emerald lagoons.',
          'Participate in a sunset cooking demonstration and enjoy happy hour cocktails on the sun deck.',
          'Savor a candlelit dinner on board followed by squid fishing or stargazing.',
          'Overnight stay on cruise in Ha Long Bay.',
          'Meals: Breakfast, Lunch & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Halong Bay to Hanoi. Transfer From Hanoi to Saigon.',
        description: [
          'Greet the sunrise over Ha Long Bay with a morning Tai Chi session on the sun deck.',
          'Cruise past iconic islets including Butterfly Rock, Turtle Islet, and floating fishing villages.',
          'Enjoy an international buffet brunch on board as the ship glides back toward the harbour.',
          'Disembark at Tuan Chau Marina and transfer directly to Hanoi Airport.',
          'Board your domestic flight to vibrant Ho Chi Minh City (Saigon).',
          'Arrive in Saigon, meet your guide, and transfer to your hotel for check-in and evening leisure.',
          'Overnight stay in Saigon.',
          'Meals: Breakfast & Brunch.'
        ]
      },
      {
        day: 5,
        title: 'Full-Day Tour to Mekong Delta',
        description: [
          'Enjoy breakfast at the hotel and depart for My Tho in the fertile Mekong Delta.',
          'Board a private wooden motorboat and cruise along the mighty Mekong River.',
          'Sample fresh tropical fruits and listen to live southern Vietnamese folk music (Don Ca Tai Tu).',
          'Row through shaded coconut palm canals on small traditional sampans.',
          'Visit a local family-run coconut candy workshop and taste warm honey tea with royal jelly.',
          'Visit historic Vinh Trang Pagoda featuring unique Vietnamese, Khmer, and French colonial architecture.',
          'Return to Saigon in the late afternoon for an evening at leisure.',
          'Overnight stay in Saigon.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'Departure from Saigon. Take back a lot of happy memories.',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Spend any remaining free time shopping for souvenirs at Ben Thanh Market.',
          'Board your private airport transfer to Tan Son Nhat International Airport for your departure flight.',
          'Depart Vietnam with cherished memories of your romantic escape together.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance at the Airport',
      '05 Nights\' Accommodation on Breakfast Basis',
      'Airport Pickup and Drop on a private basis',
      'Half-Day Hanoi City Tour with 1-hour Cyclo tour',
      'SIC tour to Ninh Binh with Local Lunch',
      'Overnight Cruise in Halong on SIC basis',
      'Full-Day Tour to Mekong Delta with Boat Ride',
      'To and Fro flights from Ahmedabad.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Halong Bay: Overnight Cruise / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹35,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '48',
    title: '8 Days Honeymoon Escape Vietnam Couple Special',
    slug: 'honeymoon-escape-vietnam-couple-special',
    image: '/images/vietnam-honeymoon.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Embark on a romantic 8-day honeymoon escape through the highlights of Vietnam. Stroll through Ba Dinh Square and Hanoi's Temple of Literature, and take a traditional 1-hour cyclo ride. Sail through the natural wonder of Ha Long Bay on a luxury overnight cruise with gourmet meals and kayaking. Travel to Da Nang and take a romantic walk through Hoi An Ancient Town, then ride the cable car to Ba Na Hills and stand on the famous Golden Bridge. End in dynamic Saigon (Ho Chi Minh City) with a historic city sightseeing tour and crawl through the legendary Cu Chi Tunnels. Specially designed for couples celebrating their love.`,
    duration: 8,
    nights: 7,
    price: 55999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Saigon City Tour',
      'Ho Chi Minh',
      'Hoi An Ancient Town',
      'Ha Long Bay Cruise',
      'Bana Hills',
      'Cu Chi Tunnel'
    ],
    overviewPoints: [
      'Route: Hanoi → Halong Bay → Hanoi → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City) → Cu Chi Tunnels',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi 1-hour Cyclo Tour & City Sights, Halong Bay Luxury Overnight Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Saigon Landmarks, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Cyclo Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and meet the local tour representative.',
          'Transfer to the hotel in downtown Hanoi for check-in and leisure time.',
          'Visit Ba Dinh Square, Ho Chi Minh Complex (Mausoleum exterior, house-on-stilts, fishpond), and One Pillar Pagoda.',
          'Explore the Temple of Literature (Van Mieu), Vietnam\'s first national university.',
          'Enjoy a 1-hour cyclo ride exploring the bustling French & Old Quarter and scenic Hoan Kiem Lake.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Hanoi to Halong Bay | Luxury Overnight Cruise & Karst Exploration',
        description: [
          'Enjoy breakfast at the hotel and check out by 9:00 AM.',
          'Drive east through the Red River Delta countryside and rural villages towards Halong Bay (approx. 3 hours).',
          'Board the luxury Halong Bay cruise, receive a welcome briefing, and check in to your cabin.',
          'Savor a gourmet buffet lunch while sailing past iconic limestone karsts and islets.',
          'Visit limestone grottos and enjoy swimming or kayaking through tranquil emerald waters.',
          'Attend a Vietnamese cooking demonstration on the sundeck followed by a multi-course dinner.',
          'Spend the evening relaxing on board, squid fishing, or enjoying onboard entertainment.',
          'Overnight stay in Halong Bay Cruise.',
          'Meals: Breakfast, Lunch & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay to Hanoi | Sunrise Cruise & Return to Hanoi',
        description: [
          'Wake up early for sunrise over the Eastern Sea and an optional morning Tai Chi session on deck.',
          'Cruise past famous karst formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Enjoy a hearty brunch on board as the cruise sails back toward the harbor.',
          'Disembark at Tuan Chau pier and transfer by road back to Hanoi.',
          'Check in to your hotel in Hanoi and enjoy the evening at leisure exploring local cafes and night markets.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Brunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Flight Transfer & Hoi An Ancient Town Tour',
        description: [
          'Have breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local representative upon arrival and check in to your beachside hotel.',
          'Transfer to the UNESCO World Heritage town of Hoi An in the afternoon.',
          'Take a guided walking tour across the Japanese Covered Bridge, Chinese Assembly Halls, and historic merchant houses.',
          'Stroll along the lantern-lit Thu Bon River and vibrant night market, with opportunities for custom tailoring and souvenir shopping.',
          'Transfer back to Da Nang for the night.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Enjoy breakfast at the hotel and depart for the scenic Ba Na Hills.',
          'Ride the world-record cable car up to 1,487m above sea level, enjoying sweeping views of Da Nang.',
          'Walk across the world-famous Golden Bridge held aloft by giant stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, Linh Ung Pagoda, and the giant Buddha statue.',
          'Enjoy thrilling rides, carnival games, and 4D/5D experiences at Fantasy Park.',
          'Visit Nghinh Phong Tower and the Bell Tower at the mountain summit before riding the cable car down.',
          'Return to Da Nang and spend the evening relaxing by My Khe Beach.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Saigon City Landmarks',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Da Nang Airport.',
          'Board a flight to Ho Chi Minh City (Saigon) and transfer to your downtown hotel for check-in.',
          'Visit the War Remnants Museum to explore historic military exhibits, photographs, and artifacts.',
          'Tour the historic Reunification Palace, the former presidential headquarters of South Vietnam.',
          'Admire French colonial landmarks including Notre Dame Cathedral (exterior) and the Central Post Office.',
          'Browse local handicrafts, textiles, and street food at the iconic Ben Thanh Market.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Have breakfast at the hotel and depart for the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the guerrilla defense network built during the war.',
          'Explore the underground network featuring trap doors, living quarters, weapon workshops, and command bunkers.',
          'Experience crawling through a preserved tunnel section to appreciate the resilience of the fighters.',
          'Return to Ho Chi Minh City for an afternoon at leisure for shopping or relaxation.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at your hotel and spend the morning at leisure for last-minute souvenir shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your scheduled flight back home with unforgettable memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 nights accommodation based on double/twin sharing room in Hanoi, Danang and Ho Chi Minh city',
      '1-night cruise stay based on twin sharing cabin on non-private junk in Halong Bay (shuttle bus round trip transfer)',
      'A total of 10 meals ( Day 2- B+ L+D, Day 3- B+ Brunch, Day 4- B , Day 5- B, Day 6- B, Day 7- B, Day 8 B ) are included.',
      'All entrance fees and sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per program',
      'Local English-speaking guides in Vietnam.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Halong Bay: Overnight Cruise / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹55,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '49',
    title: '9 Days Beauty Of Vietnam Couple Trip',
    slug: 'beauty-of-vietnam-couple-trip',
    image: '/images/vietnam-beauty.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Discover the true beauty of Vietnam on an unforgettable 9-day romantic couple's trip. Travel from the historic streets of Hanoi to the UNESCO World Heritage Site of Halong Bay for an overnight luxury cruise. Fly to Da Nang to take a sunset walk through Hoi An Ancient Town and visit the spectacular Ba Na Hills to see the iconic Golden Bridge. Complete your romance in dynamic Saigon (Ho Chi Minh City) with a scenic Mekong Delta boat excursion and a visit to the historic Cu Chi Tunnels. A perfect tour combining nature, history, and intimate travel experiences.`,
    duration: 9,
    nights: 8,
    price: 65999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Saigon City Tour',
      'Ho Chi Minh',
      'Hoi An Ancient Town',
      'Ha Long Bay Cruise',
      'Bana Hills',
      'Mekong Delta',
      'Cu Chi Tunnel'
    ],
    overviewPoints: [
      'Route: Hanoi → Halong Bay → Hanoi → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City) → Mekong Delta → Cu Chi Tunnels',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi 1-hour Cyclo Tour & City Sights, Halong Bay Luxury Overnight Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Saigon Landmarks, Mekong Delta Boat Excursion, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Cyclo Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and meet your local tour representative.',
          'Transfer to the hotel in downtown Hanoi for check-in and relaxation.',
          'Visit Ba Dinh Square, Ho Chi Minh Complex (Mausoleum exterior, stilt house, fishpond), and One Pillar Pagoda.',
          'Explore the historic Temple of Literature, Vietnam\'s first national university.',
          'Experience a 1-hour traditional cyclo ride exploring Hanoi\'s bustling Old Quarter and scenic Hoan Kiem Lake.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Hanoi to Halong Bay | Luxury Overnight Cruise & Karst Exploration',
        description: [
          'Enjoy breakfast at the hotel, check out, and depart eastward for Halong Bay (approx. 3 hours).',
          'Drive through the lush Red River Delta with scenic views of countryside rice fields.',
          'Board the luxury cruise at Halong Bay pier, attend a welcome briefing, and check in to your cabin.',
          'Relish a delectable seafood lunch while sailing past iconic limestone karsts and islets.',
          'Explore hidden limestone caves and enjoy kayaking or swimming in emerald waters.',
          'Attend a Vietnamese cooking demonstration on the sundeck followed by a gourmet dinner.',
          'Overnight stay in Halong Bay Cruise.',
          'Meals: Breakfast, Lunch & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay to Hanoi | Sunrise Cruise & Return to Hanoi',
        description: [
          'Wake up early to witness a breathtaking sunrise over the bay and join an optional Tai Chi session.',
          'Cruise past notable islets including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Savor an early brunch on board while cruising back towards Tuan Chau pier.',
          'Disembark and transfer by road back to Hanoi to check in at your hotel.',
          'Spend the evening at leisure exploring Hanoi\'s night markets, cafes, and street food scene.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Brunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Flight Transfer & Hoi An Ancient Town Tour',
        description: [
          'Have breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local representative upon arrival and check in to your beachside hotel.',
          'Transfer to the UNESCO World Heritage town of Hoi An in the afternoon.',
          'Take a walking tour across the 400-year-old Japanese Covered Bridge, Chinese Assembly Halls, and historic merchant houses.',
          'Stroll through the lantern-lit streets along Thu Bon River and explore local handicraft markets.',
          'Transfer back to Da Nang for an overnight stay.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Enjoy breakfast at the hotel and proceed to the scenic Ba Na Hills.',
          'Ride the world-record cable car ascending 1,487m above sea level with panoramic mountain views.',
          'Walk across the world-famous Golden Bridge held up by giant stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, and Linh Ung Pagoda with its giant Buddha statue.',
          'Enjoy thrilling rides and games at Fantasy Park, and visit Nghinh Phong Tower at the peak.',
          'Ride the cable car down and return to Da Nang for an evening at leisure by the beach.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Saigon City Landmarks',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Da Nang Airport.',
          'Board a flight to Ho Chi Minh City (Saigon) and transfer to your downtown hotel for check-in.',
          'Visit the War Remnants Museum to learn about Vietnam\'s wartime history and heroic resistance.',
          'Tour the historic Reunification Palace, a premier symbol of the end of the Vietnam War.',
          'Admire classic French colonial architecture at Notre Dame Cathedral (exterior) and the Central Post Office.',
          'Explore the vibrant Ben Thanh Market for local souvenirs, handicrafts, and delicacies.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Mekong Delta Excursion | River Cruise & Island Culture',
        description: [
          'Savor breakfast at the hotel and travel south towards My Tho in the Mekong Delta.',
          'Board a motorboat cruise along the Mekong River, observing floating houses and riverbank life.',
          'Visit a lush fruit orchard on an island to taste fresh tropical fruits while listening to Southern Vietnamese folk music.',
          'Take a scenic rowboat ride along narrow palm-shaded canals and visit local coconut candy and honey workshops.',
          'Visit the historic Vinh Trang Pagoda, showcasing a unique blend of Asian and European architectural styles.',
          'Return to Ho Chi Minh City in the late afternoon and enjoy an evening stroll along Nguyen Hue Walking Street.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Enjoy breakfast at the hotel and depart for the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the extensive underground network built during the war.',
          'Explore the multi-tiered tunnel system featuring trap doors, living quarters, weapon workshops, and field hospitals.',
          'Experience crawling through a designated safe section of the underground tunnels.',
          'Return to Ho Chi Minh City for an afternoon at leisure for shopping and relaxation.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at your hotel and spend free time at leisure for last-minute shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your departure flight back home carrying unforgettable memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance on airport',
      'Local english-speaking guide/driver in Vietnam',
      '8 nights accommodation in double/twin sharing rooms (2 nights in Hanoi, 2 nights in Danang, 3 nights in Ho Chi Minh city and 1 night cruise stay in Halong Bay)',
      'Meals Included - 8 breakfasts (Day 2-7), 1 Lunch & 1 Dinner (Day 2), 1 Brunch (Day 3)',
      'All entrance fees and sightseeing as mentioned in the itinerary',
      'Transportation by vehicle with A/C as per itinerary',
      'Travel assistance'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Halong Bay: Overnight Cruise / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹65,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '50',
    title: '8 Days Dreamy Escape Vietnam Couple Special Trip',
    slug: 'dreamy-escape-vietnam-couple-special-trip',
    image: '/images/vietnam-dreamy.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Experience the magic of Vietnam on a romantic 8-day couple's dreamy escape. Begin with a historic Hanoi city tour and unique Train Street experience. Drive to Ninh Binh to visit the ancient capital of Hoa Lu and take a scenic boat trip through Tam Coc Caves. Enjoy a wonderful day cruise along the limestone karsts of Halong Bay with a delicious lunch onboard. Fly to Da Nang to stroll through the charming streets of Hoi An Ancient Town and ride the cable car to the summit of Ba Na Hills to see the famous Golden Bridge. Conclude your trip in Saigon (Ho Chi Minh City) with leisure time for shopping or nightlife. A dreamy getaway designed for couples.`,
    duration: 8,
    nights: 7,
    price: 35999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ninh Binh',
      'Ha Long Bay',
      'Bana Hills',
      'Hoi An Ancient Town',
      'Ho Chi Minh',
      'Da Nang',
      'Saigao'
    ],
    overviewPoints: [
      'Route: Hanoi → Ninh Binh → Halong Bay → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City)',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Hoa Lu & Tam Coc Caves in Ninh Binh, Halong Bay Day Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Saigon Sights.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Train Street Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and complete immigration formalities.',
          'Meet your driver and transfer to the downtown hotel for check-in and leisure.',
          'Visit Tran Quoc Pagoda, the oldest Buddhist temple in Hanoi set beside the tranquil West Lake.',
          'Experience the famous Hanoi Train Street with cafes perched along active railroad tracks.',
          'Visit the Ho Chi Minh Mausoleum and the unique lotus-shaped One Pillar Pagoda.',
          'Explore the bustling Old Quarter markets, Beer Street (Ta Hien), and Hanoi Night Market.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh Day Tour | Hoa Lu Ancient Capital & Tam Coc Caves',
        description: [
          'Enjoy breakfast at the hotel and drive south towards Ninh Binh province (approx. 90 km).',
          'Embark on a traditional sampan boat ride through the scenic limestone caves of Tam Coc ("Halong Bay on Land").',
          'Savor a local Vietnamese buffet lunch at a restaurant in Ninh Binh.',
          'Visit Hoa Lu, the ancient 10th-century capital of Vietnam, exploring the historic Dinh and Le temples.',
          'Admire the serene Bich Dong Pagoda nestled against limestone mountains.',
          'Drive back to Hanoi in the late afternoon and enjoy an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay Day Cruise | Limestone Karsts & Grottoes',
        description: [
          'Have breakfast at your hotel and depart by road for Halong Bay (approx. 3.5 hours).',
          'Arrive at Tuan Chau Marina and board a 4-hour scenic Halong Bay day cruise.',
          'Cruise past iconic limestone formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Explore natural limestone grottos and cruise past floating fishing villages.',
          'Savor a freshly prepared Vietnamese seafood lunch on board the cruise.',
          'Disembark at the marina and transfer back to Hanoi for an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Coastal Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local tour representative upon arrival.',
          'Transfer to your beachside hotel in Da Nang for check-in and relaxation.',
          'Spend the afternoon and evening at leisure exploring My Khe Beach, local markets, or the Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Have breakfast at the hotel and transfer to the scenic Ba Na Hills resort.',
          'Ascend via the world-record cable car to 1,487m above sea level with panoramic views.',
          'Walk across the iconic Golden Bridge supported by colossal stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, and Linh Ung Pagoda with its giant Buddha statue.',
          'Enjoy exciting rides, arcade games, and 4D/5D attractions at Fantasy Park.',
          'Visit Nghinh Phong Tower and Bell Tower before taking the cable car back down to the foothill.',
          'Return to Da Nang for a relaxing evening at leisure.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Hoi An Ancient Town Tour | UNESCO World Heritage Walking Tour',
        description: [
          'Enjoy breakfast at the hotel and depart for a full-day tour to the UNESCO-listed ancient town of Hoi An.',
          'Take a walking tour across the 17th-century Japanese Covered Bridge and visit historic Chinese Assembly Halls.',
          'Explore ancient timber merchant houses and listen to traditional folk music at old town clubhouses.',
          'Stroll along the scenic Thu Bon River and vibrant night market with custom tailor shops and lantern displays.',
          'Transfer back to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Flight Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, complete check-out, and transfer to Da Nang Airport.',
          'Fly to Ho Chi Minh City (Saigon) and transfer with your representative to the downtown hotel.',
          'Check in to your hotel and spend the afternoon and evening at leisure.',
          'Explore top Saigon landmarks, shop at the bustling Ben Thanh Market, or experience the nightlife on Bui Vien Street.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Have breakfast at the hotel and spend free time at leisure for last-minute shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your departure flight back home with wonderful memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance at the Airport',
      '07 Nights\' Accommodation on Breakfast Basis',
      'Airport Pickup and Drop on a private basis',
      'Half-Day Hanoi City Tour with 1-hour Cyclo tour',
      'SIC tour to Ninh Binh with Local Lunch',
      'Lunch Cruise in Halong on SIC basis',
      'Bana Hill Cable Car Tickets',
      'Full-Day Tour to Bana Hills',
      'Full-Day Tour to Ancient Town of Hoi An.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹35,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '51',
    title: '9 Days Luxury Vietnam Couple Getaway',
    slug: 'luxury-vietnam-couple-getaway',
    image: '/images/vietnam-luxury-couple.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Indulge in a romantic and luxurious 9-day couple's getaway exploring Vietnam's most iconic destinations. Start your journey with a half-day tour of Hanoi and its famous Train Street. Spend a full day exploring Ninh Binh's Hoa Lu and cruising through the beautiful Tam Coc caves. Embark on a scenic Halong Bay day cruise with a delicious lunch. Fly to Da Nang to visit the scenic Ba Na Hills and Golden Hands Bridge, and take a guided walk in the ancient town of Hoi An. End in Saigon with a premium full-day Mekong Delta boat tour and local sightseeing. Designed to combine comfort and magic.`,
    duration: 9,
    nights: 8,
    price: 65999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ninh Binh',
      'Ha Long Bay',
      'Bana Hills',
      'Hoi An Ancient Town',
      'Ho Chi Minh',
      'Da Nang',
      'Saigao'
    ],
    overviewPoints: [
      'Route: Hanoi → Ninh Binh → Halong Bay → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City)',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Hoa Lu & Tam Coc Caves in Ninh Binh, Halong Bay Day Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Mekong Delta Full-Day Tour.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Train Street Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and complete immigration formalities.',
          'Transfer to the downtown hotel for check-in and leisure time.',
          'Visit Tran Quoc Pagoda, the oldest Buddhist pagoda in Hanoi located on the West Lake.',
          'Experience the thrill of Hanoi Train Street with vibrant cafes along the railway tracks.',
          'Visit the Ho Chi Minh Mausoleum complex and the historic lotus-shaped One Pillar Pagoda.',
          'Explore the bustling Old Quarter markets, Beer Street, and the lively Hanoi Night Market.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh Day Tour | Hoa Lu Ancient Capital & Tam Coc Caves',
        description: [
          'Enjoy breakfast at the hotel and depart on a scenic drive to Ninh Binh province (approx. 90 km).',
          'Take a relaxing sampan boat ride through the majestic limestone caves of Tam Coc.',
          'Savor a traditional Vietnamese lunch at a local restaurant in Ninh Binh.',
          'Tour Hoa Lu, the 10th-century ancient capital of Vietnam, visiting the historic Dinh and Le temples.',
          'Visit the tranquil Bich Dong Pagoda nestled into the mountainside.',
          'Return to Hanoi in the late afternoon and spend the evening exploring local cafes and street food.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay Day Cruise | Limestone Karsts & Grottoes',
        description: [
          'Enjoy breakfast at your hotel and depart by road for Halong Bay (approx. 3.5 hours).',
          'Arrive at Tuan Chau Marina and board a 4-hour scenic Halong Bay day cruise.',
          'Cruise past iconic limestone formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Explore natural limestone caves and cruise past floating fishing villages.',
          'Relish a freshly prepared Vietnamese lunch served on board the cruise.',
          'Disembark at the marina and transfer back to Hanoi for an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Coastal Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local tour representative upon arrival.',
          'Transfer to your hotel in Da Nang for check-in and relaxation.',
          'Spend the afternoon and evening at leisure exploring My Khe Beach, local markets, or the illuminated Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Have breakfast at the hotel and transfer to the scenic Ba Na Hills resort.',
          'Ascend via the world-record cable car to 1,487m above sea level with panoramic views.',
          'Walk across the iconic Golden Bridge supported by colossal stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, and Linh Ung Pagoda with its giant Buddha statue.',
          'Enjoy exciting rides, arcade games, and 4D/5D attractions at Fantasy Park.',
          'Visit Nghinh Phong Tower and Bell Tower before taking the cable car back down to the foothill.',
          'Return to Da Nang for a relaxing evening at leisure.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Hoi An Ancient Town Tour | UNESCO World Heritage Walking Tour',
        description: [
          'Enjoy breakfast at the hotel and depart for a full-day tour to the UNESCO-listed ancient town of Hoi An.',
          'Take a walking tour across the 17th-century Japanese Covered Bridge and visit historic Chinese Assembly Halls.',
          'Explore ancient timber merchant houses and listen to traditional folk music at old town clubhouses.',
          'Stroll along the scenic Thu Bon River and vibrant night market with custom tailor shops and lantern displays.',
          'Transfer back to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Flight Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, complete check-out, and transfer to Da Nang Airport.',
          'Fly to Ho Chi Minh City (Saigon) and transfer with your representative to the downtown hotel.',
          'Check in to your hotel and spend the afternoon and evening at leisure.',
          'Explore top Saigon landmarks, shop at the bustling Ben Thanh Market, or experience the nightlife on Bui Vien Street.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Mekong Delta Excursion | River Cruise & Island Culture',
        description: [
          'Enjoy breakfast at the hotel and depart for My Tho in the scenic Mekong Delta.',
          'Board a motorized boat to cruise along the river, observing floating fish farms and river life.',
          'Visit an island orchard to sample fresh tropical fruits while enjoying traditional folk music.',
          'Row along narrow palm-fringed canals on a wooden sampan and visit local honeybee and coconut candy workshops.',
          'Visit the historic Vinh Trang Pagoda, known for its unique blend of Asian and European architecture.',
          'Return to Ho Chi Minh City in the evening for an overnight stay.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and spend free time at leisure for last-minute shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your departure flight back home with unforgettable memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance at the Airport',
      '08 Nights\' Accommodation on Breakfast Basis',
      'Airport Pickup and Drop on a private basis',
      'Half-Day Hanoi City Tour with 1-hour Cyclo tour',
      'SIC tour to Ninh Binh with Local Lunch',
      'Lunch Cruise in Halong on SIC basis',
      'Bana Hill Cable Car Tickets',
      'Full-Day Tour to Bana Hills',
      'Full-Day Tour to Ancient Town of Hoi An',
      'Full-Day Tour to Mekong Delta with Boat Ride'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹65,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '52',
    title: '6 Day Exotic Vietnam Couple Special Trip',
    slug: 'exotic-vietnam-couple-special-trip',
    image: '/images/vietnam-exotic.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Indulge in a romantic 6-day exotic couple's getaway discovering the charm and natural beauty of Vietnam. Start with Hanoi's historic landmarks, including a 1-hour cyclo tour around the Old Quarter. Board an overnight luxury cruise along Halong Bay, a UNESCO World Heritage Site. Fly to Saigon (Ho Chi Minh City) to explore the War Remnants Museum and the Reunification Palace, and visit the historic Cu Chi Tunnels. A perfect short escape designed for couples.`,
    duration: 6,
    nights: 5,
    price: 32999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Saigon City Tour',
      'Ho Chi Minh',
      'Hoi An Ancient Town',
      'Ha Long Bay Cruise',
      'Bana Hills',
      'Cu Chi Tunnel'
    ],
    overviewPoints: [
      'Route: Hanoi → Halong Bay → Hanoi → Saigon (Ho Chi Minh City) → Cu Chi Tunnels',
      'Duration: 5 Nights / 6 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi 1-hour Cyclo Tour & City Tour, Halong Bay Luxury Overnight Cruise, Saigon Landmarks, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Cyclo Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and meet the local tour representative.',
          'Transfer to the downtown hotel for check-in and leisure time.',
          'Visit Ba Dinh Square, Ho Chi Minh Complex (Mausoleum exterior, house-on-stilts, fishpond), and One Pillar Pagoda.',
          'Explore the Temple of Literature (Van Mieu), Vietnam\'s first national university.',
          'Enjoy a 1-hour cyclo ride exploring Hanoi\'s vibrant Old Quarter and scenic Hoan Kiem Lake.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Hanoi to Halong Bay | Luxury Overnight Cruise & Karst Exploration',
        description: [
          'Enjoy breakfast at the hotel, check out, and depart eastward for Halong Bay (approx. 3 hours).',
          'Drive through the lush Red River Delta with views of countryside farms and paddy fields.',
          'Board the luxury cruise at Halong Bay, receive a welcome briefing, and settle into your cabin.',
          'Savor a gourmet buffet lunch while cruising past magnificent karst peaks and islets.',
          'Explore limestone caves and enjoy swimming or kayaking in emerald waters.',
          'Attend a Vietnamese cooking demonstration on the sundeck followed by a multi-course dinner.',
          'Overnight stay in Halong Bay Cruise.',
          'Meals: Breakfast, Lunch & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay to Hanoi | Sunrise Cruise & Return to Hanoi',
        description: [
          'Wake up early to catch the sunrise over the bay and join an optional Tai Chi session on deck.',
          'Cruise past notable formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Enjoy a hearty brunch on board as the cruise sails back toward the harbor.',
          'Disembark at Tuan Chau pier and transfer by road back to Hanoi.',
          'Check in to your hotel in Hanoi and enjoy the evening exploring local night markets and cafes.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Brunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Ho Chi Minh City (Saigon) | Saigon City Landmarks',
        description: [
          'Have breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Ho Chi Minh City (Saigon) and transfer to your downtown hotel for check-in.',
          'Visit the War Remnants Museum to explore historic military exhibits, photographs, and artifacts.',
          'Tour the historic Reunification Palace, the former presidential headquarters of South Vietnam.',
          'Admire French colonial landmarks including Notre Dame Cathedral (exterior) and the Central Post Office.',
          'Browse local handicrafts, textiles, and street food at the iconic Ben Thanh Market.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Enjoy breakfast at the hotel and depart for the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the guerrilla defense network built during the war.',
          'Explore the underground network featuring trap doors, living quarters, weapon workshops, and command bunkers.',
          'Experience crawling through a preserved tunnel section to appreciate the resilience of the fighters.',
          'Return to Ho Chi Minh City for an afternoon at leisure for shopping or relaxation.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at your hotel and spend the morning at leisure for last-minute souvenir shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your scheduled flight back home with unforgettable memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '4 nights accommodation based on double/twin sharing room (2 nights in Hanoi and 3 nights in Ho Chi Minh city).',
      '1-night cruise stay based on twin sharing cabin on non-private junk in Halong Bay (shuttle bus round trip transfer)',
      'A total of 8 meals ( Day 2- B+ L+ D, Day 3- B+ Brunch , Day 4- B , Day 5- B, Day 6- B, Day 7- B ) are included.',
      'All entrance fees and sightseeing as mentioned in the program',
      'Transportation by vehicle with A/C as per program',
      'Local English-speaking guides in Vietnam.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹32,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '53',
    title: '7 Days Family Vietnam Vacation',
    slug: 'family-vietnam-vacation',
    image: '/images/vietnam-family.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Create lifelong memories with your loved ones on this premium 7-day family vacation to Vietnam. Start with a cultural sightseeing tour of Hanoi's oldest temples and a fun walk down the iconic Train Street. Discover the scenic ancient capital of Hoa Lu and boat through the limestone karsts of Ninh Binh. Experience a magic overnight luxury cruise in Halong Bay, featuring swimming, kayaking, and culinary activities. Fly to dynamic Saigon (Ho Chi Minh City) for a family boat excursion along the Mekong Delta and a historic visit to the Cu Chi Tunnels. The perfect balanced adventure for families.`,
    duration: 7,
    nights: 6,
    price: 40999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ninh Binh',
      'Saigao',
      'Mekong Delta'
    ],
    overviewPoints: [
      'Route: Hanoi → Ninh Binh → Halong Bay → Saigon (Ho Chi Minh City) → Mekong Delta → Cu Chi Tunnels',
      'Duration: 6 Nights / 7 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Hoa Lu & Tam Coc Caves in Ninh Binh, Halong Bay Overnight Luxury Cruise, Mekong Delta Boat Excursion, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Train Street Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and complete immigration formalities.',
          'Meet your driver and transfer to the downtown hotel for check-in and leisure.',
          'Visit Tran Quoc Pagoda, the oldest Buddhist temple in Hanoi located on the tranquil West Lake.',
          'Experience the famous Hanoi Train Street with trackside cafes and unique street vibes.',
          'Visit the Ho Chi Minh Mausoleum complex and the iconic lotus-shaped One Pillar Pagoda.',
          'Explore the vibrant Old Quarter, shop for local souvenirs, and enjoy the nightlife on Beer Street.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh Day Tour | Hoa Lu Ancient Capital & Tam Coc Caves',
        description: [
          'Enjoy breakfast at the hotel and depart on a 90 km scenic drive south to Ninh Binh province.',
          'Embark on a traditional sampan boat ride through the stunning limestone caves of Tam Coc.',
          'Savor a delicious buffet lunch featuring local Vietnamese delicacies.',
          'Visit Hoa Lu, the 10th-century ancient capital of Vietnam, and explore the Dinh and Le dynasty temples.',
          'Admire the serene Bich Dong Pagoda nestled into the mountain cliffside.',
          'Return by road to Hanoi in the late afternoon for an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Hanoi to Halong Bay | Luxury Overnight Cruise & Karst Exploration',
        description: [
          'Enjoy breakfast at the hotel, check out, and depart at 9:00 AM for Halong Bay (approx. 3 hours).',
          'Drive through the lush Red River Delta countryside with views of rural farming communities.',
          'Arrive at Tuan Chau Marina, board your luxury overnight cruise, and check in to your cabin.',
          'Relish a delectable seafood lunch while sailing past majestic karst formations and islets.',
          'Explore limestone grottos and enjoy swimming or kayaking through emerald waters.',
          'Attend a Vietnamese cooking demonstration on the sundeck and watch a picturesque sunset.',
          'Savor a gourmet dinner on board and spend the evening enjoying squid fishing or music.',
          'Overnight stay in Halong Bay Cruise.',
          'Meals: Breakfast, Lunch & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Halong Bay to Hanoi & Flight to Ho Chi Minh City | Coastal to Metropolis Transfer',
        description: [
          'Wake up early to catch the sunrise over the bay and join an optional Tai Chi session.',
          'Cruise past notable rock formations including Sail Island, Fisherman\'s Head Rock, and Turtle Islet.',
          'Explore hidden caves and floating fishing villages before savoring a delicious brunch on board.',
          'Disembark at the marina and transfer by road to Hanoi Airport.',
          'Board a domestic flight to Ho Chi Minh City (Saigon) and transfer to your downtown hotel for check-in.',
          'Spend the evening at leisure exploring local streets or shopping at Ben Thanh Market.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast & Brunch.'
        ]
      },
      {
        day: 5,
        title: 'Mekong Delta Excursion | River Cruise & Island Culture',
        description: [
          'Enjoy breakfast at the hotel and depart for My Tho in the picturesque Mekong Delta.',
          'Board a motorized boat cruise on the Mekong River, observing floating fish farms and river life.',
          'Stop at an island orchard to sample sweet tropical fruits while enjoying Southern Vietnamese folk music.',
          'Row through narrow, palm-shaded canals on small sampans and visit local honeybee and coconut candy workshops.',
          'Visit the historic Vinh Trang Pagoda, admiring its ornate fusion of Chinese, Cambodian, and French architecture.',
          'Transfer back to Ho Chi Minh City in the late afternoon for an evening at leisure.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Have breakfast at the hotel and transfer to the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the guerrilla warfare and tunnel construction.',
          'Explore the underground network featuring trap doors, living quarters, weapon workshops, and field hospitals.',
          'Experience crawling through a designated preserved tunnel section.',
          'Enjoy a traditional lunch at a local restaurant before returning to Ho Chi Minh City.',
          'Spend the evening exploring vibrant markets, rooftop lounges, or the nightlife on Bui Vien Street.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 7,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and complete check-out formalities.',
          'Board your transfer to Tan Son Nhat International Airport in Ho Chi Minh City.',
          'Board your flight back home carrying fond memories of your Vietnam family holiday.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance at the Airport',
      '06 Nights\' Accommodation on Breakfast Basis',
      'Airport Pickup and Drop on a private basis',
      'Half-Day Hanoi City Tour with 1-hour Cyclo tour',
      'SIC tour to Ninh Binh with Local Lunch',
      'Overnight Cruise in Halong on SIC basis',
      'Half-Day Excursion to Chu Chi Tunnels on SIC basis',
      'Full-Day Tour to Mekong Delta with Boat Ride'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Halong Bay: Overnight Cruise / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹40,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '54',
    title: '8 Days Best Of Vietnam Family Vacation',
    slug: 'best-of-vietnam-family-vacation',
    image: '/images/vietnam-family-best.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Embark on the ultimate 8-day family vacation showcasing the very best of Vietnam. Start with a historic city tour of Hanoi and experience its unique Train Street. Enjoy a magical overnight cruise in Halong Bay with a cooking demonstration and water activities. Fly to Da Nang to stroll through the charming streets of Hoi An Ancient Town and ride the cable car to Ba Na Hills to see the iconic Golden Bridge. Finish your journey in dynamic Saigon (Ho Chi Minh City) with local sightseeing and a tour of the historic Cu Chi Tunnels. A perfect balanced trip for the entire family.`,
    duration: 8,
    nights: 7,
    price: 45999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ha Long Bay Cruise',
      'Bana Hills & Golden Gate Bridge',
      'Hoi An Ancient Town',
      'Ho Chi Minh',
      'Saigao'
    ],
    overviewPoints: [
      'Route: Hanoi → Halong Bay → Hanoi → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City) → Cu Chi Tunnels',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Sights, Halong Bay Luxury Overnight Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Saigon Landmarks, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Train Street Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and complete immigration formalities.',
          'Meet your driver and transfer to the downtown hotel for check-in and leisure.',
          'Visit Tran Quoc Pagoda, the oldest Buddhist temple in Hanoi located on West Lake.',
          'Experience Hanoi Train Street with vibrant cafes along the railway tracks.',
          'Visit the Ho Chi Minh Mausoleum complex and the lotus-shaped One Pillar Pagoda.',
          'Explore the Old Quarter, shop for local souvenirs, and enjoy the evening at Beer Street and the night market.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Hanoi to Halong Bay | Luxury Overnight Cruise & Karst Exploration',
        description: [
          'Enjoy breakfast at the hotel, check out, and depart at 9:00 AM for Halong Bay (approx. 3 hours).',
          'Drive through the lush Red River Delta countryside with views of rural paddy fields and villages.',
          'Arrive at Tuan Chau Marina, board your luxury overnight cruise, and check in to your cabin.',
          'Savor a gourmet buffet lunch while sailing past iconic karst formations and islets.',
          'Explore limestone grottos and enjoy swimming or kayaking in emerald waters.',
          'Attend a Vietnamese cooking demonstration on the sundeck followed by a multi-course dinner.',
          'Spend the evening relaxing on board or participating in squid fishing.',
          'Overnight stay in Halong Bay Cruise.',
          'Meals: Breakfast, Lunch & Dinner.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay to Hanoi | Sunrise Cruise & Return to Hanoi',
        description: [
          'Rise early for sunrise over the bay and an optional morning Tai Chi session on the sundeck.',
          'Cruise past famous karst formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Check out of your cabin and enjoy a hearty brunch on board as the ship cruises back to the harbor.',
          'Disembark at the pier and transfer by road back to Hanoi.',
          'Check in to your hotel and enjoy the evening at leisure exploring Hanoi\'s lively streets and cafes.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Brunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Flight Transfer & Hoi An Ancient Town Tour',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local tour guide upon arrival and check in to your beachside hotel.',
          'Transfer to the UNESCO World Heritage town of Hoi An in the afternoon.',
          'Take a guided walking tour across the 400-year-old Japanese Covered Bridge, Chinese Assembly Halls, and historic merchant houses.',
          'Stroll along the lantern-lit Thu Bon River and vibrant night market, with opportunities for custom tailoring and shopping.',
          'Transfer back to Da Nang for the night.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Enjoy breakfast at the hotel and depart for the scenic Ba Na Hills.',
          'Ride the world-record cable car ascending 1,487m above sea level with panoramic mountain views.',
          'Walk across the iconic Golden Bridge held aloft by giant stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, and Linh Ung Pagoda with its giant Buddha statue.',
          'Enjoy exciting rides and entertainment at Fantasy Park, and visit Nghinh Phong Tower and Bell Tower at the summit.',
          'Take the cable car back down to the foothill and return to Da Nang for an evening at leisure.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Saigon City Landmarks',
        description: [
          'Have breakfast at the hotel, check out, and transfer to Da Nang Airport.',
          'Fly to Ho Chi Minh City (Saigon) and transfer with your representative to the downtown hotel for check-in.',
          'Visit the War Remnants Museum to explore historic military exhibits, photographs, and artifacts.',
          'Tour the historic Reunification Palace, the former presidential headquarters of South Vietnam.',
          'Admire French colonial landmarks including Notre Dame Cathedral (exterior) and the Central Post Office.',
          'Explore the bustling Ben Thanh Market for local souvenirs, handicrafts, and delicacies.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Enjoy breakfast at the hotel and depart for the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the guerrilla defense network built during the war.',
          'Explore the underground network featuring trap doors, living quarters, weapon workshops, and command bunkers.',
          'Experience crawling through a preserved tunnel section to appreciate the resilience of the fighters.',
          'Enjoy lunch at a local restaurant and return to Ho Chi Minh City for an afternoon at leisure.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 8,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and spend the morning at leisure for last-minute shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your departure flight back home carrying wonderful memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6-night accommodation based on twin sharing room.',
      '1-night cruise based on twin sharing cabin on non-private junk in Halong Bay.',
      'Meals as mentioned in the program. B-Breakfast, Br-Brunch, L-Lunch, D-Dinner .',
      'All entrance fees and sightseeing as mentioned in the program.',
      'Transportation by vehicle with A/C as per program.',
      'Local English speaking guides in Vietnam.',
      'Bottles of mineral water on tour day.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Halong Bay: Overnight Cruise / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹45,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '55',
    title: '10 Days Exciting Vietnam Family Trip',
    slug: 'exciting-vietnam-family-trip',
    image: '/images/vietnam-family-exciting.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Treat your family to an exciting 10-day vacation exploring the treasures of Vietnam. Discover Hanoi's oldest pagoda and walk down the thrilling Train Street. Spend a day in Ninh Binh to visit the ancient temples of Hoa Lu and take a scenic rowboat ride through Tam Coc Caves. Take a relaxing day cruise along the limestone formations of Halong Bay with a delicious lunch. Fly to Da Nang to stroll Hoi An Ancient Town and visit the spectacular Ba Na Hills and Golden Bridge. Complete your holiday in dynamic Saigon (Ho Chi Minh City) with a Mekong Delta boat excursion and a visit to the historic Cu Chi Tunnels. An unforgettable experience for all ages.`,
    duration: 10,
    nights: 9,
    price: 65999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ha Long Bay Cruise',
      'Bana Hills & Golden Gate Bridge',
      'Hoi An Ancient Town',
      'Ho Chi Minh',
      'Saigao'
    ],
    overviewPoints: [
      'Route: Hanoi → Ninh Binh → Halong Bay → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City) → Mekong Delta → Cu Chi Tunnels',
      'Duration: 9 Nights / 10 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Hoa Lu & Tam Coc Caves in Ninh Binh, Halong Bay Day Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Mekong Delta Boat Excursion, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Train Street Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and complete immigration formalities.',
          'Transfer to the downtown hotel for check-in and leisure time.',
          'Visit Tran Quoc Pagoda, the oldest Buddhist pagoda in Hanoi located on the West Lake.',
          'Experience the thrill of Hanoi Train Street with vibrant cafes along the active railway tracks.',
          'Visit the Ho Chi Minh Mausoleum complex and the historic lotus-shaped One Pillar Pagoda.',
          'Explore the bustling Old Quarter markets, Beer Street, and the lively Hanoi Night Market.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh Day Tour | Hoa Lu Ancient Capital & Tam Coc Caves',
        description: [
          'Enjoy breakfast at the hotel and depart on a scenic 90 km drive to Ninh Binh province.',
          'Take a relaxing sampan boat ride through the majestic limestone caves of Tam Coc ("Halong Bay on Land").',
          'Savor a traditional Vietnamese lunch at a local restaurant in Ninh Binh.',
          'Tour Hoa Lu, the 10th-century ancient capital of Vietnam, exploring the historic Dinh and Le temples.',
          'Visit the tranquil Bich Dong Pagoda nestled into the mountain cliffside.',
          'Return to Hanoi in the late afternoon and spend the evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay Day Cruise | Limestone Karsts & Grottoes',
        description: [
          'Have breakfast at your hotel and depart by road for Halong Bay (approx. 3.5 hours).',
          'Arrive at Tuan Chau Marina and board a 4-hour scenic Halong Bay day cruise.',
          'Cruise past iconic limestone formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Explore natural limestone caves and cruise past floating fishing villages.',
          'Savor a freshly prepared Vietnamese seafood lunch served on board.',
          'Disembark at the marina and transfer back to Hanoi for an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Coastal Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local tour representative upon arrival.',
          'Transfer to your beachside hotel in Da Nang for check-in and relaxation.',
          'Spend the afternoon and evening at leisure exploring My Khe Beach, local markets, or the illuminated Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Have breakfast at the hotel and transfer to the scenic Ba Na Hills resort.',
          'Ascend via the world-record cable car to 1,487m above sea level with panoramic mountain views.',
          'Walk across the iconic Golden Bridge supported by colossal stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, and Linh Ung Pagoda with its giant Buddha statue.',
          'Enjoy exciting rides, arcade games, and 4D/5D attractions at Fantasy Park.',
          'Visit Nghinh Phong Tower and Bell Tower before taking the cable car back down to the foothill.',
          'Return to Da Nang for a relaxing evening at leisure.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Hoi An Ancient Town Tour | UNESCO World Heritage Walking Tour',
        description: [
          'Enjoy breakfast at the hotel and depart for a full-day tour to the UNESCO-listed ancient town of Hoi An.',
          'Take a walking tour across the 17th-century Japanese Covered Bridge and visit historic Chinese Assembly Halls.',
          'Explore ancient timber merchant houses and listen to traditional folk music at old town clubhouses.',
          'Stroll along the scenic Thu Bon River and vibrant night market with custom tailor shops and lantern displays.',
          'Transfer back to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Flight Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, complete check-out, and transfer to Da Nang Airport.',
          'Fly to Ho Chi Minh City (Saigon) and transfer with your representative to the downtown hotel for check-in.',
          'Spend the afternoon and evening at leisure exploring Saigon\'s vibrant streets, cafes, or Ben Thanh Market.',
          'Experience the bustling nightlife along Bui Vien Walking Street or Nguyen Hue Boulevard.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Mekong Delta Excursion | River Cruise & Island Culture',
        description: [
          'Enjoy breakfast at the hotel and depart for My Tho in the scenic Mekong Delta.',
          'Board a motorized boat to cruise along the Mekong River, observing floating fish farms and river life.',
          'Visit an island orchard to sample fresh tropical fruits while enjoying traditional Southern folk music.',
          'Row along narrow palm-fringed canals on a wooden sampan and visit local honeybee and coconut candy workshops.',
          'Visit the historic Vinh Trang Pagoda, known for its unique blend of Asian and European architecture.',
          'Return to Ho Chi Minh City in the evening for an overnight stay.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 9,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Have breakfast at the hotel and depart for the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the extensive underground network built during the war.',
          'Explore the multi-tiered tunnel system featuring trap doors, living quarters, weapon workshops, and field hospitals.',
          'Experience crawling through a designated safe section of the underground tunnels.',
          'Savor a local lunch at a restaurant before returning to Ho Chi Minh City for an afternoon at leisure.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 10,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and spend free time at leisure for last-minute shopping.',
          'Complete check-out formalities and transfer to Tan Son Nhat International Airport.',
          'Board your departure flight back home carrying unforgettable memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance at the Airport',
      '09 Nights\' Accommodation on Breakfast Basis',
      'Airport Pickup and Drop on a private basis',
      'Half-Day Hanoi City Tour with 1-hour Cyclo tour',
      'SIC tour to Ninh Binh with Local Lunch',
      'Lunch Cruise in Halong on SIC basis',
      'Bana Hill Cable Car Tickets',
      'Full-Day Tour to Bana Hills',
      'Full-Day Tour to Ancient Town of Hoi An',
      'Full-Day Tour to Mekong Delta with Boat Ride',
      'Half-Day Excursion to Chu Chi Tunnels on SIC basis'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹65,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '56',
    title: '9 Days Exclusive Vietnam Family Trip',
    slug: 'exclusive-vietnam-family-trip',
    image: '/images/vietnam-family-exclusive.png',
    destination: 'Vietnam',
    category: 'Vietnam',
    description: `Treat your family to an exclusive 9-day vacation exploring the treasures of Vietnam. Discover Hanoi's oldest pagoda and walk down the thrilling Train Street. Spend a day in Ninh Binh to visit the ancient temples of Hoa Lu and take a scenic rowboat ride through Tam Coc Caves. Take a relaxing day cruise along the limestone formations of Halong Bay with a delicious lunch. Fly to Da Nang to stroll Hoi An Ancient Town and visit the spectacular Ba Na Hills and Golden Bridge. Complete your holiday in dynamic Saigon (Ho Chi Minh City) with a visit to the historic Cu Chi Tunnels. An unforgettable experience for all ages.`,
    duration: 9,
    nights: 8,
    price: 55999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    showGetQuoteOnly: true,
    highlights: [
      'Hanoi',
      'Ha Long Bay Cruise',
      'Bana Hills & Golden Gate Bridge',
      'Hoi An Ancient Town',
      'Ho Chi Minh',
      'Saigao'
    ],
    overviewPoints: [
      'Route: Hanoi → Ninh Binh → Halong Bay → Da Nang → Hoi An → Ba Na Hills → Saigon (Ho Chi Minh City) → Cu Chi Tunnels',
      'Duration: 8 Nights / 9 Days.',
      'Trip Start: Hanoi.',
      'Trip End: Saigon (Ho Chi Minh City).',
      'Major Highlights: Hanoi Train Street & City Tour, Hoa Lu & Tam Coc Caves in Ninh Binh, Halong Bay Day Cruise, Hoi An Ancient Town Tour, Ba Na Hills Cable Car & Golden Bridge, Cu Chi Tunnels.'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Hanoi | Hanoi City Tour & Train Street Experience',
        description: [
          'Arrive at Noi Bai International Airport in Hanoi and complete immigration formalities.',
          'Meet your driver and transfer to the downtown hotel for check-in and leisure.',
          'Visit Tran Quoc Pagoda, the oldest Buddhist temple in Hanoi located on West Lake.',
          'Experience the famous Hanoi Train Street with trackside cafes and lively neighborhood vibe.',
          'Visit the Ho Chi Minh Mausoleum complex and the iconic lotus-shaped One Pillar Pagoda.',
          'Explore the bustling Old Quarter markets, Beer Street (Ta Hien), and the Hanoi Night Market.',
          'Overnight stay in Hanoi.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ninh Binh Day Tour | Hoa Lu Ancient Capital & Tam Coc Caves',
        description: [
          'Enjoy breakfast at the hotel and depart on a 90 km scenic drive south to Ninh Binh province.',
          'Embark on a traditional sampan boat ride through the majestic limestone caves of Tam Coc.',
          'Savor a delicious buffet lunch featuring authentic Vietnamese specialties.',
          'Visit Hoa Lu, the 10th-century ancient capital of Vietnam, and tour the historic Dinh and Le temples.',
          'Admire the serene Bich Dong Pagoda nestled against the mountain cliffside.',
          'Return to Hanoi in the late afternoon for an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 3,
        title: 'Halong Bay Day Cruise | Limestone Karsts & Grottoes',
        description: [
          'Enjoy breakfast at the hotel and depart by road for Halong Bay (approx. 3.5 hours).',
          'Arrive at Tuan Chau Marina and board a 4-hour scenic Halong Bay day cruise.',
          'Cruise past iconic limestone formations including Sail Island, Fisherman\'s Head Rock, Butterfly Rock, and Turtle Islet.',
          'Explore natural limestone grottos and cruise past floating fishing villages.',
          'Savor a freshly prepared Vietnamese seafood lunch on board the cruise.',
          'Disembark at the marina and transfer back to Hanoi for an evening at leisure.',
          'Overnight stay in Hanoi.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 4,
        title: 'Hanoi to Da Nang | Coastal Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, check out, and transfer to Hanoi Airport.',
          'Board a domestic flight to Da Nang; meet your local tour guide upon arrival.',
          'Transfer to your hotel in Da Nang for check-in and relaxation.',
          'Spend the afternoon and evening at leisure exploring My Khe Beach, local seafood spots, or the Dragon Bridge.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ba Na Hills Excursion | Golden Bridge & Fantasy Park',
        description: [
          'Have breakfast at the hotel and transfer to the scenic Ba Na Hills resort.',
          'Ascend via the world-record cable car to 1,487m above sea level with panoramic views.',
          'Walk across the iconic Golden Bridge supported by colossal stone hands.',
          'Explore Le Jardin D\'Amour flower gardens, Debay Wine Cellar, and Linh Ung Pagoda with its giant Buddha statue.',
          'Enjoy exciting rides, arcade games, and 4D/5D attractions at Fantasy Park.',
          'Visit Nghinh Phong Tower and Bell Tower before taking the cable car back down to the foothill.',
          'Return to Da Nang for a relaxing evening at leisure.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Hoi An Ancient Town Tour | UNESCO World Heritage Walking Tour',
        description: [
          'Enjoy breakfast at the hotel and depart for a full-day tour to the UNESCO-listed ancient town of Hoi An.',
          'Take a walking tour across the 17th-century Japanese Covered Bridge and visit historic Chinese Assembly Halls.',
          'Explore ancient timber merchant houses and listen to traditional folk music at old town clubhouses.',
          'Stroll along the scenic Thu Bon River and vibrant night market with custom tailor shops and lantern displays.',
          'Transfer back to Da Nang in the evening.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Da Nang to Ho Chi Minh City (Saigon) | Flight Transfer & Leisure',
        description: [
          'Enjoy breakfast at the hotel, complete check-out, and transfer to Da Nang Airport.',
          'Fly to Ho Chi Minh City (Saigon) and transfer with your representative to the downtown hotel for check-in.',
          'Spend the afternoon and evening at leisure exploring Saigon\'s vibrant streets, cafes, or Ben Thanh Market.',
          'Experience the bustling nightlife along Bui Vien Walking Street or Nguyen Hue Boulevard.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Cu Chi Tunnels Excursion | Underground War Network',
        description: [
          'Have breakfast at the hotel and depart for the historic Cu Chi Tunnels.',
          'Watch an introductory documentary highlighting the extensive underground network built during the war.',
          'Explore the multi-tiered tunnel system featuring trap doors, living quarters, weapon workshops, and field hospitals.',
          'Experience crawling through a designated safe section of the underground tunnels.',
          'Enjoy lunch at a local restaurant before returning to Ho Chi Minh City for an afternoon at leisure.',
          'Overnight stay in Ho Chi Minh City (Saigon).',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 9,
        title: 'Departure from Ho Chi Minh City | Trip Concludes',
        description: [
          'Have breakfast at the hotel and complete check-out formalities.',
          'Board your transfer to Tan Son Nhat International Airport in Ho Chi Minh City.',
          'Board your scheduled flight back home with unforgettable memories of Vietnam.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Meet & Greet assistance at the Airport',
      '08 Nights\' Accommodation on Breakfast Basis',
      'Airport Pickup and Drop on a private basis',
      'Half-Day Hanoi City Tour with 1-hour Cyclo tour',
      'SIC tour to Ninh Binh with Local Lunch',
      'Lunch Cruise in Halong on SIC basis',
      'Bana Hill Cable Car Tickets',
      'Full-Day Tour to Bana Hills',
      'Full-Day Tour to Ancient Town of Hoi An',
      'Half-Day Excursion to Chu Chi Tunnels on SIC basis.'
    ],
    notIncluded: [
      'Single Supplement. Early check-in and late check-out. Hotel/Room upgrade.',
      'Visa Service to Vietnam.',
      'Tours which are not included in the package.',
      'Meals not mentioned in the program.',
      'Any International Flight and airport tax.',
      'Drinks, personal expenses and any services not clearly mentioned in the program.',
      'Travel Insurance.',
      'GST & TCS as applicable extra.',
      'Wax Museum, cotton animal game, and carnival skill tickets at Fantasy Park are not included.',
      'Tips for Guide and Driver extra @ $3/- per adult per day'
    ],
    stays: [
      'Hanoi: Hotel / Similar',
      'Da Nang: Hotel / Similar',
      'Saigon: Hotel / Similar'
    ],
    batchDates: [
      {
        month: 'July',
        ranges: ['12th July - 17th July', '26th July - 31st July']
      },
      {
        month: 'August',
        ranges: ['15th Aug - 20th Aug', '23rd - 28th Aug']
      },
      {
        month: 'September',
        ranges: ['13th Sept - 18th Sept', '27th Sept - 2nd Oct']
      },
      {
        month: 'October',
        ranges: ['4th Oct - 9th Oct', '18th Oct - 23rd Oct']
      },
      {
        month: 'November',
        ranges: ['7th Nov - 12th Nov', '15th Nov - 20th Nov', '22nd Nov - 28th Nov']
      },
      {
        month: 'December',
        ranges: ['5th Dec - 11th Dec', '13th - 19th Dec.']
      }
    ],
    dates: [],
    costingDetails: [
      { label: 'Starting from', value: '₹55,999' }
    ],
    thingsToCarry: [
      'Passport with minimum 6 months validity from the date of departure from India',
      'Sunscreen & lip balm, Good U/V protection sunglasses',
      'Personal Medicines (if any)'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40 , lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Vietnam. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Vietnam.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ]
  },
  {
    id: '57',
    title: '8 Days Wonderful Bali with Gili Island & Nusa Penida Group Trip',
    slug: 'wonderful-bali-group-trip',
    image: '/images/bali-group-trip.png',
    destination: 'Bali',
    category: 'Bali',
    description: 'Experience Ubud, Bali Swing, ATV Ride, Gili Island, Nusa Penida, Uluwatu Temple and Kecak Dance on this wonderful 8-day group trip.',
    duration: 8,
    price: 52999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 18,
    tripType: 'International',
    highlights: [
      'Ubud',
      'Bali Swing',
      'ATV Ride',
      'Gili Island',
      'Nusa Penida',
      'Uluwatu Temple',
      'Kecak Dance'
    ],
    heroMedia: [
      { type: 'image', src: '/images/bali-group-trip.png', alt: 'Wonderful Bali' }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bali | Transfer to Ubud & Leisure',
        description: [
          'Arrive at Ngurah Rai International Airport (Denpasar) in Bali and complete immigration formalities.',
          'Meet your tour representative and transfer scenic inland to Ubud.',
          'Check in to your hotel in Ubud and freshen up.',
          'Spend the rest of the evening at leisure exploring Ubud\'s vibrant cafes and art markets.',
          'Overnight stay in Ubud.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ubud Adventure Day | Bali Jungle Swing & ATV Quad Bike Tour',
        description: [
          'Enjoy a hearty breakfast at the hotel and set out for a thrilling adventure day in Ubud.',
          'Experience the famous Bali Swing, soaring over lush tropical rainforests and rice terraces.',
          'Capture Instagram-worthy photos in flowing dresses at iconic nest and swing setups.',
          'Gear up for a thrilling 1-hour guided ATV quad bike ride through countryside mud tracks, bamboo forests, and river streams.',
          'Return to your hotel in Ubud to freshen up and relax.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Ubud to Gili Trawangan | Fast Ferry & Island Foam Party',
        description: [
          'Grab a packed breakfast and depart early at 6:00 AM for the harbor.',
          'Board a fast ferry across the ocean to the tropical paradise of Gili Trawangan (approx. 2.5 to 3 hours).',
          'Hop on a traditional Cidomo (horse-drawn cart) to transfer to your island resort and check in.',
          'Spend the afternoon at leisure strolling along pristine white-sand beaches or cycling around the island.',
          'Join the famous Rabbit Jump foam party in the evening and explore Gili\'s lively night market.',
          'Overnight stay in Gili Trawangan.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Gili Trawangan Island Life | Water Adventures & Sunset Leisure',
        description: [
          'Wake up to a tropical island morning and enjoy breakfast at the resort.',
          'Spend the day at leisure on the non-motorized island, cycling along coastal paths or relaxing on the beach.',
          'Option to join a 2–3 hour Scuba Diving session with pool training and open-water reef diving.',
          'Option to join a full-day 3-Island snorkeling tour covering Gili Air, Gili Meno, and Gili Trawangan coral reefs and sea turtle spots.',
          'Witness a spectacular tropical sunset on the western beach and enjoy Gili\'s beachside nightlife.',
          'Overnight stay in Gili Trawangan.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Gili Trawangan to Nusa Penida | Kelingking Beach Sunset',
        description: [
          'Enjoy breakfast at the hotel and board a Cidomo transfer back to Gili pier.',
          'Board a speed ferry across the azure ocean to the dramatic island of Nusa Penida.',
          'Arrive in Nusa Penida and savor a delicious Indian lunch.',
          'Visit the world-famous Kelingking Beach to marvel at the iconic T-Rex cliff formation and watch a panoramic sunset.',
          'Check in to your hotel in Nusa Penida for a relaxing evening.',
          'Overnight stay in Nusa Penida.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'Diamond Beach Sunrise & Mainland Return | Uluwatu Temple & Kecak Dance',
        description: [
          'Early morning wake-up at 3:00 AM to witness a magical sunrise at Diamond Beach.',
          'Admire the sparkling white sands, diamond-shaped sea stacks, and lush coastal cliffs.',
          'Return to the hotel for breakfast, check out by 11:00 AM, and transfer to the port.',
          'Board the speed ferry back to Sanur harbor on mainland Bali.',
          'Visit the dramatic cliff-top Uluwatu Temple overlooking the Indian Ocean for a mesmerizing sunset.',
          'Watch the iconic Balinese Kecak Fire Dance performance depicting the epic Ramayana.',
          'Transfer to your hotel in Kuta for check-in.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Day at Leisure in Kuta | Beach, Spa & Shopping',
        description: [
          'Enjoy breakfast at the hotel and spend a full day at leisure in Kuta.',
          'Optional activities include relaxing with a traditional Balinese massage, taking a surf lesson, or visiting GWK Cultural Park.',
          'Explore vibrant beach clubs, local boutiques, and seaside restaurants in Kuta and Seminyak.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Departure from Bali | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and spend your final hours packing or souvenir shopping.',
          'Complete check-out formalities and board your transfer to Denpasar International Airport.',
          'Board your scheduled flight back home with incredible memories of Bali and the Gili Islands.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Accommodation for 7 nights (2 nights in Ubud, 2 nights in Gili Trawangan, 1 night in Nusa Penida and 2 nights in Kuta) with breakfast',
      'Transfers from Ubud - Gili Island - Nusa Penida - Kuta',
      'Half day tour of Bali Swing (3 swings)',
      'Half day tour of Single ATV Ride (1 Hour)',
      'Sunset Tour at Kelingking Beach',
      'Sunrise Tour at Diamond Beach',
      'Visit Uluwatu Temple for Sunset View and Kecak dance',
      'Entire travel as per the itinerary',
      'English-speaking guide throughout your journey in Bali',
      'Entry tickets to all the attractions mentioned in the itinerary',
      'Ubud to Gili, Gili to Nusa, and Nusa to Kuta ferry are included',
      'Airport Pick up and Drop is included for fixed time according to the maximum people\'s arrival and departure timing'
    ],
    notIncluded: [
      'GST and TCS as applicable extra',
      'Water Sports or any other activity other than mentioned in the itinerary',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway',
      'Any personal expenses like a tip to the drivers, camera/video camera charges, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions',
      'Cost arises due to change or delay in flight timings. Wanderphilia as a responsible travel partner will definitely try to minimise the impact of delay but Wanderphilia shall not be liable/responsible for such incidents',
      'Visa is available on arrival at an approx. cost of US$ 35 per person',
      'JagaWisata Indonesia Travel Insurance, can be bought at Bali Airport upon arrival with an Insurance Premium of USD 36.00'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40, lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Bali. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Bali.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹52,999/- per person' }
    ],
    batchDates: [
      { month: 'July', ranges: ['18th July - 25th July'] },
      { month: 'August', ranges: ['18th Aug - 25th Aug'] },
      { month: 'September', ranges: ['26th Sept - 3rd Oct'] },
      { month: 'October', ranges: ['17th Oct - 24th Oct'] },
      { month: 'November', ranges: ['21st Nov - 28th Nov'] },
      { month: 'December', ranges: ['12th Dec - 19th Dec'] }
    ],
    dates: [
      { startDate: '2026-07-18', endDate: '2026-07-25', spots: 18 },
      { startDate: '2026-08-18', endDate: '2026-08-25', spots: 18 },
      { startDate: '2026-09-26', endDate: '2026-10-03', spots: 18 },
      { startDate: '2026-10-17', endDate: '2026-10-24', spots: 18 },
      { startDate: '2026-11-21', endDate: '2026-11-28', spots: 18 },
      { startDate: '2026-12-12', endDate: '2026-12-19', spots: 18 }
    ]
  },
  {
    id: '58',
    title: '6 Days Romantic Bali Getaway',
    slug: 'romantic-bali-getaway',
    image: '/images/romantic-bali-getaway.png',
    destination: 'Bali',
    category: 'Bali',
    description: 'Experience Kuta, Water Activities in Tanjung Benoa, Tanah Lot Temple, Bali Swing, and Kintamani Village Tour on this romantic 6-day getaway.',
    duration: 6,
    price: 23999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 18,
    tripType: 'International',
    highlights: [
      'Kuta',
      'Water Activities in Tanjung Benoa',
      'Tanah Lot Temple',
      'Bali Swing',
      'Kintamani Village Tour'
    ],
    heroMedia: [
      { type: 'image', src: '/images/romantic-bali-getaway.png', alt: 'Romantic Bali' }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bali | Transfer to Kuta & Leisure',
        description: [
          'Arrive at Ngurah Rai International Airport (Denpasar) in Bali and complete immigration formalities.',
          'Meet your local representative and transfer to your hotel in Kuta.',
          'Check in to your hotel and unwind after your flight.',
          'Spend the evening at leisure exploring Kuta Beach, local markets, and vibrant seaside cafes.',
          'Overnight stay in Kuta.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Tanjung Benoa Water Sports & Uluwatu Temple Sunset Tour',
        description: [
          'Enjoy breakfast at the hotel and transfer to the Tanjung Benoa peninsula for thrilling water sports.',
          'Experience an action-packed banana boat ride, jet ski adventure, and parasailing over the Indian Ocean.',
          'Savor lunch at a local restaurant before departing for the southern cliff coast.',
          'Visit the dramatic cliff-top Uluwatu Temple, perched 70 meters above the roaring waves, to watch a breathtaking sunset.',
          'Return to Kuta for an evening at leisure.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Tanah Lot Coastal Temple Tour & Sunset Views',
        description: [
          'Have breakfast at the hotel and spend the morning relaxing at the hotel pool or strolling along the beach.',
          'Depart in the afternoon for a half-day tour to the iconic Tanah Lot Temple.',
          'Admire the ancient Hindu shrine perched atop a wave-swept offshore rock formation.',
          'Capture stunning sunset photographs as the sun dips below the ocean horizon.',
          'Return to your hotel in Kuta for the night.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Kuta to Ubud Transfer | World-Famous Bali Swing Experience',
        description: [
          'Enjoy breakfast at the hotel, check out, and depart on a scenic drive from Kuta to Ubud.',
          'Stop en route to experience the world-famous Bali Jungle Swing, soaring high over tropical ravines and palm groves.',
          'Pose for romantic couple photos in floral bird nests and cliffside photo points.',
          'Arrive in Ubud, check in to your resort, and spend the evening exploring Ubud\'s art markets and tranquil surroundings.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Kintamani Highland Tour | Mt. Batur, Tegalalang Rice Terraces & Tegenungan Waterfall',
        description: [
          'Savor breakfast at the hotel and depart for a full-day cultural and nature tour of Kintamani.',
          'Stop at the Kintamani viewpoint to take in panoramic vistas of active volcano Mount Batur and its crater lake.',
          'Walk through the emerald-green terraces of Tegalalang Rice Field and learn about traditional Subak irrigation.',
          'Visit the scenic Tegenungan Waterfall nestled amidst lush tropical foliage.',
          'Return to Ubud for a relaxing evening.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Departure from Bali | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and spend free time at leisure for last-minute shopping.',
          'Complete check-out formalities and transfer to Denpasar International Airport.',
          'Board your scheduled flight back home with cherished memories of your romantic Bali getaway.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '5 Nights Accomodation in 4 Star Deluxe Hotels',
      'Water Sports Activities in Tanjung Benoa',
      'Visit to Tanah Lot Temple',
      'Kintamani Village Tour',
      'Bali Swing',
      'Transfer from Kuta to Ubud'
    ],
    notIncluded: [
      'GST and TCS as applicable extra',
      'Water Sports or any other activity other than mentioned in the itinerary',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway',
      'Any personal expenses like a tip to the drivers, camera/video camera charges, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions',
      'Cost arises due to change or delay in flight timings. Wanderphilia as a responsible travel partner will definitely try to minimise the impact of delay but Wanderphilia shall not be liable/responsible for such incidents',
      'Visa is available on arrival at an approx. cost of US$ 35 per person',
      'JagaWisata Indonesia Travel Insurance, can be bought at Bali Airport upon arrival with an Insurance Premium of USD 36.00'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40, lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Bali. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Bali.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹23,999/- per person' }
    ],
    dates: []
  },
  {
    id: '59',
    title: '7 Days Honeymoon Special Bali Seminyak, Nusa Penida, Ubud & Kuta',
    slug: 'honeymoon-special-bali',
    image: '/images/honeymoon-special-bali.png',
    destination: 'Bali',
    category: 'Bali',
    description: 'Experience 2N Seminyak, 1N Nusa Penida, 2N Ubud, and 1N Kuta on this honeymoon special 7-day tour with Uluwatu and Tanah Lot Temple sightseeing, Bali Swing, and traditional Balinese Spa.',
    duration: 7,
    price: 26999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 18,
    tripType: 'International',
    highlights: [
      'Seminyak',
      'Visit Uluwatu & Tanah Lot Temple',
      'Nusa Penida',
      'Ubud',
      'Bali Swing',
      'Kuta',
      'Traditional Bali Spa'
    ],
    heroMedia: [
      { type: 'image', src: '/images/honeymoon-special-bali.png', alt: 'Honeymoon Special Bali' }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bali | Transfer to Seminyak & Candlelight Dinner',
        description: [
          'Arrive at Ngurah Rai International Airport (Denpasar) in Bali and complete immigration formalities.',
          'Meet your tour representative and transfer to your luxury hotel in stylish Seminyak.',
          'Check in to your room and enjoy free time to unwind by the pool or stroll along Seminyak Beach.',
          'Savor a romantic complimentary candlelight dinner at the hotel in the evening.',
          'Overnight stay in Seminyak.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Iconic Temples Tour | Cliff-top Uluwatu & Coastal Tanah Lot Sunset',
        description: [
          'Enjoy breakfast at the hotel and depart on a scenic southern coastal temple tour.',
          'Visit the dramatic cliff-top Uluwatu Temple, perched 70 meters above the crashing waves of the Indian Ocean.',
          'Return to the hotel to relax, before heading out in the late afternoon to the coastal Tanah Lot Temple.',
          'Watch a glorious sunset as the ancient temple is illuminated against the ocean tide.',
          'Capture stunning couple photographs before returning to your hotel.',
          'Overnight stay in Seminyak.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Seminyak to Nusa Penida | Crystal Bay, Kelingking T-Rex Cliff & Secret Point',
        description: [
          'Have breakfast at the hotel, check out, and transfer to the harbor.',
          'Board a fast speed boat across the azure ocean to Nusa Penida island.',
          'Travel from Sampalan Beach to Crystal Bay with opportunities for swimming and snorkeling.',
          'Savor lunch and visit the iconic Kelingking Beach to admire the famous T-Rex cliff viewpoint.',
          'Explore the scenic Secret Point surf viewpoint before checking in to your Nusa Penida hotel.',
          'Overnight stay in Nusa Penida.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 4,
        title: 'Diamond Beach Sunrise & Treehouse | Transfer to Cultural Ubud',
        description: [
          'Depart early at 4:30 AM for a magical sunrise tour at Diamond Beach.',
          'Visit the famous Rumah Pohon Molenteng Tree House for panoramic couple photos overlooking the bay.',
          'Return to the hotel for breakfast by 9:30 AM, check out, and transfer to the port.',
          'Board a fast boat to Sanur harbor on mainland Bali and transfer scenic inland to Ubud.',
          'Check in to your resort in Ubud and spend a relaxing evening amidst tranquil tropical greenery.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Ubud Adventure Day | Bali Jungle Swing & ATV Quad Bike Tour',
        description: [
          'Wake up to a serene morning in Ubud and enjoy breakfast at the hotel.',
          'Experience the famous Bali Jungle Swing, soaring over lush rainforests and cascading valleys.',
          'Pose for photos in whimsical nests, heart swings, and jungle viewpoints.',
          'Gear up for an exhilarating guided ATV quad bike ride through countryside trails, river streams, and bamboo forests.',
          'Return to your Ubud resort to freshen up and relax for the evening.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'Ubud to Kuta Transfer | Rejuvenating Balinese Couple Spa',
        description: [
          'Enjoy breakfast at the resort, check out, and transfer to vibrant Kuta.',
          'Check in to your hotel in Kuta and relax after the drive.',
          'Indulge together in an authentic, rejuvenating traditional Balinese spa and couples massage.',
          'Spend the evening exploring Kuta\'s vibrant markets, beach promenade, and boutique shops.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Departure from Bali | Trip Concludes',
        description: [
          'Have breakfast at the hotel and spend your morning packing or doing last-minute souvenir shopping.',
          'Complete check-out formalities and board your transfer to Denpasar International Airport.',
          'Board your departure flight back home with romantic, lifelong memories of Bali.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '6 Nights Accommodation on Deluxe Properties.',
      'Entire travel as per the itinerary',
      'Airport transfer included',
      'Above all mentioned tours are included.',
      'All the entry tickets are included',
      'Breakfast from Day 2 to Day 7'
    ],
    notIncluded: [
      'GST and TCS as applicable extra',
      'Water Sports or any other activity other than mentioned in the itinerary',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway',
      'Any personal expenses like a tip to the drivers, camera/video camera charges, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions',
      'Cost arises due to change or delay in flight timings. Wanderphilia as a responsible travel partner will definitely try to minimise the impact of delay but Wanderphilia shall not be liable/responsible for such incidents',
      'Visa is available on arrival at an approx. cost of US$ 35 per person',
      'JagaWisata Indonesia Travel Insurance, can be bought at Bali Airport upon arrival with an Insurance Premium of USD 36.00'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40, lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Bali. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Bali.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹26,999/- per person' }
    ],
    dates: []
  },
  {
    id: '60',
    title: '8 Days Honeymoon Special Bali Seminyak, Nusa Penida, Ubud & Kuta',
    slug: 'honeymoon-special-bali-8days',
    image: '/images/honeymoon-special-bali-8days.png',
    destination: 'Bali',
    category: 'Bali',
    description: 'Experience 3N Ubud and 4N Kuta on this honeymoon special 8-day tour with Ayung River white water rafting, Bali Swing, ATV ride, Kelingking Beach excursion, Tanah Lot and Uluwatu Temple tours, and traditional Balinese Spa.',
    duration: 8,
    price: 35999,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 18,
    tripType: 'International',
    highlights: [
      'Ubud',
      'Bali Swing',
      'Water Sports & ATV Ride',
      'Nusa Penida Island Tour',
      'Tanah Lot Temple',
      'Ulawatu Temple',
      'Gate To Heaven'
    ],
    heroMedia: [
      { type: 'image', src: '/images/honeymoon-special-bali-8days.png', alt: '8 Days Honeymoon Special Bali' }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bali | Transfer to Ubud & Candlelight Dinner',
        description: [
          'Arrive at Ngurah Rai International Airport (Denpasar) in Bali and complete immigration formalities.',
          'Meet your tour representative and transfer to your luxury resort in Ubud.',
          'Check in to your room and enjoy free time to unwind amidst tropical jungle landscapes.',
          'Savor a romantic complimentary candlelight dinner at the resort in the evening.',
          'Overnight stay in Ubud.',
          'Meals: Dinner.'
        ]
      },
      {
        day: 2,
        title: 'Ayung River White Water Rafting & ATV Quad Bike Adventure',
        description: [
          'Wake up to a lush tropical morning and enjoy breakfast at the hotel.',
          'Transfer to the Ayung River for an exciting white-water rafting adventure through jungle gorges.',
          'Receive a safety briefing and paddle through gentle rapids with scenic waterfall views.',
          'Gear up for an exhilarating guided ATV quad bike tour through rural Balinese villages and mud trails.',
          'Return to your resort in Ubud for a relaxing evening.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Bali Jungle Swing, Mt. Batur Viewpoint, Tegalalang Rice Terraces & Tegenungan Waterfall',
        description: [
          'Enjoy breakfast at the hotel and set out to explore the cultural highlights of Ubud.',
          'Experience the famous Bali Jungle Swing, soaring high over tropical ravines with iconic photo stops.',
          'Head to the Kintamani viewpoint to admire panoramic vistas of Mount Batur volcano and its crater lake.',
          'Stroll through the scenic terraced landscape of Tegalalang Rice Terraces.',
          'Visit the cascading Tegenungan Waterfall surrounded by dense tropical greenery.',
          'Return to Ubud for the evening.',
          'Overnight stay in Ubud.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 4,
        title: 'Ubud to Kuta Transfer | Tanah Lot Sea Temple Sunset',
        description: [
          'Have breakfast at the resort, check out, and transfer south to vibrant Kuta.',
          'Check in to your hotel in Kuta and relax after the journey.',
          'Depart in the late afternoon for the iconic coastal Tanah Lot Temple.',
          'Witness a mesmerizing sunset as the tide surrounds this ancient sea temple, capturing postcard-worthy photos.',
          'Return to Kuta for an evening at leisure.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Nusa Penida Day Tour | Crystal Bay & Kelingking T-Rex Cliff',
        description: [
          'Enjoy breakfast at the hotel and transfer to Sanur harbor for a fast boat ride to Nusa Penida island.',
          'Cruise across azure waters and visit Crystal Bay with opportunities for swimming or snorkeling.',
          'Savor lunch and explore the world-famous Kelingking Beach to marvel at the iconic T-Rex cliff formation.',
          'Board the fast boat back to mainland Bali in the afternoon and return to your hotel in Kuta.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 6,
        title: 'South Bali Highlights | Cliff-top Uluwatu Temple & Padang Padang Beach',
        description: [
          'Enjoy breakfast at the hotel and depart on a scenic South Bali sightseeing tour.',
          'Visit the dramatic cliff-top Uluwatu Temple, perched 70 meters above the crashing Indian Ocean.',
          'Relax on the golden sands of picturesque Padang Padang Beach.',
          'Spend the afternoon at leisure, with optional entry to the famous Single Fin Day Club.',
          'Return to Kuta in the evening for an overnight stay.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Pura Lempuyang "Gate of Heaven" Tour & Rejuvenating Balinese Spa',
        description: [
          'Savor breakfast at the hotel and travel to East Bali to visit the historic Pura Lempuyang Temple.',
          'Pose at the iconic "Gate of Heaven" with majestic Mount Agung framed between the split gates.',
          'Return to Kuta in the afternoon for a traditional Balinese couple spa and rejuvenating massage.',
          'Spend your final evening shopping for souvenirs or dining at vibrant beach clubs.',
          'Overnight stay in Kuta.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 8,
        title: 'Departure from Bali | Trip Concludes',
        description: [
          'Enjoy breakfast at the hotel and spend your morning packing and at leisure.',
          'Complete check-out formalities and board your transfer to Denpasar International Airport.',
          'Board your departure flight back home carrying unforgettable romantic memories of Bali.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      'Entire travel in a private vehicle as per the itinerary.',
      '7Nights Accomodation on 4 Star Deluxe Water Villa',
      'Airport pick up and drop.',
      'Water sports activities in Tanjung Benoa (Banana boat ride, Jet Ski and Parasailing)',
      'Dolphin watching tour in Lovina.',
      'Half day tour to Uluwatu temple.',
      'Full day tour to Nusa penida.',
      'Half day tour to bali Swing.',
      'Full day tour to Kintamani village for Mt Batur volcano view point, Tegalalang Rice Terrace and Tegenungan Waterfall.',
      'Half day tour to Tanah Lot temple',
      'English speaking driver cum guide.',
      'Breakfast from Day 2 to Day 8'
    ],
    notIncluded: [
      'GST and TCS as applicable extra',
      'Water Sports or any other activity other than mentioned in the itinerary',
      'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway',
      'Any personal expenses like a tip to the drivers, camera/video camera charges, laundry, telephone bills, tips, etc',
      'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
      'Anything not mentioned in the inclusions',
      'Cost arises due to change or delay in flight timings. Wanderphilia as a responsible travel partner will definitely try to minimise the impact of delay but Wanderphilia shall not be liable/responsible for such incidents',
      'Visa is available on arrival at an approx. cost of US$ 35 per person',
      'JagaWisata Indonesia Travel Insurance, can be bought at Bali Airport upon arrival with an Insurance Premium of USD 36.00'
    ],
    travelEssentials: [
      {
        title: 'Gears',
        items: [
          'A medium size trolley with one cabin bag',
          'Reusable water bladder or water bottle'
        ]
      },
      {
        title: 'Clothes',
        items: [
          'a sun cap',
          'UV protected sunglasses',
          'Cotton Shirts and T-shirts',
          'Jeans, Shorts and cotton pants',
          'Sets of undergarments',
          'Pair of socks',
          'A small towel or Beach Towel',
          'A rain jacket or a poncho'
        ]
      },
      {
        title: 'Footwear',
        items: [
          'Sport Shoes or Sneakers',
          'Flip flops/sandals'
        ]
      },
      {
        title: 'Medication',
        items: [
          'Glucose powder',
          'Medicines for headaches, diarrhoea, motion sickness',
          'Dettol',
          'Bandages',
          'Cotton'
        ]
      },
      {
        title: 'Personal Accessories',
        items: [
          'toothpaste, toothbrush',
          'Paper soap, or sanitizer',
          'Sunscreen minimum of spf40, lip balm, cold creams',
          'Body spray',
          'LED torch light'
        ]
      }
    ],
    note: [
      'Normal Check-in and Check-out time is 03:00 PM and 12:00 noon respectively in Bali. Early check-in with breakfast is available at an extra cost of 30 USD/ per person.',
      'Airport transfer is at fixed time (depending on the majority of arrival and departure time of the group) - Any early or late transfer will be charged extra.',
      'The age limit of our group departures is 18 to 42 years due to the power packed itineraries that we provide to our travellers. We can customize trips for travellers beyond the mentioned age bracket.',
      'Every traveler is required to be holding a valid passport with an expiry date at least 6 months post the date of entering Bali.',
      'Tour rates are calculated based on current fuel rates and may be revised if there is a sudden increase in fuel prices or an increase of 15% or above.',
      'If the guest count for a batch is fewer than 9 guests, only a local guide will be available during the tour, and an Indian Trip Captain will not be accompanying the group.'
    ],
    costingDetails: [
      { label: 'Double Sharing Rate', value: '₹35,999/- per person' }
    ],
    dates: []
  },
  {
    id: 'WNDPI-RAJ-001',
    title: '5 Nights / 6 Days Royal Rajasthan & Taj Mahal Escape',
    slug: '5-nights-6-days-royal-rajasthan-escape',
    image: '/images/Rajasthan/rajasthan1.jpeg',
    destination: 'Rajasthan',
    region: 'North India',
    category: 'rajasthan',
    tripType: 'India',
    description: 'Experience the regal charm of Rajasthan with curated stays, cultural encounters, and unforgettable wildlife and heritage tours. Explore the Pink City of Jaipur with its magnificent Amber Fort, Hawa Mahal, and lively bazaars, embark on a scenic drive to Ranthambore for tranquil wilderness, marvel at the timeless beauty of the Taj Mahal in Agra, and seek divine blessings at Vrindavan Darshan before your departure transfer in Delhi.',
    duration: 6,
    nights: 5,
    route: '2N Jaipur • 1N Ranthambore • 2N Agra • Delhi',
    staySummary: '2N Jaipur | 1N Ranthambore | 2N Agra',
    price: 19000,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 12,
    showGetQuoteOnly: true,
    images: [
      '/images/Rajasthan/rajasthan1.jpeg',
      '/images/Rajasthan/rajasthan2.jpeg',
      '/images/Rajasthan/rajasthan3.jpeg',
      '/images/Rajasthan/rajasthan4.jpeg',
      '/images/Rajasthan/rajasthan5.jpg',
      '/images/Rajasthan/rajasthan6.jpg',
      '/images/Rajasthan/rajasthan7.jpg'
    ],
    highlights: [
      'Nahagarh Sunset Experience on the Aravalli ridge overlooking Jaipur',
      'Comprehensive Jaipur City Tour: Amber Fort, Hawa Mahal, and City Palace',
      'Exclusive Elephant Village Experience with feeding, bathing & painting',
      'Jaipur Pink City Bazaar walk with local food and street culture',
      'Scenic drive through Ranthambore wilderness with leisure stay',
      'Guided Taj Mahal visit & stunning sunset at Mehtab Bagh',
      'En-route visit to holy Vrindavan Darshan before Delhi departure'
    ],
    heroMedia: createHeroMedia([
      { src: '/images/Rajasthan/rajasthan1.jpeg', alt: 'Royal Rajasthan Heritage' },
      { src: '/images/Rajasthan/rajasthan2.jpeg', alt: 'Jaipur Fort View' },
      { src: '/images/Rajasthan/rajasthan3.jpeg', alt: 'Rajasthan Culture' },
      { src: '/images/Rajasthan/rajasthan4.jpeg', alt: 'Amber Palace' },
      { src: '/images/Rajasthan/rajasthan5.jpg', alt: 'Rajasthan Sunset' },
      { src: '/images/Rajasthan/rajasthan6.jpg', alt: 'Taj Mahal & Agra' },
      { src: '/images/Rajasthan/rajasthan7.jpg', alt: 'Rajasthan Palaces' }
    ]),
    itinerary: [
      {
        day: 1,
        title: 'Jaipur — Arrival, Nahagarh Sunset Experience',
        description: [
          'Arrival at Jaipur Airport / Railway Station, meet our tour representative, and transfer to Hotel Sarang Palace or similar.',
          'Complete smooth hotel check-in formalities and refresh at Hotel Sarang Palace or similar, Jaipur.',
          'Nahagarh Sunset Experience: Nahargarh sits on the Aravalli ridge overlooking Jaipur and offers spectacular panoramic sunset views of the Pink City.',
          'Enjoy dinner and a comfortable overnight stay at Hotel Sarang Palace or similar, Jaipur.'
        ],
        image: '/images/Rajasthan/rajasthan1.jpeg'
      },
      {
        day: 2,
        title: 'Jaipur — Jaipur City Tour, Elephant Village & Pink City Bazaar Tour',
        description: [
          'Enjoy breakfast at Hotel Sarang Palace or similar before proceeding for the day\'s curated sightseeing in Jaipur.',
          'Jaipur City Tour: Explore iconic royal monuments including Hawa Mahal, City Palace, and the majestic Amber Fort.',
          'Elephant Village Experience: Enjoy interactive elephant feeding, bathing, and traditional organic painting.',
          'Jaipur Pink City Bazaar Tour: Stroll through vibrant historic markets, savor authentic local street delicacies, and interact with Rajasthani artisans.',
          'Enjoy dinner and a comfortable overnight stay at Hotel Sarang Palace or similar, Jaipur.'
        ],
        image: '/images/Rajasthan/rajasthan2.jpeg'
      },
      {
        day: 3,
        title: 'Jaipur to Ranthambore — Scenic Drive & Wilderness Leisure (Approx. 160 KM | 3.5 - 4 Hrs Drive)',
        description: [
          'Enjoy a wholesome breakfast and complete check-out formalities at Hotel Sarang Palace or similar, Jaipur.',
          'Depart from Jaipur and proceed on a scenic drive towards Ranthambore (Approx. 160 KM | 3.5 - 4 Hrs Drive).',
          'Arrive in Ranthambore and complete check-in formalities at Ginger Ranthambore or similar.',
          'Evening Leisure: Enjoy the peaceful surroundings, soak in the tranquil wilderness and birdlife of Ranthambore.',
          'Enjoy dinner and a comfortable overnight stay at Ginger Ranthambore or similar.'
        ],
        image: '/images/Rajasthan/rajasthan3.jpeg'
      },
      {
        day: 4,
        title: 'Ranthambore to Agra — En-Route Drive & Heritage Leisure (Approx. 260 KM | 5.5 - 6 Hrs Drive)',
        description: [
          'Enjoy a wholesome breakfast and complete check-out formalities at Ginger Ranthambore or similar.',
          'Depart from Ranthambore and proceed on a scenic drive towards Agra (Approx. 260 KM | 5.5 - 6 Hrs Drive).',
          'Arrive in Agra and complete check-in formalities at Bhawna Clarks or similar, Agra.',
          'Evening Leisure: Relax at your hotel and enjoy the heritage Mughal ambiance of Agra.',
          'Enjoy dinner and a comfortable overnight stay at Bhawna Clarks or similar, Agra.'
        ],
        image: '/images/Rajasthan/rajasthan4.jpeg'
      },
      {
        day: 5,
        title: 'Agra — Taj Mahal Visit with City Tour & Evening Sunset at Mehtab Bagh',
        description: [
          'Enjoy breakfast at Bhawna Clarks or similar before proceeding for the day\'s curated sightseeing in Agra.',
          'Taj Mahal Visit with City Tour: Guided morning exploration of the world-famous Taj Mahal and Agra Fort.',
          'Evening Sunset at Mehtab Bagh: Witness the breathtaking sunset views of the Taj Mahal reflecting across the serene Yamuna River.',
          'Enjoy dinner and a comfortable overnight stay at Bhawna Clarks or similar, Agra.'
        ],
        image: '/images/Rajasthan/rajasthan5.jpg'
      },
      {
        day: 6,
        title: 'Agra to Delhi via Vrindavan Darshan — En-Route Visit & Departure Transfer (Approx. 230 KM | 3.5 - 4 Hrs Drive)',
        description: [
          'Enjoy a wholesome breakfast and complete check-out formalities at Bhawna Clarks or similar, Agra.',
          'Depart from Agra and proceed on a scenic drive towards Delhi via holy Vrindavan Darshan (Approx. 230 KM | 3.5 - 4 Hrs Drive).',
          'En-Route Visit: Vrindavan Darshan — Stop at holy Vrindavan to seek divine blessings at iconic temples and experience the sacred spiritual ambiance.',
          'Arrive in Delhi and transfer directly to the Airport / Railway Station for your onward departure journey home with unforgettable memories.'
        ],
        image: '/images/Rajasthan/rajasthan6.jpg'
      }
    ],
    included: [
      'Private AC Sedan / SUV for the complete Rajasthan & Agra itinerary and Airport Transfers.',
      'Accommodation for 5 Nights: 2N Jaipur (Hotel Sarang Palace or similar), 1N Ranthambore (Ginger Ranthambore or similar), 2N Agra (Bhawna Clarks or similar).',
      'Daily Breakfast & Dinner as per curated meal plan (Breakfast except 1st Day, Dinner on last night).',
      'Dedicated private vehicle driver allowance, fuel, toll taxes, parking charges, and interstate road taxes.',
      'All transfers, excursion drives, and guided sightseeing as per the day-wise itinerary.',
      'Nahagarh Sunset Experience on Aravalli ridge.',
      'Jaipur City Tour (Amber Fort, City Palace & Hawa Mahal).',
      'Elephant Village Experience.',
      'Jaipur Pink City Bazaar Street Tour.',
      'Guided Taj Mahal Visit and City Tour in Agra.',
      'Evening Sunset Experience at Mehtab Bagh.',
      'En-Route Visit to holy Vrindavan Darshan.',
      'Assistance during hotel check-in and check-out.',
      '24/7 Dedicated Trip Manager Support.'
    ],
    notIncluded: [
      '5% GST.',
      'Early check-in (Before 1:00 PM) & Late Check-out (After 11:00 AM) at hotels.',
      'Monument entry tickets, camera fees, and safari permit fees during sightseeing unless explicitly mentioned.',
      'Any Airfare / Rail fare to Jaipur and from Delhi.',
      'Any lunch and personal expenses (laundry, telephone calls, room service, alcoholic beverages).',
      'Additional costs incurred due to flight delays, train cancellations, roadblocks, or natural calamities.',
      'Any services not specified in the inclusions.'
    ],
    accommodations: [
      {
        city: 'Jaipur',
        hotel: 'Hotel Sarang Palace or similar',
        nights: '2 Nights'
      },
      {
        city: 'Ranthambore',
        hotel: 'Ginger Ranthambore or similar',
        nights: '1 Night'
      },
      {
        city: 'Agra',
        hotel: 'Bhawna Clarks or similar',
        nights: '2 Nights'
      }
    ],
    summaryDetails: {
      accommodation: [
        { city: 'Jaipur', hotel: 'Hotel Sarang Palace or similar' },
        { city: 'Ranthambore', hotel: 'Ginger Ranthambore or similar' },
        { city: 'Agra', hotel: 'Bhawna Clarks or similar' }
      ],
      meals: ['Breakfast (Days 2 to 6)', 'Dinner (Days 1 to 5)'],
      transfers: [
        'Jaipur Airport / Railway Station Pickup & Hotel Transfer',
        'Jaipur Full-Day Sightseeing (Private AC Cab)',
        'Jaipur to Ranthambore Intercity Transfer',
        'Ranthambore to Agra Intercity Highway Drive',
        'Agra City Sightseeing & Taj Mahal Excursion',
        'Agra to Delhi Airport / Railway Station via Vrindavan Darshan'
      ],
      activities: [
        'Nahagarh Sunset Experience',
        'Amber Fort & City Palace Tour',
        'Hawa Mahal & Jal Mahal Views',
        'Elephant Village Interactive Session',
        'Pink City Heritage Bazaar Walk',
        'Ranthambore Wilderness Leisure',
        'Taj Mahal Guided Sunrise / Sightseeing Tour',
        'Mehtab Bagh Sunset Riverfront Experience',
        'Holy Vrindavan Darshan'
      ]
    },
    costingDetails: [
      { label: 'Package Cost (Per Person on Double Sharing)', value: '₹19,000/-' },
      { label: 'Private AC Cab + Sightseeing', value: 'Included' },
      { label: 'Hotel Stays (Hotel Sarang Palace, Ginger Ranthambore, Bhawna Clarks or similar)', value: 'Included (5 Nights)' },
      { label: 'Breakfast & Dinner Plan', value: 'Included' }
    ],
    paymentPolicy: [
      '50% booking advance payment is required to confirm the booking and secure hotel reservations.',
      'Balance 50% payment must be received at least 15 days prior to travel departure.'
    ],
    cancellationPolicy: [
      'More than 30 days before departure: Cancellation charges as per actual supplier policies.',
      '30 to 16 days before departure: 50% of the total package cost.',
      '15 to 08 days before departure: 75% of the total package cost.',
      '07 days or less / No Show: 100% of the total package cost.'
    ],
    thingsToCarry: [
      'Valid Government-issued Photo ID (Aadhar Card, Driving License, or Passport).',
      'Comfortable cotton wear for daytime sightseeing and a light jacket for AC travel and evenings.',
      'Comfortable walking shoes / sneakers for forts, palaces, and bazaar tours.',
      'Sunscreen, sunglasses, sun hat, and reusable water bottle.',
      'Camera or smartphone with chargers and power bank.'
    ],
    stays: [
      'Jaipur (2 Nights): Hotel Sarang Palace or similar',
      'Ranthambore (1 Night): Ginger Ranthambore or similar',
      'Agra (2 Nights): Bhawna Clarks or similar'
    ],
    note: [
      'Private AC Cab is dedicated exclusively for your group throughout the itinerary with all driver allowances, fuel, toll, and state taxes included.',
      'Hotel standard check-in time is 01:00 PM and check-out time is 11:00 AM. Early check-in or late check-out is subject to availability.',
      'Breakfast is included from Day 2 to Day 6, and Dinner is included on all nights.',
      'Monument entrance tickets, elephant activities, and jungle safaris can be pre-arranged on request.'
    ],
    batchDates: [
      {
        month: 'October',
        ranges: ['03 Oct - 08 Oct', '10 Oct - 15 Oct', '17 Oct - 22 Oct', '24 Oct - 29 Oct']
      },
      {
        month: 'November',
        ranges: ['07 Nov - 12 Nov', '14 Nov - 19 Nov', '21 Nov - 26 Nov', '28 Nov - 03 Dec']
      },
      {
        month: 'December',
        ranges: ['05 Dec - 10 Dec', '12 Dec - 17 Dec', '19 Dec - 24 Dec', '26 Dec - 31 Dec']
      },
      {
        month: 'January',
        ranges: ['02 Jan - 07 Jan', '09 Jan - 14 Jan', '16 Jan - 21 Jan', '23 Jan - 28 Jan']
      },
      {
        month: 'February',
        ranges: ['06 Feb - 11 Feb', '13 Feb - 18 Feb', '20 Feb - 25 Feb', '27 Feb - 04 Mar']
      },
      {
        month: 'March',
        ranges: ['06 Mar - 11 Mar', '13 Mar - 18 Mar', '20 Mar - 25 Mar', '27 Mar - 01 Apr']
      }
    ],
    dates: [
      { startDate: '2026-10-03', endDate: '2026-10-08', spots: 12 },
      { startDate: '2026-10-10', endDate: '2026-10-15', spots: 10 },
      { startDate: '2026-10-17', endDate: '2026-10-22', spots: 12 },
      { startDate: '2026-10-24', endDate: '2026-10-29', spots: 8 },
      { startDate: '2026-11-07', endDate: '2026-11-12', spots: 12 },
      { startDate: '2026-11-14', endDate: '2026-11-19', spots: 12 },
      { startDate: '2026-12-05', endDate: '2026-12-10', spots: 12 },
      { startDate: '2026-12-26', endDate: '2026-12-31', spots: 6 }
    ]
  },
  {
    id: 'meghalaya-kaziranga-7n-8d',
    title: '7 Nights / 8 Days Meghalaya with Kaziranga Escape',
    slug: '7-nights-8-days-meghalaya-with-kaziranga-escape',
    image: '/images/meghalaya.jpg',
    destination: 'Meghalaya',
    category: 'meghalaya',
    tourType: 'Customized',
    tripType: 'India',
    region: 'North East India',
    duration: 8,
    nights: 7,
    price: 24999,
    showGetQuoteOnly: true,
    rating: 4.9,
    difficulty: 'Moderate',
    groupSize: 12,
    dates: [],
    description: 'Experience the mystical beauty of Meghalaya and the untamed wilderness of Kaziranga on a curated 7 Nights / 8 Days road trip. Explore Shillong, swim in turquoise waters of Krang Suri Waterfalls in Jowai, boat on crystal-clear Umngot River in Dawki, visit Asia\'s Cleanest Village Mawlynnong, trek down to the 200-year-old Double Decker Living Root Bridge in Nongriat, witness roaring Cherrapunji waterfalls and deep canyons, and embark on thrilling wildlife safaris in Kaziranga National Park for One-Horned Rhinoceros sightings.',
    route: '2N Shillong • 1N Jowai • 2N Cherrapunji • 2N Kaziranga',
    staySummary: '2N Shillong | 1N Jowai | 2N Cherrapunji | 2N Kaziranga',
    accommodations: [
      { city: 'SHILLONG', hotel: 'Hotel Woodbine or similar', nights: '2 Nights' },
      { city: 'JOWAI', hotel: 'Loomkyntoor Resort or similar', nights: '1 Night' },
      { city: 'CHERRAPUNJI', hotel: 'Ri Sohra Resort or similar', nights: '2 Nights' },
      { city: 'KAZIRANGA', hotel: 'Foxtail Orchid Resort or similar', nights: '2 Nights' }
    ],
    summaryDetails: {
      accommodation: [
        { city: 'SHILLONG', hotel: 'Hotel Woodbine or similar' },
        { city: 'JOWAI', hotel: 'Loomkyntoor Resort or similar' },
        { city: 'CHERRAPUNJI', hotel: 'Ri Sohra Resort or similar' },
        { city: 'KAZIRANGA', hotel: 'Foxtail Orchid Resort or similar' }
      ],
      transfers: [
        'Guwahati Airport / Railway Station pick-up and scenic transfer to Shillong (100 KM / 3-4 Hrs)',
        'Shillong to Jowai scenic transfer via Lalong Park, Thadlaskein Lake & Krang Suri Waterfalls',
        'Jowai to Cherrapunji transfer via Dawki Umngot River & Mawlynnong Cleanest Village (190 KM)',
        'Cherrapunji local transfers to Tyrna village for Double Decker Living Root Bridge trek',
        'Cherrapunji canyon & waterfalls exploration and scenic return transfer to Shillong (60 KM)',
        'Shillong to Kaziranga National Park scenic highway transfer via Assam tea gardens (280 KM)',
        'Kaziranga National Park safari transfers across Central Kohora and Western Bagori ranges',
        'Kaziranga National Park to Guwahati Airport departure drop-off (200 KM / 5 Hrs)'
      ],
      activities: [
        {
          city: 'SHILLONG',
          items: [
            'Umiam Lake (Barapani) panoramic viewpoint & photography',
            'Evening walk through vibrant Police Bazaar & local street food tasting',
            'Elephant Falls & Sacred Mawkdok Dympep Valley Viewpoint'
          ]
        },
        {
          city: 'JOWAI',
          items: [
            'Swimming in the turquoise blue waters of Krang Suri Waterfalls',
            'Exploring scenic Lalong Park & Thadlaskein Lake',
            'Tyrshi Waterfalls exploration'
          ]
        },
        {
          city: 'DAWKI & MAWLYNNONG',
          items: [
            'Boating on the crystal-clear glass waters of Umngot River in Dawki',
            'Visit India - Bangladesh International Border at Tamabil',
            'Guided village walk in Mawlynnong (Asia\'s Cleanest Village)',
            'Balancing Rock & Riwai Single Living Root Bridge'
          ]
        },
        {
          city: 'CHERRAPUNJI (SOHRA)',
          items: [
            'Challenging 3,500 steps Nongriat trek to 200-year-old Double Decker Living Root Bridge',
            'Natural freshwater spring pools with natural fish pedicure',
            'Viewing Nohkalikai Falls (tallest plunge waterfall in India)',
            'Seven Sisters Falls, Eco Park, and Mawsmai / Arwah Limestone Caves'
          ]
        },
        {
          city: 'KAZIRANGA NATIONAL PARK',
          items: [
            'Early morning Elephant Safari at Bagori Range for close rhino sightings',
            '02 Thrilling Open Jeep Safaris in Central Kohora & Western Bagori Ranges',
            'Spotting One-Horned Rhinoceros, Wild Water Buffaloes, and Elephants',
            'Kaziranga National Orchid and Biodiversity Park & Assam Tea Garden walk'
          ]
        }
      ],
      meals: [
        '07 Daily complimentary buffet breakfasts at all hotels and resorts',
        'Local Khasi and Assamese culinary recommendations'
      ]
    },
    highlights: [
      'Scenic drive from Guwahati, Umiam Lake viewpoint & evening stroll at Police Bazaar',
      'Swimming in the turquoise waters of Krang Suri Waterfalls & Lalong Park in Jowai',
      'Crystal-clear waters of Dawki Umngot River & Asia\'s Cleanest Village Mawlynnong',
      'Trekking 3,500 steps down to the 200-year-old Double Decker Living Root Bridge at Nongriat',
      'Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave & dramatic Cherrapunji canyons',
      'Scenic journey across lush Assam tea plantations into Kaziranga National Park',
      'Elephant safari & 02 Jeep safaris across Kohora & Bagori ranges for One-Horned Rhino sightings'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1654788111018-9096236d54ac?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521437620269-f477f5437820?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1698429358246-807d8972da9a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613644383947-26a22b8c04f2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1675296098616-53e3d4a1dd57?auto=format&fit=crop&w=1200&q=80'
    ],
    images: [
      'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1654788111018-9096236d54ac?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521437620269-f477f5437820?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1698429358246-807d8972da9a?auto=format&fit=crop&w=1200&q=80'
    ],
    heroMedia: [
      { type: 'image', src: '/images/meghalaya.jpg', alt: 'Living Root Bridge Meghalaya' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80', alt: 'Cherrapunji Valleys' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1654788111018-9096236d54ac?auto=format&fit=crop&w=1200&q=80', alt: 'Krang Suri Waterfalls' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1521437620269-f477f5437820?auto=format&fit=crop&w=1200&q=80', alt: 'Dawki Umngot River' },
      { type: 'image', src: 'https://images.unsplash.com/photo-1698429358246-807d8972da9a?auto=format&fit=crop&w=1200&q=80', alt: 'Double Decker Root Bridge' }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Guwahati, Scenic Drive to Shillong via Umiam Lake & Police Bazaar',
        image: 'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80',
        description: [
          'Arrival at Guwahati Airport / Rly Station, meet tour driver and proceed towards Shillong (100 KM / 3-4 Hrs).',
          'En-route visit Umiam Lake (Barapani) for panoramic lake views.',
          'Arrive in Shillong, complete smooth check-in at Hotel Woodbine or similar.',
          'Evening free to explore Police Bazaar local street food, cafes, and shopping.',
          'Overnight stay at Hotel Woodbine or similar in Shillong.'
        ]
      },
      {
        day: 2,
        title: 'Shillong to Jowai — Lalong Park, Thadlaskein Lake & Krang Suri Waterfalls',
        image: 'https://images.unsplash.com/photo-1654788111018-9096236d54ac?auto=format&fit=crop&w=1200&q=80',
        description: [
          'After breakfast, check out and drive to Jowai in Jaintia Hills.',
          'Explore Lalong Park viewpoint and serene Thadlaskein Lake.',
          'Visit breathtaking Krang Suri Waterfalls - world-famous turquoise blue waters with swimming.',
          'Visit Tyrshi Falls before heading to the resort.',
          'Overnight stay at Loomkyntoor Resort or similar in Jowai.'
        ]
      },
      {
        day: 3,
        title: 'Jowai to Cherrapunji via Crystal-Clear Dawki Umngot River & Mawlynnong',
        image: 'https://images.unsplash.com/photo-1521437620269-f477f5437820?auto=format&fit=crop&w=1200&q=80',
        description: [
          'After early breakfast, drive to Dawki on the India-Bangladesh border at Tamabil.',
          'Experience boating on the crystal-clear Umngot River where boats appear to float on transparent glass.',
          'Drive to Mawlynnong, acclaimed as Asia\'s Cleanest Village, and witness the Balancing Rock and Riwai Single Living Root Bridge.',
          'Scenic evening drive into Cherrapunji (Sohra).',
          'Overnight stay at Ri Sohra Resort or similar in Cherrapunji.'
        ]
      },
      {
        day: 4,
        title: 'Nongriat Trek — 200-Year-Old Double Decker Living Root Bridge',
        image: 'https://images.unsplash.com/photo-1698429358246-807d8972da9a?auto=format&fit=crop&w=1200&q=80',
        description: [
          'Full-day trek to Nongriat descending 3,500 stone steps through lush subtropical rainforests.',
          'Cross suspension bridges to reach the legendary Double Decker Living Root Bridge.',
          'Relax at natural freshwater spring pools with natural fish pedicure.',
          'Ascend back by late afternoon to freshen up.',
          'Overnight stay at Ri Sohra Resort or similar in Cherrapunji.'
        ]
      },
      {
        day: 5,
        title: 'Cherrapunji Canyons & Waterfalls — Return to Shillong',
        image: 'https://images.unsplash.com/photo-1613644383947-26a22b8c04f2?auto=format&fit=crop&w=1200&q=80',
        description: [
          'Visit Nohkalikai Falls (India\'s highest plunge waterfall) and Seven Sisters Falls.',
          'Explore limestone formations inside Mawsmai Cave or Arwah Cave.',
          'Stop at dramatic Mawkdok Dympep Valley View Point and Elephant Falls.',
          'Drive back to Shillong for hotel check-in.',
          'Overnight stay at Hotel Woodbine or similar in Shillong.'
        ]
      },
      {
        day: 6,
        title: 'Shillong to Kaziranga National Park via Assam Tea Gardens',
        image: 'https://images.unsplash.com/photo-1758390285043-43c547cce665?auto=format&fit=crop&w=1200&q=80',
        description: [
          'Early breakfast and checkout for the scenic highway journey from Meghalaya hills down into the plains of Assam (280 KM / 7-8 Hrs).',
          'Drive through Nongpoh, Nagaon, and sprawling emerald tea gardens.',
          'Arrive at Kaziranga National Park by evening and check in.',
          'Overnight stay at Foxtail Orchid Resort or similar in Kaziranga.'
        ]
      },
      {
        day: 7,
        title: 'Kaziranga Wildlife Safaris — Elephant Safari & Jeep Safaris',
        image: 'https://images.unsplash.com/photo-1675296098616-53e3d4a1dd57?auto=format&fit=crop&w=1200&q=80',
        description: [
          'Early morning Elephant Safari at Bagori Range for close-up sightings of the Great Indian One-Horned Rhinoceros.',
          'Return to resort for breakfast, followed by Jeep Safari in the Central Range (Kohora) spotting rhinos, wild water buffaloes, and elephants.',
          'Afternoon visit to Kaziranga Orchid and Biodiversity Park.',
          'Overnight stay at Foxtail Orchid Resort or similar in Kaziranga.'
        ]
      },
      {
        day: 8,
        title: 'Morning Bagori Safari & Departure to Guwahati Airport',
        image: 'https://images.unsplash.com/photo-1776601797873-396d38b7a1a9?auto=format&fit=crop&w=1200&q=80',
        description: [
          'Enjoy morning breakfast and a thrilling final Jeep Safari ride at Bagori Range.',
          'Check out from resort and begin drive to Guwahati Airport (200 KM / 5 Hrs).',
          'Drop-off at Guwahati Airport for your onward journey with unforgettable memories of Meghalaya and Kaziranga.'
        ]
      }
    ],
    included: [
      'Accommodation for 7 Nights (2N Shillong, 1N Jowai, 2N Cherrapunji, 2N Kaziranga)',
      'Daily complimentary breakfast at all hotels and resorts',
      'Exclusive private vehicle for all transfers and sightseeing',
      'All driver allowances, toll charges, fuel, and parking fees',
      'Kaziranga Jeep Safaris as per itinerary',
      'Trek assistance to Double Decker Living Root Bridge',
      '24x7 Wanderphilia On-ground Tour Support'
    ],
    notIncluded: [
      'Airfare or train tickets to / from Guwahati',
      'Elephant safari charges (payable directly on spot)',
      'Boating charges at Dawki Umngot river',
      'Entry tickets, camera fees, and personal meals'
    ]
  }
  ,
  {
    id: 'sri-lanka-7n-8d',
    title: '8 Days Tropical Wonders of Sri Lanka — Sigiriya, Nuwara Eliya, Yala & Bentota',
    slug: '8-days-best-of-sri-lanka-tropical-wonders',
    image: '/images/srilanka/hero.jpg',
    destination: 'Sri Lanka',
    region: 'South Asia',
    category: 'sri-lanka',
    tripType: 'International',
    tourType: 'Customized',
    description: 'Immerse yourself in the jewel of the Indian Ocean! From the ancient UNESCO Sigiriya Rock Fortress and mist-covered tea gardens of Nuwara Eliya to the legendary Nine Arches Bridge in Ella, thrilling wildlife safari in Yala National Park, and sun-kissed beaches of Mirissa & Bentota, experience the ultimate curated Sri Lanka getaway with Wanderphilia.',
    duration: 8,
    nights: 7,
    route: 'Colombo → Sigiriya (Ravana’s Lanka) → Nuwara Eliya → Ella → Yala National Park → Mirissa → Bentota → Colombo',
    staySummary: '1N Sigiriya | 2N Nuwara Eliya | 1N Yala | 2N Bentota | 1N Colombo',
    price: 39095,
    rating: 4.9,
    difficulty: 'Easy to Moderate',
    groupSize: 12,
    dates: [
      { startDate: '2026-05-10', endDate: '2026-05-17', spots: 16 },
      { startDate: '2026-05-24', endDate: '2026-05-31', spots: 16 },
      { startDate: '2026-06-07', endDate: '2026-06-14', spots: 16 },
      { startDate: '2026-06-21', endDate: '2026-06-28', spots: 16 },
      { startDate: '2026-07-05', endDate: '2026-07-12', spots: 16 },
      { startDate: '2026-07-19', endDate: '2026-07-26', spots: 16 }
    ],
    batchDates: [
      {
        month: 'May 2026',
        ranges: ['10 May - 17 May', '24 May - 31 May']
      },
      {
        month: 'June 2026',
        ranges: ['07 Jun - 14 Jun', '21 Jun - 28 Jun']
      },
      {
        month: 'July 2026',
        ranges: ['05 Jul - 12 Jul', '19 Jul - 26 Jul']
      }
    ],
    heroMedia: [
      { type: 'image' as const, src: '/images/srilanka/hero.jpg', alt: 'Sri Lanka Tropical Landscape' },
      { type: 'image' as const, src: '/images/srilanka/sigiriya-rock.jpg', alt: 'Sigiriya Rock Fortress' },
      { type: 'image' as const, src: '/images/srilanka/nine-arches-bridge.jpg', alt: 'Nine Arches Bridge Ella' },
      { type: 'image' as const, src: '/images/srilanka/nuwara-eliya.jpg', alt: 'Nuwara Eliya Tea Gardens' },
      { type: 'image' as const, src: '/images/srilanka/yala.jpg', alt: 'Yala National Park Safari' },
      { type: 'image' as const, src: '/images/srilanka/mirissa-beach.jpg', alt: 'Mirissa Coastal Beach' }
    ],
    overviewPoints: [
      'Route: Colombo → Sigiriya → Nuwara Eliya → Ella → Yala → Mirissa → Bentota → Colombo.',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Bandaranaike International Airport, Colombo.',
      'Trip End: Bandaranaike International Airport, Colombo.',
      'Highlights: UNESCO Sigiriya Rock, Kandy Temple of Tooth Relic, Ashok Vatika, Ella Nine Arches Bridge, Yala Wildlife Safari & Madu River Mangrove Cruise.'
    ],
    highlights: [
      'Sigiriya Sunrise Rock Fortress climb (1,200 ancient steps with panoramic vistas)',
      'Sacred Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) in Kandy',
      'Ashok Vatika (Hakgala Botanical Gardens & Seetha Amman Temple) & Gregory Lake',
      'Iconic Nine Arches Bridge & scenic mountain train journey in Ella',
      'Thrilling 4x4 open jeep safari in Yala National Park spotting leopards & wild elephants',
      'Madu Ganga mangrove river boat safari & water sports on Bentota coast',
      'Pinnawala Elephant Orphanage encounter & Colombo historic city tour'
    ],
    accommodations: [
      { city: 'Sigiriya', hotel: 'Sigiriya Kingdom Resort / Similar', nights: '1 Night' },
      { city: 'Nuwara Eliya', hotel: 'Oak Ray Summer Breeze / Similar', nights: '2 Nights' },
      { city: 'Yala National Park', hotel: 'Yala Rain Tree / Similar', nights: '1 Night' },
      { city: 'Bentota', hotel: 'Club Bentota / Similar', nights: '2 Nights' },
      { city: 'Colombo', hotel: 'Mandarina Colombo / Similar', nights: '1 Night' }
    ],
    costingDetails: [
      { label: 'Triple Sharing Basis', value: '₹39,095' },
      { label: 'Double Sharing Basis', value: '₹44,300' }
    ],
    inclusionsSummary: {
      cities: 5,
      hotels: 5,
      transfers: 9,
      experiences: 16,
      meals: 7,
      visa: 'Visa Support',
      tripGuide: 'Chauffeur Guide'
    },
    summaryDetails: {
      accommodation: [
        { city: 'Sigiriya (1 Night)', hotel: 'Sigiriya Kingdom Resort / Similar' },
        { city: 'Nuwara Eliya (2 Nights)', hotel: 'Oak Ray Summer Breeze / Similar' },
        { city: 'Yala National Park (1 Night)', hotel: 'Yala Rain Tree / Similar' },
        { city: 'Bentota (2 Nights)', hotel: 'Club Bentota / Similar' },
        { city: 'Colombo (1 Night)', hotel: 'Mandarina Colombo / Similar' }
      ],
      meals: [
        '7 Daily Breakfasts included at all hotels & resorts',
        'Daily breakfast buffet included across all 5 destinations (Sigiriya, Nuwara Eliya, Yala, Bentota, Colombo)'
      ],
      transfers: [
        'Meet & Greet at Bandaranaike International Airport (CMB) & private AC vehicle transfer to Sigiriya',
        'En-route transfer & visit to Pinnawala Elephant Orphanage',
        'Scenic hill country drive from Sigiriya to Nuwara Eliya via Kandy Temple of the Tooth Relic',
        'Scenic Ceylon Blue Train journey from Nanu Oya to Ella through emerald tea plantations',
        'Highland descent transfer from Ella to Yala National Park via Ravana Falls',
        'Exclusive 4x4 open safari jeep transit in Yala National Park',
        'Southern coastline expressway drive from Yala to Bentota via Mirissa & Weligama beaches',
        'Madu Ganga scenic river boat cruise transfer through mangrove tunnels',
        'Southern Expressway transfer from Bentota to Colombo commercial capital',
        'Private departure airport transfer to Bandaranaike International Airport (CMB)'
      ],
      activities: [
        {
          city: 'Sigiriya & Pinnawala',
          title: 'Elephant Sanctuary & Ancient Fortress',
          items: [
            'Pinnawala Elephant Orphanage visit & river bathing observation',
            'Sigiriya Lion Rock Fortress sunrise trek (1,200 ancient steps with 360° jungle panorama)',
            'Sigiriya ancient water gardens, mirror wall & royal frescoes'
          ]
        },
        {
          city: 'Kandy & Nuwara Eliya',
          title: 'Sacred Temples & Emerald Tea Country',
          items: [
            'Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) in UNESCO Kandy',
            'Ashok Vatika (Hakgala Botanical Gardens & Seetha Amman Temple from Ramayana)',
            'Gregory Lake scenic promenade walk & lakeside recreation',
            'Cascading highland waterfalls visit (Ramboda Falls & Lovers Leap)',
            'Guided Ceylon Tea Factory tour & fresh orthodox tea-tasting experience'
          ]
        },
        {
          city: 'Ella & Yala National Park',
          title: 'Highland Bridges, Gorges & Wildlife Safari',
          items: [
            'Iconic Demodara Nine Arches Bridge viaduct walk & photography',
            'Roaring Ravana Falls & historic Ravana Cave exploration',
            'Optional Ella Swing / Flying Ravana mountain gorge zipline adventure',
            'Thrilling 4x4 open Jeep Safari in Yala National Park spotting leopards & wild elephants'
          ]
        },
        {
          city: 'Mirissa, Bentota & Colombo',
          title: 'Beaches, Mangroves & Capital Heritage',
          items: [
            'Mirissa Beach Club relaxation & Weligama stilt fishermen coast',
            'Madu River (Madu Ganga) mangrove boat safari & cinnamon island visit',
            'Bentota golden sands relaxation & optional water sports (jet ski, banana boat)',
            'Colombo city tour: Independence Square, Galle Face Green & Gangaramaya Temple',
            'Premier shopping at Dutch Hospital Precinct & Colombo City Centre'
          ]
        }
      ]
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo → Scenic Drive to Sigiriya (Ravana’s Lanka)',
        image: '/images/srilanka/pinnawala.jpg',
        description: [
          'Arrival at Bandaranaike International Airport (CMB) in Colombo, warmly received by your dedicated English-speaking chauffeur guide.',
          'Board your spacious private AC vehicle with complimentary local SIM card for seamless connectivity.',
          'En-route scenic drive across lush tropical countryside towards Sigiriya.',
          'Visit Pinnawala Elephant Orphanage — observe the world’s largest herd of captive elephants bathing and feeding in the river.',
          'Arrive in Sigiriya, check in at your resort, and unwind in the tranquil tropical surroundings.',
          'Overnight stay in Sigiriya.'
        ]
      },
      {
        day: 2,
        title: 'Sunrise Trek to Ravana’s Palace → Nuwara Eliya ("Little England")',
        image: '/images/srilanka/sigiriya-rock.jpg',
        description: [
          'Early morning sunrise trek to Sigiriya Rock Fortress / Pidurangala (1,200 ancient steps with breathtaking 360° panoramic sunrise views over the jungle canopy).',
          'Return to resort for a hearty breakfast and complete check-out formalities.',
          'Drive towards Kandy, Sri Lanka’s UNESCO-listed cultural capital.',
          'Visit the sacred Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) — one of the most revered Buddhist shrines in the world.',
          'Ascend through picturesque rolling hills and cascading waterfalls into Nuwara Eliya ("Little England").',
          'Check in at your resort in Nuwara Eliya and enjoy the crisp mountain air and colonial architecture.',
          'Overnight stay in Nuwara Eliya.'
        ]
      },
      {
        day: 3,
        title: 'Nuwara Eliya Exploration — Ashok Vatika, Gregory Lake & Ceylon Tea',
        image: '/images/srilanka/nuwara-eliya.jpg',
        description: [
          'Wholesome highland breakfast at your resort.',
          'Visit the sacred Ashok Vatika (Hakgala Botanical Gardens & Seetha Amman Temple) — the mythical site where Mata Sita was held captive by Ravana.',
          'Visit Gregory Lake in the heart of Nuwara Eliya — enjoy a refreshing boat ride and lakeside walk.',
          'Explore nearby cascading highland waterfalls (Ramboda / Lovers Leap).',
          'Guided tour of a working Ceylon Tea Factory & Estate — learn the art of orthodox tea making with a fresh tea-tasting experience.',
          'Evening at leisure to explore the English-style post office, Victoria Park, and quaint local markets.',
          'Overnight stay in Nuwara Eliya.'
        ]
      },
      {
        day: 4,
        title: 'Nuwara Eliya → Scenic Train Ride via Ella → Yala National Park',
        image: '/images/srilanka/nine-arches-bridge.jpg',
        description: [
          'Breakfast at hotel before heading towards Ella.',
          'Optional: Board the iconic Blue Train Ride from Nanu Oya to Ella through emerald tea estates, mist-kissed bridges, and tunnel passages.',
          'Visit the iconic Nine Arches Bridge (Demodara) — an architectural masterpiece nestled amidst dense jungle.',
          'Visit the roaring Ravana Falls and the historic Ravana Cave.',
          'Experience the famous Ella Swing / Flying Ravana overlooking dramatic mountain gorges.',
          'Scenic drive descending to Yala National Park, check in at your wilderness resort, and relax.',
          'Overnight stay in Yala.'
        ]
      },
      {
        day: 5,
        title: 'Yala Wildlife Jeep Safari → Mirissa Beach Club → Bentota',
        image: '/images/srilanka/yala.jpg',
        description: [
          'Early morning 4x4 Jeep Safari in Yala National Park — home to the highest leopard density in the world, wild elephants, sloth bears, spotted deer, and crocodiles.',
          'Return to the resort for breakfast, freshen up, and check out.',
          'Drive along the turquoise southern coast towards Mirissa.',
          'Relax and unwind at the beach club in Mirissa with panoramic ocean views.',
          'En-route visit Weligama Beach — famous surfer paradise and traditional stilt fishermen.',
          'Opportunity for optional surfing, kayaking, or scuba diving experiences.',
          'Drive to the coastal haven of Bentota and check in at your beachfront resort.',
          'Overnight stay in Bentota.'
        ]
      },
      {
        day: 6,
        title: 'Bentota Beach & River Safari — Madu Ganga Boat Ride & Water Sports',
        image: '/images/srilanka/mirissa-beach.jpg',
        description: [
          'Relaxed tropical breakfast overlooking the gardens or ocean.',
          'Scenic boat safari on the Madu River (Madu Ganga) — glide through mangrove tunnels, visit cinnamon peelers island, and enjoy natural fish therapy.',
          'Water sports thrills on the river/beach: jet ski, banana boat ride, tube ride, or parasailing (optional).',
          'Unwind along the palm-fringed golden sands of Bentota Beach.',
          'Spend a relaxing evening at a beachfront cafe savoring fresh sea breeze and sunset views.',
          'Overnight stay in Bentota.'
        ]
      },
      {
        day: 7,
        title: 'Bentota Coastal Morning → Colombo City Tour & Evening Shopping',
        image: '/images/srilanka/colombo.jpg',
        description: [
          'Leisurely morning at Bentota beach followed by a delicious breakfast.',
          'Check out and take the smooth Southern Expressway to Colombo (approx. 1.5 hrs).',
          'Guided Colombo city exploration: Independence Memorial Hall, Galle Face Green promenade, Gangaramaya Buddhist Temple, BMICH, and historic Colombo Fort.',
          'Evening at leisure for premier shopping at Dutch Hospital Shopping Precinct, Odel, House of Fashion, or Colombo City Centre mall.',
          'Check in at your hotel in Colombo.',
          'Overnight stay in Colombo.'
        ]
      },
      {
        day: 8,
        title: 'Colombo Hotel → Departure Transfer to Airport',
        image: '/images/srilanka/coconut-tree-hill.jpg',
        description: [
          'Enjoy your final breakfast at the hotel in Colombo.',
          'Hotel check-out and meet your private chauffeur guide.',
          'Private transfer to Bandaranaike International Airport (CMB) in time for your departure flight.',
          'Bid farewell to the paradise island of Sri Lanka with unforgettable memories.'
        ]
      }
    ],
    included: [
      'Accommodation for 7 Nights in verified 3★ / 4★ properties (1N Sigiriya, 2N Nuwara Eliya, 1N Yala, 2N Bentota, 1N Colombo)',
      'Daily complimentary breakfast at all hotels (Total 7 Breakfasts)',
      'Exclusive private AC vehicle with professional English/Hindi-speaking Chauffeur Guide throughout the tour',
      'All Highway Tolls, Parking Fees, Fuel Charges & Driver Allowances included',
      'Complimentary Local SIM Card on arrival for seamless connectivity',
      'Pinnawala Elephant Orphanage visit enroute to Sigiriya',
      'Sigiriya sunrise fortress experience & transfer to cultural heartland',
      'Temple of the Sacred Tooth Relic visit in Kandy',
      'Ashok Vatika (Seetha Amman Temple & Hakgala Gardens) & Gregory Lake exploration in Nuwara Eliya',
      'Iconic Nine Arches Bridge, Ravana Falls & Ravana Cave sightseeing in Ella',
      'Exclusive Private 4x4 Jeep Safari in Yala National Park',
      'Mirissa Beach & Weligama Surfers Beach visits',
      'Bentota coastal day & Madu Ganga scenic mangrove river boat excursion',
      'Colombo city tour & evening shopping experience at premier hubs',
      '5% GST (Goods and Services Tax) Included',
      '2% TCS (Tax Collected at Source - fully claimable in ITR) Included',
      '24x7 Wanderphilia On-ground Tour Support'
    ],
    notIncluded: [
      'International Airfare to / from Colombo',
      'Sri Lanka Electronic Travel Authorization (ETA / Tourist Visa)',
      'Monument & attraction entry tickets (Sigiriya Rock, Kandy Temple, Pinnawala, etc. to be paid on spot)',
      'Yala National Park entrance ticket fees (Safari Jeep is Included in Package)',
      'Scenic Ella Train tickets (subject to availability at the time of booking)',
      'Water sports activities (Jet Ski, Parasailing, Banana Boat, Surfing, Scuba Diving)',
      'Lunches, Dinners & beverages not specified in the inclusions',
      'Personal expenses: laundry, telephone calls, minibar, and tips/gratuities for chauffeur & guides',
      'Comprehensive Travel and Medical Insurance'
    ],
    thingsToCarry: [
      'Valid Passport with at least 6 months validity from date of travel',
      'Printed copy of Sri Lanka ETA Tourist Visa approval & return flight tickets',
      'Universal travel power adapter (Sri Lanka uses Type D / G sockets)',
      'Comfortable trekking shoes / sneakers for Sigiriya fortress climb (1,200 steps)',
      'Modest attire covering shoulders and knees for Buddhist temples & sacred shrines',
      'Light warm jacket / cardigan for cooler highland evenings in Nuwara Eliya',
      'Beachwear, sunglasses, hats & reef-safe sunscreen for Bentota & Mirissa',
      'Neutral / khaki clothing and binoculars for Yala Wildlife Safari',
      'Mosquito repellent & personal prescribed medications',
      'Credit cards / Forex card & some local Sri Lankan Rupees (LKR) for incidental expenses'
    ]
  },
  {
    id: 'vietnam-da-nang-phu-quoc-8d-7n',
    title: '8 Days Da Nang & Phu Quoc Island Escape',
    slug: 'da-nang-phu-quoc-escape-8d-7n',
    image: '/images/vietnam-highlights.png',
    gallery: [
      '/images/vietnam-highlights.png',
      '/images/vietnam-beauty.png',
      '/images/vietnam-wonders.png',
      '/images/vietnam-best.png',
      '/images/vietnam/bana-hills-bridge.jpg',
      '/images/vietnam/da-nang-coast.jpg'
    ],
    destination: 'Vietnam',
    category: 'Vietnam',
    description:
      'Discover Central and Southern Vietnam on this curated 8-day coastal and island escape across Da Nang, Hoi An, and Phu Quoc. Walk the iconic Golden Bridge at Ba Na Hills, glide through the Coconut Forest in a traditional basket boat, stroll lantern-lit Hoi An Ancient Town, explore Vinpearl Safari, VinWonders & Grand World, and hop across Phu Quoc’s Southern Islands with the world’s longest over-sea Hon Thom Cable Car.',
    duration: 8,
    nights: 7,
    price: 49500,
    rating: 4.9,
    difficulty: 'Easy',
    groupSize: 10,
    tripType: 'International',
    tourType: 'Customized',
    showGetQuoteOnly: true,
    route: 'Da Nang (4N) → Ba Na Hills → Hoi An → Phu Quoc (3N)',
    staySummary: '4N Da Nang | 3N Phu Quoc',
    placements: {
      destinationPage: true,
      destinationCategory: 'vietnam',
      sections: {
        available: true,
        family: true,
        honeymoon: true,
        couple: true,
        custom: true
      }
    },
    inclusionsSummary: {
      cities: 5,
      hotels: 2,
      transfers: 'Private + SIC',
      experiences: 12,
      meals: 9,
      visa: false,
      tripGuide: true
    },
    highlights: [
      'Ba Na Hills full-day SIC tour: scenic cable car, Golden Bridge, French Village & Fantasy Park',
      'Linh Ung Pagoda (Lady Buddha) on Son Tra Peninsula',
      'Coconut Forest traditional bamboo basket boat ride & Hoi An Ancient Town lantern walk',
      'Vinpearl Safari open zoo, VinWonders Phu Quoc & Grand World',
      'Southern Islands Speedboat Tour: Gam Ghi, Xuong & May Rut Islands',
      'World’s longest over-sea Hon Thom Cable Car & Aquatopia Water Park'
    ],
    summaryDetails: {
      accommodation: [
        { city: 'Da Nang (4 Nights)', hotel: 'Sepon Blue Hotel / Similar (3-Star, Deluxe Room)' },
        { city: 'Phu Quoc (3 Nights)', hotel: 'Nam Chau Stellar Hotel / Similar (3-Star, Deluxe Family Room)' }
      ],
      meals: [
        '7 Daily Breakfasts at hotels (Days 2 to 8)',
        '1 Local Dinner at a restaurant during Hoi An Ancient Town SIC tour (Day 3)',
        '1 Buffet Lunch on Hon Thom Island during Southern Islands tour (Day 7)'
      ],
      transfers: [
        'Private 7-seater car arrival transfer from Da Nang Airport to hotel (Day 1)',
        'SIC coach transfers for Ba Na Hills excursion & Hoi An Ancient Town tour (Days 2 & 3)',
        'Private 7-seater car transfer to Da Nang Airport & arrival transfer from Phu Quoc Airport to hotel (Day 5)',
        'Private 7-seater car transfers for North Phu Quoc sightseeing — Vinpearl Safari, VinWonders & Grand World (Day 6)',
        'SIC pickup & joining speedboat for Southern Islands Tour & Hon Thom Cable Car (Day 7)',
        'Private 7-seater car departure transfer to Phu Quoc Airport (Day 8)'
      ],
      activities: [
        {
          city: 'Da Nang',
          title: 'Coastal Landmarks & Peninsula',
          items: [
            'Visit Linh Ung Pagoda & towering Lady Buddha Statue on Son Tra Peninsula',
            'Coastal leisure time for My Khe Beach, local cafes & Han Market'
          ]
        },
        {
          city: 'Ba Na Hills',
          title: 'Mountain Summit & Golden Bridge',
          items: [
            'Scenic cable car ride ascending to Ba Na Hills summit',
            'Walk across the iconic Golden Bridge held by giant stone hands',
            'Explore the charming French Village & enjoy rides at Fantasy Park'
          ]
        },
        {
          city: 'Hoi An',
          title: 'Lantern Town & Coconut Forest',
          items: [
            'Traditional bamboo basket boat ride in the Coconut Forest',
            'Lantern-lit walking tour of UNESCO-listed Hoi An Ancient Town'
          ]
        },
        {
          city: 'Phu Quoc',
          title: 'North Phu Quoc Wildlife & Theme Parks',
          items: [
            'Vinpearl Safari open zoo & shared safari bus ride',
            'VinWonders Phu Quoc themed zones, rides, water park & Sea Shell Aquarium',
            'Grand World Phu Quoc entrance & evening sightseeing'
          ]
        },
        {
          city: 'Hon Thom & Southern Islands',
          title: 'Island Hopping, Cable Car & Water Park',
          items: [
            'Southern Islands Speedboat Tour covering Gam Ghi, Xuong & May Rut Islands',
            'Ride the world’s longest over-sea Hon Thom Cable Car',
            'Slides & water attractions at Aquatopia Water Park'
          ]
        }
      ]
    },
    overviewPoints: [
      'Route: Da Nang (4N) → Ba Na Hills → Hoi An → Phu Quoc (3N)',
      'Duration: 7 Nights / 8 Days.',
      'Trip Start: Da Nang.',
      'Trip End: Phu Quoc.',
      'Major Highlights: Ba Na Hills & Golden Bridge, Hoi An Ancient Town & Coconut Forest, Vinpearl Safari & VinWonders, Southern Islands Speedboat Tour & Hon Thom Cable Car.'
    ],
    accommodations: [
      {
        city: 'Da Nang',
        nights: '4 Nights',
        hotel: 'Sepon Blue Hotel / Similar (3-Star, Deluxe Room)'
      },
      {
        city: 'Phu Quoc',
        nights: '3 Nights',
        hotel: 'Nam Chau Stellar Hotel / Similar (3-Star, Deluxe Family Room)'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Da Nang Arrival & Leisure',
        image: '/images/vietnam/da-nang-coast.jpg',
        description: [
          'Arrive at Da Nang International Airport and meet your private driver.',
          'Private transfer to Sepon Blue Hotel / Similar & check in (standard check-in time; early check-in not included).',
          'Spend the evening free at leisure to unwind by the coast.',
          'Overnight stay in Da Nang.',
          'Meals: Not Included.'
        ]
      },
      {
        day: 2,
        title: 'Ba Na Hills Excursion — Golden Bridge, French Village & Fantasy Park (SIC)',
        image: '/images/vietnam-highlights.png',
        description: [
          'Enjoy breakfast at the hotel before joining your SIC pickup to Ba Na Hills.',
          'Ride the scenic cable car up the mountain to explore the iconic Golden Bridge.',
          'Stroll through the charming French Village and enjoy rides & attractions at Fantasy Park.',
          'Return to your Da Nang hotel with the evening at leisure.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 3,
        title: 'Da Nang — Linh Ung Pagoda, Coconut Forest & Hoi An Ancient Town (SIC)',
        image: '/images/vietnam-beauty.png',
        description: [
          'Have breakfast at the hotel and enjoy a relaxed morning at leisure.',
          'Join the afternoon SIC tour to Linh Ung Pagoda (Lady Buddha) on Son Tra Peninsula.',
          'Experience a traditional bamboo basket boat ride in the Coconut Forest.',
          'Take a lantern-lit walking tour of Hoi An Ancient Town followed by a local dinner at a restaurant.',
          'Return transfer to your Da Nang hotel.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast & Dinner.'
        ]
      },
      {
        day: 4,
        title: 'Da Nang Free Day at Leisure',
        image: '/images/vietnam/bana-hills-bridge.jpg',
        description: [
          'Enjoy breakfast at the hotel and spend a full free day in Da Nang at your own pace (no guide or driver service included).',
          'Optional self-exploration of My Khe Beach, local cafes, or Han Market.',
          'Overnight stay in Da Nang.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 5,
        title: 'Da Nang to Phu Quoc Arrival',
        image: '/images/vietnam-wonders.png',
        description: [
          'After breakfast and check-out, take a private transfer to Da Nang Airport for your flight to Phu Quoc (flight not included).',
          'Arrive at Phu Quoc Airport, meet your private driver, and transfer to Nam Chau Stellar Hotel / Similar.',
          'Check in (standard check-in time) and enjoy the evening free to relax on Phu Quoc Island.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 6,
        title: 'North Phu Quoc — Vinpearl Safari, VinWonders & Grand World',
        image: '/images/vietnam-best.png',
        description: [
          'After breakfast, set out with your private driver to explore North Phu Quoc.',
          'Visit Vinpearl Safari (open zoo & shared safari bus ride).',
          'Explore VinWonders Phu Quoc (themed zones, rides, water park & Sea Shell Aquarium).',
          'Visit Grand World (entrance included; internal buggy, coin-operated games, Fast Pass, Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded).',
          'Return transfer to your hotel.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast.'
        ]
      },
      {
        day: 7,
        title: 'Southern Islands Tour, Hon Thom Cable Car & Aquatopia Water Park (SIC)',
        image: '/images/vietnam-wonders.png',
        description: [
          'Enjoy breakfast at the hotel before your 08:00 AM SIC pickup and joining speedboat departure.',
          'Island-hop across Gam Ghi Island (coral reef views), Xuong Island (scenic seascapes), and May Rut Island (swimming & relaxation).',
          'Savor a buffet lunch on Hon Thom Island and enjoy slides & attractions at Aquatopia Water Park.',
          'Ride the world’s longest over-sea Hon Thom Cable Car and return to your hotel.',
          'Overnight stay in Phu Quoc.',
          'Meals: Breakfast & Lunch.'
        ]
      },
      {
        day: 8,
        title: 'Phu Quoc Departure',
        image: '/images/vietnam/da-nang-coast.jpg',
        description: [
          'Enjoy breakfast at the hotel and complete check-out (standard check-out time; late check-out not included).',
          'Meet your private driver for your transfer to Phu Quoc Airport for your departure flight.',
          'Meals: Breakfast.'
        ]
      }
    ],
    included: [
      '7 Nights accommodation in 3-star hotels: 4 Nights at Sepon Blue Hotel / Similar (Da Nang — Deluxe Room) & 3 Nights at Nam Chau Stellar Hotel / Similar (Phu Quoc — Deluxe Family Room)',
      'Private 7-seater car transfers for airport pickups, drop-offs, and North Phu Quoc sightseeing as per itinerary',
      'Daily breakfast at hotels (except Day 1)',
      'SIC Ba Na Hills standard tour (cable car, Golden Bridge, French Village & Fantasy Park; lunch not included)',
      'SIC Linh Ung Pagoda, Coconut Forest basket boat ride & Hoi An Ancient Town walking tour with local dinner',
      'VinWonders Phu Quoc & Vinpearl Safari entrance tickets',
      'Grand World entrance (excluding Tinh Hoa Show, Venice boat ride & Teddy Bear Museum)',
      'SIC Southern Islands Speedboat Tour + Hon Thom Cable Car + Aquatopia Water Park with buffet lunch',
      '2 bottles of mineral water per person per day',
      'Government tax and service charge'
    ],
    notIncluded: [
      'All international and domestic flight tickets',
      'Meals not mentioned in the itinerary (lunch on non-island days, dinner except Hoi An SIC tour; optional dinner + transfer supplement available at +17 USD per pax per dinner)',
      'Tipping for driver and tour guide',
      'Vietnam E-Visa fees',
      'Early check-in and late check-out at hotels',
      'Internal buggy, coin-operated games, Fast Pass, and optional services at VinWonders / VinSafari / Grand World',
      'Personal expenses, travel insurance, and anything not specifically mentioned in inclusions'
    ],
    costingDetails: [
      { label: 'Starting from', value: '₹49,500' }
    ],
    dates: []
  }
];

export const destinations: Destination[] = [
  // India Priority: Rajasthan, Spiti, Meghalaya ahead, Ladakh behind
  {
    title: 'Rajasthan',
    slug: 'rajasthan',
    image: '/images/Rajasthan/rajasthan1.jpeg',
    description: 'Experience royal palaces, towering desert forts, rich heritage, and royal hospitality.',
    tripCount: 1,
  },
  {
    title: 'Spiti Valley',
    slug: 'spiti',
    image: '/images/spiti-valley.jpg',
    description: 'Explore the cold desert, snow-capped peaks, and ancient Tibetan monasteries.',
    tripCount: 4,
  },
  {
    title: 'Meghalaya',
    slug: 'meghalaya',
    image: '/images/meghalaya.jpg',
    description: 'Abode of clouds, living root bridges, crystal clear rivers, and roaring waterfalls.',
    tripCount: 4,
  },
  {
    title: 'Kashmir',
    slug: 'kashmir',
    image: '/images/kashmir.jpg',
    description: 'Paradise on Earth with scenic valleys, shikara rides, and snow mountains.',
    tripCount: 3,
  },
  {
    title: 'Himachal Pradesh',
    slug: 'himachal',
    image: '/images/himachal.jpg',
    description: 'Charming hill stations, paragliding in Bir, and scenic valley drives.',
    tripCount: 6,
  },
  {
    title: 'Sikkim',
    slug: 'sikkim',
    image: '/images/sikkim.png',
    description: 'Explore the land of mystic valleys, pristine lakes, and majestic peaks.',
    tripCount: 1,
  },
  {
    title: 'Leh Ladakh',
    slug: 'leh-ladakh',
    image: '/images/leh-ladakh.jpg',
    description: 'Land of high-altitude passes, blue lakes, and ancient monasteries.',
    tripCount: 6,
  },

  // International Priority: Bhutan, Vietnam, Thailand, Singapore, Bali ahead
  {
    title: 'Bhutan',
    slug: 'bhutan',
    image: '/images/Bhutan_cat.jpg',
    description: 'A peaceful kingdom known for its stunning landscapes, rich Buddhist culture, and focus on happiness.',
    tripCount: 3,
  },
  {
    title: 'Vietnam',
    slug: 'vietnam',
    image: '/images/vietnam.png',
    description: 'Discover pristine beaches, ancient cities, dynamic cultures, and breathtaking natural wonders of Vietnam.',
    tripCount: 17,
  },
  {
    title: 'Thailand',
    slug: 'thailand',
    image: '/images/thailand.jpg',
    description: 'Tropical paradise with gorgeous islands, white sand beaches, and vibrant nightlife.',
    tripCount: 1,
  },
  {
    title: 'Singapore',
    slug: 'singapore',
    image: '/images/singapore.png',
    description: 'A futuristic city-state combining lush gardens, thrilling attractions, and diverse culture.',
    tripCount: 1,
  },
  {
    title: 'Bali',
    slug: 'bali',
    image: '/images/bali.jpg',
    description: 'Tropical beaches, pristine temples, and vibrant cultural vibes.',
    tripCount: 4,
  },
  {
    title: 'Sri Lanka',
    slug: 'sri-lanka',
    image: '/images/srilanka/hero.jpg',
    description: 'Emerald tea plantations, historic UNESCO rock fortresses, and golden tropical beaches.',
    tripCount: 1,
  }
];

export const testimonials: Testimonial[] = [
  {
    quote: 'The Everest trek was the most life-changing experience of my life. Every moment was magical!',
    author: 'Sarah Johnson',
    role: 'Adventure Enthusiast',
    image: '/images/user1.jpg',
    rating: 5,
    trip: 'Everest Base Camp Trek',
  },
  {
    quote: 'Wanderphilia made our Bali trip unforgettable. The organization and guides were exceptional.',
    author: 'Michael Chen',
    role: 'Travel Blogger',
    image: '/images/user2.jpg',
    rating: 5,
    trip: 'Bali Culture & Beaches',
  },
  {
    quote: 'Perfect balance of adventure and comfort. The Swiss Alps trek exceeded all expectations!',
    author: 'Emma Williams',
    role: 'Corporate Executive',
    image: '/images/user3.jpg',
    rating: 5,
    trip: 'Swiss Alpine Adventure',
  },
  {
    quote: 'Saw the Northern Lights on the first night! Iceland was pure magic thanks to Wanderphilia.',
    author: 'James Patterson',
    role: 'Photographer',
    image: '/images/user4.jpg',
    rating: 5,
    trip: 'Iceland Northern Lights',
  },
];

import { rajasthanGuideBlog } from './rajasthan-guide-blog'
import { rajasthanBestTimeBlog } from './rajasthan-best-time-blog'
import { rajasthanReachGuideBlog } from './rajasthan-reach-guide-blog'
import { rajasthanCitiesBlog } from './rajasthan-cities-blog'
import { jaipurCityVibeBlog } from './jaipur-city-vibe-blog'
import { jaipurBestTimeBlog } from './jaipur-best-time-blog'
import { jaipurReachBlog } from './jaipur-reach-blog'
import { jaipurNightsStayBlog } from './jaipur-nights-stay-blog'
import { jaipurGetAroundBlog } from './jaipur-get-around-blog'

export const blogs: Blog[] = [
  jaipurGetAroundBlog,
  jaipurNightsStayBlog,
  jaipurReachBlog,
  jaipurBestTimeBlog,
  jaipurCityVibeBlog,
  rajasthanCitiesBlog,
  rajasthanReachGuideBlog,
  rajasthanBestTimeBlog,
  rajasthanGuideBlog,
  {
    id: '1',
    title: 'Top 10 Hidden Gems in Ladakh You Must Visit',
    slug: 'hidden-gems-ladakh',
    image: '/images/leh-ladakh.jpg',
    excerpt: 'Discover the most breathtaking and lesser-known locations in Ladakh that will take your breath away.',
    author: 'Sarah Anderson',
    date: '2024-04-05',
    category: 'Destinations',
    content: 'Ladakh is more than just Pangong Lake and Nubra Valley. Explore secret spots that few travelers know about...',
    readTime: 8,
  },
  {
    id: '2',
    title: 'Budget Travel Guide: Japan on ₹2000/day',
    slug: 'japan-budget-guide',
    image: '/images/japan.jpg',
    excerpt: 'Explore Japan without breaking the bank. Here\'s how to travel like a local and save money.',
    author: 'Mike Johnson',
    date: '2024-04-03',
    category: 'Budget Travel',
    content: 'Japan can be expensive, but with the right tips and tricks, you can experience it affordably...',
    readTime: 12,
  },
  {
    id: '3',
    title: 'Best Time to Trek in the Himalayas',
    slug: 'himalayan-trekking-season',
    image: '/images/everest.jpg',
    excerpt: 'Planning a Himalayan trek? Learn about the best seasons, weather, and what to expect.',
    author: 'Alex Turner',
    date: '2024-04-01',
    category: 'Travel Tips',
    content: 'Different regions of the Himalayas have different seasons. Plan your trek accordingly...',
    readTime: 10,
  },
];

export const instagramPosts: InstagramPost[] = [
  {
    id: '1',
    image: '/images/insta1.jpg',
    type: 'reel',
    caption: 'Golden hour at Pangong Lake 🌅 The colors are simply magical!',
    likes: 2543,
    comments: 185,
  },
  {
    id: '2',
    image: '/images/insta2.jpg',
    type: 'post',
    caption: 'Sunrise from Nubra Valley ✨ Words cannot describe this beauty',
    likes: 3201,
    comments: 221,
  },
  {
    id: '3',
    image: '/images/insta3.jpg',
    type: 'reel',
    caption: 'The ultimate bucket list moment - EBC trek 🏔️',
    likes: 4102,
    comments: 312,
  },
  {
    id: '4',
    image: '/images/insta4.jpg',
    type: 'post',
    caption: 'Lost in the rice terraces of Bali 🌾 Paradise found!',
    likes: 2876,
    comments: 198,
  },
  {
    id: '5',
    image: '/images/insta5.jpg',
    type: 'reel',
    caption: 'Ice formations in Ladakh are absolutely otherworldly ❄️',
    likes: 3654,
    comments: 267,
  },
  {
    id: '6',
    image: '/images/insta6.jpg',
    type: 'post',
    caption: 'Swiss Alps in all their glory 🏔️ Hiking heaven!',
    likes: 2987,
    comments: 203,
  },
  {
    id: '7',
    image: '/images/insta7.jpg',
    type: 'reel',
    caption: 'Northern Lights dancing in Iceland 🌌 A dream come true',
    likes: 5234,
    comments: 389,
  },
  {
    id: '8',
    image: '/images/insta8.jpg',
    type: 'post',
    caption: 'Temple hopping in Kyoto, Japan 🏯 Culture overload!',
    likes: 3421,
    comments: 245,
  },
  {
    id: '9',
    image: '/images/insta9.jpg',
    type: 'reel',
    caption: 'Amazon rainforest adventure 🌿 Wildlife at its finest',
    likes: 2765,
    comments: 176,
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    author: 'Priya Sharma',
    platform: 'google',
    rating: 5,
    comment: 'Absolutely fantastic experience! The guides were knowledgeable and the itinerary was perfectly planned.',
    date: '2024-04-02',
    avatar: '/images/user1.jpg',
    trip: 'Everest Base Camp Trek',
  },
  {
    id: '2',
    author: 'Rajesh Kumar',
    platform: 'facebook',
    rating: 5,
    comment: 'Best trip of my life! Wanderphilia made everything so easy and smoothly executed.',
    date: '2024-03-28',
    avatar: '/images/user2.jpg',
    trip: 'Leh Ladakh Adventure',
  },
  {
    id: '3',
    author: 'Anita Gupta',
    platform: 'justdial',
    rating: 4,
    comment: 'Great experience overall. Well organized and professional team. Would recommend to friends.',
    date: '2024-03-25',
    avatar: '/images/user3.jpg',
    trip: 'Bali Culture & Beaches',
  },
  {
    id: '4',
    author: 'Vikram Patel',
    platform: 'google',
    rating: 5,
    comment: 'Exceeded expectations in every way. Outstanding service and unforgettable memories!',
    date: '2024-03-20',
    avatar: '/images/user4.jpg',
    trip: 'Swiss Alpine Adventure',
  },
  {
    id: '5',
    author: 'Sneha Verma',
    platform: 'facebook',
    rating: 5,
    comment: 'Amazing trip! The attention to detail and customer care was exceptional.',
    date: '2024-03-18',
    avatar: '/images/user5.jpg',
    trip: 'Iceland Northern Lights',
  },
  {
    id: '6',
    author: 'Arjun Singh',
    platform: 'justdial',
    rating: 4,
    comment: 'Very good experience. Professional guides and comfortable accommodations throughout.',
    date: '2024-03-15',
    avatar: '/images/user6.jpg',
    trip: 'Japan Cultural Journey',
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    image: '/images/gallery1.jpg',
    title: 'Everest Summit View',
    category: 'mountains',
    alt: 'View of Mount Everest from base camp',
  },
  {
    id: '2',
    image: '/images/gallery2.jpg',
    title: 'Pangong Lake Sunrise',
    category: 'mountains',
    alt: 'Beautiful sunrise at Pangong Lake',
  },
  {
    id: '3',
    image: '/images/gallery3.jpg',
    title: 'Luxury Lake Villa',
    category: 'stays',
    alt: 'Luxury villa overlooking the lake',
  },
  {
    id: '4',
    image: '/images/gallery4.jpg',
    title: 'Mountain Resort',
    category: 'stays',
    alt: 'Cozy mountain resort at sunset',
  },
  {
    id: '5',
    image: '/images/gallery5.jpg',
    title: 'Group Trek Moments',
    category: 'trips',
    alt: 'Travel group enjoying the mountains',
  },
  {
    id: '6',
    image: '/images/gallery6.jpg',
    title: 'Adventure Activities',
    category: 'trips',
    alt: 'Rock climbing adventure activity',
  },
  {
    id: '7',
    image: '/images/gallery7.jpg',
    title: 'Alpine Meadows',
    category: 'mountains',
    alt: 'Colorful flowers in alpine meadows',
  },
  {
    id: '8',
    image: '/images/gallery8.jpg',
    title: 'Beachfront Paradise',
    category: 'stays',
    alt: 'Beachfront luxury resort',
  },
  {
    id: '9',
    image: '/images/gallery9.jpg',
    title: 'Group Celebration',
    category: 'trips',
    alt: 'Travelers celebrating at summit',
  },
];

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: '1',
    title: 'My Everest Journey - Life Changing',
    thumbnail: '/images/video1.jpg',
    videoUrl: 'https://www.youtube.com/embed/dY_Lf2jXK4s',
    author: 'Sarah Johnson',
    role: 'Adventure Enthusiast',
    trip: 'Everest Base Camp Trek',
  },
  {
    id: '2',
    title: 'Bali Paradise Experience',
    thumbnail: '/images/video2.jpg',
    videoUrl: 'https://www.youtube.com/embed/dY_Lf2jXK4s',
    author: 'Michael Chen',
    role: 'Travel Vlogger',
    trip: 'Bali Culture & Beaches',
  },
  {
    id: '3',
    title: 'Swiss Alps Hiking Adventure',
    thumbnail: '/images/video3.jpg',
    videoUrl: 'https://www.youtube.com/embed/dY_Lf2jXK4s',
    author: 'Emma Williams',
    role: 'Content Creator',
    trip: 'Swiss Alpine Adventure',
  },
];
