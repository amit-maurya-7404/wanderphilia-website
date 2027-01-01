import { ManualItinerary, ManualAccommodation, ManualDayPlan } from '@/types/manual-itinerary';
import { ItineraryDocument, ItineraryDayPlan } from '@/types/itinerary';
import { getRouteTransitInfo, isInternationalTrip } from '@/lib/ai-itinerary';

export const himachalExplorerManualItinerary: ManualItinerary = {
  id: 'himachal-explorer',
  slug: 'wanderphilia-signature-himachal-explorer',
  title: 'Wanderphilia Signature Himachal Explorer',
  subtitle: 'Signature Himalayan Mountain Expedition',
  duration: '9 Nights / 10 Days | 25 December – 3 January',
  numNights: 9,
  numDays: 10,
  dates: '25 December – 3 January',
  route: 'Chandigarh → Dharamshala → Dalhousie → Bir → Manali → Kasol → Chandigarh.',
  routeSummary: '2N Dharamshala | 2N Dalhousie | 1N Bir | 2N Manali | 2N Kasol',
  destination: 'Himachal Pradesh',
  travelStyle: 'Signature Explorer Trip',
  tripType: 'Curated Group / Customised Tour',
  leadName: 'Valued Traveler',
  vehicleType: '17 Seater Tempo Traveller',
  mealPlan: 'Breakfast & Dinner (Breakfast except for Day 1 & Dinner for day 10)',
  heroImage: '/images/himachal.jpg',
  galleryImages: [
    '/images/himachal.jpg',
    '/images/himachal2.jpg',
    '/images/himachal3.jpg',
    '/images/himachal4.jpg',
    '/images/himachal5.jpg',
    '/images/himachal6.jpg',
    '/images/himachal7.jpg',
    '/images/himachal8.jpg',
    '/images/himachal9.jpg'
  ],
  accommodations: [
    { city: 'Dharamshala', nights: 2, hotelName: 'Deluxe Property', roomCategory: 'Triple Sharing Basis' },
    { city: 'Dalhousie', nights: 2, hotelName: 'Deluxe Property', roomCategory: 'Triple Sharing Basis' },
    { city: 'Bir', nights: 1, hotelName: 'Deluxe Property', roomCategory: 'Triple Sharing Basis' },
    { city: 'Manali', nights: 2, hotelName: 'Deluxe Property', roomCategory: 'Triple Sharing Basis' },
    { city: 'Kasol', nights: 2, hotelName: 'Deluxe Property', roomCategory: 'Triple Sharing Basis' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '25 Dec',
      title: 'Day 1 | 25 Dec Chandigarh → Dharamshala',
      route: 'Chandigarh → Dharamshala',
      durationNote: 'Approx. 6–7 hrs',
      intro: 'Your Himachal adventure begins with a scenic drive from Chandigarh towards the mountains.',
      timeline: [
        'Pickup from Chandigarh',
        'Scenic drive through the Kangra Valley',
        'Check-in and freshen up',
        'Evening exploration of McLeod Ganj',
        'Discover local cafés and mountain streets',
        'Sunset at Naddi View Point',
        'Tibetan Market stroll'
      ],
      stayLocation: 'Dharamshala',
      image: '/images/himachal.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '26 Dec',
      title: 'Day 2 | 26 Dec Dharamshala & McLeod Ganj — Culture, Cafés & Mountains',
      route: 'Dharamshala & McLeod Ganj',
      intro: 'After breakfast, explore the cultural heart of Dharamshala.',
      timeline: [
        'Dalai Lama Temple Complex',
        'Namgyal Monastery',
        'Bhagsunag Temple',
        'Bhagsu Waterfall',
        'St. John in the Wilderness Church'
      ],
      sections: [
        {
          title: 'Evening :',
          items: [
            'Café hopping in McLeod Ganj',
            'Local shopping',
            'Exploring the charming lanes of McLeod Ganj'
          ],
          type: 'normal'
        },
        {
          title: 'Optional for active travellers:',
          note: 'Half-day Triund hike, subject to weather, trail conditions and fitness.',
          items: [
            'Half-day Triund hike, subject to weather, trail conditions and fitness.'
          ],
          type: 'optional'
        }
      ],
      stayLocation: 'Dharamshala',
      image: '/images/himachal2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '27 Dec',
      title: 'Day 3 | 27 Dec Dharamshala → Dalhousie',
      route: 'Dharamshala → Dalhousie',
      durationNote: 'Approx. 4–5 hrs',
      intro: 'Leave the Kangra Valley behind and journey towards the colonial charm of Dalhousie.',
      timeline: [],
      sections: [
        {
          title: 'After check-in:',
          items: [
            'Gandhi Chowk',
            'Subhash Chowk',
            'Explore the local market',
            'Relaxed evening at a cosy café'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Dalhousie',
      image: '/images/himachal3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '28 Dec',
      title: 'Day 4 | 28 Dec Khajjiar — The Mini Switzerland of Himachal',
      route: 'Dalhousie & Khajjiar',
      intro: 'A beautiful day exploring the forests and meadows surrounding Dalhousie.',
      timeline: [
        'Drive to Khajjiar',
        'Explore the famous Khajjiar Meadows',
        'Photography & leisure time',
        'Optional horse riding',
        'Optional adventure activities',
        'Kalatop Wildlife Sanctuary / nature walk, subject to time and conditions'
      ],
      outro: [
        'Return to Dalhousie by evening.',
        'Enjoy a relaxed evening at your own pace.'
      ],
      stayLocation: 'Dalhousie',
      image: '/images/himachal4.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '29 Dec',
      title: 'Day 5 | 29 Dec Dalhousie → Bir',
      route: 'Dalhousie → Bir',
      durationNote: 'Approx. 5–6 hrs',
      intro: 'Today, the journey takes you towards one of Himachal’s most vibrant adventure towns.',
      timeline: [],
      sections: [
        {
          title: 'After reaching Bir:',
          items: [
            'Check-in and relax',
            'Explore Bir Monastery',
            'Walk through the Tibetan Colony',
            'Sunset at Bir Landing Site',
            'Discover Bir’s independent cafés'
          ],
          type: 'normal'
        },
        {
          title: 'Signature Experience:',
          items: [
            'Watch the paragliders soar over the valley at sunset.'
          ],
          type: 'signature'
        },
        {
          title: 'Optional:',
          items: [
            'Paragliding experience, subject to weather and operational conditions.'
          ],
          type: 'optional'
        }
      ],
      stayLocation: 'Bir',
      image: '/images/himachal5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '30 Dec',
      title: 'Day 6 | 30 Dec Bir → Manali',
      route: 'Bir → Manali',
      durationNote: 'Approx. 6–7 hrs',
      intro: 'A scenic journey deeper into the Himalayas.\n\nEnjoy the changing landscapes as you make your way towards Manali.',
      timeline: [],
      sections: [
        {
          title: 'On arrival:',
          items: [
            'Check-in and unwind',
            'Explore Old Manali',
            'Café hopping',
            'Riverside / mountain-side stroll',
            'Live music in the evening'
          ],
          type: 'normal'
        }
      ],
      outro: 'Get ready — the New Year celebrations are just around the corner!',
      stayLocation: 'Manali',
      image: '/images/himachal6.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '31 Dec',
      title: 'Day 7 | 31 Dec Manali — Snow, Adventure & New Year’s Eve 🎉',
      route: 'Manali (Solang Valley & New Year’s Eve)',
      timeline: [],
      sections: [
        {
          title: 'Solang Valley Depending on weather and snow conditions:',
          items: [
            'Snow activities',
            'Ropeway',
            'ATV',
            'Zipline',
            'Paragliding',
            'Leisure time amidst the mountains'
          ],
          type: 'normal'
        },
        {
          title: 'Later, visit:',
          items: [
            'Nehru Kund',
            'Vashisht Village',
            'Vashisht Hot Springs'
          ],
          type: 'normal'
        },
        {
          title: 'New Year’s Eve in Manali 🎉',
          note: 'Dress up, gather with your fellow travellers and celebrate the final night of the year with:',
          items: [
            'New Year’s Eve celebration',
            'Music & entertainment',
            'Dinner',
            'Countdown to midnight',
            'Mountain party atmosphere'
          ],
          type: 'celebration'
        }
      ],
      outro: 'Return to the hotel and get ready for the evening.',
      stayLocation: 'Manali',
      image: '/images/himachal7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '1 Jan',
      title: 'Day 8 | 1 Jan Manali → Kasol',
      route: 'Manali → Kasol',
      durationNote: 'Approx. 3–4 hrs',
      intro: 'Wake up to the first morning of the new year and leave the festive energy of Manali behind for the laid-back charm of the Parvati Valley.\n\nDrive towards Kasol through the beautiful Kullu Valley.',
      timeline: [],
      sections: [
        {
          title: 'En route, depending on time:',
          items: [
            'Kullu Valley viewpoints',
            'Riverside landscapes',
            'Local cafés'
          ],
          type: 'normal'
        },
        {
          title: 'After reaching Kasol:',
          items: [
            'Check-in',
            'Relax by the Parvati River',
            'Explore the Kasol market',
            'Café hopping',
            'Easy evening in the valley'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Kasol',
      image: '/images/himachal8.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 9,
      date: '2 Jan',
      title: 'Day 9 | 2 Jan Parvati Valley — Kasol, Manikaran & Mountain Villages',
      route: 'Parvati Valley (Kasol & Manikaran)',
      intro: 'A slow, immersive day in the Parvati Valley.',
      timeline: [],
      sections: [
        {
          title: 'Explore:',
          items: [
            'Kasol',
            'Chalal village trail / riverside walk',
            'Manikaran Sahib',
            'Hot springs',
            'Parvati Valley viewpoints'
          ],
          type: 'normal'
        },
        {
          title: 'Optional:',
          items: [
            'Trek towards Tosh, subject to weather, trail conditions and group fitness. For a relaxed group, this can be replaced with a café-and-village exploration day.'
          ],
          type: 'optional'
        }
      ],
      outro: 'Later, return to Kasol and spend your final evening soaking in its unique mountain culture.',
      stayLocation: 'Kasol',
      image: '/images/himachal9.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 10,
      date: '3 Jan',
      title: 'Day 10 | 3 Jan Kasol → Chandigarh | Departure',
      route: 'Kasol → Chandigarh',
      intro: 'Enjoy breakfast amidst the mountains before beginning your journey back to Chandigarh.',
      timeline: [
        'Breakfast',
        'Check-out',
        'Scenic drive through the Kullu Valley',
        'En-route mountain & riverside stops, subject to time',
        'Drop at Chandigarh'
      ],
      stayLocation: 'Trip Ends: Chandigarh',
      image: '/images/himachal_hero.jpg',
      meals: 'Breakfast',
      signOff: 'Until the next adventure — Wanderphilia style.'
    }
  ],
  inclusions: [
    '9 Nights Accommodation on Deluxe Property on Triple Sharing Basis.',
    'Sightseeing & Transfers in 17 Seater Tempo Traveller From Amritsar - Amritsar for 10 Days .',
    'Meals Breakfast & Dinner ( Breakfast except for Day 1 & Dinner for day 10 )',
    'Chauffer Cum Guide For Entire Trip',
    'River Rafting Experience in Manali.',
    'Driver Allowance & Night Charges.',
    'Tolls Included.'
  ],
  exclusions: [
    'Anything not specifically mentioned in the inclusions.',
    'Cost arising due to change or delay in flight timings.',
    'Entry tickets to any monuments or attractions are not included.'
  ],
  thingsToCarry: [
    'Light Woollens/Jackets',
    'Comfortable Shoes',
    'Personal Medicines',
    'Sunscreen & Sunglasses',
    'Power Bank & Chargers',
    'Snacks & Essentials for Kids'
  ]
};

export const vietnamAneeshManualItinerary: ManualItinerary = {
  id: 'vietnam-aneesh',
  slug: 'vietnam-signature-luxury-expedition',
  title: 'Grand Vietnam & Ha Long Bay Luxury Expedition',
  subtitle: '5-Star Luxury Private Expedition • South to North Vietnam & Ha Long Bay Cruise',
  duration: '14 Nights / 15 Days | 25 October – 08 November',
  numNights: 14,
  numDays: 15,
  dates: '25 October – 08 November',
  route: 'Ho Chi Minh → Cu Chi → Phu Quoc → Da Nang → Ba Na Hills → Hoi An → Hanoi → Ninh Binh → Sapa → Fansipan → Ha Long Bay → Hanoi',
  routeSummary: '2N Ho Chi Minh | 3N Phu Quoc | 2N Da Nang | 1N Ba Na Hills | 1N Da Nang | 2N Hanoi | 2N Sapa | 1N Ha Long Bay Cruise',
  destination: 'Vietnam',
  travelStyle: '5-Star Luxury Private Tour',
  tripType: 'Customised Private Tour (4 Adults)',
  leadName: 'Aneesh',
  adults: 4,
  kids: 0,
  perAdultPrice: 170772,
  baseAmount: 638400,
  gstPercentage: 5,
  gstAmount: 31920,
  tcsPercentage: 2,
  tcsAmount: 12768,
  finalQuotationAmount: 683088,
  vehicleType: 'Private AC Van with Dedicated Chauffeur & English-Speaking Tour Guides',
  mealPlan: 'Daily Breakfast at 5-Star Hotels (except Day 1) & Full Board Meals (B/L/D) on Ha Long Bay Cruise',
  heroImage: '/images/banner-vietnam-cruise.png',
  galleryImages: [
    '/images/banner-vietnam-cruise.png',
    '/images/vietnam.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-sapa.png',
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-mesmerising.png',
    '/images/vietnam-exotic.png',
    '/images/vietnam-dreamy.png'
  ],
  accommodations: [
    { city: 'Ho Chi Minh', nights: 2, hotelName: 'HOTEL EQUATORIAL HO CHI MINH CITY (5-Star)', roomCategory: 'Deluxe Room' },
    { city: 'Phu Quoc', nights: 3, hotelName: 'WYNDHAM GRAND HOTEL (5-Star)', roomCategory: 'Deluxe Garden View Room' },
    { city: 'Da Nang', nights: 2, hotelName: 'GRAND TOURANE HOTEL (5-Star)', roomCategory: 'Deluxe City View Room' },
    { city: 'Ba Na Hills', nights: 1, hotelName: 'Mercure Danang French Village Bana Hills (4-Star Superior)', roomCategory: 'Standard / Deluxe Room' },
    { city: 'Da Nang', nights: 1, hotelName: 'GRAND TOURANE HOTEL (5-Star)', roomCategory: 'Deluxe City View Room' },
    { city: 'Hanoi', nights: 2, hotelName: 'GRAND VISTA HOTEL (5-Star)', roomCategory: 'Deluxe Room' },
    { city: 'Sapa', nights: 2, hotelName: 'KK SAPA HOTEL (5-Star Luxury)', roomCategory: 'Deluxe Garden View Room' },
    { city: 'Ha Long Bay', nights: 1, hotelName: 'AMBASSADOR CRUISE HA LONG BAY (5-Star Luxury Cruise)', roomCategory: 'Deluxe Balcony Oceanview Cabin (2D1N Overnight)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '25 Oct',
      title: 'Day 1 | 25 Oct Ho Chi Minh Arrival & City Highlights Tour',
      route: 'Tan Son Nhat Airport → Ho Chi Minh City Sightseeing',
      durationNote: 'Arrival Day (Driver + Guide)',
      intro: 'Welcome to Vietnam! Upon arrival at Tan Son Nhat International Airport, you will be warmly greeted by your private local guide and driver to begin discovering the main highlights of Saigon.',
      timeline: [
        'Warm airport greeting by your private local guide and chauffeur',
        'Visit the War Remnants Museum to gain deep insights into Vietnam’s modern history',
        'Explore the Reunification Palace (Independence Palace), an iconic landmark of Vietnam’s history',
        'Admire the elegant French-colonial Notre Dame Cathedral in District 1',
        'Explore the charming Central Post Office designed by Gustave Eiffel',
        'Transfer to Hotel Equatorial Ho Chi Minh City for check-in and relaxation (early check-in not included)',
        'Evening free at leisure to stroll around vibrant Saigon'
      ],
      sections: [
        {
          title: 'Saigon Highlights Included:',
          items: [
            'War Remnants Museum & Reunification Palace entry and guided tour.',
            'Notre Dame Cathedral & Central Post Office historical exploration.',
            'Private comfortable AC Van and dedicated English-speaking guide.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Ho Chi Minh City',
      image: '/images/vietnam-beauty.png',
      meals: 'On own / In-flight'
    },
    {
      day: 2,
      date: '26 Oct',
      title: 'Day 2 | 26 Oct Cu Chi Underground Tunnels & Ben Thanh Market Shopping',
      route: 'Ho Chi Minh City ↔ Cu Chi Historic Tunnels',
      durationNote: 'Excursion (Driver + Guide)',
      intro: 'After breakfast, meet your guide and depart for an excursion to the legendary Cu Chi Tunnels, the historic underground network that played a crucial role during the Vietnam War.',
      timeline: [
        'Breakfast at Hotel Equatorial Ho Chi Minh City',
        '08:00 AM: Depart Ho Chi Minh City for Cu Chi Tunnels through rural countryside',
        'Watch an introductory video on the construction and defense strategies of the tunnels',
        'Explore underground living quarters, kitchens, hospital bunkers, meeting rooms, and weapon traps',
        'Experience crawling through safe sections of the historic tunnel network',
        'Taste traditional boiled tapioca with roasted peanuts and hot tea — the wartime staple diet',
        'In the afternoon, return to Ho Chi Minh City for shopping time at Ben Thanh Market',
        'Browse local handicrafts, Vietnamese coffee, silk, cashews, and souvenirs',
        'Return to the hotel and relax for the night, with the day’s activities ending'
      ],
      sections: [
        {
          title: 'Historical & Cultural Highlights:',
          items: [
            'Cu Chi Tunnels guided underground exploration with entrance ticket.',
            'Ben Thanh Market shopping and Saigon city exploration.',
            'Private transport and dedicated English-speaking guide.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Ho Chi Minh City',
      image: '/images/vietnam-exotic.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 3,
      date: '27 Oct',
      title: 'Day 3 | 27 Oct Flight to Phu Quoc Island — Tropical Island Getaway',
      route: 'Ho Chi Minh → Phu Quoc Island',
      durationNote: 'Domestic Flight & Transfer (Driver)',
      intro: 'After breakfast at the hotel, transfer to Tan Son Nhat Airport for your domestic flight to Phu Quoc, Vietnam’s premier island paradise in the Gulf of Thailand.',
      timeline: [
        'Breakfast at Hotel Equatorial Ho Chi Minh City',
        'Private chauffeur transfer to Tan Son Nhat Airport for the flight to Phu Quoc',
        'Flight to Phu Quoc International Airport',
        'Upon arrival in Phu Quoc, meet your private island driver',
        'Transfer to the 5-Star Wyndham Grand Phu Quoc and head to the hotel for check-in (early check-in not included)',
        'Rest, refresh, and enjoy the pristine resort pools, beachfront, and tropical island vibe'
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 4,
      date: '28 Oct',
      title: 'Day 4 | 28 Oct Full Day at VinWonders Theme Park, Vinpearl Safari & Grand World',
      route: 'Phu Quoc Resort ↔ VinWonders, Vinpearl Safari & Grand World',
      durationNote: 'Full Day Tour (Driver)',
      intro: 'After breakfast, set out for a full day of excitement at VinWonders, the island’s largest theme park, and Vinpearl Safari, home to a wide variety of wildlife, followed by the vibrant Grand World complex.',
      timeline: [
        'Lavish breakfast at Wyndham Grand Phu Quoc',
        'Morning visit to Vinpearl Safari — Vietnam’s first and largest open semi-wild conservation zoo',
        'Experience the special Safari bus tour up-close with Bengal tigers, lions, rhinos, giraffes, and zebras',
        'Continue to VinWonders Phu Quoc — Southeast Asia’s largest theme park with thrilling rollercoasters, water park, and Neptune Palace Aquarium',
        'In the afternoon, continue to Grand World, the vibrant entertainment and cultural complex of Phu Quoc (note: Tinh Hoa Show, Venice boat trip and Teddy Bear Museum are not included)',
        'Stroll through the colorful Italian-inspired Venice canal promenade and Bamboo Legend architecture',
        'Conclude the day by returning to your hotel for rest'
      ],
      sections: [
        {
          title: 'Included Theme Park Passes:',
          items: [
            'Vinpearl Safari Full Entry Ticket with specialized safari bus tour.',
            'VinWonders Full Day Access Ticket including all rides and the Giant Turtle Aquarium.',
            'Grand World Complex visit (Note: Tinh Hoa Show, Venice boat trip and Teddy Bear Museum are not included).'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 5,
      date: '29 Oct',
      title: 'Day 5 | 29 Oct 3 Islands Speedboat Tour, Hon Thom Cable Car & Kiss Bridge',
      route: 'Phu Quoc 3 Islands Speedboat Tour → Hon Thom Island → Sunset Town',
      durationNote: '08:00 AM – Full Day Tour (Driver + Guide)',
      intro: 'Embark on an exhilarating 3 Islands speedboat adventure to explore coral reefs and white sand lagoons, ride the world’s longest over-sea cable car, and witness Sunset Town & Kiss Bridge.',
      timeline: [
        'Breakfast at the resort',
        '08:00 AM: Embark on an exciting 3 Islands Tour by speed boat (JOINING speed boat)',
        'Discover Gam Ghi Island with its colorful coral reefs and crystal waters for snorkeling',
        'Continue to Xuong Island for stunning seascapes and photography',
        'Relax at May Rut Island, where a white sand lagoon and clear waters invite you to swim or simply unwind',
        'Later, enjoy a ride on the spectacular Hon Thom Cable Car, the longest over-sea cable car in the world (7,899.9m)',
        'Have fun at Aquatopia Water Park on Hon Thom Island with a variety of exciting water slides and family attractions',
        'Continue to the striking Kiss Bridge and Sunset Town, an architectural icon that offers sweeping sea views and a perfect photo opportunity at the point where the two halves of the bridge almost meet',
        'Return to the hotel after the tour for relaxation'
      ],
      sections: [
        {
          title: 'Island Expedition Inclusions:',
          items: [
            '3 Islands Speedboat Tour (Gam Ghi, Xuong & May Rut Islands) with snorkeling equipment.',
            'Hon Thom Cable Car round-trip ticket & Aquatopia Water Park access.',
            'Kiss Bridge entry & Sunset Town Mediterranean promenade.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 6,
      date: '30 Oct',
      title: 'Day 6 | 30 Oct Flight to Da Nang — Central Vietnam Coastal Welcome',
      route: 'Phu Quoc → Da Nang',
      durationNote: 'Domestic Flight & Check-in (Driver)',
      intro: 'After breakfast, transfer to Phu Quoc airport for your domestic flight to Da Nang, the premier coastal city of Central Vietnam.',
      timeline: [
        'Breakfast at Wyndham Grand Phu Quoc and check-out',
        'Transfer to the airport for the flight to Da Nang',
        'Upon arrival at Da Nang Airport, meet your driver',
        'Private transfer and check-in at the 5-Star Grand Tourane Hotel along My Khe Beach (early check-in is not included)',
        'Evening: Free at leisure to relax on the beach, visit the Dragon Bridge, or explore the Da Nang night market'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 7,
      date: '31 Oct',
      title: 'Day 7 | 31 Oct Ba Na Hills, Giant Hand Golden Bridge & Overnight in French Village',
      route: 'Da Nang → Ba Na Hills Mountain Station (Driver)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride offering breathtaking mountain views, stroll across the iconic Golden Bridge, and stay overnight in the French Village.',
      timeline: [
        'Following breakfast at Grand Tourane Hotel, depart for Ba Na Hills',
        'Enjoy a scenic world-record cable car ride offering breathtaking mountain views',
        'Explore the iconic Golden Bridge held by giant hands stretching across the misty mountain',
        'Stroll through the charming French Village with medieval European architecture and Le Jardin D’Amour flower gardens',
        'Experience the fun attractions, 4D/5D cinemas, and rides at Fantasy Park',
        'Check-in at Mercure Danang French Village Bana Hills',
        'Overnight in Ba Na Hills — experience the enchanting, quiet mountain atmosphere after day crowds depart'
      ],
      sections: [
        {
          title: 'Ba Na Hills Highlights:',
          items: [
            'Round-trip Cable Car Ticket & Fantasy Park amusement park access.',
            'Golden Bridge (Cau Vang) giant hands walk.',
            'Overnight stay at Mercure Danang French Village Bana Hills.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Ba Na Hills',
      image: '/images/vietnam.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 8,
      date: '01 Nov',
      title: 'Day 8 | 01 Nov Coconut Forest Basket Boat, Hoi An Ancient Town & Lantern Boat Ride',
      route: 'Ba Na Hills → Cam Thanh Coconut Forest → Hoi An Ancient Town → Da Nang',
      durationNote: 'Full Day Tour (Driver + Guide)',
      intro: 'Descend Ba Na Hills and journey to Cam Thanh Coconut Forest for a thrilling basket boat ride, followed by a walking tour through lantern-lit Hoi An Ancient Town and a lantern boat ride on the Hoai River.',
      timeline: [
        'After breakfast, enjoy your leisure time in Ba Na Hills',
        'Check-out at the hotel, go down by cable car and meet the guide and driver',
        'The journey then leads to Cam Thanh Coconut Forest to take a traditional bamboo basket boat ride with fun boat spinning',
        'Head to Hoi An Ancient Town for a guided walking tour through lantern-lit streets, Japanese Covered Bridge, and Chinese Assembly Halls',
        'Have a magical lantern boat ride on Hoai River and release candle-lit paper lanterns on the water',
        'In the evening, return to Da Nang, check in at Grand Tourane Hotel, and enjoy the rest of the day at leisure'
      ],
      sections: [
        {
          title: 'Cultural Highlights Included:',
          items: [
            'Cam Thanh Coconut Forest bamboo basket boat adventure.',
            'Hoi An Ancient Town UNESCO World Heritage walking tour ticket.',
            'Romantic Hoai River lantern boat ride with floating paper lanterns.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 9,
      date: '02 Nov',
      title: 'Day 9 | 02 Nov Flight to Hanoi & City Heritage Tour',
      route: 'Da Nang → Hanoi Capital (Driver + Guide)',
      intro: 'After breakfast, transfer to Da Nang Airport for your flight to Hanoi. Upon arrival, embark on a cultural tour of Vietnam’s thousand-year-old capital.',
      timeline: [
        'After breakfast, transfer to Da Nang airport for the flight to Ha Noi',
        'Upon arrival in Hanoi: You will be welcomed by our guide and driver',
        'Visit Ba Dinh Square, the historic Ho Chi Minh Mausoleum (outside), and the sacred One Pillar Pagoda',
        'Visit the Temple of Literature (Van Mieu), Vietnam’s first national university established in 1070',
        'Continue to Hoan Kiem Lake, cross the scarlet bridge to Ngoc Son Temple, and explore the bustling Hanoi Old Quarter',
        'Head to the 5-Star Grand Vista Hotel for check-in (early check-in not included)',
        'Evening at leisure to explore Hanoi’s charming cafés and street food culture'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 10,
      date: '03 Nov',
      title: 'Day 10 | 03 Nov Ninh Binh Day Tour — Tam Coc Caves, Bich Dong Pagoda & Hoa Lu',
      route: 'Hanoi ↔ Ninh Binh (Driver + Guide)',
      durationNote: 'Full Day Excursion',
      intro: 'After breakfast, depart for picturesque Ninh Binh province to experience bamboo boat rides through limestone caves, historic cave pagodas, and Vietnam’s ancient capital.',
      timeline: [
        'After breakfast at Grand Vista Hotel, depart for Ninh Binh',
        'Enjoy a traditional bamboo boat ride along the Ngo Dong River, passing through the three limestone caves of Tam Coc and the peaceful rice fields',
        'Continue to visit Bich Dong Pagoda, a 15th-century ancient temple built into a limestone mountain with scenic panoramic views',
        'Conclude with a visit to the ancient capital Hoa Lu (10th century temples of Dinh and Le dynasties) before returning to Hanoi in the afternoon',
        'Return to Hanoi and enjoy an evening at leisure'
      ],
      sections: [
        {
          title: 'Ninh Binh Day Highlights:',
          items: [
            'Tam Coc traditional bamboo rowboat excursion through 3 karst caves.',
            'Bich Dong ancient mountain cave pagoda.',
            'Hoa Lu ancient royal citadel of the 10th century.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 11,
      date: '04 Nov',
      title: 'Day 11 | 04 Nov Scenic Mountain Drive to Sapa & Black H’mong Cat Cat Village',
      route: 'Hanoi → Sapa Highland Valley (Driver + Guide in Sapa)',
      durationNote: 'Scenic 6-hr Drive via Expressway',
      intro: 'After breakfast, begin the scenic six-hour drive through misty mountain ranges to Sapa, famous for terraced rice valleys and vibrant ethnic minority villages.',
      timeline: [
        'After breakfast at Grand Vista Hotel, begin the scenic six-hour drive to Sapa via the expressway',
        'Check in to the 5-Star KK Sapa Hotel (early check-in not included) and take a brief rest',
        'In the afternoon, stroll through Cat Cat Village, a traditional Black H’mong settlement known for wooden houses, cascading waterfalls, and traditional weaving craftsmanship',
        'Evening free to relax, sample regional highland dishes, or take a gentle walk through Sapa town'
      ],
      stayLocation: 'Sapa',
      image: '/images/vietnam-sapa.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 12,
      date: '05 Nov',
      title: 'Day 12 | 05 Nov Fansipan Legend Peak ("Roof of Indochina") & Sapa City Tour',
      route: 'Sapa Town ↔ Fansipan Legend Peak (Driver + Guide in Sapa)',
      durationNote: 'Peak Expedition & Heritage Tour',
      intro: 'After breakfast, start the day with an unforgettable excursion to Fansipan Legend Peak (3,143m), the highest mountain peak in Indochina, followed by a Sapa city heritage tour.',
      timeline: [
        'After breakfast at KK Sapa Hotel, start the day with an excursion to Fansipan Legend Peak',
        'Board the scenic Muong Hoa mountain train, then glide above the majestic Hoang Lien Son range by cable car',
        'Take a one-way funicular train to the summit of Fansipan, the “Roof of Indochina” (3,143m), where clouds drift across panoramic mountain peaks',
        'Touch the iconic summit milestone and admire the monumental Grand Buddha statue on the mountain',
        'Later, enjoy a Sapa City Tour, including a visit to the iconic Stone Church along with the town’s central square and cultural landmarks that reflect Sapa’s unique highland charm',
        'Return to the hotel for leisure and relaxation'
      ],
      sections: [
        {
          title: 'Fansipan Mountain Inclusions:',
          items: [
            '2-Way Muong Hoa Funicular Mountain Train Ticket.',
            '2-Way Fansipan Legend High-Altitude Cable Car Ticket.',
            '1-Way Summit Funicular Ticket to the top of Fansipan (3,143m).',
            'Sapa Stone Church & Central Square walking tour.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Sapa',
      image: '/images/vietnam-sapa.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 13,
      date: '06 Nov',
      title: 'Day 13 | 06 Nov Sapa to Hanoi Return Drive & Leisure Evening',
      route: 'Sapa → Hanoi (Driver)',
      durationNote: 'Return Drive (~5.5 hrs)',
      intro: 'After check-out at the hotel in Sapa, begin your return journey to Hanoi via the expressway and enjoy a relaxing evening in the capital.',
      timeline: [
        'Breakfast at KK Sapa Hotel and leisurely morning photography',
        'After check-out at the hotel in Sapa, return to Ha Noi',
        'Transfer to Ha Noi and check-in at the 5-Star Grand Vista Hotel (early check-in is not included)',
        'Enjoy your leisure time in Ha Noi for café hopping, West Lake stroll, or souvenir shopping'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 14,
      date: '07 Nov',
      title: 'Day 14 | 07 Nov Ha Long Bay UNESCO World Heritage 5-Star Luxury Overnight Cruise',
      route: 'Hanoi → Ha Long Bay (Driver & Ambassador Cruise Crew)',
      durationNote: 'Overnight Cruise Voyage',
      intro: 'After breakfast, journey to Ha Long Bay, a UNESCO World Heritage Site, and embark on the 5-Star Ambassador Cruise to discover emerald waters, limestone karsts, and sunset over the bay.',
      timeline: [
        'After breakfast at Grand Vista Hotel Hanoi',
        '08:00 AM: Journey to Ha Long Bay, a UNESCO World Heritage Site via Expressway',
        '11:30 AM: Embark on an overnight cruise on the 5-Star Ambassador Cruise to discover the emerald waters and majestic limestone karsts of Ha Long Bay',
        'Check-in to your Deluxe Balcony Cabin and enjoy a sumptuous welcome buffet lunch as the cruise sails past scenic islands',
        'Enjoy onboard activities, sightseeing at Sung Sot (Surprise) Cave / Titop Island beach & viewpoint',
        'Enjoy sunset party on the sundeck over the bay, cooking demonstration, and gourmet dinner onboard',
        'Overnight on cruise'
      ],
      sections: [
        {
          title: '5-Star Ambassador Cruise Package:',
          items: [
            'Deluxe Balcony Oceanview Cabin on 5-Star Ambassador Cruise.',
            'Full Board Meals onboard: Lunch, Gourmet Dinner, Light Breakfast & Brunch.',
            'Cave excursions, island visits, sunset party, and evening squid fishing.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'On Cruise (Ambassador Cruise Ha Long Bay)',
      image: '/images/banner-vietnam-cruise.png',
      meals: 'Breakfast, Lunch & Gourmet Dinner (B/L/D)'
    },
    {
      day: 15,
      date: '08 Nov',
      title: 'Day 15 | 08 Nov Sunrise Tai Chi, Farewell Brunch & Flight Departure',
      route: 'Ha Long Bay → Noi Bai Airport Hanoi (Driver)',
      durationNote: 'Cruise Disembarkation & Airport Transfer',
      intro: 'Witness the morning sun over Ha Long Bay karsts, enjoy a delicious farewell brunch, and transfer to Noi Bai Airport for your flight back home.',
      timeline: [
        'Morning Tai Chi session on the cruise sundeck and light morning refreshments',
        'Cruising past iconic limestone karsts as the ship returns toward harbor',
        '11:30 AM: Disembark the cruise after brunch',
        'Afternoon: Transfer to Noi Bai Airport in Hanoi for your flight to your country (recommended flight after 17:30)',
        'Board your return flight home carrying unforgettable lifetime memories of Vietnam'
      ],
      stayLocation: 'Flight / Home',
      image: '/images/vietnam.png',
      meals: 'Brunch'
    }
  ],
  inclusions: [
    'Transfer on private comfortable AC Van throughout the tour',
    'Daily breakfast at the hotel (except Day 1)',
    'Ho Chi Minh City Tour (War Remnants Museum, Reunification Palace, Notre Dame Cathedral & Central Post Office)',
    'Cu Chi Tunnels historic underground excursion',
    'VinWonders & Vinpearl Safari full day passes in Phu Quoc',
    'Grand World visit (note: Tinh Hoa Show, Venice boat trip and Teddy Bear Museum are not included)',
    '3 Islands Tour by speed boat (Gam Ghi, Xuong & May Rut Islands - JOINING speed boat)',
    'Hon Thom Cable Car with Aquatopia Water Park & Kiss Bridge in Sunset Town',
    'Ba Na Hills round-trip cable car ticket & Fantasy Park admission',
    'Cam Thanh Coconut Forest bamboo basket boat ride',
    'Hoi An Ancient Town guided walking tour',
    'Romantic lantern boat ride on Hoai River in Hoi An',
    'Ha Noi City Tour (Ba Dinh Square, Ho Chi Minh Mausoleum outside, One Pillar Pagoda, Temple of Literature & Old Quarter)',
    'Ninh Binh tour with Tam Coc bamboo boat ride, Bich Dong Pagoda & Hoa Lu ancient temple',
    'Cat Cat Village ethnic trek in Sapa',
    'Fansipan Legend Peak excursion including 2-way Muong Hoa Train, cable car, and 1-way funicular to the summit of Fansipan (Roof of Indochina)',
    '2D1N Ha Long Bay 5-Star Luxury Overnight Cruise (Ambassador Cruise) with full board meals',
    'Professional English-speaking local tour guides as mentioned in the itinerary',
    'Complimentary drinking water on tour (2 bottles/pax/day)',
    'All government taxes & service charges'
  ],
  exclusions: [
    'All Flight tickets (International & Domestic flights) and meals NOT mentioned in the itinerary',
    'Compulsory tipping for driver and guide: 5 USD / 1 PAX / 1 DAY WITH TOUR GUIDE',
    'Lunches and Dinners (except where mentioned on cruise)',
    'Dinner with transfer',
    'Vietnam E-Visa fees',
    'Personal expenses, laundry, telephone calls, mini-bar, alcoholic drinks',
    'Optional shows & attractions (Tinh Hoa Show, Venice boat trip, Teddy Bear Museum in Grand World)',
    'Any other items or services not mentioned in the inclusions'
  ],
  thingsToCarry: [
    'Original Passport (min. 6 months validity) & Printed E-Visa',
    'Universal Travel Adapter & High-Capacity Power Bank',
    'Comfortable Walking Shoes & Flip Flops / Sandals',
    'Light Summer Clothes for South/Central Vietnam',
    'Warm Jacket / Fleece Layer for Sapa & Fansipan Peak (3,143m)',
    'Swimwear & Beach Towel for Phu Quoc & Cruise',
    'Sunscreen (SPF 50+), Sunglasses & Sun Hat',
    'Personal First Aid & Travel Medicines',
    'Vietnam Dong (VND) / USD & Forex Cards'
  ]
};

export const vietnamYashManualItinerary: ManualItinerary = {
  id: 'vietnam-yash',
  slug: 'vietnam-luxury-honeymoon-expedition',
  title: 'Grand Vietnam & Ha Long Bay Luxury Honeymoon Expedition',
  subtitle: '4-Star Luxury Hotels & 5-Star Cruise Honeymoon Expedition • North to South Vietnam',
  duration: '10 Nights / 11 Days | 25 November – 05 December',
  numNights: 10,
  numDays: 11,
  dates: '25 November – 05 December',
  route: 'Ha Noi → Ha Long Bay → Ninh Binh → Sapa → Fansipan → Da Nang → Ba Na Hills → Hoi An → Phu Quoc',
  routeSummary: '1N Cruise | 1N Ha Noi | 1N Sleeper Train | 2N Sapa | 2N Da Nang | 1N Ba Na Hills | 2N Phu Quoc',
  destination: 'Vietnam',
  travelStyle: '4-Star Luxury Private Honeymoon Tour',
  tripType: 'Customised Private Honeymoon Tour (2 Adults)',
  leadName: 'Yash',
  adults: 2,
  kids: 0,
  perAdultPrice: 127890,
  baseAmount: 255780,
  gstPercentage: 5,
  gstAmount: 12789,
  tcsPercentage: 2,
  tcsAmount: 5116,
  finalQuotationAmount: 273685,
  vehicleType: 'Private 7-Seater AC Car / Van with Dedicated Chauffeurs & English-Speaking Tour Guides',
  mealPlan: 'Daily Breakfast at Hotels (except Day 1) & Full Board Meals (B/L/D) on Ha Long Bay Cruise',
  heroImage: '/images/banner-vietnam-cruise.png',
  galleryImages: [
    '/images/banner-vietnam-cruise.png',
    '/images/vietnam.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-sapa.png',
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-mesmerising.png',
    '/images/vietnam-exotic.png',
    '/images/vietnam-dreamy.png'
  ],
  accommodations: [
    { city: 'Ha Long Bay', nights: 1, hotelName: 'AURORA CRUISE (5-Star Luxury)', roomCategory: 'Executive Cabin' },
    { city: 'Ha Noi', nights: 1, hotelName: 'FTE HOTEL (4-Star Superior)', roomCategory: 'Superior Room' },
    { city: 'Overnight Train', nights: 1, hotelName: 'Hanoi to Sapa AC Sleeper Train', roomCategory: 'Comfortable Sleeper Berth' },
    { city: 'Sapa', nights: 2, hotelName: 'DE SAPA HOTEL (4-Star Luxury)', roomCategory: 'Premier Deluxe Room' },
    { city: 'Da Nang', nights: 2, hotelName: 'CANVAS HOTEL (4-Star Beachfront)', roomCategory: 'Classic King Room' },
    { city: 'Ba Na Hills', nights: 1, hotelName: 'Mercure Danang French Village Bana Hills (4-Star Superior)', roomCategory: 'Standard Room' },
    { city: 'Phu Quoc', nights: 2, hotelName: 'TAHITI BEACH HOTEL (4-Star Beachfront)', roomCategory: 'Deluxe Partial Sea View Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '25 Nov',
      title: 'Day 1 | 25 Nov Ha Noi Arrival → Ha Long Bay 5-Star Luxury Overnight Cruise',
      route: 'Noi Bai Airport / Ha Noi → Ha Long Bay',
      durationNote: 'Arrival Day (Driver + Cruise)',
      intro: 'Welcome to Vietnam! Arrive early morning in Hanoi, where your driver meets you to transfer directly to Ha Long Bay, a UNESCO World Heritage Site, to board your luxury overnight cruise.',
      timeline: [
        'Early morning flight arrival at Noi Bai International Airport in Ha Noi',
        'Warm airport welcome by your private chauffeur and scenic transfer to Ha Long Bay',
        'Embark on the 5-Star Aurora Cruise to discover emerald waters, towering limestone karsts, and tranquil hidden lagoons',
        'Check-in to your Executive Cabin with private ocean view',
        'Sumptuous welcome buffet lunch served onboard while cruising past scenic limestone karsts',
        'Afternoon cave exploration, kayaking / bamboo boat ride, and swimming at Titop Island beach',
        'Romantic sunset party on the sundeck with panoramic bay views',
        'Gourmet multi-course dinner onboard, followed by evening squid fishing and relaxation'
      ],
      sections: [
        {
          title: 'Ha Long Bay Cruise Inclusions:',
          items: [
            '1 Night Executive Cabin on 5-Star Aurora Cruise with full board gourmet meals (L/D).',
            'Guided cave excursions, island viewpoint climb & sunset deck party.',
            'Private comfortable 7-seater transfer from Hanoi to Ha Long Bay.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Ha Long Bay (On Cruise)',
      image: '/images/banner-vietnam-cruise.png',
      meals: 'Lunch & Gourmet Dinner (L/D)'
    },
    {
      day: 2,
      date: '26 Nov',
      title: 'Day 2 | 26 Nov Ha Long Bay Cruise Disembarkation → Hanoi City Heritage Tour & 30-Min Cyclo Ride',
      route: 'Ha Long Bay → Ha Noi City Sightseeing',
      durationNote: 'Cruise + Hanoi City Tour (Driver + Guide)',
      intro: 'Wake up to serene bay waters, enjoy morning Tai Chi and a farewell brunch onboard before traveling back to Hanoi for an immersive cultural city tour and traditional cyclo ride.',
      timeline: [
        'Morning sunrise Tai Chi session on the sundeck and light refreshments',
        '11:30 AM: Disembark from Aurora Cruise after delicious brunch and transfer back to Hanoi in your private vehicle',
        'Meet your dedicated local English-speaking guide upon arrival in Hanoi',
        'Visit the sacred Temple of Literature (Van Mieu), Vietnam’s first royal university dating back to 1070',
        'Stroll around scenic Hoan Kiem Lake and cross the scarlet bridge to Ngoc Son Temple',
        'Experience an authentic 30-minute traditional Cyclo Tour weaving through the bustling 36 Guild Streets of Hanoi Old Quarter',
        'Check-in at FTE Hotel Hanoi (Superior Room) and enjoy the evening at leisure exploring street cafés and night markets'
      ],
      sections: [
        {
          title: 'Hanoi Highlights Included:',
          items: [
            'Temple of Literature, Hoan Kiem Lake & Ngoc Son Temple entry tickets.',
            'Authentic 30-Minute Cyclo Tour through Hanoi Old Quarter.',
            'Private comfortable 7-seater transfer & dedicated English-speaking tour guide.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Ha Noi',
      image: '/images/vietnam.png',
      meals: 'Brunch (B)'
    },
    {
      day: 3,
      date: '27 Nov',
      title: 'Day 3 | 27 Nov Full-Day Ninh Binh Tour (Hoa Lu, Tam Coc Caves & Mua Cave) → Overnight Train to Sapa',
      route: 'Ha Noi ↔ Ninh Binh (Hoa Lu, Tam Coc, Mua Cave) → Sapa Sleeper Train',
      durationNote: 'Full Day Tour (SIC Tour + Overnight Train)',
      intro: 'Explore the "Ha Long Bay on Land" in Ninh Binh with ancient royal temples, scenic rural cycling, Tam Coc boat ride, and Mua Cave viewpoint before boarding the overnight train to Sapa.',
      timeline: [
        'Breakfast at FTE Hotel Hanoi; check out and leave luggage safely with hotel reception',
        '07:00 – 07:45 AM: Guide meets you for the 110km scenic journey through lush countryside to Ninh Binh',
        '10:30 AM: Visit Hoa Lu Ancient Royal Citadel with historic Dinh King Temple and Le King Temple',
        '11:30 AM: Leisure cycling on rural country roads alongside scenic canals and limestone mountain backdrops',
        '12:00 PM: Enjoy a delicious buffet lunch at a local restaurant featuring authentic regional dishes',
        '13:30 PM: Board a traditional sampan rowboat to cruise Tam Coc ("Three Caves" 1.5-hr ride) through karst caves and emerald rice paddies',
        '15:30 PM: Arrive at Mua Cave and hike up Ngoa Long Mountain (Dragon Peak) for breathtaking panoramic views of the entire valley',
        '16:30 PM: Board bus and return to Hanoi (drop-off around 18:30 PM); collect luggage and relax at hotel lobby / café',
        'Late evening: Private driver transfer to Hanoi Railway Station to board the AC Overnight Sleeper Train to Lao Cai / Sapa'
      ],
      sections: [
        {
          title: 'Ninh Binh Inclusions & Note:',
          note: 'Hotel room in Hanoi is not included for this night as you will be sleeping aboard the overnight AC sleeper train to Sapa.',
          items: [
            'Hoa Lu Ancient Citadel, Tam Coc 1.5-Hr Sampan Rowboat ride & Mua Cave Dragon Peak entry.',
            'Rural village cycling experience & authentic Vietnamese buffet lunch.',
            'Hanoi to Sapa Overnight AC Sleeper Train Ticket.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'On Overnight Sleeper Train (Hanoi → Lao Cai / Sapa)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B) & Local Buffet Lunch'
    },
    {
      day: 4,
      date: '28 Nov',
      title: 'Day 4 | 28 Nov Sapa Arrival → Rong May Glass Bridge, Swing Sapa, Alpine Coaster & Cat Cat Village',
      route: 'Lao Cai Station → Sapa Town → Glass Bridge & Cat Cat',
      durationNote: 'Full Day Tour (Driver + Guide)',
      intro: 'Arrive early morning in misty Sapa, marvel at thrilling glass bridge views and alpine coasters made for couples, and immerse in ethnic Black H’mong culture at Cat Cat Village.',
      timeline: [
        'Early morning arrival at Lao Cai Railway Station; private chauffeur meets you and drives up the mountain pass to Sapa',
        'Arrive at De Sapa Hotel to freshen up and leave luggage (early check-in subject to room readiness)',
        'Meet your local guide and head to Rong May Sapa Glass Bridge suspended high above the misty mountain pass',
        'Experience the thrilling Swing Sapa with Rainbow Slide and Ban Mong Alpine Coaster ride',
        'Continue to picturesque Cat Cat Village, a traditional Black H’mong settlement with cascading streams, wooden houses, and waterwheels',
        'Check in to De Sapa Hotel (Premier Deluxe Room) and enjoy an evening at leisure sampling hot pot and strolling through misty Sapa town'
      ],
      sections: [
        {
          title: 'Sapa Adventure Inclusions:',
          items: [
            'Rong May Sapa Glass Bridge & Ban Mong Alpine Coaster experience.',
            'Swing Sapa photo experience with Rainbow Slide.',
            'Cat Cat Village cultural entry and guided ethnic walking tour.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Sapa',
      image: '/images/vietnam-sapa.png',
      meals: 'Breakfast on own / In-town'
    },
    {
      day: 5,
      date: '29 Nov',
      title: 'Day 5 | 29 Nov Fansipan Legend Peak ("Roof of Indochina") & Sapa City Tour',
      route: 'Sapa Town ↔ Fansipan Legend Summit (3,143m)',
      durationNote: 'Peak Excursion (Driver + Guide)',
      intro: 'Ascend to the highest peak in Indochina via mountain funicular and world-record cable car, touch the summit milestone, and explore Sapa’s cultural landmarks.',
      timeline: [
        'Breakfast at De Sapa Hotel',
        'Board the scenic 2-Way Muong Hoa Mountain Train through terraced flower valleys',
        'Glide across the clouds on the 2-Way Fansipan Legend High-Altitude Cable Car over Hoang Lien Son mountain range',
        'Take the 1-Way Summit Funicular Train to the top of Fansipan Peak (3,143m) above the sea of clouds',
        'Touch the iconic summit milestone and admire the monumental Grand Buddha statue on the sacred mountain',
        'In the afternoon, enjoy a Sapa City Tour including the iconic Gothic Stone Church and central cultural square',
        'Return to De Sapa Hotel for leisure and relaxation'
      ],
      sections: [
        {
          title: 'Fansipan Highlights Included:',
          items: [
            '2-Way Muong Hoa Funicular Mountain Train Ticket.',
            '2-Way Fansipan Legend Cable Car Ticket.',
            '1-Way Summit Funicular to the peak of Fansipan (3,143m).',
            'Sapa Stone Church & Central Square heritage tour.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Sapa',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 6,
      date: '30 Nov',
      title: 'Day 6 | 30 Nov Sapa to Hanoi Airport by Sleeper Bus → Flight to Da Nang',
      route: 'Sapa → Hanoi Noi Bai Airport (Sleeper Bus) ✈ Flight to Da Nang',
      durationNote: 'Transfer Day (Sleeper Bus + Driver)',
      intro: 'Descend from the highlands on a comfortable sleeper bus to Hanoi Airport, and fly to the coastal city of Da Nang for beachfront relaxation.',
      timeline: [
        'Breakfast at De Sapa Hotel and leisurely morning packing',
        'Transfer to Sapa bus station and board comfortable AC Sleeper Bus back to Hanoi Noi Bai Airport',
        'Board domestic flight to Da Nang (recommended flight after 17:30 PM - flight ticket not included)',
        'Upon arrival at Da Nang Airport, private chauffeur warmly welcomes you and transfers to Canvas Hotel Da Nang',
        'Check-in to your Classic King Room and spend a romantic evening walking along My Khe Beach'
      ],
      sections: [
        {
          title: 'Highland to Coast Transfer:',
          items: [
            'Comfortable AC Sleeper Bus ticket from Sapa to Hanoi Airport.',
            'Private Da Nang Airport pickup and hotel transfer.',
            'Overnight at 4-Star Canvas Hotel Da Nang.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 7,
      date: '01 Dec',
      title: 'Day 7 | 01 Dec Ba Na Hills Cable Car, Golden Bridge & Romantic French Village Overnight Stay',
      route: 'Da Nang → Ba Na Hills Mountain Resort',
      durationNote: 'Mountain Resort Stay (Driver)',
      intro: 'Journey up Ba Na Hills on a scenic cable car, walk hand-in-hand across the iconic Golden Bridge held by giant stone hands, and enjoy an enchanting overnight stay in the European French Village.',
      timeline: [
        'Breakfast at Canvas Hotel Da Nang and check-out',
        'Private driver transfer from Da Nang to Ba Na Hills station',
        'Take the world-renowned scenic cable car ride offering breathtaking waterfall and mountain views',
        'Walk across the world-famous Golden Bridge (Cau Vang) held by giant stone hands surrounded by clouds',
        'Stroll through the romantic cobblestone lanes and Gothic architecture of the French Village',
        'Enjoy exciting amusement rides, 4D/5D cinema, and games at Fantasy Park',
        'Check-in at Mercure Danang French Village Bana Hills (Standard Room) for a magical evening high above the clouds'
      ],
      sections: [
        {
          title: 'Ba Na Hills Inclusions:',
          items: [
            'Round-trip Ba Na Hills Cable Car Ticket & Fantasy Park amusement access.',
            'Golden Bridge (Cau Vang) giant hands walk.',
            'Overnight stay atop Ba Na Hills at Mercure French Village.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Ba Na Hills',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 8,
      date: '02 Dec',
      title: 'Day 8 | 02 Dec Ba Na Hills → Cam Thanh Coconut Basket Boat → Hoi An Lantern Town & Lantern Boat Ride',
      route: 'Ba Na Hills → Cam Thanh → Hoi An Ancient Town → Da Nang',
      durationNote: 'Full Day Tour (Driver + Guide)',
      intro: 'Descend Ba Na Hills and journey to Cam Thanh Coconut Forest for a thrilling basket boat ride, followed by a walking tour through lantern-lit Hoi An Ancient Town and a lantern boat ride on the Hoai River.',
      timeline: [
        'Breakfast at Mercure French Village Bana Hills and leisure morning photography',
        'Check-out, descend by cable car, and meet your private guide and chauffeur',
        'Head to Cam Thanh Coconut Forest for a fun bamboo basket boat ride with traditional spinning',
        'Arrive in UNESCO World Heritage Hoi An Ancient Town for a guided walking tour through historic lantern-lit streets, Japanese Covered Bridge, and ancient Chinese assembly halls',
        'Board a wooden boat for a romantic candle-lit lantern boat ride on the Hoai River, releasing floating paper lanterns for good fortune',
        'Evening transfer back to Da Nang; check in at Canvas Hotel and enjoy the rest of the evening at leisure'
      ],
      sections: [
        {
          title: 'Hoi An Highlights Included:',
          items: [
            'Cam Thanh Coconut Forest bamboo basket boat adventure.',
            'Hoi An Ancient Town UNESCO World Heritage walking tour ticket.',
            'Romantic Hoai River lantern boat ride with floating paper lanterns.'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-mesmerising.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 9,
      date: '03 Dec',
      title: 'Day 9 | 03 Dec Flight to Tropical Phu Quoc Island & Sunset Beachfront Relaxation',
      route: 'Da Nang Airport ✈ Flight to Phu Quoc Island',
      durationNote: 'Flight & Island Transfer (Driver)',
      intro: 'Fly to Vietnam’s premier tropical island, Phu Quoc, check-in to your beachfront resort, and unwind with white sands, swaying palms, and golden sunsets.',
      timeline: [
        'Breakfast at Canvas Hotel Da Nang and check-out',
        'Private driver transfer to Da Nang Airport for your flight to Phu Quoc Island (flight ticket not included)',
        'Warm airport greeting by your private driver upon landing in Phu Quoc',
        'Transfer to Tahiti Beach Hotel and check in to your Deluxe Partial Sea View Room',
        'Spend a romantic afternoon swimming in crystal-clear waters or enjoying tropical cocktails by the beach',
        'Evening at leisure to explore the vibrant Phu Quoc Night Market with fresh grilled seafood'
      ],
      sections: [
        {
          title: 'Tropical Island Gateway:',
          items: [
            'Private Da Nang Airport departure transfer & Phu Quoc Airport arrival transfer.',
            'Deluxe Partial Sea View Room at Tahiti Beach Hotel.',
            'Sunset beachfront relaxation & night market exploration.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Phu Quoc Island',
      image: '/images/vietnam-exotic.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 10,
      date: '04 Dec',
      title: 'Day 10 | 04 Dec VinWonders Theme Park & Grand World ("The Sleepless City") Phu Quoc',
      route: 'Phu Quoc Resort ↔ VinWonders & Grand World',
      durationNote: 'Full Day Theme Park Excursion (Driver)',
      intro: 'Enjoy an exhilarating day of world-class rides, giant waterpark slides, and Neptune Aquarium at VinWonders, followed by colorful evening strolls in Grand World.',
      timeline: [
        'Breakfast at Tahiti Beach Hotel',
        'Set out for a full day of excitement at VinWonders Phu Quoc, the island’s largest world-class theme park',
        'Explore 6 themed zones: Typhoon World waterpark, Adventure World rollercoasters, European Avenue, and Giant Turtle Sea Shell Aquarium',
        'In the afternoon/evening, continue to Grand World ("The Sleepless City"), the vibrant entertainment and cultural complex with European canals and colorful architecture',
        '(Note: Tinh Hoa Show, Venice boat trip, and Teddy Bear Museum are optional on own)',
        'Return to Tahiti Beach Hotel for a restful overnight stay'
      ],
      sections: [
        {
          title: 'Phu Quoc Theme Park Inclusions:',
          items: [
            'VinWonders Phu Quoc Full-Day All-Access Entry Ticket.',
            'Grand World European complex visit & entertainment.',
            'Private comfortable vehicle transfer with dedicated chauffeur.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Phu Quoc Island',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 11,
      date: '05 Dec',
      title: 'Day 11 | 05 Dec Vinpearl Safari Adventure & Airport Departure Flight',
      route: 'Phu Quoc Island → Vinpearl Safari → Airport Departure',
      durationNote: 'Safari & Airport Departure (Driver)',
      intro: 'Experience Vietnam’s premier semi-wildlife open safari park with over 150 species from around the world, before transferring to the airport for your flight home.',
      timeline: [
        'Breakfast at Tahiti Beach Hotel and check-out (luggage stored securely in vehicle)',
        'Embark on an adventure at Vinpearl Safari, Vietnam’s largest semi-wildlife conservation park',
        'Board a specialized safari tram through open habitats where lions, giraffes, rhinos, zebras, and tigers roam freely',
        'Watch the live animal conservation presentation and take memorable photos with exotic birds and animals',
        'Afternoon transfer to Phu Quoc / Hanoi Noi Bai Airport for your flight back home (recommended flight after 17:30 PM)',
        'Board your flight home carrying unforgettable honeymoon memories of Vietnam!'
      ],
      sections: [
        {
          title: 'Safari & Departure Inclusions:',
          items: [
            'Vinpearl Safari Open Conservation Park Entry & Tram Tour Ticket.',
            'Private chauffeur transfer from safari to airport.'
          ],
          type: 'normal'
        }
      ],
      stayLocation: 'Departure',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast (B)'
    }
  ],
  inclusions: [
    'Transfer on private comfortable 07-seater AC car/van throughout the tour',
    'Transfer from Ha Noi to Sapa by overnight AC sleeper train',
    'Transfer from Sapa to Ha Noi Airport by comfortable AC sleeper bus',
    'Daily breakfast at the hotel (except Day 1)',
    '2D1N Ha Long Bay 5-Star Luxury Overnight Cruise (Aurora Cruise - Executive Cabin) with full board meals (Lunch, Gourmet Dinner, Brunch)',
    'Ha Noi City Tour (Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple)',
    '30-Minute Traditional Cyclo Tour in Hanoi Old Quarter',
    'Ninh Binh Full Day SIC Tour (Hoa Lu Ancient Citadel, Tam Coc 1.5-Hr Boat Ride, Mua Cave Dragon Peak & Buffet Lunch)',
    'Rong May Sapa Glass Bridge Experience',
    'Swing Sapa with Rainbow Slide',
    'Ban Mong Alpine Coaster',
    'Fansipan Legend Peak including 2-Way Muong Hoa Train, 2-Way Cable Car & 1-Way Summit Funicular to the top of Fansipan (3,143m)',
    'Sapa City Tour (Gothic Stone Church & Central Square)',
    'Ba Na Hills Cable Car Ticket & Fantasy Park Admission',
    'Overnight stay atop Ba Na Hills at Mercure Danang French Village',
    'Cam Thanh Coconut Forest traditional bamboo basket boat ride',
    'Hoi An Ancient Town UNESCO World Heritage guided walking tour',
    'Romantic Hoai River candle-lit lantern boat ride',
    'VinWonders Phu Quoc Full-Day Theme Park Ticket',
    'Vinpearl Safari Phu Quoc Semi-Wildlife Park Ticket',
    'Professional English-speaking tour guides as mentioned in the itinerary',
    'Complimentary drinking water on tour (2 bottles/pax/day)',
    'All government taxes & service charges'
  ],
  exclusions: [
    'All Flight tickets (International flights & Domestic flights: Hanoi → Da Nang, Da Nang → Phu Quoc) and meals NOT mentioned in the itinerary',
    'Compulsory tipping for driver and guide: 5 USD / 1 PAX / 1 DAY WITH TOUR GUIDE',
    'Lunches and Dinners (except where mentioned on cruise and Ninh Binh tour)',
    'Dinner with transfer',
    'Vietnam E-Visa fees',
    'Personal expenses, laundry, telephone calls, mini-bar, alcoholic drinks',
    'Optional shows & attractions (Tinh Hoa Show, Venice boat trip, Teddy Bear Museum in Grand World)',
    'Any other items or services not mentioned in the inclusions'
  ],
  thingsToCarry: [
    'Passports with at least 6 months validity & printed Vietnam E-Visas',
    'Light Summer Clothes for Phu Quoc, Da Nang & Hoi An',
    'Warm Jacket / Fleece Layer for Sapa & Fansipan Peak (3,143m)',
    'Swimwear & Beach Towel for Ha Long Bay Cruise & Phu Quoc',
    'Comfortable Walking Shoes / Sneakers for trekking and temples',
    'Sunscreen (SPF 50+), Sunglasses & Sun Hat',
    'Personal First Aid & Travel Medicines',
    'Power Bank, Universal Travel Adapter & Phone Chargers',
    'Vietnam Dong (VND) / USD & Forex Cards'
  ]
};

export const vietnamNaushadManualItinerary: ManualItinerary = {
  id: 'vietnam-naushad',
  slug: 'mr-naushad-chaudhary-x4-vietnam-trip',
  title: '7 Nights / 8 Days Vietnam Tour Itinerary',
  subtitle: 'VIETNAM TOUR ITINERARY',
  duration: '7 Nights / 8 Days | 14th Dec to 21st Dec 2026',
  numNights: 7,
  numDays: 8,
  dates: '14th Dec to 21st Dec 2026',
  route: 'Da Nang → Hoi An → Ba Na Hills → Phu Quoc Island',
  routeSummary: '2N Hoi An | 1N Ba Na Hills | 4N Phu Quoc',
  destination: 'Vietnam',
  travelStyle: 'Family Vacation',
  tripType: 'Customised Private Tour (2 Adults + 2 Kids)',
  leadName: 'Mr Naushad Chaudhary',
  adults: 2,
  kids: 2,
  kidsDetails: '1 Child (5 Yrs) + 1 Child (2.5 Yrs Free)',
  perAdultPrice: 248600,
  perKidPrice: 37200,
  childPricingNote: '1 Child (5 Yrs): ₹37,200 (Extra bed mandatory at La Festa Phu Quoc; shares bed at other hotels) • 1 Child (2.5 Yrs): Free of charge',
  baseAmount: 534400,
  gstPercentage: 5,
  gstAmount: 26720,
  tcsPercentage: 2,
  tcsAmount: 10688,
  finalQuotationAmount: 571808,
  vehicleType: 'Private 07 Seater Car with Dedicated Driver',
  mealPlan: 'Daily Breakfast at Hotels (except Day 1)',
  heroImage: '/images/vietnam.png',
  galleryImages: [
    '/images/vietnam.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-mesmerising.png',
    '/images/vietnam-exotic.png',
    '/images/vietnam-dreamy.png'
  ],
  moments: [
    'Cam Thanh Coconut Forest Basket Boat Ride',
    'UNESCO Hoi An Ancient Town Walking Tour',
    'Traditional Lantern Making Workshop & Souvenir',
    'Romantic Hoai River Lantern Boat Ride',
    'Ba Na Hills Scenic Cable Car & Golden Bridge',
    'French Village & Fantasy Park Exploration',
    'Hon Thom World’s Longest Over-Sea Cable Car',
    'Aquatopia Water Park & Sunset Town Kiss Bridge',
    'Kiss of the Sea Multimedia Show & Fireworks',
    'Full Day VinWonders Theme Park & Waterpark',
    'Vinpearl Semi-Wildlife Safari Vehicle Tour',
    'Venice Gondola Boat Ride at Grand World'
  ],
  accommodations: [
    { city: 'Hoi An', nights: 2, hotelName: 'Four Seasons Resort The Nam Hai, Hoi An', roomCategory: 'Family Villa (Corner of the top of the U)' },
    { city: 'Ba Na Hills', nights: 1, hotelName: 'Mercure Danang French Village Bana Hills', roomCategory: 'Deluxe Room' },
    { city: 'Phu Quoc', nights: 4, hotelName: 'La Festa Phu Quoc / WYNDHAM GRAND PHU QUOC', roomCategory: 'Deluxe Room with Extra Bed / Superior Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '14 Dec',
      title: 'Da Nang Arrival → Hoi An Transfer',
      route: 'Da Nang Airport → Hoi An',
      durationNote: 'Driver',
      intro: 'Upon arrival at Da Nang Airport, meet your private driver and transfer to your hotel in Hoi An.',
      timeline: [
        '**Da Nang Airport Arrival**: Upon arrival at Da Nang Airport, meet your private driver.',
        '**Hotel Transfer & Check-in**: Transfer to Four Seasons Resort The Nam Hai, Hoi An and check in at the hotel (early check-in is not included).',
        '**Evening at Leisure**: Free at leisure to relax and enjoy the coastal resort.'
      ],
      stayLocation: 'Hoi An',
      image: '/images/vietnam.png',
      meals: 'On own / In-flight'
    },
    {
      day: 2,
      date: '15 Dec',
      title: 'Coconut Forest Basket Boat, Hoi An Walking Tour, Lantern Workshop & Hoai River Boat Ride',
      route: 'Hoi An & Cam Thanh',
      durationNote: 'Driver + Guide',
      intro: 'Begin the day with a basket boat ride in Coconut Forest before exploring Hoi An Ancient Town with a lantern making workshop and river boat ride.',
      timeline: [
        '**Coconut Forest Basket Boat**: After breakfast, visit Cam Thanh Coconut Forest to take a traditional basket boat ride.',
        '**Hoi An Ancient Town Walking Tour**: Head to Hoi An Ancient Town for a guided walking tour through lantern-lit historic streets.',
        '**Lantern Making Workshop**: Join a Lantern Making Workshop where you can create your own traditional lantern as a meaningful souvenir.',
        '**Hoai River Lantern Boat Ride**: Have a lantern boat ride on the Hoai River, releasing floating lanterns for good luck.',
        '**Evening at Leisure**: In the evening, return and enjoy the rest of the day at leisure.'
      ],
      stayLocation: 'Hoi An',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 3,
      date: '16 Dec',
      title: 'Ba Na Hills Cable Car, Golden Bridge, French Village & Fantasy Park',
      route: 'Hoi An → Ba Na Hills',
      durationNote: 'Driver',
      intro: 'Depart for Ba Na Hills, take the scenic cable car to the French Village, visit the Golden Bridge, and enjoy the rides at Fantasy Park.',
      timeline: [
        '**Transfer to Ba Na Hills**: Following breakfast, depart for Ba Na Hills with your driver.',
        '**Scenic Cable Car & Golden Bridge**: Enjoy a scenic cable car ascent to the summit and walk across the iconic Golden Bridge.',
        '**French Village & Fantasy Park**: Explore the charming French Village and experience the fun attractions and rides at Fantasy Park.',
        '**Check-in & Overnight**: Check-in at Mercure Danang French Village Bana Hills for an overnight stay atop the mountain.'
      ],
      stayLocation: 'Ba Na Hills',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 4,
      date: '17 Dec',
      title: 'Ba Na Hills Leisure → Flight to Phu Quoc Island',
      route: 'Ba Na Hills → Da Nang Airport ✈ Phu Quoc',
      durationNote: 'Driver',
      intro: 'Enjoy leisure time atop Ba Na Hills before descending by cable car and transferring to the airport for your flight to Phu Quoc.',
      timeline: [
        '**Morning Leisure in Ba Na Hills**: After breakfast, enjoy leisure time exploring the mountaintop.',
        '**Cable Car Descent & Airport Transfer**: Check out at the hotel, go down by cable car, meet your driver, and transfer to Da Nang Airport for your flight to Phu Quoc (recommended flight after noon).',
        '**Phu Quoc Arrival & Check-in**: Upon arrival in Phu Quoc, meet your driver and head to the hotel for check-in (early check-in is not included).'
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 5,
      date: '18 Dec',
      title: 'Hon Thom Over-Sea Cable Car, Aquatopia Water Park, Kiss Bridge & Kiss of the Sea Show',
      route: 'Phu Quoc (Hon Thom Island & Sunset Town)',
      durationNote: 'Tickets Included (Walking distance in Sunset Town)',
      intro: 'Ride the world’s longest over-sea cable car to Hon Thom Island, enjoy Aquatopia Water Park, walk Kiss Bridge, and watch the Kiss of the Sea show.',
      timeline: [
        '**Hon Thom Cable Car & Aquatopia Water Park**: After breakfast, enjoy a ride on the spectacular Hon Thom Cable Car (the longest over-sea cable car in the world) and have fun at Aquatopia Water Park with exciting water slides and family attractions.',
        '**Kiss Bridge & Sunset Town**: Continue to the striking Kiss Bridge and Sunset Town, an architectural icon offering sweeping sea views and photo opportunities.',
        '**Kiss of the Sea Show**: As evening falls, witness the breathtaking Kiss of the Sea show (including Light, Sound, Lasers & Fireworks), a spectacular blend illuminating the night sky.',
        '**Return to Hotel**: Return to the hotel after the show.'
      ],
      optionalNote: 'NOTE: Driver and guide transfers are not required on Day 5 as La Festa Hotel is located in Sunset Town near the cable station.',
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 6,
      date: '19 Dec',
      title: 'Full Day Adventure at VinWonders Phu Quoc Theme Park',
      route: 'Phu Quoc ↔ VinWonders',
      durationNote: 'Driver',
      intro: 'Set off for an unforgettable day at VinWonders Phu Quoc, Vietnam’s premier theme park with multiple themed zones, water park, and live shows.',
      timeline: [
        '**Departure to VinWonders**: After breakfast, set off with your driver for an unforgettable day at VinWonders Phu Quoc.',
        '**Themed Zones & Rides**: Dive into thrilling rides, rollercoasters, and enchanting settings that blend fairy-tale charm with modern attractions.',
        '**Lively Water Park & Live Shows**: Enjoy the lively water park slides, splash zones, and spectacular live performances.',
        '**Return to Hotel**: Return to the hotel after a full day of excitement.'
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 7,
      date: '20 Dec',
      title: 'Vinpearl Open Safari Adventure & Grand World Venice Gondola Ride',
      route: 'Phu Quoc ↔ Vinpearl Safari & Grand World',
      durationNote: 'Driver',
      intro: 'Embark on an open safari adventure at Vinpearl Safari, explore Grand World, and take a relaxing Venetian gondola boat ride.',
      timeline: [
        '**Vinpearl Safari Tour**: After breakfast, embark on a full-day adventure at Vinpearl Safari, the largest semi-wildlife conservation park in Vietnam. Board a specialized safari vehicle and journey through open habitats where over 150 species roam freely.',
        '**Grand World Cultural Complex**: Free time to explore Grand World, the vibrant entertainment and cultural complex of Phu Quoc, at your own pace.',
        '**Venice Gondola Canal Boat Ride**: Enjoy a relaxing gondola ride along the Grand World Venice canals.',
        '**Return to Hotel**: Return to the hotel after the tour.'
      ],
      optionalNote: 'NOTE: Tinh Hoa Vietnam Cultural Show and Teddy Bear Museum at Grand World are optional.',
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-exotic.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 8,
      date: '21 Dec',
      title: 'Departure Transfer to Phu Quoc Airport',
      route: 'Phu Quoc Hotel → Phu Quoc International Airport',
      durationNote: 'Driver',
      intro: 'After breakfast and check-out, transfer to Phu Quoc International Airport for your departure flight.',
      timeline: [
        '**Breakfast & Hotel Check-out**: Enjoy breakfast at the hotel and complete check-out (late check-out is not included).',
        '**Airport Departure Transfer**: Meet your driver and transfer to Phu Quoc International Airport for your departure flight.'
      ],
      stayLocation: 'Departure',
      signOff: 'Until your next family adventure — Wanderphilia style.',
      image: '/images/vietnam.png',
      meals: 'Breakfast (B)'
    }
  ],
  inclusions: [
    'Transfer on a 07 seater car',
    'Daily breakfast at the hotel (except day 1)',
    'Coconut Forest to take a basket boat ride',
    'Hoi An Ancient Town',
    'Lantern Making Workshop',
    'Lantern boat ride on Hoai River.',
    'Ba Na Hills (no lunch)',
    'Hon Thom Cable Car (2 ways)',
    'Kiss Bridge and Sunset Town',
    'Kiss of the Sea (including Light, Sound & Fireworks)',
    'Venice boat ride',
    'Vin Wonders Phu Quoc',
    'Vinpearl Safari',
    'English speaking as mentioned on day 2',
    'Water on tour ( 2bottle/pax/day)',
    'Government tax & service charge.'
  ],
  exclusions: [
    'All Flight tickets, meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD/1 PAX/ 1 DAY WITH TOUR GUIDE',
    'Lunch',
    'Dinner with transfer',
    'E VISA',
    '5% GST and 2% TCS',
    'Other items not mentioned'
  ],
  thingsToCarry: [
    'Passports (min. 6 months validity from travel date) & Printed Vietnam E-Visas',
    'Light cotton clothing for Phu Quoc, Da Nang & Hoi An',
    'Light jacket / cardigan for evening atop Ba Na Hills',
    'Swimwear, sunscreen (SPF 50+), sunglasses & sun hats for beach and water parks',
    'Comfortable walking shoes / sneakers for sightseeing & walking tours',
    'Universal power adapter, phone chargers & power bank',
    'Personal first aid kit & family/child travel medicines',
    'Vietnam Dong (VND) / USD & international forex cards'
  ]
};

export const vietnamNaushadUpdatedManualItinerary: ManualItinerary = {
  id: 'vietnam-naushad-updated',
  slug: 'mr-naushad-chaudhary-vietnam-updated',
  title: '7 Nights / 8 Days Vietnam Tour Itinerary',
  subtitle: 'VIETNAM TOUR ITINERARY',
  duration: '7 Nights / 8 Days | 22nd Dec to 29th Dec 2026',
  numNights: 7,
  numDays: 8,
  dates: '22nd Dec to 29th Dec 2026',
  route: 'Da Nang → Hoi An → Ba Na Hills → Phu Quoc Island',
  routeSummary: '2N Hoi An | 1N Ba Na Hills | 2N South Phu Quoc | 2N North Phu Quoc',
  destination: 'Vietnam',
  travelStyle: 'Family Vacation',
  tripType: 'Customised Private Tour (2 Adults + 2 Kids)',
  leadName: 'Mr Naushad Chaudhary',
  adults: 2,
  kids: 2,
  kidsDetails: '1 Child (5 Yrs with Extra Bed) + 1 Child (2.5 Yrs Free)',
  perAdultPrice: 212400,
  perKidPrice: 35200,
  childPricingNote: '1 Child (5 Yrs with Extra Bed): ₹35,200 + 5% GST (₹1,760) + 2% TCS (₹704) = ₹37,664/- • 1 Child (2.5 Yrs): Complimentary / Free of charge',
  baseAmount: 460000,
  gstPercentage: 5,
  gstAmount: 23000,
  tcsPercentage: 2,
  tcsAmount: 9200,
  finalQuotationAmount: 492200,
  vehicleType: 'Private 07 Seater Car with Dedicated Driver',
  mealPlan: 'Daily Breakfast at Hotels (except Day 1)',
  heroImage: '/images/vietnam.png',
  galleryImages: [
    '/images/vietnam.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-mesmerising.png',
    '/images/vietnam-exotic.png',
    '/images/vietnam-dreamy.png'
  ],
  moments: [
    'Cam Thanh Coconut Forest Basket Boat Ride',
    'UNESCO Hoi An Ancient Town Walking Tour',
    'Traditional Lantern Making Workshop & Souvenir',
    'Romantic Hoai River Lantern Boat Ride',
    'Ba Na Hills Scenic Cable Car & Golden Bridge',
    'French Village & Fantasy Park Exploration',
    'Hon Thom World’s Longest Over-Sea Cable Car',
    'Aquatopia Water Park & Sunset Town Kiss Bridge',
    'Kiss of the Sea Multimedia Show & Fireworks',
    'Full Day VinWonders Theme Park & Waterpark',
    'Vinpearl Semi-Wildlife Safari Vehicle Tour',
    'Venice Gondola Boat Ride at Grand World'
  ],
  accommodations: [
    { city: 'Hoi An', nights: 2, hotelName: 'New World Hoiana Beach Resort', roomCategory: 'Superior Ocean View with King Bed' },
    { city: 'Ba Na Hills', nights: 1, hotelName: 'Mercure Danang French Village Bana Hills', roomCategory: 'Duplex Suite with 1 King Bed' },
    { city: 'South Phu Quoc', nights: 2, hotelName: 'La Fiesta Phu Quoc', roomCategory: 'Suite 1 King Bed' },
    { city: 'North Phu Quoc', nights: 2, hotelName: 'SOL By Melia Phu Quoc', roomCategory: 'Standard Ocean View' }
  ],
  flightQuotations: [
    {
      optionId: 'flight-option-1',
      optionTitle: 'Flight Quotation Option 1 (VietJet & Vietnam Airlines via Hanoi)',
      totalPrice: 301511,
      paxDetails: '2 Adults, 2 Children (Total Inclusive of All Taxes & Checked Baggage)',
      note: 'Airline ticket pricing is dynamic. Fares are valid as of now and subject to real-time seat availability at the time of final ticket issuance.',
      sectors: [
        {
          fromCity: 'BOM (Mumbai)',
          toCity: 'DAD (Da Nang)',
          via: 'HAN (Hanoi)',
          airline: 'VietJet Air',
          flightNumber: 'VJ - 910, VJ - 527',
          departureDate: 'Tue, 22 Dec 2026',
          departureTime: '00:40',
          arrivalDate: 'Tue, 22 Dec 2026',
          arrivalTime: '11:05',
          duration: '8 h 55 m',
          stops: '1 stop (via HAN)',
          baggage: 'Cabin 7 Kgs | Check-in 20 Kgs per pax',
          paxDetails: 'Total for 2 Adults + 2 Children',
          refundPolicy: 'Non-Refundable'
        },
        {
          fromCity: 'DAD (Da Nang)',
          toCity: 'PQC (Phu Quoc)',
          airline: 'VietJet Air',
          flightNumber: 'VJ - 715',
          departureDate: 'Fri, 25 Dec 2026',
          departureTime: '12:40',
          arrivalDate: 'Fri, 25 Dec 2026',
          arrivalTime: '14:25',
          duration: '1 h 45 m',
          stops: 'Non Stop',
          baggage: 'Cabin 7 Kgs | Check-in 20 Kgs per pax',
          paxDetails: 'Total for 2 Adults + 2 Children',
          refundPolicy: 'Non-Refundable'
        },
        {
          fromCity: 'PQC (Phu Quoc)',
          toCity: 'BOM (Mumbai)',
          via: 'HAN (Hanoi)',
          airline: 'Vietnam Airlines',
          flightNumber: 'VN - 1236, VN - 973',
          departureDate: 'Tue, 29 Dec 2026',
          departureTime: '09:50',
          arrivalDate: 'Tue, 29 Dec 2026',
          arrivalTime: '21:20',
          duration: '13 h 0 m',
          stops: '1 stop (via HAN)',
          baggage: 'Cabin 7 Kgs | Check-in 1 Pc (23 Kgs) per pax',
          paxDetails: 'Total for 2 Adults + 2 Children',
          refundPolicy: 'Non-Refundable'
        }
      ]
    },
    {
      optionId: 'flight-option-2',
      optionTitle: 'Flight Quotation Option 2 (Thai VietJet & Sun PhuQuoc via Bangkok)',
      totalPrice: 278005,
      paxDetails: '2 Adults, 2 Children (Total Inclusive of All Taxes & Baggage)',
      note: 'Airline ticket pricing is dynamic. Fares are valid as of now and subject to real-time seat availability at the time of final ticket issuance.',
      sectors: [
        {
          fromCity: 'BOM (Mumbai)',
          toCity: 'DAD (Da Nang)',
          via: 'BKK (Bangkok)',
          airline: 'Thai VietJet Air',
          flightNumber: 'VZ - 761, VZ - 960',
          departureDate: 'Tue, 22 Dec 2026',
          departureTime: '00:45',
          arrivalDate: 'Tue, 22 Dec 2026',
          arrivalTime: '12:30',
          duration: '10 h 15 m',
          stops: '1 stop (via BKK)',
          baggage: 'Adults: Cabin 7kg + Check-in 20kg | Child: 0kg',
          paxDetails: '2 Adults + 2 Children',
          refundPolicy: 'Non-Refundable'
        },
        {
          fromCity: 'DAD (Da Nang)',
          toCity: 'PQC (Phu Quoc)',
          airline: 'Sun PhuQuoc Airways',
          flightNumber: '9G - 2963',
          departureDate: 'Fri, 25 Dec 2026',
          departureTime: '08:45',
          arrivalDate: 'Fri, 25 Dec 2026',
          arrivalTime: '10:30',
          duration: '1 h 45 m',
          stops: 'Non Stop',
          baggage: 'Cabin 7 Kgs | Check-in 1 Pc (20 Kgs) per pax',
          paxDetails: '2 Adults + 2 Children',
          refundPolicy: 'Cancellation Fee Applies'
        },
        {
          fromCity: 'PQC (Phu Quoc)',
          toCity: 'BOM (Mumbai)',
          via: 'BKK (Bangkok)',
          airline: 'Thai VietJet Air',
          flightNumber: 'VZ - 983, VZ - 760',
          departureDate: 'Tue, 29 Dec 2026',
          departureTime: '16:50',
          arrivalDate: 'Tue, 29 Dec 2026',
          arrivalTime: '23:50',
          duration: '8 h 30 m',
          stops: '1 stop (via BKK)',
          baggage: 'Check-in: 20 Kgs per pax | Cabin: 0 Kg',
          paxDetails: '2 Adults + 2 Children',
          refundPolicy: 'Non-Refundable'
        }
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: '22 Dec',
      title: 'Da Nang Arrival → Hoi An Transfer',
      route: 'Da Nang Airport → Hoi An',
      durationNote: 'Driver',
      intro: 'Upon arrival at Da Nang Airport, meet your private driver and transfer to your luxury coastal resort in Hoi An.',
      timeline: [
        '**Da Nang Airport Arrival**: Upon arrival at Da Nang Airport, meet your private driver.',
        '**Hotel Transfer & Check-in**: Transfer to New World Hoiana Beach Resort, Hoi An and check in at the hotel (Superior Ocean View with King Bed) (early check-in is not included).',
        '**Evening at Leisure**: Free at leisure to relax and enjoy the beachfront resort.'
      ],
      stayLocation: 'Hoi An',
      image: '/images/vietnam.png',
      meals: 'On own / In-flight'
    },
    {
      day: 2,
      date: '23 Dec',
      title: 'Coconut Forest Basket Boat, Hoi An Walking Tour, Lantern Workshop & Hoai River Boat Ride',
      route: 'Hoi An & Cam Thanh',
      durationNote: 'Driver + Guide',
      intro: 'Begin the day with a basket boat ride in Coconut Forest before exploring Hoi An Ancient Town with a lantern making workshop and river boat ride.',
      timeline: [
        '**Coconut Forest Basket Boat**: After breakfast, visit Cam Thanh Coconut Forest to take a traditional basket boat ride.',
        '**Hoi An Ancient Town Walking Tour**: Head to Hoi An Ancient Town for a guided walking tour through lantern-lit historic streets.',
        '**Lantern Making Workshop**: Join a Lantern Making Workshop where you can create your own traditional lantern as a meaningful souvenir.',
        '**Hoai River Lantern Boat Ride**: Have a lantern boat ride on the Hoai River, releasing floating lanterns for good luck.',
        '**Evening at Leisure**: In the evening, return and enjoy the rest of the day at leisure.'
      ],
      stayLocation: 'Hoi An',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 3,
      date: '24 Dec',
      title: 'Ba Na Hills Cable Car, Golden Bridge, French Village & Fantasy Park',
      route: 'Hoi An → Ba Na Hills',
      durationNote: 'Driver',
      intro: 'Depart for Ba Na Hills, take the scenic cable car to the French Village, visit the Golden Bridge, and enjoy the rides at Fantasy Park.',
      timeline: [
        '**Transfer to Ba Na Hills**: Following breakfast, depart for Ba Na Hills with your driver.',
        '**Scenic Cable Car & Golden Bridge**: Enjoy a scenic cable car ascent to the summit and walk across the iconic Golden Bridge.',
        '**French Village & Fantasy Park**: Explore the charming French Village and experience the fun attractions and rides at Fantasy Park.',
        '**Check-in & Overnight**: Check-in at Mercure Danang French Village Bana Hills for an overnight stay atop the mountain (Duplex Suite with 1 King Bed).'
      ],
      stayLocation: 'Ba Na Hills',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 4,
      date: '25 Dec',
      title: 'Ba Na Hills Leisure → Flight to Phu Quoc Island',
      route: 'Ba Na Hills → Da Nang Airport ✈ Phu Quoc',
      durationNote: 'Driver',
      intro: 'Enjoy leisure time atop Ba Na Hills before descending by cable car and transferring to the airport for your flight to Phu Quoc.',
      timeline: [
        '**Morning Leisure in Ba Na Hills**: After breakfast, enjoy leisure time exploring the mountaintop.',
        '**Cable Car Descent & Airport Transfer**: Check out at the hotel, go down by cable car, meet your driver, and transfer to Da Nang Airport for your flight to Phu Quoc (recommended flight after noon).',
        '**Phu Quoc Arrival & Check-in**: Upon arrival in Phu Quoc, meet your driver and transfer to La Fiesta Phu Quoc for check-in (Suite 1 King Bed) (early check-in is not included).'
      ],
      stayLocation: 'South Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 5,
      date: '26 Dec',
      title: 'Hon Thom Over-Sea Cable Car, Aquatopia Water Park, Kiss Bridge & Kiss of the Sea Show',
      route: 'Phu Quoc (Hon Thom Island & Sunset Town)',
      durationNote: 'Tickets Included (Walking distance in Sunset Town)',
      intro: 'Ride the world’s longest over-sea cable car to Hon Thom Island, enjoy Aquatopia Water Park, walk Kiss Bridge, and watch the Kiss of the Sea show.',
      timeline: [
        '**Hon Thom Cable Car & Aquatopia Water Park**: After breakfast, enjoy a ride on the spectacular Hon Thom Cable Car (the longest over-sea cable car in the world) and have fun at Aquatopia Water Park with exciting water slides and family attractions.',
        '**Kiss Bridge & Sunset Town**: Continue to the striking Kiss Bridge and Sunset Town, an architectural icon offering sweeping sea views and photo opportunities.',
        '**Kiss of the Sea Show**: As evening falls, witness the breathtaking Kiss of the Sea show (including Light, Sound, Lasers & Fireworks), a spectacular blend illuminating the night sky.',
        '**Return to Hotel**: Return to the hotel after the show.'
      ],
      optionalNote: 'NOTE: Driver and guide transfers are not required on Day 5 as La Fiesta Hotel is located in Sunset Town near the cable station.',
      stayLocation: 'South Phu Quoc',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 6,
      date: '27 Dec',
      title: 'Transfer to North Phu Quoc & Full Day Adventure at VinWonders Theme Park',
      route: 'South Phu Quoc → North Phu Quoc ↔ VinWonders',
      durationNote: 'Driver',
      intro: 'Transfer to North Phu Quoc and set off for an unforgettable day at VinWonders Phu Quoc theme park and waterpark.',
      timeline: [
        '**Transfer to North Phu Quoc & Check-in**: After breakfast, transfer to SOL By Melia Phu Quoc (Standard Ocean View) for check-in before heading out for a full day of fun.',
        '**Themed Zones & Rides**: Dive into thrilling rides, rollercoasters, and enchanting settings that blend fairy-tale charm with modern attractions at VinWonders Phu Quoc.',
        '**Lively Water Park & Live Shows**: Enjoy the lively water park slides, splash zones, and spectacular live performances.',
        '**Return to Hotel**: Return to SOL By Melia Phu Quoc after a full day of excitement.'
      ],
      stayLocation: 'North Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 7,
      date: '28 Dec',
      title: 'Vinpearl Open Safari Adventure & Grand World Venice Gondola Ride',
      route: 'North Phu Quoc ↔ Vinpearl Safari & Grand World',
      durationNote: 'Driver',
      intro: 'Embark on an open safari adventure at Vinpearl Safari, explore Grand World, and take a relaxing Venetian gondola boat ride.',
      timeline: [
        '**Vinpearl Safari Tour**: After breakfast, embark on an adventure at Vinpearl Safari, the largest semi-wildlife conservation park in Vietnam. Board a specialized safari vehicle and journey through open habitats where over 150 species roam freely.',
        '**Grand World Cultural Complex**: Free time to explore Grand World, the vibrant entertainment and cultural complex of Phu Quoc, at your own pace.',
        '**Venice Gondola Canal Boat Ride**: Enjoy a relaxing gondola ride along the Grand World Venice canals.',
        '**Return to Hotel**: Return to SOL By Melia Phu Quoc after the tour.'
      ],
      optionalNote: 'NOTE: Tinh Hoa Vietnam Cultural Show and Teddy Bear Museum at Grand World are optional.',
      stayLocation: 'North Phu Quoc',
      image: '/images/vietnam-exotic.png',
      meals: 'Breakfast (B)'
    },
    {
      day: 8,
      date: '29 Dec',
      title: 'Departure Transfer to Phu Quoc Airport',
      route: 'SOL By Melia Phu Quoc → Phu Quoc International Airport',
      durationNote: 'Driver',
      intro: 'After breakfast and check-out, transfer to Phu Quoc International Airport for your departure flight.',
      timeline: [
        '**Breakfast & Hotel Check-out**: Enjoy breakfast at SOL By Melia Phu Quoc and complete check-out (late check-out is not included).',
        '**Airport Departure Transfer**: Meet your driver and transfer to Phu Quoc International Airport for your departure flight.'
      ],
      stayLocation: 'Departure',
      signOff: 'Until your next family adventure — Wanderphilia style.',
      image: '/images/vietnam.png',
      meals: 'Breakfast (B)'
    }
  ],
  inclusions: [
    'Transfer on a 07 seater car',
    'Daily breakfast at the hotel (except day 1)',
    'Coconut Forest to take a basket boat ride',
    'Hoi An Ancient Town',
    'Lantern Making Workshop',
    'Lantern boat ride on Hoai River.',
    'Ba Na Hills (no lunch)',
    'Hon Thom Cable Car (2 ways)',
    'Kiss Bridge and Sunset Town',
    'Kiss of the Sea (including Light, Sound & Fireworks)',
    'Venice boat ride',
    'Vin Wonders Phu Quoc',
    'Vinpearl Safari',
    'English speaking as mentioned on day 2',
    'Water on tour ( 2bottle/pax/day)',
    'Government tax & service charge.'
  ],
  exclusions: [
    'All Flight tickets, meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD/1 PAX/ 1 DAY WITH TOUR GUIDE',
    'Lunch',
    'Dinner with transfer',
    'E VISA',
    '5% GST and 2% TCS',
    'Other items not mentioned'
  ],
  thingsToCarry: [
    'Passports (min. 6 months validity from travel date) & Printed Vietnam E-Visas',
    'Light cotton clothing for Phu Quoc, Da Nang & Hoi An',
    'Light jacket / cardigan for evening atop Ba Na Hills',
    'Swimwear, sunscreen (SPF 50+), sunglasses & sun hats for beach and water parks',
    'Comfortable walking shoes / sneakers for sightseeing & walking tours',
    'Universal power adapter, phone chargers & power bank',
    'Personal first aid kit & family/child travel medicines',
    'Vietnam Dong (VND) / USD & international forex cards'
  ]
};

export const rajasthanRoyalEscapeManualItinerary: ManualItinerary = {
  id: 'rajasthan-royal-experience',
  slug: 'rajasthan-royal-experience',
  title: 'Royal Rajasthan Experience – 9 Nights / 10 Days',
  subtitle: 'Wanderphilia Exclusive | Family Trip',
  duration: '9 Nights / 10 Days | 30 October – 8 November 2026',
  numNights: 9,
  numDays: 10,
  dates: '30 October – 8 November 2026',
  route: 'Jaipur 2 Nights → Jaisalmer 1 Night → Jodhpur 2 Nights → Jawai 1 Night → Mount Abu 1 Night → Udaipur 2 Nights',
  routeSummary: '2N Jaipur | 1N Jaisalmer | 2N Jodhpur | 1N Jawai | 1N Mount Abu | 2N Udaipur',
  destination: 'Rajasthan',
  travelStyle: 'Family Trip',
  tripType: 'Customised Trip',
  leadName: 'Valued Traveler',
  vehicleType: 'Private AC Vehicle with Dedicated Tour Chauffeur',
  mealPlan: 'Breakfast & Dinner (MAP Plan) (Breakfast except Day 1 & Dinner on last day)',
  heroImage: '/images/Rajasthan/rajasthan1.jpeg',
  galleryImages: [
    '/images/Rajasthan/rajasthan1.jpeg',
    '/images/Rajasthan/rajasthan2.jpeg',
    '/images/Rajasthan/rajasthan3.jpeg',
    '/images/Rajasthan/rajasthan4.jpeg',
    '/images/Rajasthan/rajasthan5.jpg',
    '/images/Rajasthan/rajasthan6.jpg'
  ],
  accommodations: [
    { city: 'Jaipur', nights: 2, hotelName: 'Hotel Kalyan', roomCategory: 'Deluxe Room' },
    { city: 'Jaisalmer', nights: 1, hotelName: 'Lakhmana Dessert Camp', roomCategory: 'Luxury Swiss Desert Tent' },
    { city: 'Jodhpur', nights: 2, hotelName: 'Krishna Prakash Heritage Haveli', roomCategory: 'Heritage Deluxe Room' },
    { city: 'Jawai', nights: 1, hotelName: 'Thar Resort', roomCategory: 'Deluxe Safari Resort' },
    { city: 'Mount Abu', nights: 1, hotelName: 'Hotel Rock Regency', roomCategory: 'Deluxe Room' },
    { city: 'Udaipur', nights: 2, hotelName: 'Mewar haveli', roomCategory: 'Heritage Lake View Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '30 Oct',
      title: 'DAY 1 | Friday, 30th October – Arrival in Jaipur | Kisan Bagh & Nahargarh Sunset Dining',
      route: 'Jaipur Arrival',
      intro: 'Arrive in Jaipur and meet your private driver. Proceed towards the city and begin your Rajasthan journey.\n\nVisit Kisan Bagh, a beautifully landscaped destination showcasing Rajasthan’s natural beauty, traditional landscape and serene surroundings.\n\nLater, proceed towards Nahargarh Fort, located on the Aravalli Hills and offering spectacular panoramic views of Jaipur.\n\nAs the sun sets, enjoy a memorable sunset experience overlooking the Pink City, followed by a special dining experience at RTDC Durg Cafeteria at Nahargarh Fort.\n\nLater, return to the hotel and enjoy a relaxed evening.',
      timeline: [
        'Arrival in Jaipur & Private Chauffeur Meet',
        'Kisan Bagh Landscape & Traditional Nature Walk',
        'Nahargarh Fort Panoramic Viewpoint atop Aravalli Hills',
        'Pink City Sunset Experience',
        'Sunset Dining at RTDC Durg Cafeteria'
      ],
      stayLocation: 'Hotel Kalyan, Jaipur',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Dinner Only'
    },
    {
      day: 2,
      date: '31 Oct',
      title: 'DAY 2 | Saturday, 31st October – Jaipur Heritage Tour | Hawa Mahal, City Palace, Amber Fort & Maota Lake Experience',
      route: 'Jaipur Heritage & Amber Fort',
      intro: 'After breakfast, proceed for a full-day sightseeing tour of Jaipur, exploring the city’s rich royal heritage and architectural landmarks.\n\nBegin with a visit to Hawa Mahal, one of Jaipur’s most iconic landmarks, known for its distinctive honeycomb-style façade.\n\nContinue to City Palace, a magnificent royal complex showcasing Jaipur’s royal history, architecture and cultural heritage.\n\nLater, proceed towards Amber Fort, one of Rajasthan’s most impressive hill forts, known for its grand courtyards, palaces and beautiful artistic architecture.\n\nEnjoy a unique experience at Maota Lake with a luxury boat ride accompanied by a traditional Rajasthani folk dance experience.\n\nIn the evening, visit The Stag Rooftop Restaurant for a special dining experience overlooking Amber Fort, followed by a Sound & Light Show.\n\nLater, return to the hotel and relax.',
      timeline: [
        'Hawa Mahal Honeycomb Façade',
        'City Palace Royal Heritage Complex',
        'Amber Fort Grand Courtyards & Palaces',
        'Maota Lake Luxury Boat Ride',
        'Traditional Rajasthani Folk Dance Performance',
        'Special Dining at The Stag Rooftop Restaurant',
        'Sound & Light Show overlooking Amber Fort'
      ],
      stayLocation: 'Hotel Kalyan, Jaipur',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '01 Nov',
      title: 'DAY 3 | Sunday, 1st November – Jaipur → Jaisalmer | Thar Desert Camp, Camel Safari & Cultural Evening',
      route: 'Jaipur → Jaisalmer',
      intro: 'After breakfast, check out from the hotel and proceed towards Jaisalmer, travelling through the scenic landscapes of Rajasthan and the Thar Desert.\n\nOn arrival in Jaisalmer, proceed towards Sam Sand Dunes and check in to your desert camp.\n\nIn the evening, enjoy a memorable camel safari across the golden sand dunes and experience the spectacular sunset over the Thar Desert.\n\nLater, enjoy a traditional Rajasthani cultural evening featuring folk music and dance performances.\n\nExperience the authentic desert atmosphere with traditional Rajasthani dinner and cultural entertainment under the desert sky.',
      timeline: [
        'Scenic Drive towards Jaisalmer & Thar Desert',
        'Sam Sand Dunes & Desert Camp Check-in',
        'Camel Safari across Golden Sand Dunes',
        'Spectacular Sunset over Thar Desert',
        'Rajasthani Folk Music & Dance Performance',
        'Traditional Rajasthani Dinner under Desert Sky'
      ],
      stayLocation: 'Lakhmana Dessert Camp, Jaisalmer',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '02 Nov',
      title: 'DAY 4 | Monday, 2nd November – Jaisalmer Heritage Tour → Jodhpur | Golden Fort, Havelis, Bada Bagh & Gadisar Lake',
      route: 'Jaisalmer → Jodhpur',
      intro: 'After breakfast, check out from the desert camp and proceed towards Jaisalmer city.\n\nBegin your sightseeing with a visit to the magnificent Jaisalmer Fort, also known as the Golden Fort, rising dramatically from the golden desert landscape.\n\nContinue to Patwon Ki Haveli, one of Jaisalmer’s finest examples of traditional Rajasthani architecture and craftsmanship.\n\nLater, visit Bada Bagh, famous for its impressive royal cenotaphs set against the desert landscape.\n\nProceed towards Gadisar Lake, a historic water reservoir surrounded by temples, shrines and traditional architecture.\n\nAfter completing the sightseeing, proceed towards Jodhpur, the famous Blue City of Rajasthan.\n\nOn arrival, check in to your hotel and relax after the journey.',
      timeline: [
        'Jaisalmer Fort (Golden Fort) Exploration',
        'Patwon Ki Haveli Architecture & Craftsmanship',
        'Bada Bagh Royal Cenotaphs',
        'Gadisar Lake Historic Reservoirs & Temples',
        'Transfer: Jaisalmer → Jodhpur (Blue City)',
        'Check-in & Relaxation in Jodhpur'
      ],
      stayLocation: 'Krishna Prakash Heritage Haveli, Jodhpur',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '03 Nov',
      title: 'DAY 5 | Tuesday, 3rd November – Jodhpur Heritage Tour | Mehrangarh Fort, Blue City & Panchatiya Hills Sunset',
      route: 'Jodhpur Sightseeing',
      intro: 'After breakfast, proceed for a full-day sightseeing tour of Jodhpur, exploring the city’s rich royal heritage and famous Blue City landscapes.\n\nVisit the magnificent Mehrangarh Fort & Museum, one of Rajasthan’s most iconic forts, offering spectacular views of the historic Blue City.\n\nContinue with a Blue City Tour, exploring the traditional blue-painted houses, narrow lanes and historic neighbourhoods of Jodhpur.\n\nLater, proceed towards Panchatiya Hills for a beautiful sunset experience overlooking the Blue City.\n\nEnjoy the evening atmosphere and panoramic views before returning to the hotel.',
      timeline: [
        'Mehrangarh Fort & Royal Museum',
        'Historic Blue City Walking Tour',
        'Traditional Blue-Painted Lanes of Jodhpur',
        'Panchatiya Hills Viewpoint',
        'Panoramic Sunset over Blue City'
      ],
      stayLocation: 'Krishna Prakash Heritage Haveli, Jodhpur',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '04 Nov',
      title: 'DAY 6 | Wednesday, 4th November – Jodhpur → Jawai | Umaid Bhawan Palace, Jaswant Thada & Wildlife Safari',
      route: 'Jodhpur → Jawai',
      intro: 'After breakfast, proceed for a visit to Umaid Bhawan Palace, one of India’s grandest palace residences and an important symbol of Jodhpur’s royal heritage.\n\nContinue to Jaswant Thada, an elegant white-marble memorial surrounded by peaceful gardens and scenic surroundings.\n\nLater, check out from the hotel and proceed towards Jawai.\n\nOn arrival, check in to your Jawai accommodation and relax.\n\nIn the evening, embark on an exciting Jawai Wildlife Safari, exploring the unique granite landscape and natural habitat of the famous Jawai leopards.\n\nEnjoy a spectacular sunset wildlife experience amidst the Jawai hills before returning to the accommodation.',
      timeline: [
        'Umaid Bhawan Palace Royal Residence',
        'Jaswant Thada White-Marble Memorial',
        'Transfer: Jodhpur → Jawai Granite Region',
        'Check-in & Relaxation at Thar Resort',
        '4x4 Open Gypsy Jawai Leopard Safari',
        'Spectacular Sunset Safari in Granite Hills'
      ],
      stayLocation: 'Thar Resort, Jawai',
      image: '/images/Rajasthan/rajasthan7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '05 Nov',
      title: 'DAY 7 | Thursday, 5th November – Jawai → Mount Abu | Dilwara Temples, Market & Nakki Lake Sunset',
      route: 'Jawai → Mount Abu',
      intro: 'After breakfast, check out from your Jawai accommodation and proceed towards Mount Abu, Rajasthan’s only hill station.\n\nOn arrival, check in to the hotel and relax.\n\nLater, visit the magnificent Dilwara Temples, renowned for their intricate marble carvings and extraordinary craftsmanship.\n\nExplore Mount Abu Market and enjoy some leisure time exploring the local surroundings.\n\nIn the evening, proceed towards Nakki Lake for a relaxing boat ride and beautiful sunset experience.\n\nLater, return to the hotel and enjoy a relaxed evening.',
      timeline: [
        'Drive: Jawai → Mount Abu Hill Station',
        'Check-in at Hotel Rock Regency',
        'Dilwara Temples Exquisite Marble Carvings',
        'Mount Abu Market Leisure Stroll',
        'Nakki Lake Relaxing Sunset Boat Ride'
      ],
      stayLocation: 'Hotel Rock Regency, Mount Abu',
      image: '/images/Rajasthan/rajasthan7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '06 Nov',
      title: 'DAY 8 | Friday, 6th November – Mount Abu → Kumbhalgarh → Udaipur | Fort & Lake Pichola Experience',
      route: 'Mount Abu → Kumbhalgarh → Udaipur',
      intro: 'After breakfast, check out from the hotel and proceed towards Udaipur.\n\nEn route, visit the magnificent Kumbhalgarh Fort, famous for its massive fortifications, historic architecture and spectacular Aravalli surroundings.\n\nContinue the journey towards Udaipur, the beautiful City of Lakes.\n\nOn arrival, check in to your hotel and relax.\n\nIn the evening, enjoy a memorable Lake Pichola Boat Ride, surrounded by Udaipur’s beautiful palaces, historic ghats and scenic lake views.\n\nDuring the boat ride, enjoy views of the magnificent Jag Mandir Palace, located on an island in Lake Pichola.\n\nLater, return to the hotel and relax.',
      timeline: [
        'En-route Visit to Kumbhalgarh Fort & Great Wall',
        'Scenic Drive to Udaipur (City of Lakes)',
        'Check-in at Mewar Haveli & Relaxation',
        'Sunset Boat Ride on Lake Pichola',
        'Views of Jag Mandir Palace & Historic Ghats'
      ],
      stayLocation: 'Mewar haveli, Udaipur',
      image: '/images/Rajasthan/rajasthan5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 9,
      date: '07 Nov',
      title: 'DAY 9 | Saturday, 7th November – Udaipur Heritage Tour | City Palace, Saheliyon Ki Bari, Monsoon Palace & Shilpgram',
      route: 'Udaipur Sightseeing',
      intro: 'After breakfast, proceed for a full-day sightseeing tour of Udaipur.\n\nVisit the magnificent City Palace, one of Rajasthan’s most impressive royal complexes, overlooking the beautiful Lake Pichola.\n\nContinue to Saheliyon Ki Bari, a historic garden known for its fountains, marble structures, lush greenery and peaceful surroundings.\n\nLater, proceed towards Sajjangarh Monsoon Palace, dramatically positioned on a hilltop overlooking Udaipur and its surrounding lakes.\n\nEnd the day with a visit to Shilpgram, a cultural village showcasing traditional Rajasthani arts, crafts, rural life and cultural heritage.\n\nLater, return to the hotel and enjoy a relaxed evening.',
      timeline: [
        'City Palace Grand Royal Complex',
        'Saheliyon Ki Bari Historic Fountains & Gardens',
        'Sajjangarh Monsoon Palace Hilltop Panorama',
        'Shilpgram Traditional Arts & Rural Crafts Village',
        'Relaxed Heritage Evening at Mewar Haveli'
      ],
      stayLocation: 'Mewar haveli, Udaipur',
      image: '/images/Rajasthan/rajasthan6.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 10,
      date: '08 Nov',
      title: 'DAY 10 | Sunday, 8th November – Udaipur | Jagdish Temple → Departure',
      route: 'Udaipur Departure',
      intro: 'After breakfast, visit the historic Jagdish Temple, one of Udaipur’s most important temples and a fine example of Indo-Aryan architecture.\n\nLater, return to the hotel and complete the check-out formalities.\n\nAfter check-out, proceed towards Udaipur Railway Station / Airport for your onward journey.\n\nTour Ends with beautiful memories of Royal Rajasthan. 🧡',
      timeline: [
        'Jagdish Temple Indo-Aryan Architectural Visit',
        'Hotel Check-out Formalities',
        'Departure Transfer to Udaipur Railway Station / Airport',
        'Tour Ends with beautiful memories of Royal Rajasthan 🧡'
      ],
      stayLocation: 'Departure Transfer',
      image: '/images/Rajasthan/rajasthan5.jpg',
      meals: 'Breakfast Only'
    }
  ],
  inclusions: [
    'Private AC Vehicle with Dedicated Tour Chauffeur for all 10 Days (including all transfers, inter-city drives & sightseeing)',
    'Accommodation for 9 Nights across Handpicked Properties (Hotel Kalyan, Lakhmana Dessert Camp, Krishna Prakash Heritage Haveli, Thar Resort, Hotel Rock Regency, Mewar Haveli)',
    'Daily Buffet Breakfast & Dinner (MAP Plan) as per the detailed day-wise itinerary',
    'Thar Desert Safari with Camel Ride, Sunset at Sand Dunes, Cultural Folk Dance & Campfire in Jaisalmer',
    '4x4 Open Gypsy Wildlife & Leopard Safari in Jawai Hills',
    'Sunset Boat Ride on Nakki Lake in Mount Abu',
    'Scenic Sunset Boat Ride on Lake Pichola & Views of Jag Mandir Palace in Udaipur',
    'All Driver Allowances, Toll Taxes, State Border Permits, Parking Fees & Fuel Charges',
    'Assistance during all hotel check-ins and check-outs',
    '5% GST Included in the Total Package Quotation'
  ],
  exclusions: [
    'Airfare / Train fare to Jaipur and from Udaipur',
    'Monument entry tickets, camera fees, or audio guides unless specifically mentioned in inclusions',
    'Any personal expenses (laundry, room service, telephone calls, alcoholic beverages)',
    'Any meals or snacks other than the specified Breakfast & Dinner plan',
    'Early check-in (before standard 2:00 PM) or late check-out (after 11:00 AM) subject to hotel policies',
    'Any cost arising due to unforeseen circumstances like flight cancellations, landslides, or natural calamities'
  ],
  thingsToCarry: [
    'Valid Government-Issued Photo ID Cards (Aadhaar / Passport / Driving License)',
    'Comfortable cotton clothing for daytime sightseeing & light woollens / shawls for desert evenings',
    'Comfortable walking shoes & sandals for fort and temple exploration',
    'Sunglasses, Sunscreen Lotion & Sun Hat for daytime excursions',
    'Camera / Smartphone with extra battery packs for desert and wildlife photography',
    'Personal medicines and basic travel first-aid kit'
  ],
  finalQuotationAmount: 139020,
  baseAmount: 132400,
  gstPercentage: 5,
  gstAmount: 6620,
  tcsPercentage: 0,
  tcsAmount: 0,
  adults: 3,
  kids: 0,
  perAdultPrice: 46340
};

export const winterSpitiYatinManualItinerary: ManualItinerary = {
  id: 'spiti-yatin',
  slug: 'winter-spiti-kinnaur-yatin',
  title: 'Wanderphilia Signature Winter Spiti Specially Curated for Mr Yatin Sir & Family',
  subtitle: 'Signature Winter Spiti & Kinnaur Himalayan Expedition',
  duration: '10 Nights / 11 Days | 20th – 30th November',
  numNights: 10,
  numDays: 11,
  dates: '20th – 30th November',
  route: 'Chandigarh → Narkanda → Sangla / Chitkul → Nako → Tabo → Kaza → Kalpa → Shimla → Chandigarh',
  routeSummary: '1N Narkanda | 2N Sangla / Chitkul | 2N Tabo | 2N Kaza | 2N Kalpa | 1N Shimla',
  destination: 'Spiti Valley & Kinnaur',
  travelStyle: 'Signature Winter Expedition',
  tripType: 'Specially Curated Family Tour',
  leadName: 'Mr Yatin Sir & Family',
  vehicleType: 'Private Toyota Innova Crysta',
  mealPlan: 'Daily Breakfast & Dinner at the respective hotels (MAP Plan) + Curated Local Himachali Food Experience',
  heroImage: '/images/spiti-valley.jpg',
  galleryImages: [
    '/images/spiti-valley.jpg',
    '/images/spiti1.JPG',
    '/images/spiti2.JPG',
    '/images/spiti3.jpg',
    '/images/spiti5.JPG',
    '/images/himachal.jpg',
    '/images/himachal2.jpg',
    '/images/himachal3.jpg',
    '/images/himachal7.jpg',
    '/images/himachal8.jpg',
    '/images/himachal9.jpg'
  ],
  accommodations: [
    { city: 'Narkanda', nights: 1, hotelName: 'Snow Valley Resort / Similar', roomCategory: 'Deluxe Mountain View Room' },
    { city: 'Sangla / Chitkul', nights: 2, hotelName: 'Hotel Mount Kailash / Banjara Valley Retreat / Similar', roomCategory: 'Valley View Deluxe Cottage / Room' },
    { city: 'Tabo', nights: 2, hotelName: 'Maitreya Mud House / Similar', roomCategory: 'Traditional Deluxe Mud Room' },
    { city: 'Kaza', nights: 2, hotelName: 'Baspa Mud House / Spiti Village Resort Mud House / Similar', roomCategory: 'Super Deluxe Heated Room' },
    { city: 'Kalpa', nights: 2, hotelName: 'Kinner Villa / Similar', roomCategory: 'Kinner Kailash View Deluxe Room' },
    { city: 'Shimla', nights: 1, hotelName: 'Snow Valley Heights / Similar', roomCategory: 'Luxury Valley View Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '20 Nov',
      title: '20 Nov: The Himalayan Journey Begins & Sunset Bonfire',
      route: 'Chandigarh → Narkanda',
      durationNote: 'Approx. 5–6 hrs | 175 km',
      timeline: [
        'Scenic drive from Chandigarh towards Narkanda, surrounded by cedar forests & mountain landscapes',
        'Arrive at your mountain retreat in Narkanda and check-in',
        'Spend the evening slowing down with a warm cup of chai and Himalayan sunset views',
        'Cosy evening bonfire under the mountains',
        'Warm and relaxed mountain dinner'
      ],
      stayLocation: 'Narkanda (Snow Valley Resort / Similar)',
      image: '/images/himachal.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '21 Nov',
      title: '21 Nov: Into the Baspa Valley & Dramatic Kinnauri Gorges',
      route: 'Narkanda → Sangla / Chitkul',
      durationNote: 'Approx. 6–7 hrs | 160 km',
      timeline: [
        'Journey deeper into Kinnaur as the landscape transforms into dramatic valleys',
        'Scenic drive through traditional Himalayan mountain villages',
        'Arrive in the beautiful Baspa Valley and settle into your stay',
        'Spend the evening at leisure, enjoying valley views and peaceful surroundings',
        'Warm local Kinnauri dinner'
      ],
      stayLocation: 'Sangla / Chitkul (Hotel Mount Kailash / Banjara Valley Retreat / Similar)',
      image: '/images/himachal2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '22 Nov',
      title: '22 Nov: Exploring Chitkul, India’s Last Village & Baspa Riverside',
      route: 'Chitkul & Baspa Valley',
      durationNote: 'Leisure Day Excursion',
      timeline: [
        'Explore Chitkul, one of Kinnaur’s most beautiful and remote villages',
        'Take a slow village walk and discover traditional wooden homes',
        'Visit the local village temple and interact with locals',
        'Enjoy the magnificent Baspa Valley and Baspa River surroundings',
        'Return to your stay for a relaxed afternoon and evening'
      ],
      stayLocation: 'Sangla / Chitkul (Hotel Mount Kailash / Banjara Valley Retreat / Similar)',
      image: '/images/himachal3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '23 Nov',
      title: '23 Nov: Kinnaur to Spiti Cold Desert via Sacred Nako Lake',
      route: 'Sangla / Chitkul → Nako → Tabo',
      durationNote: 'Approx. 6–7 hrs | 150 km',
      timeline: [
        'Leave the lush valleys of Kinnaur behind as the landscape transforms into the cold desert',
        'Scenic stop at Nako with time to explore the village',
        'Visit the tranquil and sacred Nako Lake',
        'Enjoy a warm local lunch in Nako',
        'Continue towards Tabo through dramatic Trans-Himalayan landscapes',
        'Arrive in Tabo and settle into your mountain stay'
      ],
      stayLocation: 'Tabo (Maitreya Mud House / Similar)',
      image: '/images/spiti-valley.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '24 Nov',
      title: '24 Nov: Ancient Spiti & 1000-Year-Old UNESCO Tabo Monastery',
      route: 'Tabo & Heritage Valley',
      durationNote: 'Unrushed Cultural Day',
      timeline: [
        'Wake up to a peaceful Himalayan morning in Tabo',
        'Spend the morning exploring ancient Tabo Monastery and its historical complex',
        'Discover ancient temples, Buddhist artwork and peaceful surroundings',
        'Take a slow walk through traditional Tabo village',
        'Deliberately relaxed afternoon enjoying the stay and surrounding mountains',
        'Warm local dinner'
      ],
      stayLocation: 'Tabo (Maitreya Mud House / Similar)',
      image: '/images/spiti1.JPG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '25 Nov',
      title: '25 Nov: Cliff-Hanging Dhankar Monastery & Scenic Drive to Kaza',
      route: 'Tabo → Dhankar → Kaza',
      durationNote: 'Approx. 3–4 hrs | 65 km',
      timeline: [
        'After breakfast, begin your journey towards spectacular Dhankar',
        'Explore the ancient monastery dramatically perched above the Spiti Valley',
        'Enjoy magnificent panoramic views across the mountains and river valley',
        'Continue towards Kaza travelling through some of Spiti’s most dramatic landscapes',
        'Arrive in Kaza and enjoy a relaxed evening'
      ],
      stayLocation: 'Kaza (Baspa Mud House / Spiti Village Resort Mud House / Similar)',
      image: '/images/spiti3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '26 Nov',
      title: '26 Nov: Key Monastery, High-Altitude Kibber & Asia’s Highest Chicham Bridge',
      route: 'Kaza → Key → Kibber → Chicham → Kaza',
      durationNote: 'Full Day Spiti Sightseeing Circuit',
      timeline: [
        'Begin your day with Key Monastery, one of Spiti’s most iconic landmarks',
        'Continue towards Kibber and experience remote Spitian mountain village life',
        'Visit Chicham and cross the spectacular suspension bridge enjoying vast vistas',
        'Optional extension to Langza, Hikkim & Komic (subject to weather, road and daylight conditions)',
        'Return to Kaza for a warm local dinner and relaxed evening'
      ],
      stayLocation: 'Kaza (Baspa Mud House / Spiti Village Resort Mud House / Similar)',
      image: '/images/spiti2.JPG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '27 Nov',
      title: '27 Nov: Scenic Descent to Kinnaur & Sacred Kinner Kailash Sunset',
      route: 'Kaza → Kalpa',
      durationNote: 'Approx. 6–7 hrs | 200 km',
      timeline: [
        'Begin the beautiful descent from Spiti towards Kinnaur',
        'Watch the landscape gradually transform from stark cold desert to softer Himalayan valleys',
        'Arrive in Kalpa and check-in to your stay',
        'Spend the evening unwinding with magnificent Kinner Kailash views',
        'Enjoy sunset from your stay followed by a relaxed dinner'
      ],
      stayLocation: 'Kalpa (Kinner Villa / Similar)',
      image: '/images/himachal7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 9,
      date: '28 Nov',
      title: '28 Nov: The Art of Doing Nothing, Roghi Village & Farewell Bonfire',
      route: 'Kalpa & Roghi Village',
      durationNote: 'Leisurely Kinnauri Immersion',
      timeline: [
        'Leisurely Himalayan morning and breakfast overlooking the mountains',
        'Explore the charming lanes of Kalpa and traditional Kinnauri architecture',
        'Visit Roghi Village for beautiful mountain views and photography (subject to weather/road conditions)',
        'Return to your stay for a relaxed afternoon embracing the art of doing nothing',
        'Mountain sunset, cosy bonfire and special local dinner'
      ],
      stayLocation: 'Kalpa (Kinner Villa / Similar)',
      image: '/images/himachal8.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 10,
      date: '29 Nov',
      title: '29 Nov: The Final Stretch, Colonial Mall Road Walk & Farewell Dinner',
      route: 'Kalpa → Shimla',
      durationNote: 'Approx. 6–7 hrs | 220 km',
      timeline: [
        'After breakfast, journey towards Shimla through the changing landscapes of Himachal',
        'Arrive in Shimla and check-in to your hotel',
        'Spend your final evening with a leisurely walk around The Ridge & Mall Road',
        'Stop at a cosy café and enjoy bakery treats',
        'End the journey with a beautiful farewell dinner'
      ],
      stayLocation: 'Shimla (Snow Valley Heights / Similar)',
      image: '/images/himachal9.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 11,
      date: '30 Nov',
      title: '30 Nov: Homeward Bound with Mountain Memories & Chandigarh Drop-off',
      route: 'Shimla → Chandigarh',
      durationNote: 'Approx. 3–4 hrs | 115 km',
      timeline: [
        'Breakfast in Shimla with final morning hill views',
        'Scenic drive from Shimla down to Chandigarh in your Private Toyota Innova Crysta',
        'Safe drop-off at Chandigarh Airport / Railway Station to board your evening flight / train',
        'Depart with unforgettable Himalayan memories of Winter Spiti & Kinnaur'
      ],
      stayLocation: 'Departure',
      signOff: 'Until the next Himalayan adventure — Wanderphilia style!',
      image: '/images/himachal1.jpg',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    'Private Toyota Innova Crysta at your disposal from Chandigarh to Chandigarh for 11 Days, including all sightseeing and transfers as per the itinerary.',
    'Experienced local driver throughout the journey.',
    'Accommodation as per the selected hotels/properties and itinerary (10 Nights / 11 Days).',
    'Daily Breakfast & Dinner at the respective hotels (MAP Plan).',
    'All sightseeing and experiences mentioned in the itinerary.',
    'One special Bonfire Evening during the journey.',
    'Himalayan Stargazing Experience in Spiti, subject to clear weather conditions.',
    'Curated Local Himachali Food Experience to experience the authentic flavours of the mountains.',
    'All applicable tolls, parking charges, driver allowances and driver-related expenses for the vehicle as per the itinerary.',
    'Inner Line / Route Permits wherever required for the planned journey.',
    'All vehicle-related expenses including fuel and applicable interstate taxes for the confirmed itinerary.',
    'Dedicated Wanderphilia trip coordination and assistance throughout the journey.',
    'Important: The vehicle’s air conditioning will not be operated in the hill regions, as it is not recommended/required due to the prevailing temperatures and terrain. AC may be used during suitable plains/low-altitude stretches as operationally feasible.'
  ],
  exclusions: [
    'GST @ 5% is applicable extra.',
    'Any meals, beverages or food items not specifically mentioned under inclusions, including alcoholic beverages, mineral water, snacks, refreshments and lunches, including highway meals.',
    'Any personal expenses, including tips/gratuities to drivers or hotel staff, laundry, telephone calls, room service, shopping, etc.',
    'Entry fees to monuments, monasteries, museums, temples or other attractions, wherever applicable.',
    'Any additional cost arising due to weather conditions, snowfall, landslides, roadblocks, road closures, natural calamities, government restrictions or unforeseen circumstances. Such additional expenses, if any, will be borne directly by the customer on the spot.',
    'Any expenses arising from changes or delays caused by the customer.',
    'Anything not specifically mentioned under the Inclusions.'
  ],
  thingsToCarry: [
    'Heavy woollens, thermal innerwear (top & bottom), fleece jackets, windproof & waterproof down jackets',
    'Warm woolen beanies/caps, mufflers/neck gaiters, insulated gloves/mittens, woolen socks (multiple pairs)',
    'Sturdy walking / trekking shoes with good grip and waterproof properties',
    'UV-protection sunglasses (essential for high-altitude snow glare) & high-SPF sunscreen & lip balm',
    'Thermos flask / insulated water bottle for hot drinking water during drives',
    'Personal medications, Altitude Sickness (Diamox) if advised, cold/headache medication, basic first aid kit',
    'Power banks (batteries discharge rapidly in sub-zero temperatures) & extra camera memory cards',
    'Moisturizers, cold cream & body lotion (high-altitude cold climate is very dry)',
    'Original Government-Issued Photo ID Cards (Aadhaar Card / Passport) for permits & hotel check-ins'
  ],
  finalQuotationAmount: 129665,
  baseAmount: 123490,
  gstPercentage: 5,
  gstAmount: 6175,
  tcsPercentage: 0,
  tcsAmount: 0,
  adults: 2,
  kids: 0,
  perAdultPrice: 61745
};


export const rajasthanJignaManualItinerary: ManualItinerary = {
  id: 'rajasthan-jigna',
  slug: 'royal-rajasthan-jigna',
  title: 'Wanderphilia Royal Rajasthan Escape Specially Curated for Mrs. Jigna Mam & Family',
  subtitle: 'Royal Rajasthan Escape • 11 Days / 10 Nights',
  duration: '10 Nights / 11 Days | 30 October – 9 November 2026',
  numNights: 10,
  numDays: 11,
  dates: '30 October – 9 November 2026',
  route: 'Udaipur → Mount Abu → Jawai → Jodhpur → Jaisalmer → Jaipur',
  routeSummary: '2N Udaipur | 1N Mount Abu | 1N Jawai | 2N Jodhpur | 1N Jaisalmer | 3N Jaipur',
  destination: 'Rajasthan',
  travelStyle: 'Royal Heritage, Desert & Wildlife Expedition',
  tripType: 'Specially Curated Family Tour',
  leadName: 'Mrs. Jigna Mam & Family',
  vehicleType: 'Private AC Innova Crysta / Luxury Vehicle with Dedicated Chauffeur',
  mealPlan: 'Daily Breakfast at all hotels + Dinners as per itinerary plan',
  heroImage: '/images/Rajasthan/rajasthan1.jpeg',
  galleryImages: [
    '/images/Rajasthan/rajasthan1.jpeg',
    '/images/Rajasthan/rajasthan2.jpeg',
    '/images/Rajasthan/rajasthan3.jpeg',
    '/images/Rajasthan/rajasthan4.jpeg',
    '/images/Rajasthan/rajasthan5.jpg',
    '/images/Rajasthan/rajasthan6.jpg',
    '/images/Rajasthan/rajasthan7.jpg'
  ],
  moments: [
    'Peaceful mornings around Lake Pichola',
    'Royal palaces & magnificent forts',
    'Historic temples & spiritual experiences',
    'Golden Aravalli sunsets',
    'Jawai wildlife & leopard safari',
    "Jodhpur's iconic Blue City",
    'Golden Thar Desert dunes & camping',
    'Desert experiences under the evening sky',
    'Rajasthani culture, music & dining',
    'Colourful Jaipur bazaars & shopping',
    'A beautifully paced family journey through Rajasthan'
  ],
  accommodations: [
    { city: 'Udaipur', nights: 2, hotelName: 'Mewar Palace / Similar', roomCategory: 'Deluxe Heritage Room' },
    { city: 'Mount Abu', nights: 1, hotelName: 'Hotel Rock Residency / Similar', roomCategory: 'Deluxe Mountain View Room' },
    { city: 'Jawai', nights: 1, hotelName: 'Jawai Thar Resort / Similar', roomCategory: 'Luxury Wilderness Cottage' },
    { city: 'Jodhpur', nights: 2, hotelName: 'The Heritage Bagh / Similar', roomCategory: 'Royal Heritage Deluxe Room' },
    { city: 'Jaisalmer', nights: 1, hotelName: 'KK Groups Camps / Similar', roomCategory: 'Luxury Swiss Desert Camp' },
    { city: 'Jaipur', nights: 3, hotelName: 'Hotel Sarang Palace / Similar', roomCategory: 'Executive Heritage Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '30 Oct',
      title: '30 Oct: The Journey Begins – City of Lakes',
      route: 'Udaipur',
      durationNote: 'Arrival & Lake Pichola Cruise',
      timeline: [
        'Welcome to Udaipur, the enchanting City of Lakes.',
        'Begin your Rajasthan journey with a visit to the beautiful Jagdish Mandir, an important historic temple located in the heart of the old city.',
        'Later, experience the magic of Lake Pichola Boat Ride, cruising across the serene waters while enjoying views of Udaipur’s magnificent palaces and surrounding Aravalli hills.',
        'Visit Jag Mandir Palace, the beautiful island palace rising from the middle of Lake Pichola.',
        'End your first evening surrounded by the royal charm of Udaipur.'
      ],
      stayLocation: 'Udaipur (Mewar Palace / Similar)',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '31 Oct',
      title: '31 Oct: Royal Heritage, Gardens & Living Culture',
      route: 'Udaipur',
      durationNote: 'Full Day Royal Heritage Circuit',
      timeline: [
        'After breakfast, begin your exploration of Udaipur’s royal heritage with the magnificent City Palace.',
        'Discover its grand courtyards, royal chambers and beautiful views overlooking Lake Pichola.',
        'Continue to Saheliyon Ki Bari, the elegant garden created for the royal ladies of Mewar.',
        'Later, drive towards Monsoon Palace, perched high above Udaipur and offering spectacular panoramic views of the city and surrounding countryside.',
        'Complete the day with a visit to Shilpgram, a vibrant arts and crafts village showcasing the traditional culture, handicrafts and artistic heritage of Rajasthan.'
      ],
      stayLocation: 'Udaipur (Mewar Palace / Similar)',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '01 Nov',
      title: '01 Nov: From Mewar’s Fortresses to the Hills',
      route: 'Udaipur → Kumbhalgarh Fort → Mount Abu',
      durationNote: 'Approx. 5–6 hrs | 185 km',
      timeline: [
        'After breakfast, leave Udaipur and begin your journey towards the majestic Kumbhalgarh Fort.',
        'Explore the magnificent fortress surrounded by the Aravalli hills and discover its impressive architecture, history and legendary fortifications.',
        'Continue your scenic drive towards Mount Abu, Rajasthan’s beautiful hill station.',
        'Upon arrival, head towards Guru Shikhar, the highest point of the Aravalli Range, for spectacular mountain views.',
        'Later, enjoy a peaceful Nakki Lake Boat Ride, surrounded by the hills of Mount Abu.',
        'Relax and enjoy the cool mountain evening.'
      ],
      stayLocation: 'Mount Abu (Hotel Rock Residency / Similar)',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '02 Nov',
      title: '02 Nov: Temples, Markets & Into the Wild',
      route: 'Mount Abu → Jawai',
      durationNote: 'Approx. 3–4 hrs | 110 km',
      timeline: [
        'Begin your morning with a visit to the magnificent Dilwara Temples, renowned for their extraordinary marble craftsmanship and intricate architectural details.',
        'Later, explore the lively Mount Abu Market, with time to browse local handicrafts, souvenirs and traditional products.',
        'After lunch, depart for Jawai as the landscape changes into rugged granite hills and open countryside.',
        'Arrive at your wildlife retreat in the heart of Jawai.',
        'In the evening, head out for an exciting Jawai Wildlife Safari, searching for leopards among the dramatic rocky terrain.',
        'Return to your stay for a relaxed evening and dinner under the stars.'
      ],
      stayLocation: 'Jawai (Jawai Thar Resort / Similar)',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '03 Nov',
      title: '03 Nov: Royal Jodhpur Begins',
      route: 'Jawai → Jodhpur',
      durationNote: 'Approx. 3–4 hrs | 150 km',
      timeline: [
        'Enjoy a peaceful morning in Jawai before continuing towards Jodhpur, the famous Blue City.',
        'Upon arrival, begin your exploration with the magnificent Umaid Bhawan Palace, one of India’s grandest royal residences.',
        'Continue to Jaswant Thada, the beautiful marble memorial surrounded by peaceful gardens and overlooking the Blue City.',
        'In the evening, visit Mandore Garden and experience its atmospheric Sound & Light Show, bringing the history and legends of Marwar to life.',
        'Return to your hotel after a memorable evening.'
      ],
      stayLocation: 'Jodhpur (The Heritage Bagh / Similar)',
      image: '/images/Rajasthan/rajasthan5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '04 Nov',
      title: '04 Nov: Fortresses, Blue Streets & Sunset',
      route: 'Jodhpur',
      durationNote: 'Blue City Walking & Sunset',
      timeline: [
        'After breakfast, discover the magnificent Mehrangarh Fort, dramatically rising above Jodhpur and offering spectacular views of the Blue City.',
        'Continue to Toorji Ka Jhalra, the beautifully restored historic stepwell located in the heart of the old city.',
        'Later, experience a guided Blue City Tour, walking through the colourful blue-painted lanes and discovering the local character of Jodhpur.',
        'As evening approaches, head towards Panchatiya Hills for a beautiful sunset experience overlooking the city.',
        'Return to your hotel for a relaxed evening.'
      ],
      stayLocation: 'Jodhpur (The Heritage Bagh / Similar)',
      image: '/images/Rajasthan/rajasthan6.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '05 Nov',
      title: '05 Nov: Into the Golden Sands',
      route: 'Jodhpur → Jaisalmer City → Thar Desert',
      durationNote: 'Approx. 5–6 hrs | 280 km',
      timeline: [
        'After breakfast, depart Jodhpur and travel towards Jaisalmer, where the landscape gradually transforms into the golden desert of western Rajasthan.',
        'Begin your Jaisalmer exploration with the magnificent Jaisalmer Fort, one of India’s most remarkable living forts.',
        'Continue to Patwon Ki Haveli, followed by the historic Bada Bagh, known for its beautiful royal cenotaphs.',
        'Later, visit Gadisar Lake, a peaceful oasis surrounded by historic temples and architecture.',
        'As the afternoon fades, continue towards the Thar Desert dunes.',
        'Settle into your desert retreat and experience the magic of the dunes, followed by a traditional desert evening with folk music, Kalbeliya dance and dinner under the starlit sky.'
      ],
      stayLocation: 'Jaisalmer (KK Groups Camps / Similar)',
      image: '/images/Rajasthan/rajasthan7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '06 Nov',
      title: '06 Nov: From the Golden City to the Pink City',
      route: 'Jaisalmer → Jaipur',
      durationNote: 'Approx. 8–9 hrs | 560 km',
      timeline: [
        'After breakfast, begin your journey from Jaisalmer towards Jaipur.',
        'The long road journey allows you to watch Rajasthan’s landscape change from the golden Thar Desert towards the colourful heart of the state.',
        'Arrive in Jaipur and check into your hotel.',
        'The evening is kept relaxed, allowing the family to rest after the journey or enjoy some leisure time at the hotel.'
      ],
      stayLocation: 'Jaipur (Hotel Sarang Palace / Similar)',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 9,
      date: '07 Nov',
      title: '07 Nov: The Royal Pink City',
      route: 'Jaipur',
      durationNote: 'Full Day Heritage & Fort Circuit',
      timeline: [
        'Begin your Jaipur experience with the iconic Hawa Mahal, one of the city’s most recognisable landmarks.',
        'Continue to the magnificent City Palace and explore the royal heritage of Jaipur.',
        'Visit Jantar Mantar, the remarkable astronomical observatory built by Maharaja Sawai Jai Singh II.',
        'Later, proceed towards Amer Fort, one of Rajasthan’s most impressive hilltop forts.',
        'At the base of Amer, enjoy a Maota Lake Boat Ride, creating a beautiful setting around the historic fort.',
        'As the sun begins to set, experience the beauty of Amer during the golden hour.',
        'End the day with a special Rooftop Dining Experience, combined with a Sound & Light Show, bringing Jaipur’s royal stories and culture to life.'
      ],
      stayLocation: 'Jaipur (Hotel Sarang Palace / Similar)',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 10,
      date: '08 Nov',
      title: '08 Nov: Museums, Forts & A Royal Sunset',
      route: 'Jaipur',
      durationNote: 'Forts & Sunset Dining',
      timeline: [
        'Begin the morning with a visit to Albert Hall Museum, Jaipur’s magnificent historic museum and an architectural landmark.',
        'Continue towards Jal Mahal, the beautiful palace surrounded by the waters of Man Sagar Lake.',
        'Later, explore the impressive Jaigarh Fort, known for its massive fortifications and panoramic views over the Aravalli landscape.',
        'As evening approaches, head towards Nahargarh Fort for spectacular views over Jaipur.',
        'End your Rajasthan journey with a memorable Sunset Dining Experience at RTDC Durg Cafeteria, enjoying the city lights and a beautiful final evening in the Pink City.'
      ],
      stayLocation: 'Jaipur (Hotel Sarang Palace / Similar)',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 11,
      date: '09 Nov',
      title: '09 Nov: The Final Chapter',
      route: 'Jaipur → Jaipur Railway Station Drop',
      durationNote: 'Johari Bazaar & Station Drop',
      timeline: [
        'Enjoy a relaxed final morning with breakfast at the hotel.',
        'Before leaving Jaipur, spend some time exploring Johari Bazaar, one of the city’s most famous shopping destinations.',
        'Browse traditional Rajasthani jewellery, textiles, handicrafts and souvenirs — the perfect opportunity to take a little piece of Rajasthan home with you.',
        'Later, transfer to Jaipur Railway Station for your onward journey.',
        'As the journey comes to an end, carry with you memories of serene lakes, royal palaces, ancient forts, desert sunsets, wildlife encounters, colourful markets and unforgettable family moments.'
      ],
      stayLocation: 'Departure (Trip Ends: Jaipur Railway Station)',
      signOff: 'Until your next royal adventure — Wanderphilia style! 🧡',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    'Private dedicated air-conditioned vehicle for 11 Days for all transfers, sightseeing and intercity travel as per the confirmed itinerary.',
    'Experienced, courteous and verified professional chauffeur throughout the journey.',
    '10 Nights accommodation in handpicked quality heritage hotels, wildlife resort and luxury desert camp as specified (2N Udaipur, 1N Mount Abu, 1N Jawai, 2N Jodhpur, 1N Jaisalmer, 3N Jaipur).',
    'Daily Breakfast at all hotels + Dinners as specified under the itinerary.',
    'Lake Pichola boat ride in Udaipur & Jag Mandir Palace visit.',
    'Nakki Lake boat ride in Mount Abu.',
    'Jawai Wildlife & Leopard Safari in open 4x4 Gypsy.',
    'Thar Desert experience in Jaisalmer including camel safari, cultural folk dance, Kalbeliya performance and traditional dinner.',
    'Maota Lake boat ride at Amer Fort in Jaipur.',
    'Sound & Light Show experiences at Mandore Garden (Jodhpur) and Jaipur.',
    'Special Sunset Dining Experience at RTDC Durg Cafeteria at Nahargarh Fort in Jaipur.',
    'All toll taxes, parking fees, interstate permits, fuel charges and driver allowances included.',
    'Dedicated Wanderphilia 24x7 trip coordination and concierge assistance throughout the journey.'
  ],
  exclusions: [
    'GST @ 5% is applicable extra on total package cost.',
    'Monument entry tickets, museum entry fees and camera charges not explicitly listed.',
    'Lunches and personal beverages/refreshments.',
    'Any personal expenses like laundry, room service, telephone calls, tips or gratuities.',
    'Any costs arising due to unexpected road closures, weather conditions, or circumstances beyond control.',
    'Anything not explicitly mentioned under Inclusions.'
  ],
  thingsToCarry: [
    'Valid Government photo ID proofs for all travelers (Aadhaar / Passport / Driving License).',
    'Comfortable walking shoes or sandals for fort and palace walking tours.',
    'Light cotton clothing for daytime sightseeing with sunglasses, hat and sunscreen.',
    'Light jacket / shawl for cool evenings in Mount Abu, Jawai and Thar Desert.',
    'Camera with extra memory cards to capture Rajasthan\'s magnificent heritage and wildlife.'
  ],
  finalQuotationAmount: 132782,
  baseAmount: 126459,
  gstPercentage: 5,
  gstAmount: 6323,
  tcsPercentage: 0,
  tcsAmount: 0,
  adults: 3,
  kids: 0,
  perAdultPrice: 42153
};

export const rajasthanJignaNewManualItinerary: ManualItinerary = {
  id: 'rajasthan-jigna-new',
  slug: 'royal-rajasthan-jigna-new',
  title: 'Wanderphilia 10N/11D Royal Rajasthan Tour Specially Curated for Mrs. Jigna & Family',
  subtitle: '10 Nights / 11 Days • Private Rajasthan Heritage Tour (03 Adults)',
  duration: '10 Nights / 11 Days | 30 October – 9 November 2026',
  numNights: 10,
  numDays: 11,
  dates: '30 October – 9 November 2026',
  route: 'Udaipur → Mount Abu → Kumbhalgarh & Ranakpur → Jodhpur → Jaisalmer → Thar Desert → Pushkar → Jaipur',
  routeSummary: '2N Udaipur | 1N Mount Abu | 1N Jodhpur | 1N Jaisalmer | 1N Desert Camp | 1N Pushkar | 3N Jaipur',
  destination: 'Rajasthan',
  travelStyle: 'Royal Heritage, Desert & Hill Station Circuit',
  tripType: 'Customised Private Tour (03 Adults)',
  leadName: 'Mrs. Jigna & Family',
  adults: 3,
  kids: 0,
  vehicleType: 'Private AC Sedan 4+1 Seater Car with Dedicated Chauffeur',
  mealPlan: 'Daily Breakfast at all hotels + Dinners included (MAP Plan) + Desert Camp Gala Dinner',
  heroImage: '/images/Rajasthan/rajasthan1.jpeg',
  galleryImages: [
    '/images/Rajasthan/rajasthan1.jpeg',
    '/images/Rajasthan/rajasthan2.jpeg',
    '/images/Rajasthan/rajasthan3.jpeg',
    '/images/Rajasthan/rajasthan4.jpeg',
    '/images/Rajasthan/rajasthan5.jpg',
    '/images/Rajasthan/rajasthan6.jpg',
    '/images/Rajasthan/rajasthan7.jpg'
  ],
  moments: [
    'Peaceful sunset boat ride over Lake Pichola in Udaipur',
    'Grand City Palace, Saheliyon Ki Bari & Monsoon Palace in Udaipur',
    'Dilwara Marble Temples, Nakki Lake & Sunset Point in Mount Abu',
    'Great Wall of Kumbhalgarh Fort & 1,444 carved pillars of Ranakpur',
    'Majestic Mehrangarh Fort & Jaswant Thada overlooking the Blue City',
    'UNESCO Jaisalmer Golden Living Fort, Gadisar Lake & ornate Havelis',
    'Thar Desert camel ride, folk music & Swiss tent stay under the stars',
    'Mysterious 13th-century abandoned Kuldhara Village',
    'World-famous Lord Brahma Temple & sacred Pushkar Sarovar',
    'Snow-white landscape of Kishangarh Marble Dumping Yard',
    'Amer Fort, Jaigarh Fort, Jal Mahal & colourful Pink City markets'
  ],
  accommodations: [
    { city: 'Udaipur', nights: 2, hotelName: 'Hotel Platinum Royal Excellency', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Mount Abu', nights: 1, hotelName: 'Hotel Sudhir / Hotel Rising Sun Retreat', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Jodhpur', nights: 1, hotelName: 'Hotel Kissan Legacy', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Jaisalmer', nights: 1, hotelName: 'Hotel Atithi Haveli / Hotel Gorakh Haveli', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Thar Desert', nights: 1, hotelName: 'Desert Camp (N/AC Swiss Tent)', roomCategory: 'Swiss Tent with Attached Washroom (Triple Sharing)' },
    { city: 'Pushkar', nights: 1, hotelName: 'Hotel Holy Pushkar', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Jaipur', nights: 3, hotelName: 'Hotel Royal GM PLAZA', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '30 Oct',
      title: 'Arrival in Udaipur, Sajjangarh Monsoon Palace & Lake Pichola Sunset Boat Ride',
      route: 'Udaipur Airport / Railway Station → Hotel Check-in → Sightseeing',
      durationNote: 'Arrival & City Tour',
      intro: 'Welcome to Udaipur, the City of Lakes. You will be picked up at Udaipur Airport or Railway Station and transferred to the hotel. Check into the hotel and freshen up before visiting Sajjangarh, Bahubali Hills, and enjoying a magical sunset boat ride on Lake Pichola.',
      timeline: [
        '**Airport / Railway Station Pickup:** You will be picked up at Udaipur Airport / Railway Station and transferred to the hotel.',
        '**Hotel Check-in:** Check into Hotel Platinum Royal Excellency and freshen up.',
        '**Sajjangarh Zoological Park:** Visit Sajjangarh Zoological Park nestled in the foothills of the Aravalli hills.',
        '**Monsoon Palace (Sajjangarh Fort):** Explore the historic Monsoon Palace perched high on the hilltop offering panoramic views over Udaipur.',
        '**Bahubali Hills Excursion:** Scenic excursion to Bahubali Hills overlooking the serene waters of Lake Badi.',
        '**Lake Pichola Sunset Boat Ride:** By sunset, take a boat ride over Lake Pichola, an experience which is beyond any comparison.',
        '**Overnight at Udaipur:** Enjoy dinner and overnight stay at Hotel Platinum Royal Excellency, Udaipur.'
      ],
      stayLocation: 'Udaipur (Hotel Platinum Royal Excellency)',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '31 Oct',
      title: 'Royal Udaipur Heritage Tour: Grand City Palace, Saheliyon Ki Bari & Bagore Ki Haveli',
      route: 'Udaipur City Circuit',
      durationNote: 'Full Day Heritage Sightseeing',
      intro: 'After breakfast, embark on a full-day exploration of Udaipur’s royal heritage, visiting the iconic City Palace, gardens, historic mansions, temples, and cultural centres.',
      timeline: [
        '**Grand City Palace:** After breakfast, visit the famous City Palace complex and explore royal courtyards, chambers & museum.',
        '**Saheliyon Ki Bari:** Stroll through Saheliyon Ki Bari - "Garden of the Maids of Honour" with fountains and marble kiosks.',
        '**Bagore Ki Haveli:** Visit Bagore Ki Haveli on the waterfront of Lake Pichola at Gangaur Ghat.',
        '**Historic Jagdish Temple:** Seek blessings at the famous 17th-century Jagdish Temple dedicated to Lord Vishnu.',
        '**Maharana Pratap Smarak:** Visit Maharana Pratap Smarak at Moti Magri overlooking Fateh Sagar Lake.',
        '**Bhartiya Lok Kala Mandal:** Explore traditional Rajasthani folk arts, puppets and culture at Bhartiya Lok Kala Mandal.',
        '**Overnight at Udaipur:** Enjoy dinner and overnight stay at Hotel Platinum Royal Excellency, Udaipur.'
      ],
      stayLocation: 'Udaipur (Hotel Platinum Royal Excellency)',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '01 Nov',
      title: 'Drive to Mount Abu Hill Station: Delwara Marble Temples, Nakki Lake & Sunset Point',
      route: 'Udaipur → Mount Abu',
      durationNote: 'Approx. 3–4 hrs | 165 km',
      intro: 'After breakfast, continue to Mount Abu – the one and only hill station of Rajasthan. Upon arrival check in at the hotel, and soon after visit Delwara Temple, Nakki Lake, Tod Rock, and Sunset Point.',
      timeline: [
        '**Scenic Drive to Mount Abu:** After breakfast, continue to Mount Abu – the one and only hill station of Rajasthan.',
        '**Hotel Check-in:** Upon arrival, check in at the hotel (Hotel Sudhir / Hotel Rising Sun Retreat).',
        '**Delwara (Dilwara) Jain Temples:** Soon after, visit Delwara Temple, world-renowned for its extraordinary and intricate marble carvings.',
        '**Nakki Lake Promenade:** Stroll around picturesque Nakki Lake situated at the heart of Mount Abu.',
        '**Tod Rock (Toad Rock):** View the unique Tod Rock formation overlooking the lake.',
        '**Sunset Point:** Head to Sunset Point for spectacular evening views across the Aravalli hills.',
        '**Overnight at Mount Abu:** Enjoy dinner and overnight stay at Mount Abu.'
      ],
      stayLocation: 'Mount Abu (Hotel Sudhir / Hotel Rising Sun Retreat)',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '02 Nov',
      title: 'Sprawling Kumbhalgarh Fort, 1444 Pillars of Ranakpur & Transfer to Jodhpur',
      route: 'Mount Abu → Kumbhalgarh → Ranakpur → Jodhpur',
      durationNote: 'Approx. 6–7 hrs | 280 km',
      intro: 'After breakfast, transfer to Jodhpur. On the way visit Kumbhalgarh to explore the sprawling fort, and after lunch take a trip to Ranakpur Jain Temple before proceeding to Jodhpur.',
      timeline: [
        '**Transfer towards Jodhpur:** After breakfast, check out from Mount Abu and transfer towards Jodhpur.',
        '**Sprawling Kumbhalgarh Fort:** On the way, visit Kumbhalgarh and explore the sprawling Kumbhalgarh Fort with its great defensive walls.',
        '**Lunch Break:** Enjoy a relaxed lunch break amidst the Aravali Ranges.',
        '**1444 Pillars of Ranakpur:** After lunch, take a trip to Ranakpur for its 1444 differently carved pillars of Jain Temple surrounded by tremendous valleys of Aravali Ranges.',
        '**Highway to the Blue City:** Later proceed to Jodhpur through scenic desert terrain.',
        '**Jodhpur Hotel Check-in:** Upon arrival in Jodhpur, check into Hotel Kissan Legacy.',
        '**Overnight at Jodhpur Hotel:** Dinner and overnight stay at the Jodhpur hotel.'
      ],
      stayLocation: 'Jodhpur (Hotel Kissan Legacy)',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '03 Nov',
      title: 'Majestic Mehrangarh Fort, Jaswant Thada, Umaid Bhawan & Highway to Jaisalmer',
      route: 'Jodhpur Sightseeing → Drive to Jaisalmer',
      durationNote: 'Approx. 5 hrs drive | 280 km',
      intro: 'After breakfast, climb up the Majestic Mehrangarh Fort and explore its every nook and corner, Jaswant Thada, Umaid Bhawan Palace Museum, Clock Tower and local markets before driving to Jaisalmer.',
      timeline: [
        '**Majestic Mehrangarh Fort:** After breakfast, climb up the Majestic Mehrangarh Fort and explore its every nook & corner and sweeping Blue City views.',
        '**Jaswant Thada Memorial:** Visit the serene white marble cenotaph Jaswant Thada surrounded by peaceful gardens.',
        '**Ummaid Bhawan Palace Museum:** Explore the royal museum of Ummaid Bhawan Palace displaying rare vintage cars and royal collections.',
        '**Clock Tower & Local Markets:** Visit Ghanta Ghar (Clock Tower) and browse vibrant local markets of Jodhpur.',
        '**Proceed to Jaisalmer:** Later, proceed on the smooth highway towards the Golden City of Jaisalmer.',
        '**Hotel Check-in:** Upon arrival in Jaisalmer, check in at Hotel Atithi Haveli / Hotel Gorakh Haveli.',
        '**Overnight at Jaisalmer Hotel:** Dinner and overnight stay at Hotel Atithi Haveli / Hotel Gorakh Haveli.'
      ],
      stayLocation: 'Jaisalmer (Hotel Atithi Haveli / Hotel Gorakh Haveli)',
      image: '/images/Rajasthan/rajasthan5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '04 Nov',
      title: 'Jaisalmer Golden Fort & Havelis, Desert Arabian Night, Camel Sunset & Dunes Camping',
      route: 'Jaisalmer City Sightseeing → Thar Desert Camp',
      durationNote: 'Half-Day City Sightseeing + Desert Camp',
      intro: 'In our half-day sightseeing tour visit Jaisalmer Fort, Temples, Havelis, Gadisar Lake & Vyas Chhatri. In the evening, head for a unique Desert Arabian Night experience with camel ride, cultural program, and tented stay.',
      timeline: [
        '**Half-Day City Sightseeing:** In our half-day sightseeing tour, visit the golden living Jaisalmer Fort (Sonar Qila) and ancient Jain Temples.',
        '**Heritage Havelis:** Marvel at the intricately carved stone Havelis including Patwon Ki Haveli.',
        '**Gadisar Lake & Vyas Chhatri:** Visit scenic Gadisar Lake and the ornate royal cenotaphs at Vyas Chhatri.',
        '**Desert Arabian Night Experience:** In the evening, head to Thar Desert dunes for a unique experience of the Desert Arabian night.',
        '**Tented Accommodations:** Check in to tented accommodations over the dunes (N/AC Swiss Tents).',
        '**Photogenic Sunset on Camelback:** Enjoy a photogenic sunset on camelback across the rolling golden sand dunes.',
        '**Cultural Program & Hi-Tea:** Experience evening Hi-Tea, traditional cultural programs, Kalbeliya folk dance & live music.',
        '**Vegetarian Dinner & Desert Camp Stay:** Relish a delicious vegetarian dinner and overnight stay at Desert Camp.'
      ],
      stayLocation: 'Thar Desert (Desert Camp - N/AC Swiss Tent)',
      image: '/images/Rajasthan/rajasthan6.jpg',
      meals: 'Breakfast, Evening Hi-Tea & Vegetarian Dinner'
    },
    {
      day: 7,
      date: '05 Nov',
      title: 'Desert Camp Checkout, Haunted Kuldhara Village & World\'s Only Brahma Temple Pushkar',
      route: 'Desert Camp → Kuldhara → Pushkar',
      durationNote: 'Approx. 7–8 hrs | 450 km',
      intro: 'After breakfast, check out from the desert camp and visit the mysterious abandoned Kuldhara Village. Later proceed to Pushkar, check in at the hotel, and visit the world\'s only Lord Brahma Temple.',
      timeline: [
        '**Desert Camp Checkout:** After breakfast, complete checkout from Desert Camp.',
        '**Kuldhara Abandoned Village:** Visit the intriguing 13th-century abandoned village of Kuldhara and explore its legendary ruins.',
        '**Proceed to Pushkar:** Later, proceed on the road journey across Rajasthan towards the holy pilgrimage town of Pushkar.',
        '**Hotel Check-in:** Upon arrival in Pushkar, check in at Hotel Holy Pushkar.',
        '**World\'s Only Lord Brahma Temple:** Soon after, visit the world-famous Lord Brahma Temple at Pushkar (one of the very few temples in the world dedicated to Lord Brahma).',
        '**Pushkar Sarovar & Ghats:** Stroll along the holy Pushkar Lake ghats and spiritual market lanes.',
        '**Overnight at Pushkar:** Dinner and overnight stay at Hotel Holy Pushkar.'
      ],
      stayLocation: 'Pushkar (Hotel Holy Pushkar)',
      image: '/images/Rajasthan/rajasthan7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '06 Nov',
      title: 'Drive to Jaipur via Kishangarh Marble Yard, Central Museum & Ethnic Village Evening',
      route: 'Pushkar → Kishangarh → Jaipur',
      durationNote: 'Approx. 3 hrs | 145 km',
      intro: 'After breakfast, transfer to Jaipur. On the way visit Kishangarh Dumping Yard, check into the hotel, and explore Central Museum, Birla Mandir, and Jawahar Kala Kendra before an ethnic village evening.',
      timeline: [
        '**Transfer to Jaipur:** After breakfast, transfer from Pushkar towards Jaipur.',
        '**Kishangarh Dumping Yard:** On the way, visit Kishangarh Dumping Yard (famed for its white marble slurry landscape looking like snow).',
        '**Hotel Check-in:** Upon arrival in Jaipur, check into Hotel Royal GM PLAZA.',
        '**Central Museum (Albert Hall):** Soon after, visit the Central Museum (Albert Hall) with its exquisite Indo-Saracenic architecture.',
        '**Birla Mandir & Jawahar Kala Kendra:** Visit the serene white marble Birla Mandir and arts centre Jawahar Kala Kendra.',
        '**Rajasthani Ethnic Village Evening:** From there, go for a Rajasthani culinary experience with folk music and dance at an ethnic village (Chokhi Dhani).',
        '**Overnight at Hotel:** Dinner and overnight stay at Hotel Royal GM PLAZA, Jaipur.'
      ],
      stayLocation: 'Jaipur (Hotel Royal GM PLAZA)',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 9,
      date: '07 Nov',
      title: 'Grand Pink City Circuit: Amer Fort, Jaigarh, Jal Mahal, City Palace, Hawa Mahal & Bazaars',
      route: 'Jaipur Heritage & Forts Circuit',
      durationNote: 'Full Day Heritage Tour',
      intro: 'After breakfast, embark on a full-day royal Jaipur tour visiting Amer Fort, Jaigarh, Jal Mahal, City Palace, Jantar Mantar Observatory, Hawa Mahal, and the walled Pink City & markets.',
      timeline: [
        '**Amer Fort:** After breakfast, visit the majestic Amer Fort and explore Sheesh Mahal and royal courtyards.',
        '**Jaigarh Fort:** Explore the formidable Jaigarh Fort, home to the massive historic Jaivana Cannon on wheels.',
        '**Jal Mahal:** Photo stop at the picturesque Jal Mahal floating in Man Sagar Lake.',
        '**City Palace Complex:** Visit the grand City Palace complex and explore royal courtyards, museums & heritage galleries.',
        '**Observatory (Jantar Mantar):** Visit the historic astronomical observatory (Janter - Manter) with its colossal stone instruments.',
        '**Hawa Mahal (Palace of Winds):** Marvel at the iconic pink honeycomb facade of Hawa Mahal.',
        '**Walled Pink City & Markets:** Stroll through the bustling walled Pink City streets, Johari Bazaar & local handicraft markets.',
        '**Overnight at Jaipur:** Dinner and overnight stay at Hotel Royal GM PLAZA, Jaipur.'
      ],
      stayLocation: 'Jaipur (Hotel Royal GM PLAZA)',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 10,
      date: '08 Nov',
      title: 'Relaxed Morning, Rest & Pink City Self-Exploration',
      route: 'Jaipur City',
      durationNote: 'Rest & Self Exploration',
      intro: 'After breakfast, keep the day for rest and self-exploration in Jaipur at your own family pace.',
      timeline: [
        '**Breakfast at Hotel:** Enjoy a relaxed breakfast at the hotel.',
        '**Rest & Leisure Time:** Keep the rest of the day for rest, relaxation, and unwinding.',
        '**Self-Exploration:** Explore Jaipur at your own pace — visit local cafés, boutiques, blue pottery studios or sweet shops.',
        '**Souvenir Shopping:** Opportunity for souvenir shopping in nearby bazaars.',
        '**Overnight at Jaipur:** Dinner and overnight stay at Hotel Royal GM PLAZA, Jaipur.'
      ],
      stayLocation: 'Jaipur (Hotel Royal GM PLAZA)',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 11,
      date: '09 Nov',
      title: 'Breakfast, Hotel Check-Out & Drop near Jaipur Railway Station (Tour Ends)',
      route: 'Jaipur Hotel → Jaipur Railway Station / Departure',
      durationNote: 'Tour Ends',
      intro: 'After breakfast, you will drop near Jaipur Railway Station as your 11-day Rajasthan tour comes to an end.',
      timeline: [
        '**Breakfast & Check-Out:** Enjoy breakfast at the hotel and complete check-out formalities.',
        '**Railway Station Drop:** After breakfast, you will drop at Jaipur Railway Station (The Tour Ends) (Self drop near railway station).',
        '**Tour Concludes:** Depart with cherished memories of your grand Rajasthan family tour.'
      ],
      stayLocation: 'Departure (The Tour Ends)',
      signOff: 'Until your next royal journey with Wanderphilia! 🧡',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    '10 Nights / 11 Days Air-Conditioned Accommodation (01 Double Occupancy Room & 01 Extra Bed/Mattress).',
    'Daily breakfast basis.',
    'All transfers and sightseeing by an AC Sedan 4+1 Seater Car.',
    'Driver allowance, fuel, parking charges, toll taxes, and interstate taxes.',
    'A stay at Desert Camp Jaisalmer include a camel ride, Hi-Tea, cultural programs & a vegetarian dinner.',
    'All currently applicable taxe. (No Hidden Cost).',
    'A child below 5 years is complimentary (without an extra bed).',
    'Packaged Drinking Water.( 1/2L 2 Bottles Per Head Daily.)'
  ],
  exclusions: [
    'GST @ 5% is applicable extra on total package cost.',
    'Monument entry tickets, museum entry fees and camera charges not explicitly listed.',
    'Lunches and personal beverages/refreshments.',
    'Any personal expenses like laundry, room service, telephone calls, tips or gratuities.',
    'Any costs arising due to unexpected road closures, weather conditions, or circumstances beyond control.',
    'Anything not explicitly mentioned under Inclusions.'
  ],
  thingsToCarry: [
    'Valid Government photo ID proofs for all 3 guests (Aadhaar Card / Passport / Driving License).',
    'Comfortable walking shoes or sandals for fort, palace, and temple tours.',
    'Light cotton clothing for daytime sightseeing with sunglasses, hats, and sunscreen.',
    'Light jacket or shawl for cooler evenings in Mount Abu and the Thar Desert.',
    'Personal toiletries, camera, and mobile chargers/power banks.'
  ],
  finalQuotationAmount: 103950,
  baseAmount: 99000,
  gstPercentage: 5,
  gstAmount: 4950,
  tcsPercentage: 0,
  tcsAmount: 0,
  perAdultPrice: 33000,
  childPricingNote: 'Quoted for 03 Adults on Triple Sharing basis (01 Double Occupancy Room + 01 Extra Bed/Mattress). Children below 5 years are complimentary without extra bed.'
};

export const rajasthanJignaUpdatedManualItinerary: ManualItinerary = {
  id: 'rajasthan-jigna-updated',
  slug: 'rajasthan-jigna-updated',
  title: 'Wanderphilia 10N/11D Royal Rajasthan Tour Specially Curated for Mrs. Jigna & Family',
  subtitle: '10 Nights / 11 Days • Private Rajasthan Heritage Tour (03 Adults)',
  duration: '10 Nights / 11 Days | 30 October – 9 November 2026',
  numNights: 10,
  numDays: 11,
  dates: '30 October – 9 November 2026',
  route: 'Udaipur → Mount Abu → Kumbhalgarh & Ranakpur → Jodhpur → Jaisalmer → Thar Desert → Pushkar → Jaipur',
  routeSummary: '2N Udaipur | 1N Mount Abu | 1N Jodhpur | 1N Jaisalmer | 1N Desert Camp | 1N Pushkar | 3N Jaipur',
  destination: 'Rajasthan',
  travelStyle: 'Royal Heritage, Desert & Hill Station Circuit',
  tripType: 'Customised Private Tour (03 Adults)',
  leadName: 'Mrs. Jigna & Family',
  adults: 3,
  kids: 0,
  vehicleType: 'Private AC Sedan 4+1 Seater Car with Dedicated Chauffeur',
  mealPlan: 'Daily Breakfast at all hotels + Dinners included (MAP Plan) + Desert Camp Gala Dinner',
  heroImage: '/images/Rajasthan/rajasthan1.jpeg',
  galleryImages: [
    '/images/Rajasthan/rajasthan1.jpeg',
    '/images/Rajasthan/rajasthan2.jpeg',
    '/images/Rajasthan/rajasthan3.jpeg',
    '/images/Rajasthan/rajasthan4.jpeg',
    '/images/Rajasthan/rajasthan5.jpg',
    '/images/Rajasthan/rajasthan6.jpg',
    '/images/Rajasthan/rajasthan7.jpg'
  ],
  moments: [
    'Peaceful sunset boat ride over Lake Pichola in Udaipur',
    'Grand City Palace, Saheliyon Ki Bari & Monsoon Palace in Udaipur',
    'Dilwara Marble Temples, Nakki Lake & Sunset Point in Mount Abu',
    'Great Wall of Kumbhalgarh Fort & 1,444 carved pillars of Ranakpur',
    'Majestic Mehrangarh Fort & Jaswant Thada overlooking the Blue City',
    'UNESCO Jaisalmer Golden Living Fort, Gadisar Lake & ornate Havelis',
    'Thar Desert camel ride, folk music & Swiss tent stay under the stars',
    'Mysterious 13th-century abandoned Kuldhara Village',
    'World-famous Lord Brahma Temple & sacred Pushkar Sarovar',
    'Snow-white landscape of Kishangarh Marble Dumping Yard',
    'Amer Fort, Jaigarh Fort, Jal Mahal & colourful Pink City markets'
  ],
  accommodations: [
    { city: 'Udaipur', nights: 2, hotelName: 'Revas Boutique Hotel', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Mount Abu', nights: 1, hotelName: 'H G Grandiose New', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Jodhpur', nights: 1, hotelName: 'Hotel The Blam', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Jaisalmer', nights: 1, hotelName: 'Antraa Inn', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Thar Desert', nights: 1, hotelName: 'Kk Groups', roomCategory: 'Swiss Tent with Attached Washroom (Triple Sharing)' },
    { city: 'Pushkar', nights: 1, hotelName: 'Hotel Pushkar Legacy', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' },
    { city: 'Jaipur', nights: 3, hotelName: 'Henna Heritage Resort', roomCategory: '01 Double Room + 01 Extra Bed/Mattress (AC)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '30 Oct',
      title: 'Arrival in Udaipur, Sajjangarh Monsoon Palace & Lake Pichola Sunset Boat Ride',
      route: 'Udaipur Airport / Railway Station → Hotel Check-in → Sightseeing',
      durationNote: 'Arrival & City Tour',
      intro: 'Welcome to Udaipur, the City of Lakes. You will be picked up at Udaipur Airport or Railway Station and transferred to the hotel. Check into the hotel and freshen up before visiting Sajjangarh, Bahubali Hills, and enjoying a magical sunset boat ride on Lake Pichola.',
      timeline: [
        '**Airport / Railway Station Pickup:** You will be picked up at Udaipur Airport / Railway Station and transferred to the hotel.',
        '**Hotel Check-in:** Check into Revas Boutique Hotel and freshen up.',
        '**Sajjangarh Zoological Park:** Visit Sajjangarh Zoological Park nestled in the foothills of the Aravalli hills.',
        '**Monsoon Palace (Sajjangarh Fort):** Explore the historic Monsoon Palace perched high on the hilltop offering panoramic views over Udaipur.',
        '**Bahubali Hills Excursion:** Scenic excursion to Bahubali Hills overlooking the serene waters of Lake Badi.',
        '**Lake Pichola Sunset Boat Ride:** By sunset, take a boat ride over Lake Pichola, an experience which is beyond any comparison.',
        '**Overnight at Udaipur:** Enjoy dinner and overnight stay at Revas Boutique Hotel, Udaipur.'
      ],
      stayLocation: 'Udaipur (Revas Boutique Hotel)',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '31 Oct',
      title: 'Royal Udaipur Heritage Tour: Grand City Palace, Saheliyon Ki Bari & Bagore Ki Haveli',
      route: 'Udaipur City Circuit',
      durationNote: 'Full Day Heritage Sightseeing',
      intro: 'After breakfast, embark on a full-day exploration of Udaipur’s royal heritage, visiting the iconic City Palace, gardens, historic mansions, temples, and cultural centres.',
      timeline: [
        '**Grand City Palace:** After breakfast, visit the famous City Palace complex and explore royal courtyards, chambers & museum.',
        '**Saheliyon Ki Bari:** Stroll through Saheliyon Ki Bari - "Garden of the Maids of Honour" with fountains and marble kiosks.',
        '**Bagore Ki Haveli:** Visit Bagore Ki Haveli on the waterfront of Lake Pichola at Gangaur Ghat.',
        '**Historic Jagdish Temple:** Seek blessings at the famous 17th-century Jagdish Temple dedicated to Lord Vishnu.',
        '**Maharana Pratap Smarak:** Visit Maharana Pratap Smarak at Moti Magri overlooking Fateh Sagar Lake.',
        '**Bhartiya Lok Kala Mandal:** Explore traditional Rajasthani folk arts, puppets and culture at Bhartiya Lok Kala Mandal.',
        '**Overnight at Udaipur:** Enjoy dinner and overnight stay at Revas Boutique Hotel, Udaipur.'
      ],
      stayLocation: 'Udaipur (Revas Boutique Hotel)',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '01 Nov',
      title: 'Drive to Mount Abu Hill Station: Delwara Marble Temples, Nakki Lake & Sunset Point',
      route: 'Udaipur → Mount Abu',
      durationNote: 'Approx. 3–4 hrs | 165 km',
      intro: 'After breakfast, continue to Mount Abu – the one and only hill station of Rajasthan. Upon arrival check in at the hotel, and soon after visit Delwara Temple, Nakki Lake, Tod Rock, and Sunset Point.',
      timeline: [
        '**Scenic Drive to Mount Abu:** After breakfast, continue to Mount Abu – the one and only hill station of Rajasthan.',
        '**Hotel Check-in:** Upon arrival, check in at the hotel (H G Grandiose New).',
        '**Delwara (Dilwara) Jain Temples:** Soon after, visit Delwara Temple, world-renowned for its extraordinary and intricate marble carvings.',
        '**Nakki Lake Promenade:** Stroll around picturesque Nakki Lake situated at the heart of Mount Abu.',
        '**Tod Rock (Toad Rock):** View the unique Tod Rock formation overlooking the lake.',
        '**Sunset Point:** Head to Sunset Point for spectacular evening views across the Aravalli hills.',
        '**Overnight at Mount Abu:** Enjoy dinner and overnight stay at H G Grandiose New, Mount Abu.'
      ],
      stayLocation: 'Mount Abu (H G Grandiose New)',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '02 Nov',
      title: 'Sprawling Kumbhalgarh Fort, 1444 Pillars of Ranakpur & Transfer to Jodhpur',
      route: 'Mount Abu → Kumbhalgarh → Ranakpur → Jodhpur',
      durationNote: 'Approx. 6–7 hrs | 280 km',
      intro: 'After breakfast, transfer to Jodhpur. On the way visit Kumbhalgarh to explore the sprawling fort, and after lunch take a trip to Ranakpur Jain Temple before proceeding to Jodhpur.',
      timeline: [
        '**Transfer towards Jodhpur:** After breakfast, check out from Mount Abu and transfer towards Jodhpur.',
        '**Sprawling Kumbhalgarh Fort:** On the way, visit Kumbhalgarh and explore the sprawling Kumbhalgarh Fort with its great defensive walls.',
        '**Lunch Break:** Enjoy a relaxed lunch break amidst the Aravali Ranges.',
        '**1444 Pillars of Ranakpur:** After lunch, take a trip to Ranakpur for its 1444 differently carved pillars of Jain Temple surrounded by tremendous valleys of Aravali Ranges.',
        '**Highway to the Blue City:** Later proceed to Jodhpur through scenic desert terrain.',
        '**Jodhpur Hotel Check-in:** Upon arrival in Jodhpur, check into Hotel The Blam.',
        '**Overnight at Jodhpur Hotel:** Dinner and overnight stay at Hotel The Blam, Jodhpur.'
      ],
      stayLocation: 'Jodhpur (Hotel The Blam)',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '03 Nov',
      title: 'Majestic Mehrangarh Fort, Jaswant Thada, Umaid Bhawan & Highway to Jaisalmer',
      route: 'Jodhpur Sightseeing → Drive to Jaisalmer',
      durationNote: 'Approx. 5 hrs drive | 280 km',
      intro: 'After breakfast, climb up the Majestic Mehrangarh Fort and explore its every nook and corner, Jaswant Thada, Umaid Bhawan Palace Museum, Clock Tower and local markets before driving to Jaisalmer.',
      timeline: [
        '**Majestic Mehrangarh Fort:** After breakfast, climb up the Majestic Mehrangarh Fort and explore its every nook & corner and sweeping Blue City views.',
        '**Jaswant Thada Memorial:** Visit the serene white marble cenotaph Jaswant Thada surrounded by peaceful gardens.',
        '**Ummaid Bhawan Palace Museum:** Explore the royal museum of Ummaid Bhawan Palace displaying rare vintage cars and royal collections.',
        '**Clock Tower & Local Markets:** Visit Ghanta Ghar (Clock Tower) and browse vibrant local markets of Jodhpur.',
        '**Proceed to Jaisalmer:** Later, proceed on the smooth highway towards the Golden City of Jaisalmer.',
        '**Hotel Check-in:** Upon arrival in Jaisalmer, check in at Antraa Inn.',
        '**Overnight at Jaisalmer Hotel:** Dinner and overnight stay at Antraa Inn, Jaisalmer.'
      ],
      stayLocation: 'Jaisalmer (Antraa Inn)',
      image: '/images/Rajasthan/rajasthan5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '04 Nov',
      title: 'Jaisalmer Golden Fort & Havelis, Desert Arabian Night, Camel Sunset & Dunes Camping',
      route: 'Jaisalmer City Sightseeing → Thar Desert Camp',
      durationNote: 'Half-Day City Sightseeing + Desert Camp',
      intro: 'In our half-day sightseeing tour visit Jaisalmer Fort, Temples, Havelis, Gadisar Lake & Vyas Chhatri. In the evening, head for a unique Desert Arabian Night experience with camel ride, cultural program, and tented stay.',
      timeline: [
        '**Half-Day City Sightseeing:** In our half-day sightseeing tour, visit the golden living Jaisalmer Fort (Sonar Qila) and ancient Jain Temples.',
        '**Heritage Havelis:** Marvel at the intricately carved stone Havelis including Patwon Ki Haveli.',
        '**Gadisar Lake & Vyas Chhatri:** Visit scenic Gadisar Lake and the ornate royal cenotaphs at Vyas Chhatri.',
        '**Desert Arabian Night Experience:** In the evening, head to Thar Desert dunes for a unique experience of the Desert Arabian night.',
        '**Tented Accommodations:** Check in to tented accommodations over the dunes at Kk Groups (Swiss Tents).',
        '**Photogenic Sunset on Camelback:** Enjoy a photogenic sunset on camelback across the rolling golden sand dunes.',
        '**Cultural Program & Hi-Tea:** Experience evening Hi-Tea, traditional cultural programs, Kalbeliya folk dance & live music.',
        '**Vegetarian Dinner & Desert Camp Stay:** Relish a delicious vegetarian dinner and overnight stay at Kk Groups Desert Camp.'
      ],
      stayLocation: 'Thar Desert (Kk Groups - Swiss Tent)',
      image: '/images/Rajasthan/rajasthan6.jpg',
      meals: 'Breakfast, Evening Hi-Tea & Vegetarian Dinner'
    },
    {
      day: 7,
      date: '05 Nov',
      title: 'Desert Camp Checkout, Haunted Kuldhara Village & World\'s Only Brahma Temple Pushkar',
      route: 'Desert Camp → Kuldhara → Pushkar',
      durationNote: 'Approx. 7–8 hrs | 450 km',
      intro: 'After breakfast, check out from the desert camp and visit the mysterious abandoned Kuldhara Village. Later proceed to Pushkar, check in at the hotel, and visit the world\'s only Lord Brahma Temple.',
      timeline: [
        '**Desert Camp Checkout:** After breakfast, complete checkout from Desert Camp.',
        '**Kuldhara Abandoned Village:** Visit the intriguing 13th-century abandoned village of Kuldhara and explore its legendary ruins.',
        '**Proceed to Pushkar:** Later, proceed on the road journey across Rajasthan towards the holy pilgrimage town of Pushkar.',
        '**Hotel Check-in:** Upon arrival in Pushkar, check in at Hotel Pushkar Legacy.',
        '**World\'s Only Lord Brahma Temple:** Soon after, visit the world-famous Lord Brahma Temple at Pushkar (one of the very few temples in the world dedicated to Lord Brahma).',
        '**Pushkar Sarovar & Ghats:** Stroll along the holy Pushkar Lake ghats and spiritual market lanes.',
        '**Overnight at Pushkar:** Dinner and overnight stay at Hotel Pushkar Legacy.'
      ],
      stayLocation: 'Pushkar (Hotel Pushkar Legacy)',
      image: '/images/Rajasthan/rajasthan7.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '06 Nov',
      title: 'Drive to Jaipur via Kishangarh Marble Yard, Central Museum & Ethnic Village Evening',
      route: 'Pushkar → Kishangarh → Jaipur',
      durationNote: 'Approx. 3 hrs | 145 km',
      intro: 'After breakfast, transfer to Jaipur. On the way visit Kishangarh Dumping Yard, check into the hotel, and explore Central Museum, Birla Mandir, and Jawahar Kala Kendra before an ethnic village evening.',
      timeline: [
        '**Transfer to Jaipur:** After breakfast, transfer from Pushkar towards Jaipur.',
        '**Kishangarh Dumping Yard:** On the way, visit Kishangarh Dumping Yard (famed for its white marble slurry landscape looking like snow).',
        '**Hotel Check-in:** Upon arrival in Jaipur, check into Henna Heritage Resort.',
        '**Central Museum (Albert Hall):** Soon after, visit the Central Museum (Albert Hall) with its exquisite Indo-Saracenic architecture.',
        '**Birla Mandir & Jawahar Kala Kendra:** Visit the serene white marble Birla Mandir and arts centre Jawahar Kala Kendra.',
        '**Rajasthani Ethnic Village Evening:** From there, go for a Rajasthani culinary experience with folk music and dance at an ethnic village (Chokhi Dhani).',
        '**Overnight at Hotel:** Dinner and overnight stay at Henna Heritage Resort, Jaipur.'
      ],
      stayLocation: 'Jaipur (Henna Heritage Resort)',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 9,
      date: '07 Nov',
      title: 'Grand Pink City Circuit: Amer Fort, Jaigarh, Jal Mahal, City Palace, Hawa Mahal & Bazaars',
      route: 'Jaipur Heritage & Forts Circuit',
      durationNote: 'Full Day Heritage Tour',
      intro: 'After breakfast, embark on a full-day royal Jaipur tour visiting Amer Fort, Jaigarh, Jal Mahal, City Palace, Jantar Mantar Observatory, Hawa Mahal, and the walled Pink City & markets.',
      timeline: [
        '**Amer Fort:** After breakfast, visit the majestic Amer Fort and explore Sheesh Mahal and royal courtyards.',
        '**Jaigarh Fort:** Explore the formidable Jaigarh Fort, home to the massive historic Jaivana Cannon on wheels.',
        '**Jal Mahal:** Photo stop at the picturesque Jal Mahal floating in Man Sagar Lake.',
        '**City Palace Complex:** Visit the grand City Palace complex and explore royal courtyards, museums & heritage galleries.',
        '**Observatory (Jantar Mantar):** Visit the historic astronomical observatory (Janter - Manter) with its colossal stone instruments.',
        '**Hawa Mahal (Palace of Winds):** Marvel at the iconic pink honeycomb facade of Hawa Mahal.',
        '**Walled Pink City & Markets:** Stroll through the bustling walled Pink City streets, Johari Bazaar & local handicraft markets.',
        '**Overnight at Jaipur:** Dinner and overnight stay at Henna Heritage Resort, Jaipur.'
      ],
      stayLocation: 'Jaipur (Henna Heritage Resort)',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 10,
      date: '08 Nov',
      title: 'Relaxed Morning, Rest & Pink City Self-Exploration',
      route: 'Jaipur City',
      durationNote: 'Rest & Self Exploration',
      intro: 'After breakfast, keep the day for rest and self-exploration in Jaipur at your own family pace.',
      timeline: [
        '**Breakfast at Hotel:** Enjoy a relaxed breakfast at the hotel.',
        '**Rest & Leisure Time:** Keep the rest of the day for rest, relaxation, and unwinding.',
        '**Self-Exploration:** Explore Jaipur at your own pace — visit local cafés, boutiques, blue pottery studios or sweet shops.',
        '**Souvenir Shopping:** Opportunity for souvenir shopping in nearby bazaars.',
        '**Overnight at Jaipur:** Dinner and overnight stay at Henna Heritage Resort, Jaipur.'
      ],
      stayLocation: 'Jaipur (Henna Heritage Resort)',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 11,
      date: '09 Nov',
      title: 'Breakfast, Hotel Check-Out & Drop near Jaipur Railway Station (Tour Ends)',
      route: 'Jaipur Hotel → Jaipur Railway Station / Departure',
      durationNote: 'Tour Ends',
      intro: 'After breakfast, you will drop near Jaipur Railway Station as your 11-day Rajasthan tour comes to an end.',
      timeline: [
        '**Breakfast & Check-Out:** Enjoy breakfast at the hotel and complete check-out formalities.',
        '**Railway Station Drop:** After breakfast, you will drop at Jaipur Railway Station (The Tour Ends) (Self drop near railway station).',
        '**Tour Concludes:** Depart with cherished memories of your grand Rajasthan family tour.'
      ],
      stayLocation: 'Departure (The Tour Ends)',
      signOff: 'Until your next royal journey with Wanderphilia! 🧡',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    '10 Nights / 11 Days Air-Conditioned Accommodation (01 Double Occupancy Room & 01 Extra Bed/Mattress).',
    'Daily breakfast basis.',
    '9 Days Sedan Car & 11th Day Hotel to Station Drop.',
    'All transfers and sightseeing by an AC Sedan 4+1 Seater Car.',
    'Driver allowance, fuel, parking charges, toll taxes, and interstate taxes.',
    'A stay at Desert Camp Jaisalmer include a camel ride, Hi-Tea, cultural programs & a vegetarian dinner.',
    'All currently applicable taxe. (No Hidden Cost).',
    'A child below 5 years is complimentary (without an extra bed).',
    'Packaged Drinking Water.( 1/2L 2 Bottles Per Head Daily.)'
  ],
  exclusions: [
    'GST @ 5% is applicable extra on total package cost.',
    'Monument entry tickets, museum entry fees and camera charges not explicitly listed.',
    'Lunches and personal beverages/refreshments.',
    'Any personal expenses like laundry, room service, telephone calls, tips or gratuities.',
    'Any costs arising due to unexpected road closures, weather conditions, or circumstances beyond control.',
    'Anything not explicitly mentioned under Inclusions.'
  ],
  thingsToCarry: [
    'Valid Government photo ID proofs for all 3 guests (Aadhaar Card / Passport / Driving License).',
    'Comfortable walking shoes or sandals for fort, palace, and temple tours.',
    'Light cotton clothing for daytime sightseeing with sunglasses, hats, and sunscreen.',
    'Light jacket or shawl for cooler evenings in Mount Abu and the Thar Desert.',
    'Personal toiletries, camera, and mobile chargers/power banks.'
  ],
  finalQuotationAmount: 113400,
  baseAmount: 108000,
  gstPercentage: 5,
  gstAmount: 5400,
  tcsPercentage: 0,
  tcsAmount: 0,
  perAdultPrice: 36000,
  childPricingNote: 'Quoted for 03 Adults on Triple Sharing basis (01 Double Occupancy Room + 01 Extra Bed/Mattress). Children below 5 years are complimentary without extra bed.',
  enableOnlineBooking: false
};

export const rajasthanSachinManualItinerary: ManualItinerary = {
  id: 'wp-041c1bdc',
  slug: 'rajasthan-sachin-yadav-family-trip',
  title: '7 Nights / 8 Days Rajasthan Tour Itinerary',
  subtitle: 'RAJASTHAN TOUR ITINERARY',
  duration: '7 Nights / 8 Days | 14th Nov to 21st Nov 2026',
  numNights: 7,
  numDays: 8,
  dates: '14th Nov to 21st Nov 2026',
  route: 'Jodhpur → Jaisalmer → Jodhpur → Jawai → Udaipur',
  routeSummary: '2N Jaisalmer | 2N Jodhpur | 1N Jawai | 2N Udaipur',
  destination: 'Rajasthan',
  travelStyle: 'Family Vacation',
  tripType: 'Customised Private Tour (2 Adults + 1 Child)',
  leadName: 'Mr Sachin Yadav',
  adults: 2,
  kids: 1,
  kidsDetails: '1 Child (with Dedicated Extra Bed)',
  perAdultPrice: 49900,
  perKidPrice: 29360,
  childPricingNote: '1 Child (with Dedicated Extra Bed): ₹29,360 + 5% GST (₹1,468) = ₹30,828/-',
  baseAmount: 129160,
  gstPercentage: 5,
  gstAmount: 6458,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 135618,
  vehicleType: 'Private AC Sedan / Ertiga with Dedicated Tour Chauffeur',
  mealPlan: 'Breakfast & Dinner (MAP Plan) (Breakfast except Day 1)',
  heroImage: '/images/Rajasthan/rajasthan1.jpeg',
  galleryImages: [
    '/images/Rajasthan/rajasthan1.jpeg',
    '/images/Rajasthan/rajasthan2.jpeg',
    '/images/Rajasthan/rajasthan3.jpeg',
    '/images/Rajasthan/rajasthan4.jpeg',
    '/images/Rajasthan/rajasthan5.jpg',
    '/images/Rajasthan/rajasthan6.jpg'
  ],
  moments: [
    'Sam Dunes Sunset Camel Safari & Desert Folk Dance',
    'UNESCO Jaisalmer Golden Sandstone Fort Walking Tour',
    'Intricate Patwon Ki Haveli & Royal Bada Bagh Cenotaphs',
    'Gadisar Lake 4-Seater Sunset Pedal Boating',
    'Jodhpur Iconic Blue City Lanes & Panchatiya Hills Sunset',
    'Grand Mehrangarh Fort & Marble Jaswant Thada',
    'Umaid Bhawan Palace & Royal Vintage Car Collection',
    'Mandore Garden Evening Cultural Light & Sound Show',
    'Open 4x4 Gypsy Wildlife Leopard Safari in Jawai Granite Hills',
    'Scenic Lake Pichola Sunset Boat Ride & Jag Mandir Island',
    'Majestic Udaipur City Palace & Saheliyon Ki Bari Fountains',
    'Hilltop Sajjangarh Monsoon Palace Sunset Panorama'
  ],
  accommodations: [
    { city: 'Jaisalmer (Sam Dunes)', nights: 1, hotelName: 'Lakhmana Desert Camp', roomCategory: 'Luxury Tent' },
    { city: 'Jaisalmer (City)', nights: 1, hotelName: 'Antra Inn Hotel', roomCategory: 'Deluxe Rooms' },
    { city: 'Jodhpur', nights: 2, hotelName: 'Heritage Bagh', roomCategory: 'Deluxe Rooms' },
    { city: 'Jawai', nights: 1, hotelName: 'Thour Nature Resort Jawai', roomCategory: 'Deluxe Room' },
    { city: 'Udaipur', nights: 2, hotelName: 'Skk Blue Hotel & Spa', roomCategory: 'Deluxe City View Rooms' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '14 Nov',
      title: 'Journey from Jodhpur to Jaisalmer with Sam Dunes & Sunset Camel Safari',
      route: 'Jodhpur → Jaisalmer',
      durationNote: 'Approx. 285 KM | 4.5 - 5 Hrs Drive',
      timeline: [
        '**Arrival in Jodhpur & Transfer to Sam Dunes**: Arrival at Jodhpur Airport / Railway Station, meet our tour representative and proceed for your scenic drive to Jaisalmer.',
        '**Sam Dunes Desert Experience**: Experience the Sam Dunes with stunning desert sunsets, camel safaris, cultural folk dance performances and desert camping.',
        '**Check-in & Dinner**: Complete smooth hotel check-in formalities and refresh at Lakhmana Desert Camp, Sam Dunes.',
        '**Overnight Stay**: Enjoy dinner and a comfortable overnight stay at Lakhmana Desert Camp, Sam Dunes, Jaisalmer.'
      ],
      stayLocation: 'Lakhmana Desert Camp, Sam Dunes, Jaisalmer',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Dinner Only'
    },
    {
      day: 2,
      date: '15 Nov',
      title: 'Jaisalmer Golden Fort, Patwon Ki Haveli, Bada Bagh & Gadisar Lake Pedal Boating',
      route: 'Jaisalmer',
      timeline: [
        '**Morning Breakfast & Transfer to City**: Enjoy breakfast at the desert camp before transferring to Jaisalmer city.',
        '**Jaisalmer Fort**: Explore the magnificent Jaisalmer Fort, showcasing golden sandstone architecture, Jain temples and royal heritage.',
        '**Patwon Ki Haveli & Museum**: Explore Patwon Ki Haveli, showcasing intricate jharokhas, heritage art and traditional craftsmanship.',
        '**Bada Bagh Cenotaphs**: Explore Bada Bagh’s magnificent royal cenotaphs and historic sandstone architecture.',
        '**Gadisar Lake Pedal Boating**: Enjoy a relaxing 4-seater pedal boat ride on Gadisar Lake and scenic sunset views.',
        '**Check-in & Overnight**: Complete smooth check-in formalities and enjoy dinner and an overnight stay at Antra Inn Hotel, Jaisalmer.'
      ],
      optionalNote: 'NOTE: Tasthastu Cafe dining experience near Gadisar Lake is optional.',
      stayLocation: 'Antra Inn Hotel, Jaisalmer',
      image: '/images/Rajasthan/rajasthan2.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '16 Nov',
      title: 'Scenic Drive from Jaisalmer to Jodhpur, Blue City Tour & Sunset at Panchatiya Hills',
      route: 'Jaisalmer → Jodhpur',
      durationNote: 'Approx. 285 KM | 4.5 - 5 Hrs Drive',
      timeline: [
        '**Breakfast & Check-out**: Enjoy a wholesome breakfast and complete check-out formalities in Jaisalmer.',
        '**Scenic Drive to Jodhpur**: Depart from Jaisalmer and proceed on a scenic drive towards Jodhpur.',
        '**Check-in at Jodhpur**: Complete smooth check-in formalities and refresh at Heritage Bagh, Jodhpur.',
        '**Blue City Walking Tour**: Explore Jodhpur’s iconic Blue City winding lanes, vibrant indigo houses and local bazaars.',
        '**Panchatiya Hills Sunset**: Enjoy panoramic golden-hour sunset views over Jodhpur city from Panchatiya Hills.',
        '**Dinner & Overnight**: Enjoy dinner and a comfortable overnight stay at Heritage Bagh, Jodhpur.'
      ],
      stayLocation: 'Heritage Bagh, Jodhpur',
      image: '/images/Rajasthan/rajasthan3.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '17 Nov',
      title: 'Mehrangarh Fort, Umaid Bhawan Palace, Jaswant Thada & Mandore Garden Light Show',
      route: 'Jodhpur',
      timeline: [
        '**Breakfast at Hotel**: Enjoy breakfast at Heritage Bagh before proceeding for Jodhpur’s royal sightseeing.',
        '**Mehrangarh Fort & Palaces**: Explore the colossal Mehrangarh Fort, Sheesh Mahal, Phool Mahal and royal museum collections.',
        '**Jaswant Thada Memorial**: Visit the serene white marble cenotaph of Jaswant Thada surrounded by peaceful lakeside gardens.',
        '**Umaid Bhawan Palace & Vintage Cars**: Discover royal artefacts, vintage automobile collections and the heritage museum at Umaid Bhawan Palace.',
        '**Mandore Garden Light Show**: Enjoy the engaging evening sound and light show celebrating Rajasthan’s rich culture and heritage.',
        '**Dinner & Overnight**: Return to Heritage Bagh for dinner and an overnight stay in Jodhpur.'
      ],
      optionalNote: 'NOTE: Mehrangarh Fort Zipline & Rao Jodha Desert Rock Park is optional.',
      stayLocation: 'Heritage Bagh, Jodhpur',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '18 Nov',
      title: 'Journey to Jawai Granite Hills, Kaylana Lake & Open 4x4 Wildlife Leopard Safari',
      route: 'Jodhpur → Jawai',
      durationNote: 'Approx. 150 KM | 3 - 3.5 Hrs Drive',
      timeline: [
        '**Breakfast & Scenic Drive to Jawai**: Enjoy breakfast, complete check-out, and embark on a scenic drive to the rugged granite wilderness of Jawai.',
        '**Kaylana Lake & Countryside Landscapes**: En-route visit to peaceful Kaylana Lake and scenic countryside reservoirs.',
        '**Check-in at Jawai Resort**: Complete smooth check-in formalities and refresh at Thour Nature Resort Jawai.',
        '**Open 4x4 Jawai Wildlife Safari**: Board an open 4x4 Gypsy safari across rugged granite hills to spot wild leopards, crocodiles at Jawai Dam, and migratory birds.',
        '**Dinner & Overnight**: Enjoy a traditional Rajasthani dinner and overnight stay at Thour Nature Resort Jawai.'
      ],
      stayLocation: 'Thour Nature Resort Jawai',
      image: '/images/Rajasthan/rajasthan5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '19 Nov',
      title: 'Drive from Jawai to Udaipur, Historic Jagdish Mandir & Lake Pichola Boat Ride',
      route: 'Jawai → Udaipur',
      durationNote: 'Approx. 140 KM | 3 - 3.5 Hrs Drive',
      timeline: [
        '**Breakfast & Drive to Udaipur**: After breakfast, check out from Jawai and drive through the Aravalli hills towards Udaipur.',
        '**Check-in at Udaipur**: Complete smooth check-in formalities and refresh at Skk Blue Hotel & Spa, Udaipur.',
        '**Jagdish Mandir Temple**: Visit the historic 17th-century Jagdish Temple renowned for its intricate stone carvings and architecture.',
        '**Lake Pichola Sunset Boat Cruise**: Board a scenic boat ride across Lake Pichola offering panoramic views of the Lake Palace and surrounding palaces.',
        '**Jag Mandir Island Palace**: Explore the island palace of Jag Mandir and enjoy romantic views across the tranquil waters.',
        '**Dinner & Overnight**: Enjoy dinner and an overnight stay at Skk Blue Hotel & Spa, Udaipur.'
      ],
      stayLocation: 'Skk Blue Hotel & Spa, Udaipur',
      image: '/images/Rajasthan/rajasthan6.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '20 Nov',
      title: 'Udaipur City Palace, Saheliyon Ki Bari, Sajjangarh Monsoon Palace & Shilpgram',
      route: 'Udaipur',
      timeline: [
        '**Breakfast at Hotel**: Enjoy breakfast at Skk Blue Hotel & Spa before exploring Udaipur’s royal heritage.',
        '**Udaipur City Palace**: Explore the grand City Palace complex, royal courtyards, crystal gallery and elevated lake balconies.',
        '**Saheliyon Ki Bari Gardens**: Stroll through the historic royal gardens featuring marble elephants, fountains and lotus pools.',
        '**Sajjangarh Monsoon Palace**: Ascend to the hilltop Monsoon Palace for breathtaking panoramic views of Udaipur’s lakes and Aravalli hills.',
        '**Shilpgram Rural Arts Complex**: Discover traditional Rajasthani handicrafts, pottery, folk performances and tribal heritage.',
        '**Dinner & Overnight**: Enjoy dinner and an overnight stay at Skk Blue Hotel & Spa, Udaipur.'
      ],
      stayLocation: 'Skk Blue Hotel & Spa, Udaipur',
      image: '/images/Rajasthan/rajasthan1.jpeg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '21 Nov',
      title: 'Morning Leisure, Local Shopping & Departure Transfer to Udaipur Airport',
      route: 'Udaipur Hotel → Udaipur Airport (UDR)',
      timeline: [
        '**Breakfast & Check-out**: Enjoy a relaxed breakfast at the hotel and complete check-out formalities.',
        '**Local Shopping & Souvenirs**: Spend time exploring Udaipur’s local markets for authentic miniature paintings, silver jewellery and souvenirs.',
        '**Airport Departure Transfer**: Meet your dedicated driver and transfer to Udaipur Maharana Pratap Airport (UDR) for your flight home carrying cherished royal Rajasthan memories!'
      ],
      stayLocation: 'Departure',
      signOff: 'Until your next royal adventure — Wanderphilia style. 🧡',
      image: '/images/Rajasthan/rajasthan4.jpeg',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    'Private dedicated air-conditioned vehicle for 8 Days for all transfers, sightseeing and intercity travel as per itinerary.',
    'Experienced, verified and courteous professional tour chauffeur throughout the journey.',
    '7 Nights accommodation in handpicked properties as specified (1N Lakhmana Desert Camp Sam Dunes, 1N Antra Inn Jaisalmer, 2N Heritage Bagh Jodhpur, 1N Thour Nature Resort Jawai, 2N Skk Blue Hotel & Spa Udaipur).',
    'Daily Breakfast at all hotels + Dinners as specified in the itinerary (Breakfast except Day 1).',
    'Sam Dunes Thar Desert Experience: Desert sunset, camel safari, Rajasthani cultural folk dance performances, evening bonfire and buffet dinner.',
    'Jaisalmer Golden Sandstone Fort & ancient Jain Temples heritage exploration.',
    'Patwon Ki Haveli & Heritage Museum visit in Jaisalmer.',
    'Bada Bagh Royal Sandstone Cenotaphs sightseeing.',
    'Gadisar Lake 4-Seater Sunset Pedal Boat Ride in Jaisalmer.',
    'Jodhpur Iconic Blue City Heritage Walking Tour through historic indigo lanes.',
    'Panchatiya Hills Golden Hour Sunset Panorama in Jodhpur.',
    'Mehrangarh Fort, Sheesh Mahal, Phool Mahal & Royal Museum exploration in Jodhpur.',
    'Serene Jaswant Thada white marble memorial & lakeside garden visit.',
    'Umaid Bhawan Palace Heritage Museum & Royal Vintage Car Collection visit.',
    'Mandore Garden Evening Cultural Sound & Light Show in Jodhpur.',
    'En-route Kaylana Lake and countryside scenic reservoir stop.',
    'Open 4x4 Gypsy Wildlife & Leopard Safari in Jawai Granite Hills & Jawai Dam.',
    'Historic 17th-Century Jagdish Mandir Temple visit in Udaipur.',
    'Scenic Lake Pichola Sunset Boat Ride in Udaipur.',
    'Jag Mandir Island Palace visit and exploration.',
    'Grand Udaipur City Palace & Museum complex royal tour.',
    'Saheliyon Ki Bari historic royal gardens with marble fountains & lotus pools.',
    'Hilltop Sajjangarh Monsoon Palace panoramic sunset experience.',
    'Shilpgram Rural Arts and Crafts Complex cultural exploration.',
    'All toll taxes, parking fees, interstate permits, fuel charges and driver allowances.',
    'Dedicated Wanderphilia 24x7 trip coordination and concierge assistance throughout the journey.'
  ],
  exclusions: [
    '5% GST is applicable extra on total package cost.',
    'Flight tickets (Airfare) and rail tickets.',
    'Monument entry tickets, museum entry fees and camera charges not explicitly listed.',
    'Lunches and personal beverages/refreshments.',
    'Any personal expenses like laundry, room service, telephone calls, tips or gratuities.',
    'Optional activities (Mehrangarh Zipline, Rao Jodha Desert Park, Tasthastu Cafe).',
    'Anything not explicitly mentioned under Inclusions.'
  ],
  thingsToCarry: [
    'Valid Government photo ID proofs for all travelers (Aadhaar / Passport / Driving License).',
    'Comfortable walking shoes or sandals for fort and palace walking tours.',
    'Light cotton clothing for daytime sightseeing with sunglasses, hat and sunscreen.',
    'Light jacket / shawl for cool evenings in Sam Dunes and Jawai.',
    'Camera with extra memory cards to capture Rajasthan’s magnificent heritage and wildlife.'
  ]
};

export const alibaugCorporateEscapeManualItinerary: ManualItinerary = {
  id: 'alibaug-corporate-escape',
  slug: 'the-coastal-unplug-corporate-camping-escape',
  title: 'The Coastal Unplug: Corporate Camping Escape',
  subtitle: 'Surf. Connect. Celebrate. Repeat. · 1 Night / 2 Days (17th Nov Sat – 18th Nov Sun)',
  duration: '1 Night / 2 Days | 17th Nov (Sat) – 18th Nov (Sun)',
  numNights: 1,
  numDays: 2,
  dates: '17th Nov (Sat) – 18th Nov (Sun)',
  route: 'Private Revdanda Beach, Alibaug',
  routeSummary: '1N Beachfront Camping & Surfing at Revdanda Beach, Alibaug',
  destination: 'Alibaug, Maharashtra',
  travelStyle: 'Corporate Offsite & Team Bonding Escape',
  tripType: 'Curated Corporate Experience',
  leadName: 'Corporate Team',
  vehicleType: 'Self-Drive / AC Coach Available on Request',
  mealPlan: 'Welcome Refreshments, Evening High-Tea, Dinner Buffet & Morning Breakfast',
  heroImage: '/images/alibaug/hero.jpg',
  galleryImages: [
    '/images/alibaug/hero.jpg',
    '/images/alibaug/beach-tents.jpg',
    '/images/alibaug/beach-camping-sunset.jpg',
    '/images/alibaug/beach-cinema-night.jpg',
    '/images/alibaug/dj-night.jpg',
    '/images/alibaug/bonfire-music.jpg',
    '/images/alibaug/dinner-stars.jpg',
    '/images/alibaug/cinema-stars.jpg',
    '/images/alibaug/surfing-lesson.jpg',
    '/images/alibaug/surfing-action.jpg',
    '/images/alibaug/surfing-boards.jpg',
    '/images/alibaug/morning-breakfast.jpg'
  ],
  moments: [
    'Beachfront Camping Tents under coastal coconut palms at Revdanda Beach',
    'Golden Hour Sundowner Social with curated music & chilled coastal vibes',
    'Energetic Corporate Team Challenges, Icebreakers & Group Games',
    'Lively Coastal DJ Night Session & Open Dance Floor',
    'Hearty Dinner Buffet Under the Stars with Barbecue & Local Flavours',
    'Intimate Beach Bonfire & Acoustic Live Music Sing-Alongs',
    'Cinema Beneath the Stars: Open-air movie screening with cozy setup',
    'Optional Morning Surfing: 90-Min Guided Surfing with Certified Instructors (₹1,500/person)',
    'Relaxed Morning Breakfast with Ocean Breeze & Team Memories'
  ],
  highlights: [
    'Beachfront Camping Tents under coastal coconut palms at Revdanda Beach',
    'Golden Hour Sundowner Social with curated music & chilled coastal vibes',
    'Energetic Corporate Team Challenges, Icebreakers & Group Games',
    'Lively Coastal DJ Night Session & Open Dance Floor',
    'Hearty Dinner Buffet Under the Stars with Barbecue & Local Flavours',
    'Intimate Beach Bonfire & Acoustic Live Music Sing-Alongs',
    'Cinema Beneath the Stars: Open-air movie screening with cozy setup',
    'Optional Morning Surfing: 90-Min Guided Surfing with Certified Instructors (₹1,500/person)',
    'Relaxed Morning Breakfast with Ocean Breeze & Team Memories'
  ],
  accommodations: [
    {
      city: 'Alibaug (Revdanda Beach)',
      nights: 1,
      hotelName: 'Private Revdanda Beach Campsite',
      roomCategory: 'Beachfront Camping Tents with Bedding, Pillows & Fleece Blankets'
    }
  ],
  childPricingNote: '100% full payment is required at the time of booking to confirm this event. Surfing is available as an optional morning activity at ₹1,500 per person.',
  dayPlans: [
    {
      day: 1,
      date: '17 Nov (Sat)',
      title: 'Day 1 | 17 Nov (Sat) Check In, Connect & Celebrate',
      route: 'Arrival at Private Revdanda Beach, Alibaug',
      durationNote: 'Check-in from 4:00 PM',
      intro: 'An experience designed to bring people closer beyond the workplace — where the evening unfolds through sundowners, team challenges, music, great food, a bonfire, and a movie under the stars.',
      timeline: [
        '**4:00 PM | Welcome to the Coast**: Arrive at Private Revdanda Beach, and check into your camping tents. Settle in, freshen up, and soak in the relaxed coastal atmosphere with welcome refreshments and evening snacks.',
        '**5:00 PM | The Sundowner Social**: Ease into the evening with music, conversations, refreshing drinks, and sunset moments. A chance for everyone to switch off from work mode and get into holiday mode.',
        '**5:45 PM | Team Play — Let the Games Begin!**: Get everyone involved in an energetic session of icebreakers, team challenges, fun competitions, and group games. Split into teams, bring out the competitive spirit, and create memorable team moments.',
        '**7:00 PM | Coastal Beats — DJ Session**: Turn up the energy with a lively DJ session. Let the team hit the dance floor, unwind, and celebrate together in a fun, informal setting.',
        '**8:15 PM | Dinner Under the Stars**: Enjoy a hearty dinner with the group, taking a break from the music to recharge and enjoy good food and even better company.',
        '**9:15 PM | Bonfire & Live Music**: Gather around the bonfire for a more intimate evening of live acoustic music, sing-alongs, shared stories, and easy conversations. A slower, more personal chapter of the experience.',
        '**10:15 PM | Cinema Beneath the Stars**: Wind down with an outdoor movie screening under the night sky. Bring out the blankets, grab a comfortable spot, and end the evening with a shared cinematic experience by the coast.',
        '**11:45 PM | Night at the Campsite**: Retire to your tents after an evening filled with music, laughter, and memories made together.'
      ],
      sections: [
        {
          title: 'Evening Highlights & Experiences:',
          items: [
            'Sunset moments over the Arabian Sea at Revdanda Beach',
            'Curated corporate team challenges & competitive fun games',
            'High-energy coastal DJ session & open dance floor',
            'Beach bonfire circle with acoustic live guitarist & sing-alongs',
            'Outdoor open-air projector movie screening under the stars'
          ],
          type: 'celebration'
        }
      ],
      stayLocation: 'Private Revdanda Beach Campsite, Alibaug',
      image: '/images/alibaug/hero.jpg',
      meals: 'Welcome Refreshments, Evening Snacks & Dinner Buffet'
    },
    {
      day: 2,
      date: '18 Nov (Sun)',
      title: 'Day 2 | 18 Nov (Sun) Wake Up to the Waves & Surfing Experience',
      route: 'Revdanda Beach, Alibaug',
      durationNote: 'Morning Surfing & Check-out by 10:30 AM',
      intro: 'Wake up to the sound of ocean waves and crisp coastal air. Gear up for an exhilarating surfing session or enjoy a slow, peaceful morning by the coast.',
      timeline: [
        '**7:00 AM | Optional Surfing Experience**: Start the morning with an exciting introduction to surfing at Revdanda Beach. Learn the basics, warm up with the instructor, and try catching your first wave! (Optional add-on: ₹1,500 per person for a 90-minute session; subject to wave conditions and confirmed batch timing).',
        '**8:45 AM | Breakfast & Easy Mornings**: Refuel with breakfast, tea or coffee, exchange stories from the previous evening, and enjoy a relaxed start to the day. Non-surfers can enjoy their morning relaxing at the campsite.',
        '**9:30 AM | Final Moments & Check-Out**: Capture the last group photographs, enjoy some final conversations, pack up, and check out by 10:30 AM, subject to campsite policy.'
      ],
      sections: [
        {
          title: 'Optional Surfing Session Details (₹1,500/person):',
          note: 'Revdanda is celebrated for its beginner-friendly, forgiving sandbank waves. You do not need swimming expertise for beginner lessons!',
          items: [
            '90-Minute structured session led by certified surf instructors',
            'Beach safety briefing, ocean reading & pop-up practice on sand',
            'In-water guided wave catching with dedicated surfboards provided',
            'Rash guards and safety equipment included',
            'Batch timings subject to high/low tide wave conditions'
          ],
          type: 'optional'
        }
      ],
      optionalNote: 'NOTE: 90-minute Surfing Experience at Revdanda Beach is optional at ₹1,500 per person (includes surfboard, safety gear & certified instructor guidance; subject to wave conditions).',
      stayLocation: 'Departure from Revdanda Beach, Alibaug',
      image: '/images/alibaug/surfing-lesson.jpg',
      meals: 'Wholesome Breakfast & Morning Tea / Coffee',
      signOff: 'Work hard, catch waves harder — until the next Wanderphilia corporate escape! 🏄‍♂️✨'
    }
  ],
  inclusions: [
    'One-night camping accommodation in beachfront tents with comfortable bedding, pillows, and blankets at Private Revdanda Beach, Alibaug.',
    'Evening snacks and high tea welcome refreshments on Day 1.',
    'Hearty buffet Dinner under the stars (Veg & Non-Veg options).',
    'Morning Breakfast with freshly brewed tea and coffee on Day 2.',
    'Curated corporate team games, icebreakers, and group activities conducted by coordinators.',
    'High-energy coastal DJ session with professional sound setup.',
    'Intimate beach bonfire and acoustic live music sing-along session.',
    'Open-air "Cinema Beneath the Stars" movie screening setup with ambient seating.',
    'Clean and well-maintained western washrooms, changing rooms, and shower facilities.',
    'First-aid medical kit and dedicated Wanderphilia on-ground support.',
    '5% Goods and Services Tax (GST) included.'
  ],
  exclusions: [
    'Optional 90-minute professional surfing experience (₹1,500 per person add-on).',
    'Travel / transportation to and from Revdanda, Alibaug (AC bus / tempo traveller / ferry tickets can be arranged on request).',
    'Personal expenses, extra food items, mocktails, bottled beverages, or barbecue add-ons outside the fixed menu.'
  ],
  thingsToCarry: [
    'Valid Government Photo ID proof (Aadhaar / Passport / Driving License) for each member.',
    'Quick-dry swimwear, rash guards, or beach shorts for surfing and ocean water play.',
    'Extra pair of dry clothes and personal towel.',
    'Sunscreen (SPF 50+), sunglasses, and sun hat / cap.',
    'Comfortable beach flip-flops or water footwear.',
    'Personal toiletries and regular personal medications.',
    'Mobile phone charger, power bank, and waterproof pouch for phones.',
    'Light jacket or hoodie for breezy coastal late-night movie and bonfire hours.'
  ],
  perAdultPrice: 1800,
  baseAmount: 1800,
  finalQuotationAmount: 1890,
  gstPercentage: 5,
  gstAmount: 90,
  adults: 1,
  kids: 0,
  advanceAmountPaid: 0,
  balancePendingAmount: 1890,
  paymentStage: 'unpaid',
  enableOnlineBooking: false,
  fullPaymentOnly: true
};

export const kpmgAlibaugManualItinerary: ManualItinerary = {
  id: 'kpmg-alibaug-beach-camping-event',
  slug: 'kpmg-alibaug-beach-camping-event',
  title: 'KPMG Alibaug Beach Camping Event',
  subtitle: 'Surf. Connect. Celebrate. Repeat. · 1 Night / 2 Days (18th Dec Fri / 19th Dec Sat)',
  duration: '1 Night / 2 Days | 18th December Friday or 19th Dec Saturday',
  numNights: 1,
  numDays: 2,
  dates: '18th December Friday or 19th Dec Saturday',
  route: 'Private Revdanda Beach, Alibaug',
  routeSummary: '1N Beachfront Camping & Surfing at Revdanda Beach, Alibaug',
  destination: 'Alibaug, Maharashtra',
  travelStyle: 'Corporate Offsite & Team Bonding Escape',
  tripType: 'Curated Corporate Experience',
  leadName: 'KPMG Team',
  vehicleType: 'Self-Drive / AC Coach Available on Request',
  mealPlan: 'Welcome Refreshments, Evening High-Tea, Dinner Buffet & Morning Breakfast',
  heroImage: '/images/alibaug/hero.jpg',
  galleryImages: [
    '/images/alibaug/hero.jpg',
    '/images/alibaug/beach-tents.jpg',
    '/images/alibaug/beach-camping-sunset.jpg',
    '/images/alibaug/beach-cinema-night.jpg',
    '/images/alibaug/dj-night.jpg',
    '/images/alibaug/bonfire-music.jpg',
    '/images/alibaug/dinner-stars.jpg',
    '/images/alibaug/cinema-stars.jpg',
    '/images/alibaug/surfing-lesson.jpg',
    '/images/alibaug/surfing-action.jpg',
    '/images/alibaug/surfing-boards.jpg',
    '/images/alibaug/morning-breakfast.jpg'
  ],
  moments: [
    'Beachfront Camping Tents under coastal coconut palms at Revdanda Beach',
    'Golden Hour Sundowner Social with curated music & chilled coastal vibes',
    'Energetic Corporate Team Challenges, Icebreakers & Group Games',
    'Lively Coastal DJ Night Session & Open Dance Floor',
    'Hearty Dinner Buffet Under the Stars with Barbecue & Local Flavours',
    'Intimate Beach Bonfire & Acoustic Live Music Sing-Alongs',
    'Cinema Beneath the Stars: Open-air movie screening with cozy setup',
    'Optional Morning Surfing: 90-Min Guided Surfing with Certified Instructors (₹1,500/person)',
    'Relaxed Morning Breakfast with Ocean Breeze & Team Memories'
  ],
  highlights: [
    'Beachfront Camping Tents under coastal coconut palms at Revdanda Beach',
    'Golden Hour Sundowner Social with curated music & chilled coastal vibes',
    'Energetic Corporate Team Challenges, Icebreakers & Group Games',
    'Lively Coastal DJ Night Session & Open Dance Floor',
    'Hearty Dinner Buffet Under the Stars with Barbecue & Local Flavours',
    'Intimate Beach Bonfire & Acoustic Live Music Sing-Alongs',
    'Cinema Beneath the Stars: Open-air movie screening with cozy setup',
    'Optional Morning Surfing: 90-Min Guided Surfing with Certified Instructors (₹1,500/person)',
    'Relaxed Morning Breakfast with Ocean Breeze & Team Memories'
  ],
  accommodations: [
    {
      city: 'Alibaug (Revdanda Beach)',
      nights: 1,
      hotelName: 'Private Revdanda Beach Campsite',
      roomCategory: 'Beachfront Camping Tents with Bedding, Pillows & Fleece Blankets'
    }
  ],
  childPricingNote: '100% full payment is required at the time of booking to confirm this event. Surfing is available as an optional morning activity at ₹1,500 per person.',
  dayPlans: [
    {
      day: 1,
      date: '18 Dec (Fri) / 19 Dec (Sat)',
      title: 'Day 1 | Check In, Connect & Celebrate',
      route: 'Arrival at Private Revdanda Beach, Alibaug',
      durationNote: 'Check-in from 4:00 PM',
      intro: 'An experience designed to bring people closer beyond the workplace — where the evening unfolds through sundowners, team challenges, music, great food, a bonfire, and a movie under the stars.',
      timeline: [
        '**4:00 PM | Welcome to the Coast**: Arrive at Private Revdanda Beach, and check into your camping tents. Settle in, freshen up, and soak in the relaxed coastal atmosphere with welcome refreshments and evening snacks.',
        '**5:00 PM | The Sundowner Social**: Ease into the evening with music, conversations, refreshing drinks, and sunset moments. A chance for everyone to switch off from work mode and get into holiday mode.',
        '**5:45 PM | Team Play — Let the Games Begin!**: Get everyone involved in an energetic session of icebreakers, team challenges, fun competitions, and group games. Split into teams, bring out the competitive spirit, and create memorable team moments.',
        '**7:00 PM | Coastal Beats — DJ Session**: Turn up the energy with a lively DJ session. Let the team hit the dance floor, unwind, and celebrate together in a fun, informal setting.',
        '**8:15 PM | Dinner Under the Stars**: Enjoy a hearty dinner with the group, taking a break from the music to recharge and enjoy good food and even better company.',
        '**9:15 PM | Bonfire & Live Music**: Gather around the bonfire for a more intimate evening of live acoustic music, sing-alongs, shared stories, and easy conversations. A slower, more personal chapter of the experience.',
        '**10:15 PM | Cinema Beneath the Stars**: Wind down with an outdoor movie screening under the night sky. Bring out the blankets, grab a comfortable spot, and end the evening with a shared cinematic experience by the coast.',
        '**11:45 PM | Night at the Campsite**: Retire to your tents after an evening filled with music, laughter, and memories made together.'
      ],
      sections: [
        {
          title: 'Evening Highlights & Experiences:',
          items: [
            'Sunset moments over the Arabian Sea at Revdanda Beach',
            'Curated corporate team challenges & competitive fun games',
            'High-energy coastal DJ session & open dance floor',
            'Beach bonfire circle with acoustic live guitarist & sing-alongs',
            'Outdoor open-air projector movie screening under the stars'
          ],
          type: 'celebration'
        }
      ],
      stayLocation: 'Private Revdanda Beach Campsite, Alibaug',
      image: '/images/alibaug/hero.jpg',
      meals: 'Welcome Refreshments, Evening Snacks & Dinner Buffet'
    },
    {
      day: 2,
      date: '19 Dec (Sat) / 20 Dec (Sun)',
      title: 'Day 2 | Wake Up to the Waves & Surfing Experience',
      route: 'Revdanda Beach, Alibaug',
      durationNote: 'Morning Surfing & Check-out by 10:30 AM',
      intro: 'Wake up to the sound of ocean waves and crisp coastal air. Gear up for an exhilarating surfing session or enjoy a slow, peaceful morning by the coast.',
      timeline: [
        '**7:00 AM | Optional Surfing Experience**: Start the morning with an exciting introduction to surfing at Revdanda Beach. Learn the basics, warm up with the instructor, and try catching your first wave! (Optional add-on: ₹1,500 per person for a 90-minute session; subject to wave conditions and confirmed batch timing).',
        '**8:45 AM | Breakfast & Easy Mornings**: Refuel with breakfast, tea or coffee, exchange stories from the previous evening, and enjoy a relaxed start to the day. Non-surfers can enjoy their morning relaxing at the campsite.',
        '**9:30 AM | Final Moments & Check-Out**: Capture the last group photographs, enjoy some final conversations, pack up, and check out by 10:30 AM, subject to campsite policy.'
      ],
      sections: [
        {
          title: 'Optional Surfing Session Details (₹1,500/person):',
          note: 'Revdanda is celebrated for its beginner-friendly, forgiving sandbank waves. You do not need swimming expertise for beginner lessons!',
          items: [
            '90-Minute structured session led by certified surf instructors',
            'Beach safety briefing, ocean reading & pop-up practice on sand',
            'In-water guided wave catching with dedicated surfboards provided',
            'Rash guards and safety equipment included',
            'Batch timings subject to high/low tide wave conditions'
          ],
          type: 'optional'
        }
      ],
      optionalNote: 'NOTE: 90-minute Surfing Experience at Revdanda Beach is optional at ₹1,500 per person (includes surfboard, safety gear & certified instructor guidance; subject to wave conditions).',
      stayLocation: 'Departure from Revdanda Beach, Alibaug',
      image: '/images/alibaug/surfing-lesson.jpg',
      meals: 'Wholesome Breakfast & Morning Tea / Coffee',
      signOff: 'Work hard, catch waves harder — until the next Wanderphilia corporate escape! 🏄‍♂️✨'
    }
  ],
  inclusions: [
    'One-night camping accommodation in beachfront tents with comfortable bedding, pillows, and blankets at Private Revdanda Beach, Alibaug.',
    'Evening snacks and high tea welcome refreshments on Day 1.',
    'Hearty buffet Dinner under the stars (Veg & Non-Veg options).',
    'Morning Breakfast with freshly brewed tea and coffee on Day 2.',
    'Curated corporate team games, icebreakers, and group activities conducted by coordinators.',
    'High-energy coastal DJ session with professional sound setup.',
    'Intimate beach bonfire and acoustic live music sing-along session.',
    'Open-air "Cinema Beneath the Stars" movie screening setup with ambient seating.',
    'Clean and well-maintained western washrooms, changing rooms, and shower facilities.',
    'First-aid medical kit and dedicated Wanderphilia on-ground support.',
    '5% Goods and Services Tax (GST) included.'
  ],
  exclusions: [
    'Optional 90-minute professional surfing experience (₹1,500 per person add-on).',
    'Travel / transportation to and from Revdanda, Alibaug (AC bus / tempo traveller / ferry tickets can be arranged on request).',
    'Personal expenses, extra food items, mocktails, bottled beverages, or barbecue add-ons outside the fixed menu.'
  ],
  thingsToCarry: [
    'Valid Government Photo ID proof (Aadhaar / Passport / Driving License) for each member.',
    'Quick-dry swimwear, rash guards, or beach shorts for surfing and ocean water play.',
    'Extra pair of dry clothes and personal towel.',
    'Sunscreen (SPF 50+), sunglasses, and sun hat / cap.',
    'Comfortable beach flip-flops or water footwear.',
    'Personal toiletries and regular personal medications.',
    'Mobile phone charger, power bank, and waterproof pouch for phones.',
    'Light jacket or hoodie for breezy coastal late-night movie and bonfire hours.'
  ],
  options: [
    {
      id: 'friday-private-camping',
      title: 'Option 1: Friday Private Camping',
      subtitle: 'Exclusive Friday Private Beach Camping · 18th December Friday',
      badge: 'Friday Private Camping',
      isDefault: true,
      perAdultPrice: 1600,
      adults: 1,
      kids: 0,
      baseAmount: 1600,
      gstPercentage: 5,
      gstAmount: 80,
      finalQuotationAmount: 1680,
      childPricingNote: 'Friday Private Camping @ ₹1,600/- per person (+ 5% GST ₹80 = ₹1,680/- pp). 100% full payment is required to confirm booking. Surfing is available as an optional morning activity at ₹1,500 per person.',
      accommodations: [
        {
          city: 'Alibaug (Revdanda Beach)',
          nights: 1,
          hotelName: 'Private Revdanda Beach Campsite',
          roomCategory: 'Beachfront Camping Tents with Bedding, Pillows & Fleece Blankets'
        }
      ]
    },
    {
      id: 'saturday-camping',
      title: 'Option 2: Saturday Camping',
      subtitle: 'Weekend Saturday Beach Camping · 19th December Saturday',
      badge: 'Saturday Camping',
      isDefault: false,
      perAdultPrice: 1300,
      adults: 1,
      kids: 0,
      baseAmount: 1300,
      gstPercentage: 5,
      gstAmount: 65,
      finalQuotationAmount: 1365,
      childPricingNote: 'Saturday Camping @ ₹1,300/- per person (+ 5% GST ₹65 = ₹1,365/- pp). 100% full payment is required to confirm booking. Surfing is available as an optional morning activity at ₹1,500 per person.',
      accommodations: [
        {
          city: 'Alibaug (Revdanda Beach)',
          nights: 1,
          hotelName: 'Private Revdanda Beach Campsite',
          roomCategory: 'Beachfront Camping Tents with Bedding, Pillows & Fleece Blankets'
        }
      ]
    }
  ],
  perAdultPrice: 1600,
  baseAmount: 1600,
  finalQuotationAmount: 1680,
  gstPercentage: 5,
  gstAmount: 80,
  adults: 1,
  kids: 0,
  advanceAmountPaid: 0,
  balancePendingAmount: 1680,
  paymentStage: 'unpaid',
  enableOnlineBooking: false,
  fullPaymentOnly: true,
  hideCostingSection: true,
  showPricingInOptionHeader: true
};

export const kpmgPawnaManualItinerary: ManualItinerary = {
  id: 'kpmg-pawna-lake-camping-event',
  slug: 'kpmg-pawna-lake-camping-event',
  title: 'KPMG Pawna Lake Pool Camping Event',
  subtitle: 'Lakeside Pool, Music, Bonfire & Lakefront Camping · 1 Night / 2 Days (18th Dec Fri / 19th Dec Sat)',
  duration: '1 Night / 2 Days | 18th December Friday or 19th December Saturday',
  numNights: 1,
  numDays: 2,
  dates: '18th December Friday or 19th December Saturday',
  route: 'Lakeside Pool Campsite, Pawna Lake, Maharashtra',
  routeSummary: '1N Lakeside Pool Camping at Pawna Lake, Lonavala',
  destination: 'Pawna Lake, Maharashtra',
  travelStyle: 'Corporate Offsite & Team Bonding Escape',
  tripType: 'Curated Corporate Experience',
  leadName: 'KPMG Team',
  vehicleType: 'Self-Drive / AC Coach Available on Request',
  mealPlan: 'Evening Snacks, Barbecue Starters, Unlimited Buffet Dinner & Morning Breakfast',
  heroImage: '/images/pawna/pool-camp-04.avif',
  galleryImages: [
    '/images/pawna/pool-camp-04.avif',
    '/images/pawna/pool-camp-01.avif',
    '/images/pawna/pool-camp-05.avif',
    '/images/pawna/pool-camp-07.avif',
    '/images/pawna/pool-camp-09.avif',
    '/images/pawna/pool-camp-13.avif',
    '/images/pawna/pool-camp-15.avif',
    '/images/pawna/pool-camp-17.avif'
  ],
  moments: [
    'Lakeside Swimming Pool relaxation overlooking scenic Pawna Lake waters',
    'Lakefront weather-proof camping tents under open starry skies',
    'Evening sunset tea & snacks session with Misal Pav / Pav Bhaji',
    'Freshly grilled Barbecue starters (Veg & Non-Veg) around the camp',
    'High-energy DJ and music session with dedicated sound setup',
    'Delicious unlimited buffet dinner under the stars',
    'Warm lakefront bonfire gathering with music & group conversations',
    'Outdoor and indoor sports: Cricket, Volleyball, Badminton, Carrom & Chess',
    'Fresh morning lakeside breakfast with hot Poha, tea & coffee'
  ],
  highlights: [
    'Lakeside Swimming Pool relaxation overlooking scenic Pawna Lake waters',
    'Lakefront weather-proof camping tents under open starry skies',
    'Evening sunset tea & snacks session with Misal Pav / Pav Bhaji',
    'Freshly grilled Barbecue starters (Veg & Non-Veg) around the camp',
    'High-energy DJ and music session with dedicated sound setup',
    'Delicious unlimited buffet dinner under the stars',
    'Warm lakefront bonfire gathering with music & group conversations',
    'Outdoor and indoor sports: Cricket, Volleyball, Badminton, Carrom & Chess',
    'Fresh morning lakeside breakfast with hot Poha, tea & coffee'
  ],
  accommodations: [
    {
      city: 'Pawna Lake (Lonavala)',
      nights: 1,
      hotelName: 'Lakeside Pool Campsite',
      roomCategory: 'Lakeside Camping Tents with Foam Mattress, Bedding & Blankets'
    }
  ],
  childPricingNote: '100% full payment is required to confirm booking. Boating and kayaking are available on spot at extra cost.',
  dayPlans: [
    {
      day: 1,
      date: '18 Dec (Fri) / 19 Dec (Sat)',
      title: 'Day 1 | Check-in, Pool Session, Sunset Snacks, DJ Night & Bonfire',
      route: 'Arrival at Lakeside Pool Campsite, Pawna Lake',
      durationNote: 'Check-in from 04:00 PM',
      intro: 'Escape the city rush and arrive at Pawna Lake for an unforgettable corporate offsite. Unwind in the lakeside pool, indulge in outdoor team games, savor hot snacks at sunset, dance through the DJ night, and bond around a warm campfire under a canopy of stars.',
      timeline: [
        '**04:00 PM | Welcome to Pawna Lake**: Arrive at the campsite and complete quick check-in formalities. Tents are allotted on lakefront grounds equipped with comfortable foam mattresses, clean bedsheets, and warm blankets.',
        '**04:30 PM | Lakeside Pool & Team Play**: Take a refreshing swim in the lakeside swimming pool or engage in fun team sports including Cricket, Badminton, Volleyball, Football, Carrom, and Chess.',
        '**05:30 PM | Sunset High-Tea & Snacks**: Gather at the lakefront for hot tea or coffee accompanied by freshly made Misal Pav or Pav Bhaji as the sun dips below the Western Ghats horizon.',
        '**07:30 PM | Fresh Barbecue Starters**: Savor delicious piping hot barbecue starters (Vegetarian & Non-Vegetarian selections) served camp-side.',
        '**08:30 PM | DJ Beats & Open Dance Floor**: Turn up the energy with high-octane music and DJ beats. Celebrate with the team, dance under the open night sky, and let loose in a lively outdoor setting.',
        '**09:30 PM | Unlimited Buffet Dinner**: Relish a sumptuous buffet dinner featuring Matar Paneer, Jeera Aloo, Chicken Masala / Curry, Dal Tadka, Jeera Rice, Chapatis, Papad, Salad, and Dessert.',
        '**10:30 PM | Lakefront Bonfire Circle**: Gather around a crackling campfire beside the lake. Relax with acoustic tracks, team bonding chats, and stargazing.',
        '**11:30 PM | Peaceful Night Stay**: Retire to your cozy lakeside tents with the soothing sound of gentle lake waves.'
      ],
      sections: [
        {
          title: 'Day 1 Experiences & Inclusions:',
          items: [
            'Lakeside swimming pool access & sun deck',
            'Evening sunset tea/coffee with hot Misal Pav / Pav Bhaji',
            'Piping hot Veg & Non-Veg Barbecue starters',
            'Dedicated DJ music session & dance floor',
            'Full unlimited dinner buffet (Veg & Non-Veg)',
            'Lakefront bonfire circle under starry skies'
          ]
        }
      ],
      stayLocation: 'Pawna Lake (Lakeside Pool Campsite)',
      image: '/images/pawna/pool-camp-04.avif',
      meals: 'Evening Snacks, Barbecue Starters & Buffet Dinner'
    },
    {
      day: 2,
      date: '19 Dec (Sat) / 20 Dec (Sun)',
      title: 'Day 2 | Sunrise by the Lake, Morning Swim, Breakfast & Farewell',
      route: 'Pawna Lake Campsite → Departure',
      durationNote: 'Check-out by 11:00 AM',
      intro: 'Wake up to crisp morning lake air and panoramic mist-covered hills. Enjoy a peaceful morning swim, savor a hearty breakfast, capture group photographs, and check out refreshed.',
      timeline: [
        '**07:00 AM | Crisp Morning Lake Views**: Wake up early to catch a glorious sunrise over Pawna Lake waters with scenic mountain backdrops.',
        '**07:30 AM | Morning Pool Dip & Lake Access**: Enjoy an early morning swim in the pool or take a calm shoreline walk along Pawna Lake.',
        '**08:30 AM | Fresh Breakfast**: Savor warm homestyle Poha served with hot Tea or Coffee to start the day energized.',
        '**10:00 AM | Group Photography & Leisure**: Capture memorable group photos with the entire KPMG team by the lakefront.',
        '**11:00 AM | Check-out & Return Journey**: Check out from the campsite and embark on your return journey with lasting memories of team camaraderie.'
      ],
      sections: [
        {
          title: 'Day 2 Inclusions:',
          items: [
            'Direct morning lake shoreline access',
            'Lakeside swimming pool morning session',
            'Fresh hot breakfast (Poha with Tea / Coffee)',
            'Group photography spots by the lake'
          ]
        }
      ],
      stayLocation: 'Departure',
      image: '/images/pawna/pool-camp-07.avif',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    '1 Night stay in weatherproof lakeside camping tents with foam mattresses, clean bedsheets, pillows & blankets',
    'Lakeside swimming pool access during stay',
    'Direct Pawna Lake waterfront access for sunrise and sunset views',
    'Evening Snacks (05:30 PM - 06:00 PM): Hot Tea / Coffee with Misal Pav or Pav Bhaji',
    'Barbecue Starters (07:30 PM - 08:30 PM): Freshly grilled Vegetarian & Non-Vegetarian starters',
    'Unlimited Buffet Dinner (09:30 PM - 11:00 PM): Veg (Matar Paneer, Jeera Aloo, Dal, Rice, Chapati, Salad, Sweet) & Non-Veg (Chicken Masala / Curry)',
    'Morning Breakfast (08:30 AM - 09:30 AM): Warm Poha with Hot Tea or Coffee',
    'High-energy DJ sound setup & open dance area (music till 10:00 PM)',
    'Lakefront Bonfire / Campfire gathering under the stars',
    'Outdoor & Indoor games: Cricket, Volleyball, Badminton, Football, Carrom, Chess, Ludo & Playing Cards',
    'Clean common Western & Indian washroom facilities with running water',
    'Free on-site parking area for personal vehicles / coaches',
    'Dedicated campsite manager & 24x7 Wanderphilia customer support'
  ],
  exclusions: [
    'Transportation to and from Pawna Lake (can be arranged on request for bus / tempo traveller)',
    'Water sports: Speed Boating & Kayaking (available directly on spot at nominal extra charge)',
    'Extra food orders outside the fixed menu (Maggi, Omelettes, soft drinks, mineral water bottles)',
    '5% Goods and Services Tax (GST) extra'
  ],
  thingsToCarry: [
    'Valid Government Photo ID proof (Aadhaar / Driving License / Passport) for each guest',
    'Swimwear / nylon clothing for swimming pool and lake fun',
    'Extra pair of dry clothes and personal towel',
    'Comfortable footwear / sneakers & flip-flops',
    'Light jacket or sweater (Pawna lake breeze gets pleasantly chilly at night)',
    'Personal toiletries and regular medications',
    'Power bank and mobile phone chargers',
    'Mosquito repellent cream or spray'
  ],
  options: [
    {
      id: 'friday-event-18-dec',
      title: 'Option 1: Friday Event (18th Dec)',
      subtitle: 'Lakeside Pool Camping · 18th December Friday Check-in',
      badge: 'Friday (18 Dec)',
      isDefault: true,
      perAdultPrice: 1500,
      adults: 1,
      kids: 0,
      baseAmount: 1500,
      gstPercentage: 5,
      gstAmount: 75,
      finalQuotationAmount: 1575,
      childPricingNote: 'Friday Pool Camping @ ₹1,500/- per person (+ 5% GST ₹75 = ₹1,575/- pp). 100% full payment is required to confirm booking.',
      accommodations: [
        {
          city: 'Pawna Lake (Lonavala)',
          nights: 1,
          hotelName: 'Lakeside Pool Campsite',
          roomCategory: 'Lakeside Camping Tents with Mattress, Bedding & Blankets'
        }
      ]
    },
    {
      id: 'saturday-event-19-dec',
      title: 'Option 2: Saturday Event (19th Dec)',
      subtitle: 'Lakeside Pool Camping · 19th December Saturday Check-in',
      badge: 'Saturday (19 Dec)',
      isDefault: false,
      perAdultPrice: 1350,
      adults: 1,
      kids: 0,
      baseAmount: 1350,
      gstPercentage: 5,
      gstAmount: 68,
      finalQuotationAmount: 1418,
      childPricingNote: 'Saturday Pool Camping @ ₹1,350/- per person (+ 5% GST ₹68 = ₹1,418/- pp). 100% full payment is required to confirm booking.',
      accommodations: [
        {
          city: 'Pawna Lake (Lonavala)',
          nights: 1,
          hotelName: 'Lakeside Pool Campsite',
          roomCategory: 'Lakeside Camping Tents with Mattress, Bedding & Blankets'
        }
      ]
    }
  ],
  perAdultPrice: 1500,
  baseAmount: 1500,
  finalQuotationAmount: 1575,
  gstPercentage: 5,
  gstAmount: 75,
  adults: 1,
  kids: 0,
  advanceAmountPaid: 0,
  balancePendingAmount: 1575,
  paymentStage: 'unpaid',
  enableOnlineBooking: false,
  fullPaymentOnly: true,
  hideCostingSection: true,
  showPricingInOptionHeader: true
};


export const kpmgPawna200ManualItinerary: ManualItinerary = {
  id: 'kpmg-pawna-lake-corporate-camp',
  slug: 'kpmg-pawna-lake-corporate-camp',
  title: 'KPMG Pawna Lake Corporate Camping Retreat (200 Pax)',
  subtitle: 'Lakeside Pool, Host Games, Live Music, DJ Party & Bonfire · 1 Night / 2 Days (18th – 19th Dec 2026)',
  duration: '1 Night / 2 Days | 18 Dec – 19 Dec 2026',
  numNights: 1,
  numDays: 2,
  dates: '18 Dec – 19 Dec 2026',
  route: 'Lakeside Pool & AC Rooms Campsite, Pawna Lake, Maharashtra',
  routeSummary: '1N Lakeside Camping + 14 AC Rooms at Pawna Lake (200 Pax)',
  destination: 'Pawna Lake, Maharashtra',
  travelStyle: 'Corporate Offsite & Large Group Team Bonding',
  tripType: 'Curated Corporate Experience (200 Pax)',
  leadName: 'KPMG Team',
  vehicleType: 'Self-Drive / AC Coach Available on Request',
  mealPlan: 'Evening Hi-Tea & Snacks, Limited Starters, Unlimited Veg & Non-Veg Dinner & Morning Breakfast',
  heroImage: '/images/pawna/pool-camp-04.avif',
  galleryImages: [
    '/images/pawna/pool-camp-04.avif',
    '/images/pawna/pool-camp-01.avif',
    '/images/pawna/pool-camp-05.avif',
    '/images/pawna/pool-camp-07.avif',
    '/images/pawna/pool-camp-09.avif',
    '/images/pawna/pool-camp-13.avif',
    '/images/pawna/pool-camp-15.avif',
    '/images/pawna/pool-camp-17.avif'
  ],
  moments: [
    'Exclusive 200-Pax Corporate Setup at Scenic Pawna Lake Waterfront',
    '14 Dedicated AC Rooms (4 AC Rooms for Senior Management + 10 AC Rooms for Washroom & Shower)',
    'Dedicated Game Activities Host for Interactive Team Icebreakers & Group Games (6:00 PM – 7:30 PM)',
    'Swimming Pool Access (8:00 AM – 7:00 PM) Overlooking Pawna Lake',
    'Live Acoustic Music (7:30 PM – 9:00 PM) & High-Energy DJ Party (9:00 PM – 10:30 PM)',
    'Common Lakeside Bonfire Gathering (11:00 PM – 12:30 AM) Under the Stars',
    'Evening Hi-Tea, Sizzling Starters (Paneer Pakoda & Chicken 65), Unlimited Buffet Dinner & Morning Breakfast'
  ],
  highlights: [
    'Exclusive 200-Pax Corporate Setup at Scenic Pawna Lake Waterfront',
    '14 Dedicated AC Rooms (4 AC Rooms for Senior Management + 10 AC Rooms for Washroom & Shower)',
    'Dedicated Game Activities Host for Interactive Team Icebreakers & Group Games (6:00 PM – 7:30 PM)',
    'Swimming Pool Access (8:00 AM – 7:00 PM) Overlooking Pawna Lake',
    'Live Acoustic Music (7:30 PM – 9:00 PM) & High-Energy DJ Party (9:00 PM – 10:30 PM)',
    'Common Lakeside Bonfire Gathering (11:00 PM – 12:30 AM) Under the Stars',
    'Evening Hi-Tea, Sizzling Starters (Paneer Pakoda & Chicken 65), Unlimited Buffet Dinner & Morning Breakfast'
  ],
  accommodations: [
    {
      city: 'Pawna Lake (Campsite)',
      nights: 1,
      hotelName: 'Lakeside Camping Tents (200 Pax)',
      roomCategory: 'Weatherproof Tents with Mattress, Bedding & Blankets'
    },
    {
      city: 'Pawna Lake (AC Rooms)',
      nights: 1,
      hotelName: '4 AC Rooms (Reserved for Senior Team)',
      roomCategory: 'Air-Conditioned Rooms with Attached Washroom'
    },
    {
      city: 'Pawna Lake (Facilities)',
      nights: 1,
      hotelName: '10 AC Rooms (Washroom & Shower Access)',
      roomCategory: 'Dedicated AC Changing, Washroom & Shower Rooms for Group'
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Fri, 18 Dec 2026',
      title: 'Day 1 | Check-in, Pool, Host Games, Live Music, Starters, DJ Party & Bonfire',
      route: 'Arrival at Lakeside Pool Campsite, Pawna Lake',
      durationNote: 'Check-in 3:00 PM · Full Evening & Night Line-up',
      intro: 'Escape the city, soak in the lakeside vibes, and make unforgettable team memories by Pawna Lake! Enjoy swimming pool time, a dedicated Game Activities Host, live music, sizzling starters, DJ party, unlimited dinner, and a midnight bonfire.',
      timeline: [
        '**03:00 PM | Check-in & Camp Allocation** — Arrive at Pawna Lake campsite. Tent allocation along with 4 AC Rooms for seniors and 10 AC Rooms dedicated for washroom & shower access.',
        '**03:30 PM – 07:00 PM | Swimming Pool & Outdoor Games** — Dip into the lakeside swimming pool (open till 7:00 PM) or enjoy Cricket, Volleyball, Badminton, Archery, Darts, UNO, Chess & Ludo.',
        '**05:00 PM | Evening Hi-Tea & Snacks** — Hot Tea & Coffee served with freshly prepared Misal Pav or Pav Bhaji.',
        '**06:00 PM – 07:30 PM | Host Games & Team Activities** — Interactive group icebreakers, team challenges, and fun games led by our dedicated Game Activities Host.',
        '**07:30 PM – 09:00 PM | Live Music Session** — Unwind to soulful live acoustic music by the lake as evening settles in.',
        '**08:00 PM – 09:00 PM | Starters (Limited)** — Freshly prepared Paneer Pakoda (Veg) & Chicken 65 (Non-Veg) served hot.',
        '**09:00 PM – 10:30 PM | DJ Party** — High-energy DJ music and open dance floor under the night sky.',
        '**10:00 PM – 11:30 PM | Unlimited Veg & Non-Veg Dinner** — Veg: Matar Paneer, Aloo Jeera, Dal Fry, Jeera Rice, Salad & Sweet | Non-Veg: Chicken Sukka, Chicken Rassa, Jeera Rice, Salad & Sweet.',
        '**11:00 PM – 12:30 AM | Common Bonfire** — Gather around the warm lakeside bonfire for conversations, music, and stargazing before retiring to your tents/rooms.'
      ],
      sections: [
        {
          title: 'Day 1 Highlights & Inclusions:',
          items: [
            '14 AC Rooms included (4 AC Rooms for Senior Team + 10 AC Rooms for Washroom & Shower)',
            'Dedicated Game Activities Host (6:00 PM – 7:30 PM)',
            'Swimming Pool (till 7:00 PM) + Indoor & Outdoor Games (UNO, Chess, Ludo, Cricket, Volleyball, Badminton, Darts, Archery)',
            'Evening Hi-Tea (Misal Pav / Pav Bhaji + Tea/Coffee), Starters (Paneer Pakoda & Chicken 65) & Unlimited Buffet Dinner',
            'Live Music (7:30 PM – 9:00 PM), DJ Party (9:00 PM – 10:30 PM) & Common Bonfire (11:00 PM – 12:30 AM)'
          ]
        }
      ],
      stayLocation: 'Pawna Lake (Tents + 14 AC Rooms)',
      image: '/images/pawna/pool-camp-04.avif',
      meals: 'Evening Hi-Tea, Starters & Unlimited Dinner'
    },
    {
      day: 2,
      date: 'Sat, 19 Dec 2026',
      title: 'Day 2 | Morning Pool Access, Breakfast & 11:00 AM Check-out',
      route: 'Pawna Lake Campsite → Departure',
      durationNote: 'Breakfast 9:00 AM – 10:30 AM · Check-out 11:00 AM',
      intro: 'Wake up to misty mountain views and calm lake breezes. Enjoy morning swimming pool access from 8:00 AM, savor a hearty breakfast of Poha, Bhurji Pav, Tea & Coffee, and check out at 11:00 AM.',
      timeline: [
        '**08:00 AM onwards | Morning Lake Vibes & Swimming Pool** — Enjoy crisp morning views of Pawna Lake and morning swimming pool access (open 8:00 AM to 7:00 PM).',
        '**09:00 AM – 10:30 AM | Morning Breakfast** — Freshly served hot Poha, Bhurji Pav, and Tea / Coffee.',
        '**11:00 AM | Check-out** — Check out from the campsite with team memories from Pawna Lake.'
      ],
      sections: [
        {
          title: 'Day 2 Inclusions:',
          items: [
            'Morning Swimming Pool access (from 8:00 AM)',
            'Breakfast (9:00 AM – 10:30 AM): Poha, Bhurji Pav, Tea & Coffee',
            'Access to 10 AC Washroom & Shower Rooms for fresh check-out'
          ]
        }
      ],
      stayLocation: 'Departure',
      image: '/images/pawna/pool-camp-07.avif',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    '1 Night lakeside camping stay for 200 Pax (18th – 19th Dec 2026)',
    '14 AC Rooms included: 4 AC Rooms for Senior Management + 10 AC Rooms dedicated for Washroom & Shower convenience',
    'Dedicated Game Activities Host for curated team-building games (6:00 PM – 7:30 PM)',
    'Evening Hi-Tea & Snacks (5:00 PM): Misal Pav or Pav Bhaji with Tea & Coffee',
    'Starters (8:00 PM – 9:00 PM, Limited): Paneer Pakoda & Chicken 65',
    'Unlimited Veg & Non-Veg Dinner (10:00 PM – 11:30 PM): Veg (Matar Paneer, Aloo Jeera, Dal Fry, Jeera Rice, Salad, Sweet) & Non-Veg (Chicken Sukka, Chicken Rassa, Jeera Rice, Salad, Sweet)',
    'Morning Breakfast (9:00 AM – 10:30 AM): Poha, Bhurji Pav, Tea & Coffee',
    'Swimming Pool access (8:00 AM to 7:00 PM)',
    'Indoor & Outdoor Games: UNO, Chess, Ludo, Cricket, Volleyball, Badminton, Darts, Archery & more',
    'Live Music (7:30 PM – 9:00 PM), DJ Party (9:00 PM – 10:30 PM) & Common Bonfire (11:00 PM – 12:30 AM)',
    'On-ground event coordination & 24x7 Wanderphilia support'
  ],
  exclusions: [
    'Transportation / AC Coach to and from Pawna Lake (can be arranged separately on request)',
    'Extra food items, beverages, or mineral water outside the scheduled buffet menu',
    '5% Goods and Services Tax (GST) extra as applicable',
    'Anything not specifically mentioned under inclusions'
  ],
  thingsToCarry: [
    'Valid Government Photo ID proof for all guests',
    'Swimwear and extra dry clothes for the swimming pool',
    'Comfortable sportswear and sneakers for outdoor & host games',
    'Light jacket or hoodie for the breezy lakeside bonfire hours',
    'Personal toiletries, towel, sunscreen, and regular medications',
    'Power bank and mobile phone chargers'
  ],
  showWithoutTaxesInProposal: true,
  adults: 200,
  kids: 0,
  perAdultPrice: 1550,
  baseAmount: 310000,
  gstPercentage: 5,
  gstAmount: 15500,
  finalQuotationAmount: 325500,
  childPricingNote: '₹1,550/- per person × 200 Pax = ₹3,10,000/- (+ 5% GST extra). Includes 14 AC Rooms (4 for seniors + 10 for washroom & shower), Game Activities Host, Hi-Tea, Starters, Unlimited Veg/Non-Veg Dinner, Breakfast, Swimming Pool, Live Music, DJ Party & Bonfire for 18th – 19th Dec 2026.',
  enableOnlineBooking: true,
  enableFullPayment: true,
  fullPaymentOnly: true
};

export const poojaAlibaugManualItinerary: ManualItinerary = {
  id: 'alibaug-pooja-beach-camping',
  slug: 'alibaug-pooja-beach-camping',
  title: 'Alibaug Beach Camping Specially Curated for Ms. Pooja',
  subtitle: 'Sunsets, bonfires and a movie under the stars · 1 Night / 2 Days (5th – 6th Dec)',
  duration: '1 Night / 2 Days | 05 Dec – 06 Dec 2026',
  numNights: 1,
  numDays: 2,
  dates: '05 Dec – 06 Dec 2026',
  route: 'Private Revdanda Beach, Alibaug, Maharashtra',
  routeSummary: '1N Beachfront Camping at Revdanda Beach, Alibaug',
  destination: 'Alibaug, Maharashtra',
  travelStyle: 'Coastal Beach Camping & Outdoor Movie Escape',
  tripType: 'Curated Private Experience',
  leadName: 'Ms. Pooja',
  vehicleType: 'Self-Drive / Private Transport Available on Request',
  mealPlan: 'Evening Snacks, Barbecue, Dinner Under the Sky, Morning Breakfast & Satisfying Lunch',
  heroImage: '/images/alibaug/hero.jpg',
  galleryImages: [
    '/images/alibaug/hero.jpg',
    '/images/alibaug/beach-tents.jpg',
    '/images/alibaug/beach-camping-sunset.jpg',
    '/images/alibaug/beach-cinema-night.jpg',
    '/images/alibaug/dj-night.jpg',
    '/images/alibaug/bonfire-music.jpg'
  ],
  moments: [
    'Beachfront Camping Tents under coastal palms right on Revdanda Beach',
    'Golden Hour on the Beach: walk on soft sand with fire-orange sunset views',
    'Games That Break the Ice: high-energy group activities & friendly rivalry',
    'DJ Night and Barbecue: open dance floor under the stars with sizzling BBQ',
    'Dinner Under the Sky: satisfying campsite buffet dinner with local flavours',
    'Live Music by the Bonfire: acoustic sing-alongs by crackling flames',
    'A Movie Beneath the Stars: open-air midnight movie screening with ocean waves'
  ],
  highlights: [
    'Beachfront Camping Tents under coastal palms right on Revdanda Beach',
    'Golden Hour on the Beach: walk on soft sand with fire-orange sunset views',
    'Games That Break the Ice: high-energy group activities & friendly rivalry',
    'DJ Night and Barbecue: open dance floor under the stars with sizzling BBQ',
    'Dinner Under the Sky: satisfying campsite buffet dinner with local flavours',
    'Live Music by the Bonfire: acoustic sing-alongs by crackling flames',
    'A Movie Beneath the Stars: open-air midnight movie screening with ocean waves'
  ],
  accommodations: [
    {
      city: 'Alibaug (Revdanda Beach)',
      nights: 1,
      hotelName: 'Beachfront Camping Tents',
      roomCategory: 'Comfortable Tents with Foam Mattress, Bedding & Blankets'
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Sat, 05 Dec',
      title: 'Day 1 | Arrival, Sunset, Music and Stars',
      route: 'Arrival at Revdanda Beach Campsite, Alibaug',
      durationNote: 'Check-in from 3:00 - 4:00 PM',
      intro: 'One night. One beach. Zero reasons to check your inbox. Pitch your tent by the sea, dance till late, sing around the fire and drift off to the sound of waves. Here is exactly how your Alibaug beach camping experience unfolds, hour by hour.',
      timeline: [
        '**3:00 - 4:00 PM | Arrive. Unpack. Exhale.** — Roll into the campsite, claim your tent and let the city fall off your shoulders. Evening snacks are waiting, the sea breeze is already doing its work, and the weekend has officially begun.',
        '**Around Sunset | Golden Hour on the Beach** — Kick off your shoes and walk straight onto the sand. As the sun sinks into the Arabian Sea and the sky turns gold, pink and fire-orange, this is the moment everyone reaches for their phones, then puts them down.',
        '**6:30 - 7:00 PM | Games That Break the Ice** — Strangers become teammates in our group activities and games. Expect loud laughter, friendly rivalry and the kind of fun that makes the whole group feel like old friends by the end of the hour.',
        '**8:00 - 8:30 PM | DJ Night and Barbecue** — The dance floor opens under the night sky. The DJ turns up the beats while the barbecue sizzles, so you can dance, eat, refuel and dance again with sand still between your toes.',
        '**10:00 PM | Dinner Under the Sky** — Slow down and sit together for a satisfying campsite dinner. Good food, tired feet, happy faces.',
        '**11:00 PM | Live Music by the Bonfire** — Gather close as the flames rise. Live music drifts into the night, voices join in, and the warmth of the fire and the company is what you will remember long after the trip.',
        '**1:00 AM | A Movie Beneath the Stars** — The grand finale. Settle in for a live movie screening in the open air, with the waves for a soundtrack and a sky full of stars as your ceiling. This is camping the way it should be.'
      ],
      sections: [
        {
          title: 'Experiences Included Today:',
          items: [
            'Beachfront tent allocation with cozy bedding & pillows',
            'Golden hour sunset walk on the Revdanda sand',
            'Interactive group icebreaker activities & beach games',
            'Sizzling barbecue starters & high-energy DJ night',
            'Full campsite dinner buffet under the open night sky',
            'Warm bonfire gathering with acoustic live music',
            'Outdoor open-air midnight movie screening with projector'
          ]
        }
      ],
      stayLocation: 'Alibaug (Beachfront Tents)',
      image: '/images/alibaug/beach-cinema-night.jpg',
      meals: 'Evening Snacks, Barbecue & Dinner Under the Sky'
    },
    {
      day: 2,
      date: 'Sun, 06 Dec',
      title: 'Day 2 | Sunrise, Sand and Goodbye',
      route: 'Revdanda Beach, Alibaug → Departure',
      durationNote: 'Relaxed Morning & Farewell Lunch',
      intro: 'Wake up to salt air and soft morning light. Enjoy a relaxed breakfast, then spend the morning on the beach: play in the surf, join the beach activities or simply sit and watch the tide.',
      timeline: [
        '**Morning | Wake Up to the Waves** — Open your tent to salt air and soft morning light. Enjoy a relaxed breakfast, then spend the morning on the beach: play in the surf, join the beach activities or simply sit and watch the tide.',
        '**Afternoon | Last Bite, Last Look** — Share a satisfying lunch, one more round of photos and one more walk along the shore. Then check out with a full camera roll, sandy shoes and a head full of stories.'
      ],
      sections: [
        {
          title: 'Day 2 Inclusions:',
          items: [
            'Morning wake-up to Arabian Sea waves & salt breeze',
            'Fresh hot breakfast served camp-side',
            'Beachside strolls, photography & relaxing in the surf',
            'Delicious satisfying farewell lunch before checkout'
          ]
        }
      ],
      stayLocation: 'Departure',
      image: '/images/alibaug/beach-camping-sunset.jpg',
      meals: 'Morning Breakfast & Satisfying Lunch'
    }
  ],
  inclusions: [
    '1 Night stay in beachfront camping tents with mattress, clean bedding, pillows & fleece blankets',
    'Welcome evening snacks & tea on arrival (3:00 - 4:00 PM)',
    'Golden hour sundowner access on Revdanda beach',
    'Organized beach games & icebreaker group activities (6:30 - 7:00 PM)',
    'Live DJ night session with open dance area (8:00 - 8:30 PM)',
    'Sizzling barbecue starters (Veg & Non-Veg options)',
    'Dinner Under the Sky: Full campsite buffet dinner (10:00 PM)',
    'Live acoustic music circle by the crackling bonfire (11:00 PM)',
    'Cinema Beneath the Stars: Open-air midnight movie screening with projector (1:00 AM)',
    'Morning breakfast with hot tea & coffee',
    'Satisfying farewell lunch on Day 2 before check-out',
    'Clean common Western & Indian washroom facilities with running water',
    'Dedicated Wanderphilia camp hosts & 24x7 on-ground assistance'
  ],
  exclusions: [
    'Transportation to and from Alibaug campsite (can be arranged on request)',
    'Water sports & personal activities outside the itinerary schedule',
    'Extra food orders, packaged drinking water, or soft drinks outside the fixed menu',
    'Personal expenses, tips, and anything not specifically mentioned under inclusions'
  ],
  thingsToCarry: [
    'Comfortable clothes',
    'A light jacket for the night breeze',
    'Swimwear and a towel',
    'Sunscreen and sunglasses',
    'A power bank and mobile charger',
    'Personal medicines'
  ],
  enableOnlineBooking: false,
  hideCostingSection: true,
  fullPaymentOnly: false,
  enableTokenPayment: false,
  enableAdvancePayment: false,
  enableFullPayment: false
};


export const lakshadweepParekhManualItinerary: ManualItinerary = {
  id: 'lakshadweep-parekh',
  slug: 'lakshadweep-coral-luxe-xl-parekh-family',
  title: 'Lakshadweep – Island Escape',
  subtitle: 'Curated Island Experience for Parekh & Family',
  duration: '5 Nights / 6 Days',
  numNights: 5,
  numDays: 6,
  dates: '5 Nights / 6 Days Curated Tour',
  route: 'Agatti Island → Thinnakara Island & Sandbank → Kalpitty Rocky Island → Agatti Island',
  routeSummary: '5N Agatti Island (Excursions to Thinnakara Island & Kalpitty Rocky Island)',
  destination: 'Lakshadweep, India',
  travelStyle: 'Luxury Tropical Island Holiday',
  tripType: 'Private Group Tour (14 Adults)',
  leadName: 'Parekh & Family',
  adults: 14,
  kids: 0,
  perAdultPrice: 30635,
  baseAmount: 428890,
  gstPercentage: 5,
  gstAmount: 21445,
  finalQuotationAmount: 450335,
  advanceAmountPaid: 0,
  balancePendingAmount: 450335,
  paymentStage: 'unpaid',
  childPricingNote: 'Base Cost: ₹30,635 per person (without tax) × 14 Adults = ₹4,28,890 + 5% GST (₹21,445) = Total ₹4,50,335/- for 14 Adults (7 Rooms on Double Sharing Basis at PP Villa, APAI Plan).',
  vehicleType: 'Speedboat & Island Transfers with Personal Travel Captain',
  mealPlan: 'APAI Plan (Breakfast, Lunch, Evening Tea & Dinner included)',
  heroImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1920&q=80',
  galleryImages: [
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?auto=format&fit=crop&w=1200&q=80'
  ],
  moments: [
    '5 Nights at PP Villa (Premium Category, 7 Rooms Double Sharing)',
    'Scenic boat ride to Thinnakara Island and walk on pristine Sandbank',
    'Guided snorkeling session amidst crystal turquoise coral reefs',
    'Glass-Bottom Boat Ride to view vibrant marine life & coral formations',
    'Excursion to Kalpitty Rocky Island with panoramic sunset lagoon vistas',
    'Peaceful sunset kayaking session across the calm turquoise waters',
    'Vibrant Traditional Folklore Night featuring authentic island art forms',
    'APAI Meal Plan: Wholesome Breakfast, Lunch, Evening Tea & Dinner daily',
    'Dedicated Personal Travel Captain throughout the trip'
  ],
  highlights: [
    '5 Nights at PP Villa (Premium Category, 7 Rooms Double Sharing)',
    'Scenic boat ride to Thinnakara Island and walk on pristine Sandbank',
    'Guided snorkeling session amidst crystal turquoise coral reefs',
    'Glass-Bottom Boat Ride to view vibrant marine life & coral formations',
    'Excursion to Kalpitty Rocky Island with panoramic sunset lagoon vistas',
    'Peaceful sunset kayaking session across the calm turquoise waters',
    'Vibrant Traditional Folklore Night featuring authentic island art forms',
    'APAI Meal Plan: Wholesome Breakfast, Lunch, Evening Tea & Dinner daily',
    'Dedicated Personal Travel Captain throughout the trip'
  ],
  accommodations: [
    {
      city: 'Agatti Island',
      nights: 5,
      hotelName: 'PP Villa (Premium Category)',
      roomCategory: '7 Rooms on Double Sharing Basis (Air-Conditioned)'
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Day 01',
      title: 'Day 1 | Arrival at AGATTI & Island Orientation',
      route: 'Arrival at Agatti Airport → Agatti Island',
      intro: 'Welcome to the breathtaking turquoise paradise of Lakshadweep. Arrive at Agatti Airport, receive a warm island welcome, and begin your tropical getaway.',
      timeline: [
        'Arrival at Agatti Airport and a warm welcome by a representative',
        'Transfer to accommodation (PP Villa) with a refreshing welcome drink',
        'Rest at the property and settle in',
        'Enjoy a delicious lunch at the resort',
        'Evening tea break with light refreshments',
        'Guided tour of Agatti Island: Visit to Agatti Museum (closed on Sundays)',
        'Explore the scenic Eastern Jetty',
        'Relax at a serene beach by the turquoise blue lagoon',
        'Return to property for dinner'
      ],
      stayLocation: 'Agatti Island (PP Villa)',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      meals: 'Lunch and Dinner'
    },
    {
      day: 2,
      date: 'Day 02',
      title: 'Day 2 | Isle Escapes & Ocean Whispers (Thinnakara Island & Sandbank)',
      route: 'Agatti Island → Thinnakara Island & Sandbank',
      intro: 'Set out on a scenic boat ride across azure waters to Thinnakara Island and walk on its pristine white sandbank.',
      timeline: [
        'Begin the day with a wholesome breakfast at the resort',
        'Set out on a scenic 1.5-hour boat ride to Thinnakara Island',
        'Walk together on the stunning white Sandbank surrounded by crystal clear lagoon waters',
        'Enjoy a guided snorkeling session at Thinnakara (included in package)',
        'Enjoy a beachfront lunch (served on board or on the island, depending on tide)',
        'OR (In unforeseen situations): Enjoy the Lucky Dolphin Cruise and a 360° island tour for a unique view of Agatti’s beauty. Spot playful dolphins and graceful green turtles along the way',
        'Return to Agatti by evening and relax with a warm cup of tea',
        'Dinner at the property'
      ],
      stayLocation: 'Agatti Island (PP Villa)',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast, Lunch & Dinner'
    },
    {
      day: 3,
      date: 'Day 03',
      title: 'Day 3 | Kalpitty Rocky Island Excursion & Glass-Bottom Boat Ride',
      route: 'Agatti Island → Kalpitty Rocky Island',
      intro: 'A leisurely island morning followed by vibrant underwater marine discovery and an excursion to Kalpitty Rocky Island.',
      timeline: [
        'Start the day at leisure — relax at the resort or choose your own activity',
        'Breakfast at the resort',
        'Optional water activities (at additional cost): Scuba diving, jet skiing, speedboat rides, deep-sea fishing, and more',
        'Lunch at the resort',
        'Evening visit to Kalpitty Rocky Island',
        'Enjoy a Glass-Bottom Boat Ride to view vibrant corals and rich marine life',
        'Return to property for dinner'
      ],
      sections: [
        {
          title: 'Optional Water Activities (available on-site at additional cost):',
          items: [
            'Scuba diving with certified dive instructors',
            'Jet skiing across the turquoise lagoon',
            'Speedboat rides',
            'Deep-sea fishing excursion'
          ],
          type: 'optional'
        }
      ],
      stayLocation: 'Agatti Island (PP Villa)',
      image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast, Lunch & Dinner'
    },
    {
      day: 4,
      date: 'Day 04',
      title: 'Day 4 | Sun-kissed Serenity & Golden Hour Sunset Kayaking',
      route: 'Agatti Island & Lagoon Kayaking',
      intro: 'Unwind at your own pace before taking to the calm waters of the lagoon for an unforgettable sunset kayaking session.',
      timeline: [
        'Start your day at your own pace — relish a wholesome breakfast followed by free time to relax, read, or take a stroll along the shoreline',
        'After a delightful lunch, take some time to unwind before gearing up for an exciting evening',
        'As the sun begins to set, embark on a peaceful Kayaking session across the calm lagoon waters — a perfect blend of adventure and tranquillity, wrapped in golden hues of Lakshadweep’s sunset skies',
        'Return to resort for evening tea and a delicious dinner'
      ],
      stayLocation: 'Agatti Island (PP Villa)',
      image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast, Lunch & Dinner'
    },
    {
      day: 5,
      date: 'Day 05',
      title: 'Day 5 | Island Rhythms & Vibrant Traditional Folklore Night',
      route: 'Agatti Island Culture & Traditional Folk Dances',
      intro: 'Soak up the sun on pristine beaches, take a refreshing lagoon dip, and immerse yourself in the authentic island folklore culture as dusk falls.',
      timeline: [
        'Enjoy the day at your leisure — soak up the sun on pristine beaches, take a refreshing dip in the turquoise lagoon, or simply unwind amidst the island’s serene beauty',
        'Delicious lunch and evening tea at the resort',
        'As evening falls, step into the heart of Lakshadweep’s cultural soul with a vibrant traditional folklore night',
        'Local artists enchant you with age-old island folk performances that echo the rhythm of the sea and the spirit of the community',
        'Experience mesmerizing art forms like: Parichakali, Kolkali, Attom, Ulekkamuttu, and Bandiya',
        'Grand dinner gathering at the property'
      ],
      sections: [
        {
          title: 'Experience Mesmerizing Traditional Art Forms:',
          items: [
            'Parichakali (Traditional sword & shield rhythmic dance)',
            'Kolkali (Celebrated stick dance with ancient island folk songs)',
            'Attom & Ulekkamuttu (Energetic cultural celebrations)',
            'Bandiya (Melodic island folk musical performance)'
          ],
          type: 'celebration'
        }
      ],
      stayLocation: 'Agatti Island (PP Villa)',
      image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast, Lunch & Dinner'
    },
    {
      day: 6,
      date: 'Day 06',
      title: 'Day 6 | Departure Day — Cherished Island Memories',
      route: 'Agatti Island → Agatti Airport Departure',
      intro: 'Savor your final morning breakfast in Lakshadweep before transferring to Agatti Airport for your departure flight.',
      timeline: [
        'Wholesome breakfast at the resort',
        'Check-out and transfer to Agatti Airport for departure',
        'Depart with cherished memories of Lakshadweep’s natural beauty, turquoise waters, and tranquil island charm'
      ],
      stayLocation: 'Departure',
      image: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Parekh & Family a memorable journey with Wanderphilia! 🌊🏝️'
    }
  ],
  inclusions: [
    'Lakshadweep Entry Permit & Documentation',
    'Heritage Fee',
    'Airport Transfers (Pickup & Drop)',
    'Accommodation (Air-conditioned rooms)',
    'APAI PLAN (Breakfast, Lunch & Dinner)',
    'Personal Travel Captain throughout the trip',
    'Guided Agatti Island Sightseeing',
    'Glass Bottom Boat Ride',
    'Guided Snorkeling',
    'Kalpitty Island Excursion',
    'Kayaking',
    'Thinnakara Island & Sandbank visit OR (In Unforeseen Situations) Dolphin watch & 360° Island tour'
  ],
  exclusions: [
    'Airfare',
    'Personal Expenses: Expenses for personal items such as beverages, laundry, mineral water, and changes to the itinerary.',
    'Meals outside itinerary',
    'Additional Boating charges: Boating activities beyond those listed in the inclusions.',
    'Unforeseen Circumstances: Any extra costs arising from flight or vessel delays/cancellations due to weather, political events, or technical issues.',
    'Government Taxes: Any changes in statutory taxes or applicable rates post-booking.',
    'Unlisted Inclusions',
    'Gratuities: Tips for drivers, guides, and service personnel.',
    'Excluded Water Sports: Activities not mentioned in the inclusions (like SCUBA).',
    'Travel Insurance: Not included; guests are advised to obtain comprehensive coverage independently.',
    'Personal Health & Medication'
  ],
  thingsToCarry: [
    'Hard copy of the Lakshadweep permit document (must be carried at all times)',
    'Original Aadhaar card / Govt photo ID and passport-size photographs',
    'Light cotton clothes & comfortable swimwear',
    'Hat or cap for sun protection',
    'Sunglasses and high-SPF sunscreen',
    'Insect repellent',
    'Personal medications and first-aid essentials',
    'Waterproof bag / pouch for valuables & phones',
    'Flip-flops or waterproof sandals',
    'Reusable water bottle',
    'Phone charger and power bank',
    'Airtel or BSNL SIM (preferred for better network coverage in Lakshadweep)'
  ],
  enableOnlineBooking: false,
  fullPaymentOnly: false
};

export const lakshadweepParekhWithFlightsManualItinerary: ManualItinerary = {
  ...lakshadweepParekhManualItinerary,
  id: 'lakshadweep-parekh-with-flights',
  slug: 'lakshadweep-parekh-with-flights',
  inclusions: [
    'Round-Trip Airfare: Navi Mumbai (NMI) ↔ Agatti (AGX) via FLY91',
    ...lakshadweepParekhManualItinerary.inclusions
  ],
  exclusions: lakshadweepParekhManualItinerary.exclusions.filter(
    (item) => !item.toLowerCase().includes('airfare')
  ),
  flightQuotations: [
    {
      optionId: 'fly91-lakshadweep-parekh',
      optionTitle: 'Preferred Flights (FLY91 Direct)',
      totalPrice: 420000,
      perPersonPrice: 30000,
      paxDetails: '14 Adults (Round-Trip Return Airfare)',
      isExcludedFromPackage: true,
      note: 'Flight costs of ₹30,000 per person are separate and NOT included in the land package quotation above. Airfares are indicative and subject to real-time seat availability at the time of final booking confirmation.',
      sectors: [
        {
          fromCity: 'Navi Mumbai',
          toCity: 'Lakshadweep',
          fromAirport: 'Navi Mumbai International Airport',
          toAirport: 'Agatti Airport',
          fromCode: 'NMI',
          toCode: 'AGX',
          airline: 'FLY91',
          flightNumber: 'IC 1702',
          journeyType: 'Onward Journey',
          departureDate: 'Sat, 09 Jan 2027',
          departureTime: '11:00',
          arrivalDate: 'Sat, 09 Jan 2027',
          arrivalTime: '14:35',
          duration: '3 h 35 m',
          stops: 'Non Stop',
          cabinClass: 'ECONOMY',
          baggage: '15 kg Check-in + 7 kg Cabin',
          refundPolicy: 'Standard Airline Policy'
        },
        {
          fromCity: 'Lakshadweep',
          toCity: 'Navi Mumbai',
          fromAirport: 'Agatti Airport',
          toAirport: 'Navi Mumbai International Airport',
          fromCode: 'AGX',
          toCode: 'NMI',
          airline: 'FLY91',
          flightNumber: 'IC 1703',
          journeyType: 'Return Journey',
          departureDate: 'Thu, 14 Jan 2027',
          departureTime: '14:55',
          arrivalDate: 'Thu, 14 Jan 2027',
          arrivalTime: '19:00',
          duration: '4 h 5 m',
          stops: 'Non Stop',
          cabinClass: 'ECONOMY',
          baggage: '15 kg Check-in + 7 kg Cabin',
          refundPolicy: 'Standard Airline Policy'
        }
      ]
    }
  ]
};


export const srilankaShravyaManualItinerary: ManualItinerary = {
  id: 'srilanka-shravya',
  slug: 'srilanka-shravya',
  title: 'Best of Sri Lanka — Cultural Wonders, Wildlife Safari & Exotic Beach Escape',
  subtitle: '7 Nights / 8 Days Private Tour across Ancient Fortresses, Tea Highlands & Golden Beaches',
  duration: '7 Nights / 8 Days',
  numNights: 7,
  numDays: 8,
  dates: 'Year-Round / Best Season',
  route: 'Colombo → Sigiriya (Ravana’s Lanka) → Nuwara Eliya → Ella → Yala National Park → Mirissa → Bentota → Colombo',
  routeSummary: '1N Sigiriya | 2N Nuwara Eliya | 1N Yala | 2N Bentota | 1N Colombo',
  destination: 'Sri Lanka',
  travelStyle: 'Customised Private Family Tour (Cultural Sightseeing, Wildlife Safari & Beach Escape)',
  tripType: 'Private Family Tour (4 Adults + 1 Kid with Extra Bed)',
  leadName: '',
  adults: 4,
  kids: 1,
  kidsDetails: '3 Kids: 16 Yrs & 12 Yrs (charged at Adult Rate) + 11 Yrs (with Dedicated Extra Bed)',
  perAdultPrice: 44300,
  perKidPrice: 39095,
  childPricingNote: '4 Adults @ ₹44,300 + 5% GST (₹2,215) + 2% TCS (₹886) = ₹47,401/- per adult (Total: ₹1,89,604) • 1 Child (11 yrs with Extra Bed) @ ₹39,095 + 5% GST (₹1,955) + 2% TCS (₹782) = ₹41,832/-. Total Investment: ₹2,31,436/-.',
  baseAmount: 216295,
  gstPercentage: 5,
  gstAmount: 10815,
  tcsPercentage: 2,
  tcsAmount: 4326,
  finalQuotationAmount: 231436,
  advanceAmountPaid: 0,
  balancePendingAmount: 231436,
  paymentStage: 'unpaid',
  vehicleType: 'Private AC Toyota HighRoof KDH 9-Seater Van with Professional English-Speaking Chauffeur Guide (9 Seater / 9 Luggage)',
  mealPlan: 'Daily Breakfast at all Hotels (Total 7 Breakfasts)',
  heroImage: '/images/srilanka/hero.jpg',
  galleryImages: [
    '/images/srilanka/sigiriya-rock.jpg',
    '/images/srilanka/nine-arches-bridge.jpg',
    '/images/srilanka/nuwara-eliya.jpg',
    '/images/srilanka/yala.jpg',
    '/images/srilanka/mirissa-beach.jpg',
    '/images/srilanka/coconut-tree-hill.jpg',
    '/images/srilanka/pinnawala.jpg',
    '/images/srilanka/colombo.jpg'
  ],
  moments: [
    'Climb the 1,200 ancient steps of Sigiriya to witness sunrise over King Ravana’s legendary realm',
    'Visit the sacred Ashok Vatika & Seetha Amman Temple where Mata Sita resided in peace',
    'Ride the iconic blue highland train and stand before the architectural marvel of Nine Arches Bridge in Ella',
    'Embark on an exhilarating 4x4 open safari in Yala National Park to spot leopards & wild elephants',
    'Cruise through Madu River mangrove tunnels & unwind on the sun-kissed beaches of Bentota & Mirissa'
  ],
  highlights: [
    '7 Nights accommodation in handpicked 3-Star deluxe properties on Triple Sharing & Double Sharing basis',
    'Dedicated private AC Toyota HighRoof KDH 9-Seater Van with professional Chauffeur Guide (9 Guests / 9 Luggage)',
    'All highway toll charges, parking fees, fuel, taxes & driver bata fully included',
    'Complimentary local SIM card provided on arrival for seamless connectivity',
    'Ramayana heritage tour: Ashok Vatika (Hakgala), Ravana Falls, Ravana Cave & Ravana’s Lanka in Sigiriya',
    'Thrilling adventure mix: Pinnawala Elephants, Yala Jeep Safari, Madu Ganga river safari & water sports'
  ],
  accommodations: [
    {
      city: 'Sigiriya',
      nights: 1,
      hotelName: 'Sigiriya Kingdom Resort / Similar',
      roomCategory: '3★ Hotel (Triple Sharing & Double Sharing with Extra Bed)'
    },
    {
      city: 'Nuwara Eliya',
      nights: 2,
      hotelName: 'Oak Ray Summer Breeze / Similar',
      roomCategory: '3★ Hotel (Triple Sharing & Double Sharing with Extra Bed)'
    },
    {
      city: 'Yala National Park',
      nights: 1,
      hotelName: 'Yala Rain Tree / Similar',
      roomCategory: '3★ Hotel (Triple Sharing & Double Sharing with Extra Bed)'
    },
    {
      city: 'Bentota',
      nights: 2,
      hotelName: 'Club Bentota / Similar',
      roomCategory: '3★ Hotel (Triple Sharing & Double Sharing with Extra Bed)'
    },
    {
      city: 'Colombo',
      nights: 1,
      hotelName: 'Mandarina Colombo / Similar',
      roomCategory: '3★ Hotel (Triple Sharing & Double Sharing with Extra Bed)'
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Day 01 • 30th Nov',
      title: 'Day 1 | Arrival in Colombo → Scenic Drive to Sigiriya (Ravana’s Lanka)',
      route: 'Colombo Airport → Pinnawala Elephant Orphanage → Sigiriya',
      durationNote: 'Approx. 4 Hrs Drive',
      intro: 'Welcome to Sri Lanka! Arrive at Bandaranaike International Airport in Colombo, where you will be warmly received by your dedicated English-speaking chauffeur guide before commencing your journey into the cultural heartland of King Ravana’s Lanka.',
      timeline: [
        'Arrival at Bandaranaike International Airport (CMB) in Colombo',
        'Warm traditional Sri Lankan Meet & Greet with your private English-speaking chauffeur guide',
        'Board your spacious private AC Toyota HighRoof KDH 9-Seater Van with complimentary local SIM card',
        'Enroute scenic drive across lush tropical countryside towards Sigiriya',
        'Enroute visit Pinnawala Elephant Orphanage — observe the world’s largest herd of captive elephants bathing and feeding',
        'Arrive in Sigiriya, check in at Sigiriya Kingdom Resort / Similar',
        'Evening at leisure to unwind in the tranquil tropical surroundings of your resort',
        'Overnight stay in Sigiriya'
      ],
      sections: [
        {
          title: 'Signature Highlights:',
          items: [
            'Warm Meet & Greet with dedicated English-speaking Chauffeur Guide',
            'Spacious private AC Toyota HighRoof KDH Van for the entire tour',
            'Visit to the famous Pinnawala Elephant Orphanage',
            'Scenic countryside transfer to the legendary realm of Sigiriya'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Sigiriya (Sigiriya Kingdom Resort / Similar)',
      image: '/images/srilanka/pinnawala.jpg',
      meals: 'Meals as per plan'
    },
    {
      day: 2,
      date: 'Day 02 • 01st Dec',
      title: 'Day 2 | Sunrise Trek to Ravana’s Palace → Nuwara Eliya ("Little England")',
      route: 'Sigiriya → Kandy (Temple of Tooth Relic) → Nuwara Eliya',
      durationNote: 'Approx. 5 Hrs Drive',
      intro: 'Begin with an invigorating early morning sunrise trek to the ancient rock fortress before climbing into the cool, mist-covered central highlands of Nuwara Eliya via the cultural capital of Kandy.',
      timeline: [
        'Early morning sunrise trek to Sigiriya Rock Fortress / Pidurangala (1,200 ancient steps with breathtaking 360° panoramic sunrise views over the jungle canopy)',
        'Return to the resort for a hearty breakfast and check-out',
        'Drive towards Kandy, Sri Lanka’s UNESCO-listed cultural capital',
        'Visit the sacred Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) — one of the most revered Buddhist shrines in the world',
        'Ascend through picturesque rolling hills and cascading waterfalls into Nuwara Eliya ("Little England")',
        'Check in at Oak Ray Summer Breeze / Similar in Nuwara Eliya',
        'Evening at leisure to soak in the crisp mountain air and colonial architecture',
        'Overnight stay in Nuwara Eliya'
      ],
      sections: [
        {
          title: 'Highlights & Experiences:',
          items: [
            'Sunrise climb up 1,200 ancient stone steps with panoramic morning views',
            'Sacred pilgrimage to the Temple of the Tooth Relic in Kandy',
            'Picturesque mountain drive into Little England at 1,868m elevation'
          ],
          type: 'signature'
        }
      ],
      stayLocation: 'Nuwara Eliya (Oak Ray Summer Breeze / Similar)',
      image: '/images/srilanka/sigiriya-rock.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: 'Day 03 • 02nd Dec',
      title: 'Day 3 | Nuwara Eliya Exploration — Ashok Vatika, Gregory Lake & Ceylon Tea',
      route: 'Nuwara Eliya Local Sightseeing & Tea Country',
      durationNote: 'Full Day Sightseeing',
      intro: 'Immerse yourself in legendary Ramayana history at the revered Ashok Vatika, enjoy scenic lakefront moments at Gregory Lake, and explore emerald Ceylon tea plantations.',
      timeline: [
        'Wholesome highland breakfast at your resort',
        'Visit the sacred Ashok Vatika (Hakgala Botanical Gardens & Seetha Amman Temple) — the mythical site where Mata Sita was held captive by Ravana',
        'Visit Gregory Lake in the heart of Nuwara Eliya — enjoy a refreshing boat ride and lakeside walk',
        'Explore nearby cascading highland waterfalls (Ramboda / Lovers Leap)',
        'Guided tour of a working Ceylon Tea Factory & Estate — learn the art of orthodox tea making with a tea-tasting experience',
        'Evening at leisure to explore the English-style post office, Victoria Park, and quaint local markets',
        'Overnight stay in Nuwara Eliya'
      ],
      stayLocation: 'Nuwara Eliya (Oak Ray Summer Breeze / Similar)',
      image: '/images/srilanka/nuwara-eliya.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Day 04 • 03rd Dec',
      title: 'Day 4 | Nuwara Eliya → Scenic Train Ride via Ella → Yala National Park',
      route: 'Nuwara Eliya → Ella (Nine Arches Bridge) → Yala National Park',
      durationNote: 'Approx. 3 Hrs Drive',
      intro: 'Experience one of the world’s most scenic highland train rides to Ella, marvel at the architectural wonder of Nine Arches Bridge and Ravana Falls, before descending to the wild savannas of Yala.',
      timeline: [
        'Breakfast at your hotel before heading towards Ella',
        'Optional: Board the iconic Blue Train Ride from Nanu Oya to Ella through emerald tea estates, mist-kissed bridges, and tunnel passages',
        'Visit the iconic Nine Arches Bridge (Demodara) — an architectural masterpiece nestled amidst dense jungle',
        'Visit the roaring Ravana Falls and the historic Ravana Cave',
        'Experience the famous Ella Swing / Flying Ravana overlooking dramatic mountain gorges',
        'Scenic drive descending to Yala National Park',
        'Arrive at your wilderness resort — Yala Rain Tree / Similar, check-in and relax',
        'Overnight stay in Yala'
      ],
      stayLocation: 'Yala National Park (Yala Rain Tree / Similar)',
      image: '/images/srilanka/nine-arches-bridge.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: 'Day 05 • 04th Dec',
      title: 'Day 5 | Yala Wildlife Jeep Safari → Mirissa Beach Club → Bentota',
      route: 'Yala National Park Safari → Mirissa → Weligama → Bentota',
      durationNote: 'Approx. 2.5 Hrs Drive',
      intro: 'Thrilling early morning safari deep inside Yala National Park in search of leopards and elephants, followed by a scenic coastal journey to the golden beaches of Mirissa and Bentota.',
      timeline: [
        'Early morning 4x4 Jeep Safari in Yala National Park — home to the highest leopard density in the world, wild elephants, sloth bears, spotted deer, and crocodiles',
        'Return to the resort for breakfast, freshen up, and check-out',
        'Drive along the turquoise southern coast towards Mirissa',
        'Relax and unwind at the beach club in Mirissa with panoramic ocean views',
        'Enroute visit Weligama Beach — famous surfer paradise and traditional stilt fishermen',
        'Opportunity for optional surfing, kayaking, or scuba diving experiences',
        'Drive to the coastal haven of Bentota and check in at Club Bentota / Similar',
        'Overnight stay in Bentota'
      ],
      stayLocation: 'Bentota (Club Bentota / Similar)',
      image: '/images/srilanka/yala.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Day 06 • 05th Dec',
      title: 'Day 6 | Bentota Beach & River Safari — Madu Ganga Boat Ride & Water Sports',
      route: 'Bentota River & Golden Coastline',
      durationNote: 'Full Day Coastal Leisure',
      intro: 'A vibrant day dedicated to the ocean and river: glide through the mangrove tunnels of the Madu River on a boat safari and dive into thrilling water sports on the Bentota estuary.',
      timeline: [
        'Relaxed tropical breakfast overlooking the gardens or ocean',
        'Scenic boat safari on the Madu River (Madu Ganga) — glide through mangrove tunnels, visit cinnamon peelers island, and enjoy natural fish therapy',
        'Water sports thrills on the river/beach: jet ski, banana boat ride, tube ride, or parasailing (optional / at actuals)',
        'Unwind along the palm-fringed golden sands of Bentota Beach',
        'Spend a relaxing evening at a beachfront cafe savoring fresh sea breeze and sunset cocktails',
        'Overnight stay in Bentota'
      ],
      stayLocation: 'Bentota (Club Bentota / Similar)',
      image: '/images/srilanka/mirissa-beach.jpg',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: 'Day 07 • 06th Dec',
      title: 'Day 7 | Bentota Coastal Morning → Colombo City Tour & Evening Shopping',
      route: 'Bentota → Colombo',
      durationNote: 'Approx. 1.5 Hrs Drive',
      intro: 'Enjoy a leisurely beach morning before cruising along the expressway to Sri Lanka’s bustling commercial capital, Colombo, for city sightseeing and shopping.',
      timeline: [
        'Leisurely morning at Bentota beach followed by a delicious breakfast',
        'Check out and take the smooth Southern Expressway to Colombo (approx. 1.5 hrs)',
        'Guided Colombo city exploration: Independence Memorial Hall, Galle Face Green promenade, Gangaramaya Buddhist Temple, BMICH, and historic Colombo Fort',
        'Evening at leisure for premier shopping at Dutch Hospital Shopping Precinct, Odel, House of Fashion, or Colombo City Centre mall',
        'Check in at Mandarina Colombo / Similar',
        'Overnight stay in Colombo'
      ],
      stayLocation: 'Colombo (Mandarina Colombo / Similar)',
      image: '/images/srilanka/colombo.jpg',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: 'Day 08 • 07th Dec',
      title: 'Day 8 | Departure Day — Cherished Sri Lankan Memories',
      route: 'Colombo Hotel → Bandaranaike International Airport (CMB)',
      durationNote: 'Airport Transfer',
      intro: 'Savor your final morning breakfast in Sri Lanka before your private chauffeur transfer to the airport for your flight back home.',
      timeline: [
        'Enjoy your final breakfast at the hotel in Colombo',
        'Hotel check-out and meet your private chauffeur guide',
        'Private transfer to Bandaranaike International Airport (CMB) in time for your departure flight',
        'Bid farewell to the paradise island of Sri Lanka with unforgettable family memories'
      ],
      stayLocation: 'Departure',
      image: '/images/srilanka/coconut-tree-hill.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing you a wondrous and magical journey with Wanderphilia! 🇱🇰✨'
    }
  ],
  inclusions: [
    '7 Nights Stay accommodation in 3★ hotels on Triple Sharing & Double Sharing basis with Extra Bed',
    'Daily Breakfast at all hotels (Total 7 Breakfasts)',
    'Exclusive Toyota HighRoof KDH Van 9-Seater (Capacity: 9 People + 9 Luggage)',
    'Air-Conditioned Private Vehicle with Professional English-speaking Chauffeur Guide throughout the tour',
    'All Highway Tolls, Parking Fees, Fuel Charges & Interstate/Local Vehicle Taxes included',
    'Chauffeur Guide accommodation and daily driver allowances (Bata) included',
    'Complimentary Local SIM Card on arrival for seamless connectivity',
    'Pinnawala Elephant Orphanage visit enroute to Sigiriya',
    'Sigiriya sunrise fortress experience & transfer to cultural heartland',
    'Temple of the Sacred Tooth Relic visit in Kandy',
    'Ashok Vatika (Seetha Amman Temple & Hakgala Gardens) & Gregory Lake exploration in Nuwara Eliya',
    'Iconic Nine Arches Bridge, Ravana Falls & Ravana Cave sightseeing in Ella',
    'Exclusive Private 4x4 Jeep Safari in Yala National Park (Private Jeep & Chauffeur Safari)',
    'Yala National Park wilderness transition',
    'Mirissa Beach & Weligama Surfers Beach visits',
    'Bentota coastal day & Madu Ganga scenic river boat excursion',
    'Colombo city tour & evening shopping experience at premier hubs',
    '5% GST (Goods and Services Tax) Included',
    '2% TCS (Tax Collected at Source - fully claimable in ITR) Included',
    'All applicable Government Tourism Taxes & Service Levies'
  ],
  exclusions: [
    'International Airfare & Airport Departure Taxes',
    'Sri Lanka Electronic Travel Authorization (ETA / Tourist Visa)',
    'Monument & attraction entry tickets (Sigiriya Rock, Kandy Temple, Pinnawala, etc. to be paid at actuals)',
    'Yala National Park entrance ticket fees at actuals (Private 4x4 Safari Jeep Included in Package)',
    'Scenic Ella Train tickets (subject to real-time seat availability at the time of booking)',
    'Water sports activities (Jet Ski, Parasailing, Banana Boat, Surfing, Scuba Diving)',
    'Lunches, Dinners & beverages not specified in the inclusions',
    'Personal expenses: laundry, telephone calls, minibar, camera permits, and tips/gratuities for chauffeur & guides',
    'Comprehensive Travel and Medical Insurance',
    'Any costs arising from flight delays, weather disruptions, or unforeseen circumstances beyond our control'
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
  ],
  enableOnlineBooking: false,
  fullPaymentOnly: false
};


export const vietnamShravyaManualItinerary: ManualItinerary = {
  id: 'vietnam-shravya',
  slug: 'vietnam-shravya',
  title: 'Vietnam Exclusive — Misty Sapa, Hanoi Heritage, Ninh Binh Karst Caves & Da Nang Golden Bridge',
  subtitle: '6 Nights / 7 Days Private Family Tour for Mrs. Shravya & Family',
  duration: '6 Nights / 7 Days | 30th Nov – 06th Dec',
  numNights: 6,
  numDays: 7,
  dates: '30 November – 06 December 2026',
  route: 'Hanoi Airport → Sapa (Cat Cat & Fansipan Peak) → Hanoi (Old Quarter) → Ninh Binh (Tam Coc Caves) → Da Nang (Son Tra & Hoi An) → Ba Na Hills (Golden Bridge) → Da Nang Airport',
  routeSummary: '2N Sapa | 2N Ha Noi | 2N Da Nang',
  destination: 'Vietnam',
  travelStyle: 'Customised Private Family Tour (Cultural Heritage, Mountain Treks, Karst Caves & Coastal Wonders)',
  tripType: 'Private Family Tour (4 Adults + 1 Child with Dedicated Extra Bed)',
  leadName: 'Mrs Shravya & Family',
  vehicleType: 'Private AC Van with Dedicated Professional Chauffeur & English-Speaking Guide',
  mealPlan: 'Daily Breakfast at Hotels (except Day 1)',
  heroImage: '/images/vietnam/vietnam-hero.jpg',
  galleryImages: [
    '/images/vietnam/vietnam-hero.jpg',
    '/images/vietnam/sapa-catcat.jpg',
    '/images/vietnam/fansipan-peak.jpg',
    '/images/vietnam/hanoi-heritage.jpg',
    '/images/vietnam/ninh-binh-tam-coc.jpg',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/hoi-an-lanterns.jpg',
    '/images/vietnam/da-nang-coast.jpg'
  ],
  moments: [
    'Scenic mountain drive into the misty highlands of Sapa',
    'Cat Cat Village hiking through traditional Hmong wooden houses & waterfalls',
    'Conquering Fansipan Legend Peak (3,143m) – Roof of Indochina via Muong Hoa train, cable car & funicular',
    'Historical Hanoi: Temple of Literature, scenic Hoan Kiem Lake, Ngoc Son Temple & French Quarter',
    'Sampan bamboo boat ride through Tam Coc’s three limestone caves in Ninh Binh',
    'Peaceful cycling through rural countryside & visiting ancient Bich Dong Pagoda & Hoa Lu',
    'Coastal Da Nang arrival, Son Tra Peninsula & 67m Lady Buddha statue overlooking the sea',
    'Exploring Marble Mountains (Ngu Hanh Son) ancient caves & panoramic stone stairs',
    'Enchanting walking tour through Hoi An Ancient Town lantern-lit pedestrian streets (UNESCO World Heritage)',
    'Ba Na Hills cable car, walking the iconic Golden Bridge held by colossal giant stone hands & French Village',
    'Da Nang city bridges by night: Han River Bridge, Dragon Bridge & romantic Love Bridge'
  ],
  adults: 4,
  kids: 1,
  kidsDetails: '4 Adults + 1 Child (11 years old with dedicated extra bed)',

  // Baseline values (Option 1: 3-Star Hotels)
  perAdultPrice: 55458,
  perKidPrice: 27458,
  baseAmount: 249290,
  gstPercentage: 5,
  gstAmount: 12465,
  tcsPercentage: 2,
  tcsAmount: 4986,
  finalQuotationAmount: 266741,
  childPricingNote: 'Option 1 (3★): 4 Adults @ ₹55,458/- + 1 Child (11 yrs with extra bed) @ ₹27,458/- = ₹2,49,290/- (+ 5% GST ₹12,465 + 2% TCS ₹4,986 = ₹2,66,741/- Total). Option 2 (4★): 4 Adults @ ₹62,458/- + 1 Child (11 yrs with extra bed) @ ₹30,958/- = ₹2,80,790/- (+ 5% GST ₹14,040 + 2% TCS ₹5,616 = ₹3,00,446/- Total).',

  // Interactive Multi-Option Quotations (3 Star vs 4 Star)
  options: [
    {
      id: 'option-1',
      title: 'Option 1: 3★ Comfort Heritage Package',
      subtitle: 'Sapa Village (Superior) • La Dolce Vita Hanoi (Superior) • Sepon Blue Da Nang (Deluxe)',
      badge: '3-Star Handpicked',
      isDefault: true,
      perAdultPrice: 55458,
      perKidPrice: 27458,
      adults: 4,
      kids: 1,
      baseAmount: 249290,
      gstPercentage: 5,
      gstAmount: 12465,
      tcsPercentage: 2,
      tcsAmount: 4986,
      finalQuotationAmount: 266741,
      childPricingNote: '4 Adults @ ₹55,458/- per adult (₹2,21,832) + 1 Child (11 yrs with extra bed) @ ₹27,458/-. Total Base Cost: ₹2,49,290/- (+ 5% GST ₹12,465 + 2% TCS ₹4,986 = ₹2,66,741/- Total).',
      accommodations: [
        { city: 'Sapa', nights: 2, hotelName: 'Sapa Village Hotel / Similar', roomCategory: 'Superior Room' },
        { city: 'Ha Noi', nights: 2, hotelName: 'La Dolce Vita Hotel / Similar', roomCategory: 'Superior Room' },
        { city: 'Da Nang', nights: 2, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room' }
      ]
    },
    {
      id: 'option-2',
      title: 'Option 2: 4★ Premium Luxury Package',
      subtitle: 'De Sapa Hotel (Deluxe) • La Casa Hotel Hanoi (Premium) • Canvas Hotel Da Nang (Classic King)',
      badge: '4-Star Premium',
      isDefault: false,
      perAdultPrice: 62458,
      perKidPrice: 30958,
      adults: 4,
      kids: 1,
      baseAmount: 280790,
      gstPercentage: 5,
      gstAmount: 14040,
      tcsPercentage: 2,
      tcsAmount: 5616,
      finalQuotationAmount: 300446,
      childPricingNote: '4 Adults @ ₹62,458/- per adult (₹2,49,832) + 1 Child (11 yrs with extra bed) @ ₹30,958/-. Total Base Cost: ₹2,80,790/- (+ 5% GST ₹14,040 + 2% TCS ₹5,616 = ₹3,00,446/- Total).',
      accommodations: [
        { city: 'Sapa', nights: 2, hotelName: 'De Sapa Hotel / Similar', roomCategory: 'Deluxe Room' },
        { city: 'Ha Noi', nights: 2, hotelName: 'La Casa Hotel / Similar', roomCategory: 'Premium Room' },
        { city: 'Da Nang', nights: 2, hotelName: 'Canvas Hotel / Similar', roomCategory: 'Classic King Room' }
      ]
    }
  ],

  // Default Stays (Option 1: 3-Star Hotels)
  accommodations: [
    { city: 'Sapa', nights: 2, hotelName: 'Sapa Village Hotel / Similar', roomCategory: 'Superior Room' },
    { city: 'Ha Noi', nights: 2, hotelName: 'La Dolce Vita Hotel / Similar', roomCategory: 'Superior Room' },
    { city: 'Da Nang', nights: 2, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room' }
  ],

  dayPlans: [
    {
      day: 1,
      date: 'Day 01 • 30th Nov',
      title: 'Day 1 | Hanoi Arrival → Scenic Drive to Sapa & Cat Cat Village Hiking',
      route: 'Hanoi Airport (HAN) → Sapa Highlands',
      durationNote: 'Approx. 6 Hrs Scenic Mountain Drive',
      intro: 'Welcome to Vietnam! Arrive at Hanoi Airport in the early morning where your private chauffeur and guide meet you for a scenic drive into the mountains of Sapa, followed by cultural hiking through Cat Cat Village.',
      timeline: [
        'Early morning arrival at Noi Bai International Airport (Hanoi) and warm welcome by our private chauffeur guide',
        'Embark on a scenic 6-hour mountain drive through northern Vietnam’s verdant hills and terraced valleys to Sapa',
        'Transfer to the hotel for check-in (early check-in not included) and enjoy a brief refreshing rest',
        'Afternoon hiking through Cat Cat Village — walk along scenic paved stone paths, cascading waterfalls, and traditional Black H’mong stilt wooden houses',
        'Witness local artisans at traditional weaving, silver-crafting and batik workshops',
        'Immerse in the breathtaking highland mountain panoramas and terraced valley scenery',
        'Return to the hotel in Sapa for a relaxing evening at leisure amidst the cool mountain breeze',
        'Overnight stay in Sapa'
      ],
      stayLocation: 'Sapa',
      image: '/images/vietnam/sapa-catcat.jpg',
      meals: 'On own / In-flight'
    },
    {
      day: 2,
      date: 'Day 02 • 01st Dec',
      title: 'Day 2 | Fansipan Legend Peak ("Roof of Indochina") & Sapa Mountain Town Tour',
      route: 'Sapa Town ↔ Mount Fansipan Summit (3,143m)',
      durationNote: 'Full Day Mountain & Town Exploration',
      intro: 'Journey above the clouds to the summit of Fansipan Peak (3,143m), the highest peak in Indochina, via the world’s most advanced cable car system and mountain funicular.',
      timeline: [
        'Energizing mountain breakfast at the hotel',
        'Board the charming Muong Hoa mountain train (round-trip) gliding across deep green valleys',
        'Ride the record-breaking Fansipan Cable Car (round-trip) soaring over floating clouds and dramatic terraced rice fields',
        'Take the summit funicular (one-way uphill) and ascend to the iconic Fansipan Summit marker at 3,143 meters',
        'Admire panoramic views of the Hoang Lien Son mountain range, sacred Buddhist shrines, and the giant Bronze Amitabha Buddha statue',
        'Descend back to Sapa town and explore iconic central landmarks: the historic Stone Church (Notre Dame Cathedral Sapa), town square, and highland markets',
        'Return to the hotel and enjoy the rest of the evening at leisure exploring Sapa’s cozy alpine cafés',
        'Overnight stay in Sapa'
      ],
      stayLocation: 'Sapa',
      image: '/images/vietnam/fansipan-peak.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: 'Day 03 • 02nd Dec',
      title: 'Day 3 | Sapa Check-Out → Scenic Drive to Hanoi & Capital Heritage Tour',
      route: 'Sapa → Hanoi Capital',
      durationNote: 'Approx. 5–6 Hrs Drive',
      intro: 'Descend from the misty highlands back to the thousand-year-old capital city of Hanoi, exploring its most revered historic universities, legendary lakes, and bustling colonial Old Quarter.',
      timeline: [
        'Breakfast at the hotel followed by check-out in Sapa',
        'Scenic highway drive from Sapa back to Hanoi Capital',
        'Discover the Temple of Literature (Van Mieu), Vietnam’s first national university founded in 1070 dedicated to Confucius',
        'Stroll along the picturesque tree-lined promenade of Hoan Kiem Lake (Lake of the Restored Sword)',
        'Cross the scarlet-painted classic The Huc Bridge to visit sacred Ngoc Son Temple situated on Jade Island',
        'Explore the vibrant 36 ancient guild streets of Hanoi’s historic Old Quarter',
        'Transfer to your Hanoi hotel for check-in and leisure time to sample authentic Vietnamese egg coffee and local street delicacies',
        'Overnight stay in Ha Noi'
      ],
      stayLocation: 'Ha Noi',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Day 04 • 03rd Dec',
      title: 'Day 4 | Full Day Ninh Binh Excursion — Tam Coc Bamboo Boat Ride & Ancient Hoa Lu',
      route: 'Hanoi ↔ Ninh Binh (Tam Coc, Bich Dong & Hoa Lu)',
      durationNote: 'Approx. 2 Hrs Drive Each Way',
      intro: 'Discover the fairytale landscape of Ninh Binh, often called the "Ha Long Bay on Land," with a peaceful sampan boat cruise through karst mountain caves and countryside cycling.',
      timeline: [
        'Hearty morning breakfast at the hotel',
        'Depart Hanoi for Ninh Binh province through the lush Red River Delta',
        'Board a traditional hand-rowed bamboo sampan boat along the Ngo Dong River in Tam Coc, gliding through three magnificent natural limestone caves: Hang Ca, Hang Hai, and Hang Ba',
        'Leisurely bicycle ride through peaceful village roads, limestone peaks, and rural rice fields',
        'Visit Bich Dong Pagoda — an ancient three-tiered pagoda built into a dramatic mountainside cave cliff (dating back to 1428)',
        'Explore Hoa Lu Ancient Capital, the legendary 10th-century political center of Vietnam under the Dinh and Le dynasties',
        'Return drive to Hanoi and enjoy a relaxed evening at leisure',
        'Overnight stay in Ha Noi'
      ],
      stayLocation: 'Ha Noi',
      image: '/images/vietnam/ninh-binh-tam-coc.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: 'Day 05 • 04th Dec',
      title: 'Day 5 | Flight to Da Nang → Son Tra Peninsula, Marble Mountains & Hoi An Ancient Town',
      route: 'Hanoi Airport → Da Nang Airport → Son Tra → Marble Mountains → Hoi An',
      durationNote: 'Domestic Flight (approx. 1.2 hrs) + Private Tour',
      intro: 'Fly south to coastal Da Nang, admire the 67m Lady Buddha statue on Son Tra Peninsula, climb the holy Marble Mountains caves, and immerse in the magical lantern-lit streets of Hoi An.',
      timeline: [
        'Breakfast at Hanoi hotel and check-out',
        'Private transfer to Hanoi Airport for your morning flight to Da Nang (flight to arrive before noon)',
        'Warm greeting on arrival at Da Nang Airport by your private chauffeur and guide',
        'Visit Son Tra Peninsula and Linh Ung Pagoda, home to Vietnam’s tallest 67-meter Lady Buddha statue overlooking the crystal-blue ocean',
        'Explore Marble Mountains (Ngu Hanh Son) — a cluster of five limestone hills representing the five elements, with hidden Buddhist sanctuaries, limestone grottoes, and panoramic summits',
        'Transfer to Hoi An Ancient Town (UNESCO World Heritage Site)',
        'Guided walking tour through atmospheric lantern-strung lanes, ancient merchant houses, Fujian Assembly Hall, and the iconic 400-year-old Japanese Covered Bridge',
        'Witness the magical evening transition as thousands of handcrafted silk lanterns illuminate the Thu Bon River',
        'Return to Da Nang and check in to your beachside hotel',
        'Overnight stay in Da Nang'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/hoi-an-lanterns.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Day 06 • 05th Dec',
      title: 'Day 6 | Ba Na Hills Full Day — Iconic Golden Bridge, French Village & City Bridges',
      route: 'Da Nang ↔ Ba Na Hills (1,487m)',
      durationNote: 'Full Day Mountain Theme Park & Bridges Excursion',
      intro: 'Ascend Ba Na Hills on one of the world’s longest cable cars, stroll across the iconic Golden Bridge supported by giant stone hands, and discover Da Nang’s illuminated evening bridges.',
      timeline: [
        'Delightful buffet breakfast at the hotel',
        'Scenic drive to the foothills of Ba Na Hills and embark on the Guinness record-holding cable car ride',
        'Walk across the world-famous Golden Bridge (Cau Vang) — an ethereal 150m walkway suspended among the clouds and cradled by two colossal moss-covered giant hands',
        'Explore the charming cobblestone streets and fairytale gothic spires of the French Village',
        'Enjoy family rides, indoor games, and attractions inside Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie)',
        'Ride the scenic cable car back down to the foothills and transfer back to Da Nang',
        'Evening Da Nang city bridge exploration: visit Han River Bridge, Han Market, the majestic fire-and-water Dragon Bridge, and the romantic Love Lock Bridge',
        'Overnight stay in Da Nang'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: 'Day 07 • 06th Dec',
      title: 'Day 7 | Leisurely Morning by the Coast & Departure from Da Nang',
      route: 'Da Nang Hotel → Da Nang International Airport (DAD)',
      durationNote: 'Private Airport Transfer',
      intro: 'Savor your final tropical morning in Da Nang before checking out and transferring privately to Da Nang International Airport for your departure flight back home.',
      timeline: [
        'Leisurely breakfast at the hotel overlooking the coastline or pool',
        'Morning free at leisure for last-minute souvenir shopping or beachside relaxation',
        'Hotel check-out (late check-out not included)',
        'Private chauffeur transfer to Da Nang International Airport (DAD) in time for your return flight',
        'Bid farewell to Vietnam with unforgettable memories of northern mist, imperial heritage, and coastal wonders'
      ],
      stayLocation: 'Departure',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Mrs. Shravya & Family an extraordinary and heartwarming Vietnam holiday with Wanderphilia! 🇻🇳✨'
    }
  ],
  inclusions: [
    '6 Nights Accommodation as per selected hotel tier (2N Sapa, 2N Hanoi, 2N Da Nang)',
    'Daily Breakfast at the hotels (except Day 1 on early arrival)',
    'Private air-conditioned Van throughout the tour for all sightseeing and airport transfers as mentioned',
    'Professional English-speaking local tour guides during all guided excursions as detailed in the itinerary',
    'Cat Cat Village hiking tour with local guide in Sapa',
    'Fansipan Legend Peak full mountain experience: round-trip Muong Hoa mountain train, round-trip Fansipan Cable Car, and one-way summit funicular to the peak',
    'Hanoi Capital Heritage Tour: Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple & Old Quarter',
    'Full Day Ninh Binh Excursion: Tam Coc 3-caves bamboo boat cruise, countryside cycling, Bich Dong Pagoda & Hoa Lu Ancient Capital',
    'Da Nang & Son Tra Peninsula tour: Linh Ung Pagoda & 67m Lady Buddha statue',
    'Marble Mountains (Ngu Hanh Son) exploration and cave temples',
    'Hoi An Ancient Town guided walking tour (UNESCO World Heritage Site)',
    'Ba Na Hills full-day tour: return cable car, world-famous Golden Bridge, French Village & Fantasy Park entry',
    'Da Nang city exploration: Han Bridge, Dragon Bridge, Love Lock Bridge & Han Market',
    'Complimentary bottled drinking water during tours (2 bottles/pax/day)',
    'All local tolls, parking fees, driver allowances, government tourism taxes & service charges included'
  ],
  exclusions: [
    'International Flight Tickets & Domestic Flights (Hanoi to Da Nang domestic flight available on request)',
    'Meals not specifically mentioned in the itinerary (Lunches & Dinners)',
    'Compulsory tipping for driver and tour guide: USD 5 / pax / day on days with tour guide',
    'Vietnam E-Visa fees',
    'Ba Na Hills optional attractions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie',
    'Early hotel check-in & late hotel check-out charges',
    'Personal expenses: laundry, telephone calls, alcoholic beverages, room service, camera permits, and shopping',
    'Applicable GST (5%) & TCS (2%) as per Government of India international travel regulations'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return travel date & printed Vietnam E-Visa approval',
    'Universal travel adapter (Vietnam primarily uses Type A / C / F round and flat two-pin sockets, 220V)',
    'Comfortable trekking sneakers or hiking shoes for Cat Cat Village stone steps and Marble Mountains caves',
    'Light warm jacket / windcheater for Sapa and Fansipan Summit (highland temperatures are significantly cooler)',
    'Modest clothing covering shoulders and knees for visiting Buddhist pagodas, temples, and sacred sanctuaries',
    'Sun protection: high-SPF sunscreen, sunglasses, and wide-brim hat for Da Nang beaches and Ninh Binh boating',
    'Light raincoat or compact umbrella (highland weather in Sapa can change quickly)',
    'Personal prescribed medications, basic motion sickness remedies, and mosquito repellent',
    'Forex Card / Credit Card & some Vietnamese Dong (VND) or USD for tipping and incidental market purchases'
  ],
  enableOnlineBooking: false,
  fullPaymentOnly: false
};

export const meghalayaShravyaManualItinerary: ManualItinerary = {
  id: 'meghalaya-kaziranga-shravya',
  slug: 'meghalaya-with-kaziranga-mrs-shravya',
  title: 'Meghalaya with Kaziranga 7N / 8 Days',
  subtitle: 'Curated Meghalaya & Kaziranga Expedition for Mrs. Shravya | 30 Nov – 07 Dec',
  duration: '7 Nights / 8 Days | 30 November – 07 December',
  numNights: 7,
  numDays: 8,
  dates: '30 November – 07 December',
  route: 'Guwahati → Shillong → Jowai → Dawki → Mawlynnong → Cherrapunji → Shillong → Kaziranga → Guwahati Airport',
  routeSummary: 'Shillong 2N | Jowai 1N | Cherrapunji 2N | Kaziranga 2N',
  destination: 'Meghalaya & Kaziranga',
  travelStyle: 'Curated Private Tour',
  tripType: 'Private Tour (5 Adults)',
  leadName: 'Mrs Shravya',
  vehicleType: '01 TOYOTA INNOVA Crysta CAR',
  mealPlan: 'Daily Breakfast at the hotel',
  heroImage: 'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80',
  galleryImages: [
    'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1654788111018-9096236d54ac?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1521437620269-f477f5437820?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1698429358246-807d8972da9a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1613644383947-26a22b8c04f2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1675296098616-53e3d4a1dd57?auto=format&fit=crop&w=1200&q=80'
  ],
  moments: [
    'Scenic drive from Guwahati, Umiam Lake viewpoint & evening stroll at Police Bazaar',
    'Swimming in the turquoise waters of Krang Suri Waterfalls & Lalong Park in Jowai',
    'Crystal-clear waters of Dawki Umngot River & Asia’s Cleanest Village Mawlynnong',
    'Trekking 3,500 steps down to the 200-year-old Double Decker Living Root Bridge at Nongriat',
    'Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave & dramatic Cherrapunji canyons',
    'Scenic journey across lush Assam tea plantations into Kaziranga National Park',
    'Elephant safari & 02 Jeep safaris across Kohora & Bagori ranges for One-Horned Rhino sightings'
  ],
  highlights: [
    'Umiam Lake / Barapani viewpoint & evening at Police Bazaar, Shillong',
    'Krang Suri Waterfalls swimming & beautiful Jaintia Hills waterfalls in Jowai',
    'Crystal-clear waters of Umngot River Dawki & Indo-Bangladesh Tamabil border',
    'Asia’s Cleanest Village Mawlynnong, Balancing Rock & Living Root Bridge',
    'Nongriat 3500 Steps Trek to the 200-Year-Old Double Decker Living Root Bridge',
    'Nohkalikai Falls, Seven Sisters Falls, Mawsmai Cave & Cherrapunji vistas',
    '02 Kaziranga Jeep Safaris (Central Kohora & Bagori Ranges) & Orchid Park'
  ],
  accommodations: [
    { city: 'Shillong', nights: 2, hotelName: 'HOTEL WOODBINE', roomCategory: '02 ROOMS + 01 EXTRA MATTRESS WITH COMPLIMENTARY BREAKFAST' },
    { city: 'Jowai', nights: 1, hotelName: 'LOOMKYNTOOR RESORT', roomCategory: '02 ROOMS + 01 EXTRA MATTRESS WITH COMPLIMENTARY BREAKFAST' },
    { city: 'Cherrapunjee', nights: 2, hotelName: 'RI SOHRA RESORT', roomCategory: '02 ROOMS + 01 EXTRA MATTRESS WITH COMPLIMENTARY BREAKFAST' },
    { city: 'Kaziranga', nights: 2, hotelName: 'FOXTAIL ORCHID RESORT', roomCategory: '02 ROOMS + 01 EXTRA MATTRESS WITH COMPLIMENTARY BREAKFAST' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '30 Nov',
      title: 'Day 1 | Arrival in Guwahati, Scenic Drive to Shillong via Umiam Lake & Police Bazaar',
      route: 'Guwahati Airport / Station → Umiam Lake → Shillong (100 KM)',
      durationNote: '100 KM / 3-4 Hrs',
      intro: 'Pickup from Guwahati Airport / Rly Station and transfer to Shillong with scenic sightseeing on the way.',
      timeline: [
        'Pickup from Guwahati Airport / Rly Station',
        'Visit Umiam Lake / Barapani viewpoint',
        'Check-in at Shillong Hotel',
        'Evening free at Police Bazaar',
        'Overnight in Shillong [1N]'
      ],
      stayLocation: 'HOTEL WOODBINE, Shillong',
      image: 'https://images.unsplash.com/photo-1565716665452-2a4e3445b378?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary as per hotel'
    },
    {
      day: 2,
      date: '01 Dec',
      title: 'Day 2 | Shillong to Jowai Tour — Lalong Park, Thadlaskein Lake & Krang Suri Waterfalls',
      route: 'Shillong → Lalong Park → Krang Suri → Jowai (60 KM)',
      durationNote: '60 KM / 2 Hrs',
      intro: 'After breakfast, check out and drive to Jowai for waterfall and viewpoint sightseeing.',
      timeline: [
        'After breakfast, check out and drive to Jowai',
        'Lalong Park viewpoint',
        'Thadlaskein Lake',
        'Krang Suri Waterfalls - Most beautiful waterfall of Jaintia Hills (Swimming allowed, entry ticket on spot)',
        'Tyrshi Falls',
        'Check-in at hotel in Jowai',
        'Overnight in Jowai [1N]'
      ],
      sections: [
        {
          title: 'Sightseeing Points:',
          items: [
            'Lalong Park viewpoint',
            'Thadlaskein Lake',
            'Krang Suri Waterfalls - Most beautiful waterfall of Jaintia Hills (Swimming allowed, entry ticket on spot)',
            'Tyrshi Falls'
          ]
        }
      ],
      stayLocation: 'LOOMKYNTOOR RESORT, Jowai',
      image: 'https://images.unsplash.com/photo-1654788111018-9096236d54ac?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast'
    },
    {
      day: 3,
      date: '02 Dec',
      title: 'Day 3 | Jowai to Cherrapunji via Crystal-Clear Dawki Umngot River & Mawlynnong Village',
      route: 'Jowai → Dawki Umngot River → Mawlynnong → Cherrapunji (190 KM)',
      durationNote: '190 KM Drive',
      intro: 'After early breakfast, check-out and explore Dawki and Mawlynnong before heading to Cherrapunji.',
      timeline: [
        'After early breakfast, check-out',
        'Drive to Dawki',
        'Umngot River - Crystal-clear river boating (direct payment)',
        'India - Bangladesh Border at Tamabil',
        'Drive to Mawlynnong',
        'Asia\'s Cleanest Village',
        'Balancing Rock',
        'Living Root Bridge at Riwai Village',
        'Evening drive to Cherrapunji / Sohra',
        'Check-in Hotel',
        'Overnight in Cherrapunji [1N]'
      ],
      sections: [
        {
          title: 'Drive to Dawki:',
          items: [
            'Umngot River - Crystal-clear river boating (direct payment)',
            'India - Bangladesh Border at Tamabil'
          ]
        },
        {
          title: 'Drive to Mawlynnong:',
          items: [
            'Asia\'s Cleanest Village',
            'Balancing Rock',
            'Living Root Bridge at Riwai Village'
          ]
        }
      ],
      stayLocation: 'RI SOHRA RESORT, Cherrapunjee',
      image: 'https://images.unsplash.com/photo-1521437620269-f477f5437820?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast'
    },
    {
      day: 4,
      date: '03 Dec',
      title: 'Day 4 | Nongriat Trek — 200-Year-Old Double Decker Living Root Bridge & Natural Blue Pools',
      route: 'Cherrapunji ↔ Nongriat Double Decker Root Bridge Trek',
      durationNote: 'Full Day Trek',
      intro: 'After breakfast start trek (8 AM) to the historic living root bridge and natural pools.',
      timeline: [
        'After breakfast start trek (8 AM)',
        '3500 Steps down & up - Moderate trek (3.5 - 4 Hrs total)',
        'Single Root Bridge',
        'Double Decker Root Bridge at Nongriat Village (200 Years old)',
        'Natural Blue Swimming Pools',
        'Optional Rainbow Falls trek - Extra 1.5 Hrs (Guide must)',
        'Return to hotel',
        'Overnight in Cherrapunji [2N]'
      ],
      sections: [
        {
          title: 'Full Day Points:',
          items: [
            '3500 Steps down & up - Moderate trek (3.5 - 4 Hrs total)',
            'Single Root Bridge',
            'Double Decker Root Bridge at Nongriat Village (200 Years old)',
            'Natural Blue Swimming Pools',
            'Optional Rainbow Falls trek - Extra 1.5 Hrs (Guide must)'
          ]
        }
      ],
      stayLocation: 'RI SOHRA RESORT, Cherrapunjee',
      image: 'https://images.unsplash.com/photo-1698429358246-807d8972da9a?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast'
    },
    {
      day: 5,
      date: '04 Dec',
      title: 'Day 5 | Cherrapunji to Shillong — Nohkalikai Falls, Seven Sisters Falls & Caves Exploration',
      route: 'Cherrapunji Sightseeing → Mawkdok Valley → Shillong (60 KM)',
      durationNote: '60 KM / 2 Hrs',
      intro: 'After breakfast checkout, Cherrapunji local sightseeing, and drive back to Shillong.',
      timeline: [
        'After breakfast checkout',
        'Nohkalikai Falls - Highest plunge waterfall in India',
        'Seven Sisters Falls',
        'Mawsmai Cave / Arwah Cave',
        'Eco Park, Wah Kaba Falls, Dainthlen Falls',
        'Mawkdok Valley View Point',
        'Drive to Shillong',
        'Shillong local if time permits: Elephant Falls, Ward\'s Lake',
        'Check-in Hotel',
        'Overnight in Shillong [2N]'
      ],
      sections: [
        {
          title: 'Cherrapunji Local Sightseeing:',
          items: [
            'Nohkalikai Falls - Highest plunge waterfall in India',
            'Seven Sisters Falls',
            'Mawsmai Cave / Arwah Cave',
            'Eco Park, Wah Kaba Falls, Dainthlen Falls',
            'Mawkdok Valley View Point'
          ]
        }
      ],
      stayLocation: 'HOTEL WOODBINE, Shillong',
      image: 'https://images.unsplash.com/photo-1613644383947-26a22b8c04f2?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast'
    },
    {
      day: 6,
      date: '05 Dec',
      title: 'Day 6 | Shillong to Kaziranga National Park — Scenic Highway Transfer via Assam Tea Gardens',
      route: 'Shillong → Nongpoh → Nagaon → Kaziranga (280 KM)',
      durationNote: '280 KM / 7-8 Hrs',
      intro: 'After breakfast early checkout and transfer drive to Kaziranga National Park in Assam.',
      timeline: [
        'After breakfast early checkout',
        'Long drive to Kaziranga via Nongpoh - Nagaon',
        'Reach Kaziranga by evening',
        'Check-in at the resort',
        'Evening free - Optional Bihu Dance / Karbi Folk Dance',
        'Overnight in Kaziranga [1N]'
      ],
      stayLocation: 'FOXTAIL ORCHID RESORT, Kaziranga',
      image: 'https://images.unsplash.com/photo-1758390285043-43c547cce665?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast'
    },
    {
      day: 7,
      date: '06 Dec',
      title: 'Day 7 | Kaziranga Wildlife Safaris — Elephant Safari, Central Range Jeep Safari & Orchid Park',
      route: 'Kaziranga National Park (Bagori Range & Central Kohora Range)',
      durationNote: 'Full Day Safaris',
      intro: 'Early morning safari, central range safari, and afternoon cultural visits in Kaziranga.',
      timeline: [
        '05:15 AM - Elephant Safari - Bagori Range - 1 Hour(Payable by the client)',
        'One Horned Rhino close sighting of a one-horned rhino',
        'Return for breakfast at the resort',
        '09:00 AM - Jeep Safari - Central Range (Kohora) - 2.5 to 3 Hrs',
        'Jeep safari for Tiger, Rhino, Wild Buffalo, Elephant',
        'Afternoon: Visit Kaziranga Orchid Park',
        'Assam Tea Garden visit',
        'Overnight in Kaziranga [2N]'
      ],
      sections: [
        {
          title: '05:15 AM - Elephant Safari - Bagori Range - 1 Hour(Payable by the client):',
          items: [
            'One Horned Rhino close sighting of a one-horned rhino'
          ]
        },
        {
          title: '09:00 AM - Jeep Safari - Central Range (Kohora) - 2.5 to 3 Hrs:',
          items: [
            'Jeep safari for Tiger, Rhino, Wild Buffalo, Elephant'
          ]
        },
        {
          title: 'Afternoon:',
          items: [
            'Visit Kaziranga Orchid Park',
            'Assam Tea Garden visit'
          ]
        }
      ],
      stayLocation: 'FOXTAIL ORCHID RESORT, Kaziranga',
      image: 'https://images.unsplash.com/photo-1675296098616-53e3d4a1dd57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast'
    },
    {
      day: 8,
      date: '07 Dec',
      title: 'Day 8 | Kaziranga Morning Bagori Jeep Safari & Transfer Drop to Guwahati Airport',
      route: 'Kaziranga National Park → Guwahati Airport Drop (200 KM)',
      durationNote: '200 KM / 5 Hrs',
      intro: 'Morning jeep safari ride at Bagori Range and transfer drop to Guwahati Airport.',
      timeline: [
        'After breakfast, 01 Jeep Safari ride at Bagori Range',
        'Later, drive to Guwahati Airport',
        'Drop at GHY Airport - Tour Ends.'
      ],
      stayLocation: 'Drop at GHY Airport - Tour Ends',
      image: 'https://images.unsplash.com/photo-1776601797873-396d38b7a1a9?auto=format&fit=crop&w=1200&q=80',
      meals: 'Complimentary Breakfast',
      signOff: 'Wishing Mrs. Shravya & Family a wondrous and memorable journey with Wanderphilia! 🌿🦏'
    }
  ],
  inclusions: [
    'Accommodation on a double-sharing basis (02 Rooms + 01 Extra Mattress)',
    'Daily Breakfast at the hotel',
    'Private Innova Crysta with professional driver for the entire tour',
    'Airport pickup and drop-off as per itinerary',
    'All tolls, parking, driver allowance, permits',
    'On-ground assistance',
    '02 JEEP SAFARI RIDE',
    'Goods & Services Tax (5% GST) included'
  ],
  exclusions: [
    'Airfare / Train tickets',
    'Lunch, beverages',
    'Kaziranga Elephant Safari Ride',
    'Entry fees, camera charges, boating, guide charges',
    'Room heater, laundry, tips & personal expenses',
    'Any cost due to landslide, road block, natural calamity - to be borne directly on spot',
    'Insurance or anything not in inclusions.'
  ],
  thingsToCarry: [
    'Valid Government photo ID proof (Aadhaar Card / Voter ID / Passport) for all guests',
    'Comfortable walking & trekking shoes with good grip for Double Decker Root Bridge (3,500 steps)',
    'Light warm layers / fleece jacket (temperatures in Shillong & Cherrapunji can get cool)',
    'Comfortable cotton clothing for Kaziranga safaris (earthy / khaki tones recommended)',
    'Sun protection: Sunglasses, sunscreen lotion, and hat/cap',
    'Umbrella / light raincoat & waterproof bag for electronics during waterfall visits',
    'Mosquito / insect repellent and personal first-aid / medication'
  ],
  adults: 5,
  kids: 0,
  perAdultPrice: 32400,
  baseAmount: 162000,
  gstPercentage: 5,
  gstAmount: 8100,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 170100,
  childPricingNote: '₹32,400/- per person + 5% GST (₹1,620) = ₹34,020/- per person for 5 Adults (Total: ₹1,62,000/- Base + ₹8,100/- 5% GST = ₹1,70,100/- Total for 5 Guests in 02 Rooms + 01 Extra Mattress with Complimentary Breakfast & 01 Toyota Innova Crysta Car).',
  enableOnlineBooking: false,
  fullPaymentOnly: false
};


export const singaporeDeepakManualItinerary: ManualItinerary = {
  id: 'singapore-deepak',
  slug: 'singapore-deepak-family',
  title: '6 Days Trip to Singapore Specially Curated for Mr. Deepak & Family',
  subtitle: 'Singapore Luxury Family Experience',
  duration: '5 Nights / 6 Days | 12 Dec – 17 Dec 2026',
  numNights: 5,
  numDays: 6,
  dates: '12 Dec – 17 Dec 2026',
  route: 'Mumbai → Singapore → Sentosa → Mandai → Singapore → Mumbai',
  routeSummary: '5N Marina Bay Sands',
  destination: 'Singapore',
  travelStyle: 'Family Curated Experience',
  tripType: 'Customised Luxury Tour',
  leadName: 'Mr. Deepak & Family',
  vehicleType: 'Private Mercedes-Benz V Class with Chauffeur',
  mealPlan: 'Daily Breakfast & Curated Vegetarian Dining Recommendations',
  heroImage: '/images/singapore.png',
  galleryImages: [
    '/images/singapore1.jpg',
    '/images/singapore2.jpg',
    '/images/singapore3.jpg',
    '/images/singapore4.jpg',
    '/images/singapore5.jpg',
    '/images/singapore.png'
  ],
  accommodations: [
    { city: 'Singapore', nights: 5, hotelName: 'Marina Bay Sands (5 Star)', roomCategory: '2 × Sands Premier King Rooms (3 Adults, 2 Children)' }
  ],
  hotelCostDetails: {
    hotelName: 'Marina Bay Sands',
    rating: '5 Star',
    checkIn: 'Sat, 12 Dec 2026',
    checkOut: 'Thu, 17 Dec 2026',
    nights: 5,
    roomsCount: 2,
    roomCategory: 'Sands Premier King Room',
    paxDetails: '3 Adults, 2 Children',
    totalCost: 700278,
    note: 'Total price is inclusive of all applicable luxury taxes & service charges.'
  },
  dayPlans: [
    {
      day: 1,
      date: 'Sat, 12 Dec 2026',
      title: 'Day 1 | Arrival in Singapore & Gardens by the Bay',
      route: 'Mumbai → Singapore',
      durationNote: '5h 40m Flight | Private Mercedes V-Class Transfer',
      intro: 'Welcome to Singapore! Arrive at Changi Airport and transfer in comfort to your iconic hotel.',
      timeline: [
        'Arrival in Singapore (Changi Airport) at 10:15 AM',
        'Warm meet & greet assistance at airport',
        'Private Mercedes-Benz V Class transfer to hotel',
        'Check-in at: Marina Bay Sands',
        'Evening visit to Gardens by the Bay',
        'Explore Cloud Forest & Flower Dome',
        'Witness the magical Supertree Light Show (Garden Rhapsody)',
        'Overnight in Singapore at Marina Bay Sands',
        'Vegetarian Food Recommendations: Komala Vilas, Kailash Parbat'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore1.jpg',
      meals: 'Vegetarian Dining Recommendations'
    },
    {
      day: 2,
      date: 'Sun, 13 Dec 2026',
      title: 'Day 2 | Universal Studios Full Day with Express Pass & Little India Shopping',
      route: 'Marina Bay → Sentosa → Little India → Marina Bay',
      intro: 'Universal Studios thrills with VIP Express Pass, followed by evening relaxing shopping at Little India.',
      timeline: [
        'Morning after relaxing breakfast transfer to Universal Studios in your premium Mercedes V Class',
        'Universal Studios Singapore Full Day with VIP Express Pass (Skip the lines)',
        'Experience Hollywood, Sci-Fi City, Ancient Egypt & Far Far Away',
        'Evening relaxing shopping at Little India',
        'Enjoy curated authentic Indian dining recommendations',
        'Overnight in Marina Bay Sands Singapore'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore2.jpg',
      meals: 'Breakfast & Dinner Recommendations'
    },
    {
      day: 3,
      date: 'Mon, 14 Dec 2026',
      title: 'Day 3 | Sentosa Leisure • S.E.A. Aquarium • Skyline Luge & Wings of Time',
      route: 'Marina Bay ↔ Sentosa Island',
      intro: 'Sentosa beach relaxation and world-class aquarium, followed by thrilling Skyline Luge and the spectacular Wings of Time Show.',
      timeline: [
        'Relaxed breakfast at Marina Bay Sands',
        'Beach leisure time & resort relaxation at Sentosa',
        'Visit world-class S.E.A. Aquarium (Home to 100,000+ marine animals)',
        'Exciting Skyline Luge & Sky Ride experience',
        'Witness the spectacular Wings of Time Light & Sound Show by the sea',
        'Evening private Mercedes transfer back to Marina Bay',
        'Overnight in Singapore Marina Bay Sands'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore3.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Tue, 15 Dec 2026',
      title: 'Day 4 | Singapore City Icons • Culture • Shopping & Singapore Flyer',
      route: 'Singapore City Exploration',
      intro: 'Discover the cultural depth and modern wonders of the Lion City in your private luxury chauffeur-driven Mercedes.',
      timeline: [
        'Morning after relaxing breakfast',
        'Relaxed City Exploration fully private in your Mercedes V Class',
        'Explore iconic Merlion Park, Civic District & Marina Bay',
        'Evening experience breathtaking sunset from the iconic Singapore Flyer',
        'Shopping & leisure at Orchard Road',
        'Marina Bay luxury shopping at The Shoppes',
        'Vegetarian Dinner Recommendations: Annalakshmi, MTR Singapore',
        'Overnight in Singapore Marina Bay Sands'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore4.jpg',
      meals: 'Breakfast & Vegetarian Dining Options'
    },
    {
      day: 5,
      date: 'Wed, 16 Dec 2026',
      title: 'Day 5 | Singapore Wildlife Luxury Experience (Zoo, River Wonders & Night Safari)',
      route: 'Mandai Wildlife Reserve',
      intro: 'An immersive wildlife journey through Singapore’s world-renowned open-concept zoo, river safari, and night safari.',
      timeline: [
        'Relaxed morning & enjoy hotel facilities & breakfast',
        'Afternoon wildlife experience at Singapore Zoo',
        'River Wonders exploration (Giant Panda Forest & Amazon Flooded Forest)',
        'Evening Night Safari with reserved Animal Presentation & guided tram ride',
        'Private Mercedes transfer back to hotel',
        'Overnight in Singapore Marina Bay Sands'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore5.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Thu, 17 Dec 2026',
      title: 'Day 6 | Departure from Singapore',
      route: 'Singapore → Mumbai',
      durationNote: 'Private Mercedes V-Class Airport Transfer | 5h 40m Flight',
      intro: 'Bid farewell to Singapore as you head to Changi Airport for your return Business Class flight.',
      timeline: [
        'Relaxed breakfast and morning leisure at Marina Bay Sands',
        'Private Mercedes V Class transfer to Singapore Changi Airport (SIN)',
        'Board IndiGo Flight 6E - 1164 departing at 19:40 to Mumbai',
        'Arrive at Mumbai (BOM) at 22:50',
        'Come back home with happy and cherished memories!'
      ],
      stayLocation: 'Mumbai',
      image: '/images/singapore.png',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    'Indigo Direct Flights – Business Class Stretch Plus Seats (Mumbai ↔ Singapore Round-Trip)',
    'Private Airport & Sightseeing Transfers in Mercedes-Benz V Class with Chauffeur',
    'Handpicked Premium Luxury Hotels (Marina Bay Sands)',
    'Daily Breakfast',
    'Gardens by the Bay – Flower Dome, Cloud Forest & Jurassic World Experience',
    'Universal Studios Singapore with Express Pass',
    'Wings of Time Show',
    'Skyline Luge & Sky Ride Experience',
    'Singapore Cable Car Experience',
    'Fully Private Premium Singapore City Exploration',
    'Sunset Singapore Flyer Experience',
    'Singapore Zoo & River Wonders',
    'Night Safari with Animal Presentation',
    'Relaxed & Comfort-Focused Touring Throughout',
    'Curated Vegetarian Dining Recommendations'
  ],
  exclusions: [
    'GST (5%) is applicable extra.',
    'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
    'Any personal expenses like a tip to the drivers, entry to monuments/monasteries, camera/video camera charges etc.',
    'Any cost arising due to natural calamities like landslides, roadblocks etc. (to be borne directly by the customer on the spot)',
    'Anything not mentioned in the inclusions.'
  ],
  flightQuotations: [
    {
      optionId: 'indigo-business-stretch-plus',
      optionTitle: 'Business Class Stretch Plus Flight',
      totalPrice: 735294,
      paxDetails: '3 Adults, 2 Children (Round-Trip Return Airfare)',
      isExcludedFromPackage: false,
      note: 'Stay costing is currently awaited from the hotel team due to a few special requirements and room preferences requested for the family. We shall share the final stay costing with you as soon as we receive the confirmation from the hotel for the same.',
      sectors: [
        {
          fromCity: 'MUM (Mumbai)',
          toCity: 'SIN (Singapore)',
          fromAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          toAirport: 'Singapore Changi Airport (SIN)',
          fromCode: 'MUM',
          toCode: 'SIN',
          airline: 'IndiGo',
          flightNumber: '6E - 1339',
          journeyType: 'Onward Journey',
          departureDate: 'Sat, 12 Dec 2026',
          departureTime: '02:05',
          arrivalDate: 'Sat, 12 Dec 2026',
          arrivalTime: '10:15',
          duration: '5h 40 m',
          stops: 'Non Stop',
          cabinClass: 'Business Class Stretch Plus',
          baggage: 'Baggage 12KGS Cabin | 40KGS Check-in'
        },
        {
          fromCity: 'SIN (Singapore)',
          toCity: 'MUM (Mumbai)',
          fromAirport: 'Singapore Changi Airport (SIN)',
          toAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          fromCode: 'SIN',
          toCode: 'MUM',
          airline: 'IndiGo',
          flightNumber: '6E - 1164',
          journeyType: 'Return Journey',
          departureDate: 'Thu, 17 Dec 2026',
          departureTime: '19:40',
          arrivalDate: 'Thu, 17 Dec 2026',
          arrivalTime: '22:50',
          duration: '5 h 40 m',
          stops: 'Non Stop',
          cabinClass: 'Business Class Stretch Plus',
          baggage: 'Baggage 12KGS Cabin | 40KGS Check-in'
        }
      ]
    }
  ],
  baseAmount: 284000,
  gstPercentage: 5,
  gstAmount: 14200,
  tcsPercentage: 2,
  tcsAmount: 5964,
  finalQuotationAmount: 304164,
  perAdultPrice: 72500,
  perKidPrice: 66500,
  adults: 3,
  kids: 2,
  kidsDetails: '11 Yrs (Extra Bed: ₹66,500) • 2 Yrs (Complimentary / Free)',
  childPricingNote: 'Total Land Cost (Sightseeing Entry Tickets & Transfers): 3 Adults @ ₹72,500 = ₹2,17,500 + 1 Child (11 yrs) @ ₹66,500 = ₹66,500 (2 Yrs Child: Complimentary / Free of Cost). Base: ₹2,84,000 + 5% GST (₹14,200) + 2% TCS (₹5,964) = Grand Total ₹3,04,164/- (Stay Cost is not included in this package).',
  enableOnlineBooking: true
};

export const singaporeDeepakRevisedManualItinerary: ManualItinerary = {
  id: 'singapore-deepak-revised',
  slug: 'singapore-deepak-revised',
  title: '5 Days Trip to Singapore Specially Curated for Mr. Deepak & Family (Revised)',
  subtitle: 'Singapore Luxury Family Experience (Revised)',
  duration: '4 Nights / 5 Days | 06 Dec – 10 Dec 2026',
  numNights: 4,
  numDays: 5,
  dates: '06 Dec – 10 Dec 2026',
  route: 'Mumbai → Singapore → Sentosa → Mandai → Singapore → Mumbai',
  routeSummary: '4N Marina Bay Sands',
  destination: 'Singapore',
  travelStyle: 'Family Curated Experience',
  tripType: 'Customised Luxury Tour',
  leadName: 'Mr. Deepak & Family',
  vehicleType: 'Private Mercedes-Benz V Class / Luxury SUV with Chauffeur',
  mealPlan: 'Daily Breakfast & Curated Vegetarian Dining Recommendations',
  heroImage: '/images/singapore.png',
  galleryImages: [
    '/images/singapore1.jpg',
    '/images/singapore2.jpg',
    '/images/singapore3.jpg',
    '/images/singapore4.jpg',
    '/images/singapore5.jpg',
    '/images/singapore.png'
  ],
  accommodations: [
    { city: 'Singapore', nights: 4, hotelName: 'Marina Bay Sands (5 Star)', roomCategory: '2 × Sands Premier King Rooms with Breakfast (3 Adults, 2 Children)' }
  ],
  hotelCostDetails: {
    hotelName: 'Marina Bay Sands',
    rating: '5 Star',
    checkIn: 'Sun, 6 Dec 2026',
    checkOut: 'Thu, 10 Dec 2026',
    nights: 4,
    roomsCount: 2,
    roomCategory: 'Sands Premier King Room with Breakfast',
    paxDetails: '3 Adults, 2 Children',
    totalCost: 530955,
    note: '2 Rooms, 4 nights. Total price is inclusive of all taxes. Contact: Bhavin Thakker (9987602328 | experiences@wanderphilia.com).'
  },
  dayPlans: [
    {
      day: 1,
      date: 'Sun, 06 Dec 2026',
      title: 'Day 1 | Arrival in Singapore, Gardens by the Bay & MBS SkyPark',
      route: 'Singapore Changi Airport → Marina Bay Sands',
      durationNote: '5h 50m Flight | Private Luxury SUV Airport Transfer',
      intro: 'Welcome to Singapore! Arrive at Changi Airport, private transfer to Marina Bay Sands, check-in, explore the futuristic Gardens by the Bay (Flower Dome + Cloud Forest featuring Jurassic World Experience), and enjoy panoramic sunset views from Marina Bay Sands SkyPark Observation Deck.',
      timeline: [
        'Arrive at Singapore Changi Airport (SIN) via Air India Flight AI-2105 at 08:40 AM',
        'Warm welcome and private SUV transfer to Marina Bay Sands',
        'Check-in and refresh in your Sands Premier King Room',
        'Afternoon exploration of Gardens by the Bay – Flower Dome & Cloud Forest featuring Jurassic World Experience',
        'Evening visit to Marina Bay Sands SkyPark (Non-Prime Hours) for 360-degree panoramic skyline views',
        'Dinner at curated Indian restaurant & leisure stroll along Marina Bay waterfront',
        'Overnight stay at Marina Bay Sands, Singapore'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore1.jpg',
      meals: 'Dinner at Indian Restaurant'
    },
    {
      day: 2,
      date: 'Mon, 07 Dec 2026',
      title: 'Day 2 | Universal Studios Singapore with Express Pass & S.E.A. Aquarium',
      route: 'Marina Bay Sands → Resorts World Sentosa → Marina Bay Sands',
      intro: 'An action-packed day of blockbuster entertainment at Universal Studios Singapore with VIP Express Pass access to bypass lines, followed by the awe-inspiring underwater world of Singapore Oceanarium (S.E.A. Aquarium).',
      timeline: [
        'Sumptuous buffet breakfast at Marina Bay Sands',
        'Private SUV transfer to Resorts World Sentosa',
        'Universal Studios Singapore with Express Pass for 3 Adults + 1 Child (Skip the regular queues on top rides)',
        'Experience Transformers The Ride, Battlestar Galactica, Jurassic Park Rapids, and Sesame Street shows',
        'Explore Singapore Oceanarium (S.E.A. Aquarium) with over 100,000 marine animals across 40+ habitats',
        'Private SUV transfer back to Marina Bay Sands',
        'Overnight stay at Marina Bay Sands, Singapore'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore2.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: 'Tue, 08 Dec 2026',
      title: 'Day 3 | Private City Tour, Singapore Flyer & Sentosa Highlights',
      route: 'Marina Bay Sands → City Tour → Sentosa Island → Marina Bay Sands',
      intro: 'Discover Singapore’s premier heritage and modern marvels on a private city tour, take a scenic spin on the Singapore Flyer, and venture into Sentosa for Skyline Luge, Cable Car, and the spectacular Wings of Time show.',
      timeline: [
        'Buffet breakfast at Marina Bay Sands',
        'Private SUV Singapore City Tour exploring Merlion Park, Civic District, and cultural precincts',
        'Scenic ride on the Singapore Flyer for breathtaking 360-degree city views (Tickets for 3 Adults + 1 Child)',
        'Transfer to Sentosa Island via Scenic Singapore Cable Car',
        'Thrilling Skyline Luge & Skyride (3 rides per person)',
        'Spectacular Wings of Time night light, laser, and water show at Siloso Beach',
        'Private SUV transfer back to Marina Bay Sands',
        'Overnight stay at Marina Bay Sands, Singapore'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore3.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Wed, 09 Dec 2026',
      title: 'Day 4 | Mandai Wildlife Reserve (Zoo, River Wonders & Night Safari)',
      route: 'Marina Bay Sands → Mandai Wildlife Reserve → Marina Bay Sands',
      intro: 'An immersive wildlife journey through Singapore’s world-renowned open-concept zoo, river safari with Giant Pandas, and the iconic nocturnal Night Safari with tram ride and animal presentation.',
      timeline: [
        'Relaxed morning enjoying Marina Bay Sands rooftop infinity pool and facilities',
        'Buffet breakfast at Marina Bay Sands',
        'Private SUV transfer to Mandai Wildlife Reserve with 5-in-1 Park Hopper Passes',
        'Explore Singapore Zoo with open habitats and guided tram tour',
        'River Wonders exploration (Giant Panda Forest & Amazon Flooded Forest)',
        'Evening Night Safari adventure with reserved Animal Presentation & guided tram safari ride',
        'Private SUV transfer back to hotel',
        'Overnight stay at Marina Bay Sands, Singapore'
      ],
      stayLocation: 'Marina Bay Sands, Singapore',
      image: '/images/singapore5.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: 'Thu, 10 Dec 2026',
      title: 'Day 5 | Marina Bay Leisure, Private Shopping Disposal & Departure',
      route: 'Marina Bay Sands → Singapore Shopping & Exploration → Changi Airport → Mumbai',
      durationNote: '3-Hour Private Disposal SUV | Private Airport Transfer | 6h 15m Flight',
      intro: 'Savor your final morning at Marina Bay Sands, make use of a 3-hour private disposal SUV for shopping and sightseeing, and transfer comfortably to Changi Airport for your return Premium Economy flight to Mumbai.',
      timeline: [
        'Relaxed breakfast and morning leisure at Marina Bay Sands',
        'Check-out from Marina Bay Sands',
        '3-Hour Private Luxury SUV disposal for shopping, leisure, and exploring Jewel Changi Airport',
        'Private SUV transfer to Singapore Changi Airport (SIN) Terminal',
        'Board Air India Flight AI - 2108 (Premium Economy) departing at 19:40 to Mumbai',
        'Arrive at Mumbai (BOM) at 23:25',
        'Come back home with wonderful memories of Singapore!'
      ],
      stayLocation: 'Mumbai',
      image: '/images/singapore.png',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    'Air India Direct Flights – Premium Economy (Mumbai ↔ Singapore Round-Trip)',
    'Private Airport & Sightseeing Transfers in Private Luxury SUV with Chauffeur',
    'Handpicked Premium Luxury Hotel – Marina Bay Sands (2 × Sands Premier King Rooms)',
    'Daily Breakfast at Marina Bay Sands',
    'Gardens by the Bay – Flower Dome, Cloud Forest & Jurassic World Experience',
    'Marina Bay Sands SkyPark Observation Deck (Non-Prime Hours)',
    'Universal Studios Singapore with Express Pass (3 Adults + 1 Child)',
    'Singapore Oceanarium (S.E.A. Aquarium)',
    'Singapore Flyer Experience (3 Adults + 1 Child)',
    'Singapore Cable Car Experience',
    'Skyline Luge & Sky Ride Experience (3 Rides)',
    'Wings of Time Night Show',
    'Fully Private Premium Singapore City Tour',
    'Mandai Wildlife Reserve – Park Hopper 5-in-1 (Singapore Zoo, River Wonders & Night Safari with Animal Presentation)',
    '3-Hour Private SUV Disposal on Departure Day for Shopping / Leisure',
    'Curated Indian Restaurant Dining Experience',
    'Relaxed & Comfort-Focused Touring Throughout for Family',
    'Curated Vegetarian Dining Recommendations'
  ],
  exclusions: [
    'GST (5%) is applicable extra.',
    'TCS (2%) is applicable extra (can be claimed back as tax credit).',
    'Any kind of food or beverage that is not included in the package like alcoholic drinks, mineral water, meals/refreshments/lunches on the highway.',
    'Any personal expenses like tips to drivers/guides, laundry, telephone calls, camera fees etc.',
    'Any cost arising due to natural calamities, flight delays/cancellations, or unforeseen circumstances.',
    'Anything not mentioned in the inclusions.'
  ],
  flightQuotations: [
    {
      optionId: 'air-india-premium-economy',
      optionTitle: 'Air India Premium Economy Flight',
      totalPrice: 355385,
      paxDetails: '3 Adults, 2 Children (Round-Trip Return Airfare)',
      isExcludedFromPackage: false,
      note: 'Airline ticket pricing is dynamic. Fares are valid as of now and might change at the time of issuance. Contact: Bhavin Thakker (9987602328 | experiences@wanderphilia.com).',
      sectors: [
        {
          fromCity: 'MUM (Mumbai)',
          toCity: 'SIN (Singapore)',
          fromAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          toAirport: 'Singapore Changi Airport (SIN)',
          fromCode: 'BOM',
          toCode: 'SIN',
          airline: 'Air India',
          flightNumber: 'AI - 2105',
          journeyType: 'Onward Journey',
          departureDate: 'Sun, 06 Dec 2026',
          departureTime: '00:20',
          arrivalDate: 'Sun, 06 Dec 2026',
          arrivalTime: '08:40',
          duration: '5 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Premium Economy',
          baggage: 'Baggage 7KGS Cabin | 25KGS Check-in'
        },
        {
          fromCity: 'SIN (Singapore)',
          toCity: 'MUM (Mumbai)',
          fromAirport: 'Singapore Changi Airport (SIN)',
          toAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          fromCode: 'SIN',
          toCode: 'BOM',
          airline: 'Air India',
          flightNumber: 'AI - 2108',
          journeyType: 'Return Journey',
          departureDate: 'Thu, 10 Dec 2026',
          departureTime: '19:40',
          arrivalDate: 'Thu, 10 Dec 2026',
          arrivalTime: '23:25',
          duration: '6 h 15 m',
          stops: 'Non Stop',
          cabinClass: 'Premium Economy',
          baggage: 'Baggage 7KGS Cabin | 25KGS Check-in'
        }
      ]
    }
  ],
  baseAmount: 284000,
  gstPercentage: 5,
  gstAmount: 14200,
  tcsPercentage: 2,
  tcsAmount: 5964,
  finalQuotationAmount: 304164,
  perAdultPrice: 72500,
  perKidPrice: 66500,
  adults: 3,
  kids: 2,
  kidsDetails: '11 Yrs (Extra Bed: ₹66,500) • 2 Yrs (Complimentary / Free)',
  childPricingNote: 'Total Land Cost (Sightseeing Entry Tickets & Transfers): 3 Adults @ ₹72,500 = ₹2,17,500 + 1 Child (11 yrs) @ ₹66,500 = ₹66,500 (2 Yrs Child: Complimentary / Free of Cost). Base: ₹2,84,000 + 5% GST (₹14,200) + 2% TCS (₹5,964) = Grand Total ₹3,04,164/- (Stay & Flight costs are quoted separately as detailed above).\n\nNote : The second child has been considered 2 years old, and accordingly, no additional cost has been included. If the child’s age is above 2 years, applicable additional charges will apply.',
  enableOnlineBooking: true
};

export const singaporeDeepakRevised2ManualItinerary: ManualItinerary = {
  id: 'singapore-deepak-revised-2',
  slug: 'singapore-deepak-revised-2',
  title: '6 Days Trip to Singapore Specially Curated for Mr. Deepak & Family',
  subtitle: 'Singapore – A Beautiful Family Escape (Luxury Beach & Island Stay)',
  duration: '5 Nights / 6 Days | 06 Dec – 11 Dec 2026',
  numNights: 5,
  numDays: 6,
  dates: '06 Dec – 11 Dec 2026',
  route: 'Mumbai → Singapore (Sentosa Island 5N) → Mumbai',
  routeSummary: '5N Shangri-La\'s Rasa Sentosa Resort & Spa',
  destination: 'Singapore',
  travelStyle: 'Luxury Beach & Island Family Escape',
  tripType: 'Customised Luxury Tour',
  leadName: 'Mr. Deepak & Family',
  vehicleType: 'Private Mercedes-Benz V Class / Luxury MPV with Chauffeur',
  mealPlan: 'Daily Buffet Breakfast at Shangri-La & Curated Indian Dining Recommendations',
  heroImage: '/images/singapore.png',
  galleryImages: [
    '/images/singapore1.jpg',
    '/images/singapore2.jpg',
    '/images/singapore3.jpg',
    '/images/singapore4.jpg',
    '/images/singapore5.jpg',
    '/images/singapore.png'
  ],
  accommodations: [
    {
      city: 'Sentosa Island, Singapore',
      nights: 5,
      hotelName: "Shangri-La's Rasa Sentosa Resort & Spa (5 Star)",
      roomCategory: 'Family Garden King, Room With Free Cancellation | Breakfast only (3 Adults, 2 Children)'
    }
  ],
  hotelCostDetails: {
    hotelName: "Shangri-La's Rasa Sentosa Resort & Spa",
    rating: '5 Star',
    checkIn: 'Sun, 6 Dec 2026',
    checkOut: 'Fri, 11 Dec 2026',
    nights: 5,
    roomsCount: 1,
    roomCategory: 'Family Garden King, Room With Free Cancellation | Breakfast only',
    paxDetails: '3 Adults, 2 Children (1 room, 5 nights)',
    totalCost: 346197,
    note: 'Family Garden King, Room With Free Cancellation | Breakfast only. Total price is inclusive of all taxes. Contact: Bhavin Thakker (9987602328 | experiences@wanderphilia.com).'
  },
  dayPlans: [
    {
      day: 1,
      date: 'Sun, 06 Dec',
      title: 'Day 1 | Arrival in Singapore, Check-in at Shangri-La Rasa Sentosa & Gardens by the Bay',
      route: 'Singapore Changi Airport → Shangri-La Rasa Sentosa → Gardens by the Bay',
      durationNote: '5h 25m Flight | Private Luxury Chauffeur Airport Transfer',
      intro: 'Welcome to Singapore! Land at Changi Airport via Singapore Airlines SQ-423 at 07:30 AM. Private luxury chauffeur transfer to Shangri-La\'s Rasa Sentosa Resort & Spa on Sentosa Island. Check-in, refresh, and in late afternoon experience Gardens by the Bay (Flower Dome, Cloud Forest & Jurassic World Experience), followed by the enchanting Garden Rhapsody Light Show.',
      timeline: [
        '07:30 AM - Arrive at Singapore Changi Airport (SIN) via Singapore Airlines Flight SQ - 423',
        'Warm welcome by our representative and private luxury MPV transfer to Shangri-La\'s Rasa Sentosa Resort & Spa',
        'Check-in and refresh in your spacious Family Garden King Room with beachfront tropical surroundings',
        'Late Afternoon: Experience Gardens by the Bay – explore the climate-controlled Flower Dome, Cloud Forest & Jurassic World Experience',
        'Evening (07:45 PM – 08:15 PM): Witness the magical Garden Rhapsody Light & Sound Show amidst the illuminated Supertrees',
        'Dinner at curated Indian Restaurant',
        'Private chauffeur transfer back to your resort',
        'Overnight stay at Shangri-La\'s Rasa Sentosa Resort & Spa, Sentosa Island'
      ],
      stayLocation: "Shangri-La's Rasa Sentosa Resort & Spa, Sentosa Island",
      image: '/images/singapore1.jpg',
      meals: 'Dinner at Indian Restaurant'
    },
    {
      day: 2,
      date: 'Mon, 07 Dec',
      title: 'Day 2 | Singapore Iconic City Highlights, Colourful Lanes & Singapore Flyer',
      route: 'Shangri-La Rasa Sentosa → Haji Lane & Arab Street → Singapore Flyer → Marina Bay & Orchard Rd',
      intro: 'Discover Singapore’s vibrant cultural lanes in Haji Lane and Arab Street, admire the breathtaking city skyline from the giant Singapore Flyer observation wheel, and spend the evening exploring Merlion Park, Marina Bay waterfront, Helix Bridge, and world-class shopping on Orchard Road.',
      timeline: [
        'Morning: Sumptuous buffet breakfast at Shangri-La Rasa Sentosa',
        'Private chauffeur pickup for iconic cultural & city exploration',
        'Visit Haji Lane & Arab Street – wander colourful shophouse lanes, striking street art murals & eclectic boutique shops',
        'After Lunch: Experience panoramic 360-degree skyline views on the Singapore Flyer observation wheel',
        'Evening: Visit Merlion Park & Marina Bay waterfront promenade for classic photo opportunities',
        'Explore The Shoppes at Marina Bay Sands and walk through the architectural marvel of Helix Bridge',
        'Visit Orchard Road for premier shopping, lifestyle department stores, and street food delights',
        'Private transfer back to Sentosa Island',
        'Overnight stay at Shangri-La\'s Rasa Sentosa Resort & Spa, Sentosa Island'
      ],
      stayLocation: "Shangri-La's Rasa Sentosa Resort & Spa, Sentosa Island",
      image: '/images/singapore3.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: 'Tue, 08 Dec',
      title: 'Day 3 | Bird Paradise & Singapore Zoo, Relaxing Beachside Leisure at Sentosa',
      route: 'Shangri-La Rasa Sentosa → Mandai Wildlife Reserve (Bird Paradise & Zoo) → Sentosa',
      intro: 'An exhilarating nature and wildlife day at Mandai Wildlife Reserve! Discover the breathtaking walk-in aviaries of Bird Paradise in the morning, followed by the world-famous open-concept Singapore Zoo in the afternoon. Return to Sentosa for a tranquil beachside evening at Shangri-La.',
      timeline: [
        'Sumptuous buffet breakfast at Shangri-La Rasa Sentosa',
        'Private MPV transfer to Mandai Wildlife Reserve',
        'Morning: Explore Bird Paradise – Asia’s largest bird sanctuary with 8 massive walk-in aviaries, penguin cove & vibrant bird feedings',
        'Afternoon: Explore Singapore Zoo with guided tram tour, open rainforest habitats, and captivating wildlife presentations',
        'Private transfer back to Sentosa Island and your resort',
        'Late Afternoon & Evening: Relax on the private beachfront of Shangri-La Rasa Sentosa, enjoy the lagoon pools, water slides, and sunset sea breeze',
        'Dinner at leisure',
        'Overnight stay at Shangri-La\'s Rasa Sentosa Resort & Spa, Sentosa Island'
      ],
      stayLocation: "Shangri-La's Rasa Sentosa Resort & Spa, Sentosa Island",
      image: '/images/singapore5.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Wed, 09 Dec',
      title: 'Day 4 | Full Day Universal Studios Singapore with VIP Express Pass',
      route: 'Shangri-La Rasa Sentosa → Resorts World Sentosa (Universal Studios) → Shangri-La',
      intro: 'A blockbuster day of action, thrill rides, movie magic, and character encounters at Universal Studios Singapore with VIP Express Pass access to bypass the regular queues all day long!',
      timeline: [
        'Sumptuous buffet breakfast at Shangri-La Rasa Sentosa',
        'Short transfer to Resorts World Sentosa',
        'Full Day at Universal Studios Singapore with VIP Express Pass (Skip regular ride queues for all guests)',
        'Experience Transformers: The Ride 3D, Battlestar Galactica duelling rollercoasters, Jurassic Park Rapids Adventure, and Revenge of the Mummy',
        'Explore Far Far Away, Ancient Egypt, Sci-Fi City, and delightful character meet-and-greets',
        'Evening: Unwind with relaxing beach time and sunset stroll on Sentosa Island',
        'Dinner at Sentosa dining precinct or beachside bistro',
        'Overnight stay at Shangri-La\'s Rasa Sentosa Resort & Spa, Sentosa Island'
      ],
      stayLocation: "Shangri-La's Rasa Sentosa Resort & Spa, Sentosa Island",
      image: '/images/singapore2.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: 'Thu, 10 Dec',
      title: 'Day 5 | Singapore Oceanarium, Thrilling Skyline Luge & Skyride & Wings of Time Show',
      route: 'Shangri-La Rasa Sentosa → S.E.A. Aquarium → Skyline Luge → Siloso Beach',
      intro: 'Dive deep into marine wonders at Singapore Oceanarium (S.E.A. Aquarium), feel the adrenaline on the gravity-fueled Skyline Luge & Skyride, and culminate your night with the breathtaking Wings of Time water, laser, and pyrotechnic show.',
      timeline: [
        'Sumptuous buffet breakfast at Shangri-La Rasa Sentosa',
        'Morning: Discover Singapore Oceanarium (S.E.A. Aquarium), home to over 100,000 marine animals, shark seas & giant oceanic habitats',
        'Afternoon: Thrilling Skyline Luge & Skyride – take the scenic chairlift up and race down purpose-built tracks on Sentosa',
        'Late Afternoon: Leisure stroll around Sentosa boardwalk or relaxing spa time at Shangri-La Chi The Spa',
        'Evening: Witness the spectacular Wings of Time multi-sensory night show at Siloso Beach with pyrotechnics, laser displays & water fountains',
        'Dinner at curated Indian / beachfront restaurant',
        'Overnight stay at Shangri-La\'s Rasa Sentosa Resort & Spa, Sentosa Island'
      ],
      stayLocation: "Shangri-La's Rasa Sentosa Resort & Spa, Sentosa Island",
      image: '/images/singapore4.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Fri, 11 Dec',
      title: 'Day 6 | Leisure Morning at Shangri-La, Jewel Changi Airport & Departure',
      route: 'Shangri-La Rasa Sentosa → Jewel Changi Airport → Mumbai',
      durationNote: 'Private Luxury MPV Airport Transfer | 5h 40m Flight',
      intro: 'Savor your final morning at Shangri-La Rasa Sentosa, check-out, and transfer comfortably to Changi Airport. Discover the awe-inspiring Rain Vortex at Jewel Changi before boarding your flight back home to Mumbai with unforgettable memories.',
      timeline: [
        'Relaxed buffet breakfast at Shangri-La Rasa Sentosa overlooking the South China Sea',
        'Morning at leisure enjoying Shangri-La’s tropical pool, beach activities, or watersports',
        '12:00 PM - Check-out from Shangri-La\'s Rasa Sentosa Resort & Spa',
        'Private luxury MPV transfer to Singapore Changi Airport (SIN) Terminal',
        'Explore Jewel Changi Airport – marvel at the world-famous HSBC Rain Vortex indoor waterfall and lush Forest Valley',
        '19:40 - Board IndiGo Flight 6E - 1164 to Mumbai',
        '22:50 - Arrive safely in Mumbai (BOM)',
        'Come back home with wonderful, lifelong family memories of Singapore!'
      ],
      stayLocation: 'Mumbai',
      image: '/images/singapore.png',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    'Handpicked 5-Star Luxury Resort: 5 Nights at Shangri-La\'s Rasa Sentosa Resort & Spa (Family Garden King Room)',
    'Daily Sumptuous Buffet Breakfast for all guests at Shangri-La Rasa Sentosa',
    'Private Airport & All Sightseeing Transfers in Private Luxury Mercedes-Benz V Class / MPV with Chauffeur',
    'Gardens by the Bay – Flower Dome, Cloud Forest & Jurassic World Experience Admission Tickets',
    'Garden Rhapsody Supertree Light & Sound Show (Evening 7:45 PM – 8:15 PM show)',
    'Full Day Universal Studios Singapore with VIP Express Pass (Skip regular ride queues)',
    'Bird Paradise (Mandai Wildlife Reserve) Admission Tickets',
    'Singapore Zoo Admission Tickets with Tram Rides',
    'Singapore Oceanarium (S.E.A. Aquarium) Admission Tickets',
    'Singapore Flyer Scenic Skyline Observation Wheel Admission Tickets',
    'Skyline Luge & Sky Ride Experience on Sentosa Island',
    'Wings of Time Spectacular Night Light, Laser & Water Show at Siloso Beach',
    'Guided Exploration of Haji Lane, Arab Street, Merlion Park, Helix Bridge, Marina Bay & Orchard Road',
    'Curated Indian Restaurant Dining Experience on Day 1',
    'All Expressway / Toll Charges, Parking Fees & Chauffeur Allowances Included Throughout'
  ],
  exclusions: [
    'Flights quoted separately as detailed (Economy @ ₹3,60,968 or Premium Economy @ ₹6,07,000 for 5 Pax).',
    'Hotel stay cost quoted separately as detailed (Shangri-La Rasa Sentosa @ ₹3,46,197 for 5 Nights).',
    'GST (5%) & TCS (2%) applicable extra on land package.',
    'Any personal expenses such as telephone calls, laundry, room service, alcoholic beverages, or porterage.',
    'Meals and refreshments other than specified under inclusions.',
    'Singapore Visa fees & Travel Insurance (can be assisted on request).',
    'Anything not explicitly mentioned in the inclusions list.'
  ],
  flightQuotations: [
    {
      optionId: 'economy-class-sq-6e',
      optionTitle: 'Economy Class Round-Trip (Singapore Airlines + IndiGo)',
      totalPrice: 360968,
      paxDetails: '3 Adults, 2 Children (Total Price Inclusive of All Taxes)',
      isExcludedFromPackage: false,
      note: 'ONWARD SQ-423 (BOM-SIN) 30KG Baggage + RETURN 6E-1164 (SIN-BOM) 30KG Baggage. Airline ticket pricing is dynamic. Fares are valid as of now and might change at issuance. Contact: Bhavin Thakker (9987602328 | experiences@wanderphilia.com).',
      sectors: [
        {
          fromCity: 'MUM (Mumbai)',
          toCity: 'SIN (Singapore)',
          fromAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          toAirport: 'Singapore Changi Airport (SIN)',
          fromCode: 'BOM',
          toCode: 'SIN',
          airline: 'Singapore Airlines',
          flightNumber: 'SQ - 423',
          journeyType: 'Onward Journey',
          departureDate: 'Sat, 05 Dec 2026',
          departureTime: '23:35',
          arrivalDate: 'Sun, 06 Dec 2026',
          arrivalTime: '07:30',
          duration: '5 h 25 m',
          stops: 'Non Stop',
          cabinClass: 'Economy Class',
          baggage: '1 PCS | 30 KGS Check-in'
        },
        {
          fromCity: 'SIN (Singapore)',
          toCity: 'MUM (Mumbai)',
          fromAirport: 'Singapore Changi Airport (SIN)',
          toAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          fromCode: 'SIN',
          toCode: 'BOM',
          airline: 'IndiGo',
          flightNumber: '6E - 1164',
          journeyType: 'Return Journey',
          departureDate: 'Fri, 11 Dec 2026',
          departureTime: '19:40',
          arrivalDate: 'Fri, 11 Dec 2026',
          arrivalTime: '22:50',
          duration: '5 h 40 m',
          stops: 'Non Stop',
          cabinClass: 'Economy Class',
          baggage: '7 KGS Cabin | 30 KGS Check-in'
        }
      ]
    },
    {
      optionId: 'premium-economy-class-sq',
      optionTitle: 'Premium Economy Class Round-Trip',
      totalPrice: 607000,
      paxDetails: '3 Adults, 2 Children (Total Price Inclusive of All Taxes)',
      isExcludedFromPackage: false,
      note: 'Premium Economy Class for Mumbai ↔ Singapore round-trip. Wider seats, priority boarding & check-in, enhanced baggage. Fares are dynamic. Contact: Bhavin Thakker (9987602328 | experiences@wanderphilia.com).',
      sectors: [
        {
          fromCity: 'MUM (Mumbai)',
          toCity: 'SIN (Singapore)',
          fromAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          toAirport: 'Singapore Changi Airport (SIN)',
          fromCode: 'BOM',
          toCode: 'SIN',
          airline: 'Singapore Airlines',
          flightNumber: 'SQ - 423',
          journeyType: 'Onward Journey',
          departureDate: 'Sat, 05 Dec 2026',
          departureTime: '23:35',
          arrivalDate: 'Sun, 06 Dec 2026',
          arrivalTime: '07:30',
          duration: '5 h 25 m',
          stops: 'Non Stop',
          cabinClass: 'Premium Economy Class',
          baggage: '35 KGS Check-in'
        },
        {
          fromCity: 'SIN (Singapore)',
          toCity: 'MUM (Mumbai)',
          fromAirport: 'Singapore Changi Airport (SIN)',
          toAirport: 'Chhatrapati Shivaji Maharaj International Airport (BOM)',
          fromCode: 'SIN',
          toCode: 'BOM',
          airline: 'Singapore Airlines / Partner',
          flightNumber: 'SQ / Return',
          journeyType: 'Return Journey',
          departureDate: 'Fri, 11 Dec 2026',
          departureTime: '19:40',
          arrivalDate: 'Fri, 11 Dec 2026',
          arrivalTime: '22:50',
          duration: '5 h 40 m',
          stops: 'Non Stop',
          cabinClass: 'Premium Economy Class',
          baggage: '35 KGS Check-in'
        }
      ]
    }
  ],
  baseAmount: 284000,
  gstPercentage: 5,
  gstAmount: 14200,
  tcsPercentage: 2,
  tcsAmount: 5964,
  finalQuotationAmount: 304164,
  perAdultPrice: 72500,
  perKidPrice: 66500,
  adults: 3,
  kids: 2,
  kidsDetails: '11 Yrs (Child Cost: ₹66,500) • 2 Yrs (Complimentary / Free)',
  childPricingNote: 'Total Land Cost (Sightseeing Entry Tickets, Guided Excursions & Private MPV Transfers): 3 Adults @ ₹72,500 = ₹2,17,500 + 1 Child (11 yrs) @ ₹66,500 = ₹66,500 (Child 2 yrs: Complimentary / Free of Cost). Total Land Package: ₹2,84,000/- (Applicable taxes are calculated at checkout upon booking. 5-Star Shangri-La Rasa Sentosa Stay @ ₹3,46,197 and Flight options are quoted separately as detailed above).\n\nNote: The second child has been considered 2 years old, and accordingly, no additional cost has been included. If the child’s age is above 2 years, applicable additional charges will apply.',
  showWithoutTaxesInProposal: true,
  enableOnlineBooking: true
};

export const thailandDimpleManualItinerary: ManualItinerary = {
  id: 'thailand-dimple',
  slug: 'thailand-dimple',
  title: "7 Days Curated Thailand Getaway Specially Curated for Ms. Dimple",
  subtitle: 'Bangkok, Krabi & Phuket Tropical Luxury Escape',
  duration: '6 Nights / 7 Days | 06 Dec – 12 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '06 Dec – 12 Dec 2026',
  route: 'New Delhi → Bangkok (2N) → Krabi (2N) → Phuket (2N) → New Delhi',
  routeSummary: '2N Bangkok | 2N Krabi | 2N Phuket',
  destination: 'Thailand',
  travelStyle: 'Curated Tropical Escape',
  tripType: 'Customised Private Holiday',
  leadName: 'Ms. Dimple',
  vehicleType: 'Private SUV (1-SUV for All Sightseeing, Airport & Inter-City Transfers)',
  mealPlan: 'Self-Booked (Chao Phraya Dinner Cruise & Hong Island Lunch Included)',
  heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85',
  galleryImages: [
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80'
  ],
  accommodations: [
    { city: 'Bangkok', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Krabi', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Phuket', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '06 Dec',
      title: 'Day 1 | 06 Dec Welcome to Bangkok — Private SUV Arrival & Chao Phraya Princess Dinner Cruise',
      route: 'Bangkok Airport (BKK) → Bangkok Hotel → Chao Phraya River Pier',
      durationNote: 'Arrival & Evening Cruise',
      intro: 'Sawasdee! Arrive in the vibrant capital of Thailand. Land at Bangkok Airport on Air India at 14:10, where your dedicated private SUV chauffeur welcomes you for a comfortable transfer to your hotel. Freshen up and get ready for an enchanting evening along the historic river of kings.',
      timeline: [
        '02:10 PM - Land at Bangkok Suvarnabhumi Airport (BKK) via Air India',
        'Meet and greet by our airport representative',
        'Private SUV Transfer from Bangkok Airport to Bangkok Hotel',
        'Check-in at your hotel, freshen up and relax',
        '06:30 PM - Private SUV pickup from hotel to Chao Phraya River pier',
        'Chao Phraya Princess Dinner Cruise (Indian Dinner Buffet, Live Music, Wat Arun & Grand Palace illuminated view)',
        'Private SUV return transfer to hotel',
        'Overnight stay in Bangkok [1N]'
      ],
      sections: [
        {
          title: 'Evening River Cruise Inclusions:',
          items: [
            'Chao Phraya Princess Cruise with Indian Dinner Buffet for 4 Adults',
            'Spectacular illuminated night views of Wat Arun, Wat Pho & Rama VIII Bridge',
            'Live musical band, saxophone performance and international dessert counter'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Dinner on Cruise'
    },
    {
      day: 2,
      date: '07 Dec',
      title: 'Day 2 | 07 Dec Bangkok Sacred Temple Tour & King Power Mahanakhon SkyWalk Sunset',
      route: 'Bangkok City Sightseeing & Mahanakhon',
      durationNote: 'Full Day Sightseeing',
      intro: 'Begin your day with a delicious breakfast followed by an immersive cultural and modern architecture tour of Bangkok in your private SUV.',
      timeline: [
        'Breakfast at hotel',
        'Private SUV pickup for Bangkok City & Temple Tour',
        'Visit Golden Buddha Temple (Wat Traimit) — world’s largest solid gold Buddha statue',
        'Visit Mini Reclining Buddha Temple with rich historic murals',
        'Leisure time for lunch and shopping in Bangkok center',
        '04:00 PM - 07:00 PM: King Power Mahanakhon SkyWalk Sunset Experience (Sunset Tickets for 4 Adults)',
        'Walk on the world-famous 314-meter-high glass tray floor overlooking the breathtaking Bangkok sunset skyline',
        'Private SUV transfer back to hotel',
        'Overnight stay in Bangkok [2N]'
      ],
      sections: [
        {
          title: 'Attraction Highlights:',
          items: [
            'Golden Buddha (Wat Traimit) & Mini Reclining Buddha entrance tickets included for 4 Adults',
            'King Power Mahanakhon 78th-floor indoor & outdoor 360° observation deck sunset slot included'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '08 Dec',
      title: 'Day 3 | 08 Dec Bangkok to Krabi — Domestic Flight & Tropical Beach Leisure',
      route: 'Bangkok Hotel → Bangkok Airport → Krabi Airport → Krabi Resort',
      durationNote: 'Flight & Transfer',
      intro: 'Say goodbye to bustling Bangkok and fly south to the limestone cliff paradise of Krabi.',
      timeline: [
        'Early morning check-out from Bangkok hotel',
        'Private SUV transfer to Bangkok Airport',
        '07:00 AM - 08:30 AM: Flight Vietjet Air (Bangkok to Krabi)',
        'Arrive at Krabi International Airport (KBV)',
        'Private SUV transfer from Krabi Airport to Krabi Resort',
        'Check-in at resort, relax amidst lush tropical greenery',
        'Afternoon & evening at leisure to explore Ao Nang Beach, vibrant night street markets, and seaside cafés',
        'Overnight stay in Krabi [1N]'
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: '09 Dec',
      title: 'Day 4 | 09 Dec Full Day Krabi Hong Island Tour by Long Tail Boat with Lunch',
      route: 'Krabi → Hong Island Archipelago → Krabi',
      durationNote: 'Full Day Island Excursion (SIC Transfer)',
      intro: 'Embark on an unforgettable island hopping adventure to the world-renowned Hong Islands, famous for its hidden emerald lagoon and powdery white sand beaches.',
      timeline: [
        'Breakfast at resort',
        'Pickup for Hong Island Tour by Traditional Long Tail Boat (SIC)',
        'Cruise to Koh Hong — explore the dramatic towering limestone rock formations',
        'Swim inside Hong Lagoon (hidden sea lake surrounded by sheer cliffs)',
        'Snorkeling among colorful coral reefs and tropical marine life',
        'Boxed picnic lunch on the beach with island breeze',
        'Panoramic Hong Island 360-degree viewpoint climb',
        'Afternoon boat transfer back to Krabi pier and hotel drop-off',
        'Evening at leisure to unwind in Krabi',
        'Overnight stay in Krabi [2N]'
      ],
      sections: [
        {
          title: 'Tour Inclusions:',
          items: [
            'Long Tail Boat ride to Hong Islands with Life Jackets & Snorkeling Gear for 4 Adults',
            'Beachside lunch and drinking water included',
            'National Park Fee (NPF) payable directly on spot if applicable'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 5,
      date: '10 Dec',
      title: 'Day 5 | 10 Dec Krabi to Phuket Scenic Drive & Yona Floating Beach Club VIP Experience',
      route: 'Krabi Resort → Phuket Hotel → Yona Beach Club (Patong Area)',
      durationNote: 'Inter-City Drive & VIP Beach Club',
      intro: 'Relish breakfast in Krabi before your scenic private overland SUV drive to Phuket. In the afternoon, experience the ultimate luxury highlight — Yona Beach Club, the world’s first floating beach club.',
      timeline: [
        'Breakfast and check-out from Krabi resort',
        'Private SUV overland scenic transfer from Krabi to Phuket',
        'Arrive in Phuket, check-in to your hotel and refresh',
        'Afternoon Private SUV transfer from hotel to Yona Beach Club pier (Patong Area)',
        'Board shuttle boat to Yona Floating Beach Club',
        'Yona Beach Club Afternoon Pass for 4 Adults (Male & Lady Passes confirmed)',
        'Enjoy 360° Andaman sea views, infinity swimming pool, world-class DJ beats, and coastal luxury ambiance',
        'Private SUV pickup from pier and return transfer to hotel',
        'Overnight stay in Phuket [1N]'
      ],
      sections: [
        {
          title: 'VIP Experience Inclusions:',
          items: [
            'Yona Beach Club confirmed afternoon access passes for 4 Adults (2 Male + 2 Lady passes per booking)',
            'Private round-trip SUV transfers between Patong area hotel and Yona Pier'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '11 Dec',
      title: 'Day 6 | 11 Dec Phuket City Heritage Tour & 30-Min All-Terrain Vehicle (ATV) Jungle Safari',
      route: 'Phuket City Tour & ATV Safari',
      durationNote: 'Full Day Sightseeing & Adventure',
      intro: 'Combine cultural exploration with heart-pumping off-road thrills as you discover Phuket’s top landmarks and conquer the jungle trails.',
      timeline: [
        'Breakfast at hotel',
        'Private SUV pickup for Phuket City Sightseeing Tour',
        'Visit Sino-Portuguese Old Phuket Town, vibrant heritage streets and art murals',
        'Scenic viewpoints overlooking Kata, Karon and Andaman sea',
        'Phuket ATV Adventure Park: 30-Minute Off-Road ATV Jungle Ride for 4 Adults with safety gear and instructor guide',
        'Explore local Cashew Nut factory and Phuket honey farm',
        'Private SUV transfer back to hotel',
        'Evening free to explore bustling Bangla Road or Patong Night Market',
        'Overnight stay in Phuket [2N]'
      ],
      sections: [
        {
          title: 'Adventure Inclusions:',
          items: [
            'Phuket ATV 30-Minute Quad Bike Ride tickets included for 4 Adults',
            'Full safety briefing, helmets and guide included'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: '12 Dec',
      title: 'Day 7 | 12 Dec Phuket Leisure, Souvenir Shopping & Departure to New Delhi',
      route: 'Phuket Hotel → Phuket International Airport (HKT) → New Delhi (DEL)',
      durationNote: 'Departure Transfer & Flight',
      intro: 'Enjoy a leisurely final morning in paradise. Soak up the sun, shop for souvenirs, and prepare for your overnight flight back home.',
      timeline: [
        'Breakfast at hotel and check-out (luggage stored at hotel reception)',
        'Day at leisure for beachside relaxation, Thai massage, and souvenir shopping at Jungceylon or Central Festival',
        '07:30 PM - Private SUV pickup from Phuket hotel',
        'Transfer to Phuket International Airport (HKT)',
        '10:40 PM: Board IndiGo flight back to New Delhi',
        '02:00 AM (+1 day, 13 Dec): Arrive at New Delhi (DEL) with unforgettable Thailand memories!'
      ],
      stayLocation: 'Onward Flight to New Delhi — Tour Concludes',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Dimple an unforgettable Thailand holiday with Wanderphilia! 🌴✈️'
    }
  ],
  inclusions: [
    'Hotels / Accommodations: Self-Booked',
    'Chao Phraya Princess River Dinner Cruise with Indian Buffet & Live Entertainment in Bangkok (4 Adults)',
    'Bangkok City & Temple Tour (Wat Traimit Golden Buddha & Mini Reclining Buddha tickets included for 4 Adults)',
    'King Power Mahanakhon SkyWalk Sunset 78th-Floor Glass Tray Observation Deck tickets (4 Adults)',
    'Full Day Krabi Hong Island Tour by Long Tail Boat with Lunch & Snorkeling gear (SIC Transfer, 4 Adults)',
    'Yona Floating Beach Club Afternoon Access Passes in Phuket (4 Adults - 2 Male + 2 Lady passes per booking)',
    'Phuket City Heritage Sightseeing Tour (4 Adults)',
    'Phuket 30-Minute Off-Road ATV Jungle Adventure Ride (4 Adults)',
    'Private SUV (1-SUV) for all airport pickups, drops, city sightseeing & inter-city transfers as per itinerary',
    'All driver allowances, fuel, tolls, and inter-city transport charges',
    'On-ground 24x7 Wanderphilia customer support throughout the trip'
  ],
  exclusions: [
    'Hotels / Resort Accommodations (Self-Booked)',
    'Flights (Self-Booked - Details shown for travel schedule reference)',
    'National Park Fee for Hong Island Tour (payable directly on spot if applicable)',
    'Personal expenses, tips, porterage, telephone calls, laundry, room mini-bar',
    'Lunches and Dinners not specifically mentioned in the itinerary inclusions',
    'Any early check-in or late check-out charges',
    'Travel insurance or anything not mentioned under package inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return date',
    'Printout of return flight tickets and hotel vouchers',
    'Lightweight cotton clothes, swimwear for beaches and Yona Beach Club',
    'Modest attire covering shoulders and knees for Bangkok Buddhist Temples (Wat Traimit)',
    'Comfortable walking shoes & flip-flops for beach excursions',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Waterproof pouch for mobile phone and electronics during boat tours',
    'Universal travel adapter (Thailand plugs Type A, B, C & O)',
    'Forex card / Thai Baht currency for local shopping & personal expenses'
  ],
  flightQuotations: [
    {
      optionId: 'thailand-dimple-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + Vietjet + IndiGo)',
      totalPrice: 0,
      paxDetails: '4 Adults (New Delhi - Bangkok - Krabi - Phuket - New Delhi)',
      isExcludedFromPackage: false,
      note: 'Flights as per traveler schedule: Air India (DEL-BKK 08:20-14:10), Vietjet Air (BKK-KBV 07:00-08:30), IndiGo (HKT-DEL 22:40-02:00+1).',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Bangkok (BKK)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Suvarnabhumi Airport (BKK)',
          fromCode: 'DEL',
          toCode: 'BKK',
          airline: 'Air India',
          flightNumber: 'Air India',
          journeyType: 'Onward International',
          departureDate: 'Sun, 06 Dec 2026',
          departureTime: '08:20',
          arrivalDate: 'Sun, 06 Dec 2026',
          arrivalTime: '14:10',
          duration: '4 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 20 KG'
        },
        {
          fromCity: 'Bangkok (BKK)',
          toCity: 'Krabi (KBV)',
          fromAirport: 'Suvarnabhumi Airport (BKK)',
          toAirport: 'Krabi International Airport (KBV)',
          fromCode: 'BKK',
          toCode: 'KBV',
          airline: 'Vietjet Air (Aero V.I.P. Ltd)',
          flightNumber: 'Vietjet Air',
          journeyType: 'Domestic Transfer',
          departureDate: 'Tue, 08 Dec 2026',
          departureTime: '07:00',
          arrivalDate: 'Tue, 08 Dec 2026',
          arrivalTime: '08:30',
          duration: '1 h 30 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Standard Baggage'
        },
        {
          fromCity: 'Phuket (HKT)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Phuket International Airport (HKT)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'HKT',
          toCode: 'DEL',
          airline: 'IndiGo',
          flightNumber: 'IndiGo',
          journeyType: 'Return International',
          departureDate: 'Sat, 12 Dec 2026',
          departureTime: '22:40',
          arrivalDate: 'Sun, 13 Dec 2026',
          arrivalTime: '02:00',
          duration: '4 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  adults: 4,
  kids: 0,
  perAdultPrice: 35459,
  baseAmount: 141836,
  gstPercentage: 5,
  gstAmount: 7092,
  tcsPercentage: 2,
  tcsAmount: 2837,
  finalQuotationAmount: 151765,
  childPricingNote: '₹35,459/- per adult for 4 Adults (Total Base: ₹1,41,836/- + 5% GST: ₹7,092/- + 2% TCS: ₹2,837/- = ₹1,51,765/- Total for 4 Guests with Private Transfers, Activities & Sightseeing. Note: Accommodations & Flights are Self-Booked).',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};


export const winterSpitiHeerManualItinerary: ManualItinerary = {
  id: 'heer-spiti',
  slug: 'heer-spiti',
  title: 'Spiti Valley – The Himalayan Trans-Himalayan Road Trip',
  subtitle: '7 Nights / 8 Days Private Circuit (Chandigarh to Chandigarh)',
  duration: '7 Nights / 8 Days | 21 Dec – 28 Dec 2026',
  numNights: 7,
  numDays: 8,
  dates: '21 Dec – 28 Dec 2026',
  route: 'Chandigarh → Narkanda (1N) → Sangla (1N) → Tabo (1N) → Kaza (2N) → Kalpa (1N) → Shimla (1N) → Chandigarh',
  routeSummary: '1N Narkanda | 1N Sangla | 1N Tabo | 2N Kaza | 1N Kalpa | 1N Shimla',
  destination: 'Spiti Valley',
  travelStyle: 'Trans-Himalayan Road Trip',
  tripType: 'Private Himalayan Road Trip',
  leadName: 'Heer',
  vehicleType: 'Comfortable Dedicated Private Mountain Vehicle (Chandigarh - Chandigarh)',
  mealPlan: 'Daily Breakfast & Dinner (Except Day 1 Breakfast & Day 8 Dinner)',
  heroImage: '/images/spiti-valley.jpg',
  galleryImages: [
    '/images/spiti-valley.jpg',
    '/images/spiti1.JPG',
    '/images/spiti2.JPG',
    '/images/spiti3.jpg',
    '/images/spiti5.JPG',
    '/images/himachal.jpg',
    '/images/himachal2.jpg',
    '/images/himachal3.jpg'
  ],
  accommodations: [
    { city: 'Narkanda', nights: 1, hotelName: 'Hotel Gadegal / Similar', roomCategory: 'Triple Sharing Deluxe' },
    { city: 'Sangla', nights: 1, hotelName: 'Hotel Kamru / Similar', roomCategory: 'Triple Sharing Deluxe' },
    { city: 'Tabo', nights: 1, hotelName: 'Aema Inn / Similar', roomCategory: 'Triple Sharing Traditional Mud Room' },
    { city: 'Kaza', nights: 2, hotelName: 'Dragon Mud House / Similar', roomCategory: 'Triple Sharing Deluxe Mud House' },
    { city: 'Kalpa', nights: 1, hotelName: 'Wanderers Homestay / Similar', roomCategory: 'Triple Sharing Mountain View' },
    { city: 'Shimla', nights: 1, hotelName: 'Hotel Satya Paradise / Similar', roomCategory: 'Triple Sharing Deluxe' }
  ],
  moments: [
    "Sending Handwritten Postcards to Loved Ones from the World's Highest Post Office in Hikkim (14,567 ft)",
    "Exploring Ancient 1,000-Year-Old Cliffside Chambers & Savoring Butter Tea at Key Monastery",
    "Standing Before the Majestic Giant Golden Buddha Statue Facing Snow Peaks in Langza Village",
    "Walking Across Asia's Highest Suspension Bridge — Chicham Bridge Suspended 1,000+ Feet Above a Canyon",
    "Stepping into the Ancient 996 AD Painted Murals and Mud Corridors of Tabo Monastery",
    "Marveling at the Dramatic Cliff-Hanging Dhankar Monastery Overlooking the Spiti & Pin Confluence",
    "Witnessing the Dramatic Confluence of Roaring Sutlej and Turquoise Spiti Rivers at Khab Sangam",
    "Experiencing the Tranquil Riverside Vibes and Fairytale Wooden Houses of Chitkul (Last Indian Village)",
    "Front-Row Sunset Views of the Sacred Snow-Clad Kinnaur Kailash Peak from Kalpa"
  ],
  highlights: [
    "Sending Handwritten Postcards to Loved Ones from the World's Highest Post Office in Hikkim (14,567 ft)",
    "Exploring Ancient 1,000-Year-Old Cliffside Chambers & Savoring Butter Tea at Key Monastery",
    "Standing Before the Majestic Giant Golden Buddha Statue Facing Snow Peaks in Langza Village",
    "Walking Across Asia's Highest Suspension Bridge — Chicham Bridge Suspended 1,000+ Feet Above a Canyon",
    "Stepping into the Ancient 996 AD Painted Murals and Mud Corridors of Tabo Monastery",
    "Marveling at the Dramatic Cliff-Hanging Dhankar Monastery Overlooking the Spiti & Pin Confluence",
    "Witnessing the Dramatic Confluence of Roaring Sutlej and Turquoise Spiti Rivers at Khab Sangam",
    "Experiencing the Tranquil Riverside Vibes and Fairytale Wooden Houses of Chitkul (Last Indian Village)",
    "Front-Row Sunset Views of the Sacred Snow-Clad Kinnaur Kailash Peak from Kalpa"
  ],
  dayPlans: [
    {
      day: 1,
      date: '21 Dec',
      title: 'Day 1 — Chandigarh arrival → Narkanda',
      route: 'Chandigarh → Narkanda',
      durationNote: 'Approx. 180 km | 6–7 hours',
      intro: 'Ascend from the plains into the serene Himalayan foothills and pine-forested slopes of Narkanda.',
      timeline: [
        'Meet your trip captain/driver at Chandigarh and begin your scenic drive towards Narkanda',
        'Cross the scenic Himalayan foothills, passing through Pinjore, Solan and the outskirts of Shimla',
        'Enjoy beautiful mountain roads, pine forests and changing landscapes as you ascend towards Narkanda',
        'Take refreshing tea and photography breaks along the way',
        'Reach Narkanda by evening and check into Hotel Gadegal / Similar',
        'Evening at leisure: relax at your mountain stay and enjoy a warm cup of chai with beautiful Himalayan views',
        'Spend quality time with your travel companions followed by dinner',
        'Overnight in Narkanda'
      ],
      stayLocation: 'Narkanda (Hotel Gadegal / Similar)',
      image: '/images/himachal.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '22 Dec',
      title: 'Day 2 – Narkanda → Sangla Valley',
      route: 'Narkanda → Rampur → Sangla Valley',
      durationNote: 'Approx. 160–190 km | 7–8 hours',
      intro: 'Journey from apple orchards into the magical Baspa Valley along the historic Hindustan-Tibet Highway.',
      timeline: [
        'Wake up to a refreshing Himalayan morning, enjoy breakfast at the hotel and check out',
        'Begin your journey towards Sangla, one of the most beautiful valleys of Kinnaur',
        'Drive through the picturesque Hindustan-Tibet Highway, following the magnificent Sutlej River',
        'Pass through Rampur Bushahr, known for its traditional Himachali architecture and beautiful surroundings',
        'Continue towards Karcham, where the route branches into the beautiful Baspa Valley',
        'As you approach Sangla, witness the landscape transform into lush green forests, apple orchards, mountain villages and the flowing Baspa River',
        'Check into Hotel Kamru / Similar and enjoy a freshly prepared dinner',
        'Overnight in Sangla / Chitkul'
      ],
      stayLocation: 'Sangla (Hotel Kamru / Similar)',
      image: '/images/spiti1.JPG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '23 Dec',
      title: 'Day 3 – Sangla → Chitkul Exploration → Tabo',
      route: 'Sangla → Chitkul → Khab Sangam → Tabo',
      durationNote: 'Approx. 190–210 km | 9–11+ hours including stops',
      intro: 'Explore India’s last border village Chitkul and cross into the ancient Buddhist heartland of Spiti Valley.',
      timeline: [
        'Start early after breakfast and drive towards Chitkul, the last inhabited village near the Indo-Tibetan border',
        'Enjoy the stunning drive alongside the Baspa River, surrounded by towering snow-capped mountains and beautiful forests',
        'Explore Chitkul Village: walk through the charming traditional village and experience its unique Himalayan culture',
        'Baspa River: spend peaceful moments near the crystal-clear river and enjoy breathtaking mountain scenery',
        'Hindustan Ka Aakhri Dhaba: stop for a memorable photograph and a quick bite',
        'Mathi Temple: visit the traditional wooden temple dedicated to the revered local deity',
        'Witness Khab Sangam: the dramatic confluence of the roaring Sutlej and turquoise Spiti rivers',
        'Nako Village & Lake: short scenic stop at this beautiful high-altitude village nestled around its sacred lake',
        'Gue Village: optional detour to witness the famous naturally preserved monk mummy, subject to opening and available time',
        'Continue towards Tabo through the dramatic Trans-Himalayan landscape',
        'Arrive at Tabo in the evening, check into Aema Inn / Similar and enjoy a well-deserved rest and dinner',
        'Overnight in Tabo'
      ],
      stayLocation: 'Tabo (Aema Inn / Similar)',
      image: '/images/spiti2.JPG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '24 Dec',
      title: 'Day 4 – Tabo → Dhankar → Kaza',
      route: 'Tabo → Dhankar → Kaza',
      durationNote: 'Approx. 70–100 km with detours | 4–6 hours',
      intro: 'Encounter Spiti’s oldest monastery in Tabo and dramatic cliffside Dhankar perched above river confluences.',
      timeline: [
        'Wake up to the peaceful atmosphere of Tabo and enjoy breakfast',
        'Visit the famous Tabo Monastery, one of the oldest continuously functioning Buddhist monasteries in the Himalayan region, founded in 996 AD',
        'Explore the ancient murals, Buddhist paintings, clay sculptures and traditional architecture',
        'Spend some time exploring the charming mud-brick village and its surroundings',
        'Continue towards Dhankar: visit Dhankar Monastery, dramatically perched on a cliff overlooking the confluence of the Spiti and Pin rivers',
        'Explore this historic monastery and enjoy spectacular panoramic views of the valley',
        'Optional hike towards Dhankar Lake if time, fitness and weather permit (high-altitude walk)',
        'Drive alongside the Spiti River witnessing dramatic barren mountains and unique geological landscapes',
        'Reach Kaza, the main town and commercial centre of Spiti Valley, and check into Dragon Mud House / Similar',
        'Evening at leisure: explore Kaza Market, browse local handicraft shops and enjoy a warm meal at a café',
        'Wanderphilia Special: Discover the fascinating Buddhist heritage of Spiti and the contrast between ancient monasteries and high-altitude desert',
        'Overnight stay in Kaza'
      ],
      stayLocation: 'Kaza (Dragon Mud House / Similar)',
      image: '/images/spiti-valley.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '25 Dec',
      title: 'Day 5 – Exploring the Magical Villages of Spiti',
      route: 'Kaza → Key → Kibber → Chicham → Hikkim → Komic → Langza → Kaza',
      durationNote: 'Approx. 70–90 km local circuit | 6–8 hours',
      intro: 'A day straight out of a Himalayan dream exploring Key Monastery, Chicham Bridge and the highest villages on Earth.',
      timeline: [
        'Energizing breakfast before embarking on Spiti’s legendary high-altitude village expedition',
        '1. Key Monastery: visit the iconic Key Monastery, the largest and most famous fortress monastery in Spiti, and savor butter tea',
        '2. Kibber Village: explore Kibber, a scenic high-altitude village known for its traditional stone houses and snow leopard habitat',
        '3. Chicham Bridge: walk across the spectacular Chicham Bridge, connecting Kibber and Chicham across a 1,000-ft deep canyon',
        '4. Hikkim Village: drive to Hikkim (14,567 ft) and send stamped handwritten postcards to loved ones from the World’s Highest Post Office',
        '5. Komic Village: visit Komic (15,027 ft), one of the highest permanently inhabited motorable villages, and Lundup Chhemo Gompa',
        '6. Langza Village: admire the iconic giant golden Buddha statue gazing in timeless tranquility over the valley and snow peaks',
        'Return to Kaza by evening for café hopping, sea buckthorn tea and shopping for local souvenirs',
        'Delicious hot dinner and overnight stay in Kaza'
      ],
      stayLocation: 'Kaza (Dragon Mud House / Similar)',
      image: '/images/spiti5.JPG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '26 Dec',
      title: 'Day 6 – Kaza → Kalpa',
      route: 'Kaza → Tabo → Sumdo → Nako → Khab → Kalpa',
      durationNote: 'Approx. 200–220 km | 7–9 hours',
      intro: 'Descend through rugged Spiti canyons to the lush apple orchards and sacred Kinnaur Kailash vistas of Kalpa.',
      timeline: [
        'Wake up early, enjoy breakfast, check out from the hotel and begin your return journey towards Kalpa',
        'Drive along the beautiful Spiti River, taking in the dramatic barren mountain landscapes one last time',
        'Pass through Tabo and Sumdo, gradually retracing the route towards Kinnaur',
        'Nako Lake: stop at this beautiful high-altitude lake surrounded by mountains and enjoy a short walk',
        'Khab Sangam: witness the dramatic meeting point of the Sutlej and Spiti rivers with scenic photo stops',
        'Continue towards Reckong Peo and ascend through pine slopes to Kalpa',
        'Reach Kalpa by evening and check into Wanderers Homestay / Similar',
        'Witness the sunset lighting up the snowy crests of the sacred Kinnaur Kailash peak',
        'Delicious warm homemade dinner and overnight stay in Kalpa'
      ],
      stayLocation: 'Kalpa (Wanderers Homestay / Similar)',
      image: '/images/spiti3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '27 Dec',
      title: 'Day 7 – Kalpa → Shimla',
      route: 'Kalpa → Rampur → Narkanda → Shimla',
      durationNote: 'Approx. 220–230 km | 7–8 hours',
      intro: 'Experience sunrise over Kinnaur Kailash before driving through Kinnaur into colonial Shimla.',
      timeline: [
        'Wake up early to witness breathtaking morning views of the sacred Kinner Kailash range, weather permitting',
        'Enjoy breakfast with sweeping mountain views and soak in the peaceful morning atmosphere of Kalpa',
        'Optional morning stroll to the famous Roghi Village and its dramatic cliffside viewpoint',
        'Check out and begin your scenic drive through Kinnaur, passing through Reckong Peo, Tapri and Rampur towards Shimla',
        'Reach Shimla by evening and check into Hotel Satya Paradise / Similar',
        'Evening in Shimla: explore the famous Mall Road, visit The Ridge, and admire colonial Christ Church',
        'Enjoy café hopping, local shopping and the lively mountain atmosphere',
        'Hearty dinner and overnight in Shimla'
      ],
      stayLocation: 'Shimla (Hotel Satya Paradise / Similar)',
      image: '/images/himachal2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: '28 Dec',
      title: 'Day 8 – Shimla → Chandigarh Departure',
      route: 'Shimla → Chandigarh',
      durationNote: 'Approx. 115 km | 3.5–4.5 hours',
      intro: 'Conclude your transformative Trans-Himalayan expedition as you descend back to Chandigarh.',
      timeline: [
        'Enjoy a relaxed breakfast at the hotel in Shimla and check out',
        'Begin your drive towards Chandigarh along the Himalayan Expressway',
        'Enjoy the final scenic stretch winding through the pine-forested foothills',
        'Reach Chandigarh Airport / Railway Station for your onward journey',
        'Depart with unforgettable memories, timeless photographs and enduring stories from the high Himalayas'
      ],
      stayLocation: 'Chandigarh',
      image: '/images/himachal3.jpg',
      meals: 'Breakfast'
    }
  ],
  inclusions: [
    '7 Nights Accommodation in handpicked boutique hotels & authentic cozy homestays on Triple Sharing basis',
    'Comfortable Dedicated Private Mountain Vehicle for the entire circuit from Chandigarh to Chandigarh (covering all sightseeing & intercity transfers)',
    'Daily MAP Meal Plan: Breakfast & Dinner (Except Day 1 Breakfast & Day 8 Dinner)',
    'All Inner Line Permits, Green Taxes & wildlife entry fees for Spiti Valley & Kinnaur',
    '24x7 Emergency Medical Oxygen Cylinder in the vehicle throughout the journey',
    'Experienced Mountain Chauffeur cum Local Guide well-versed in winter high-altitude terrain',
    'All state border taxes, toll taxes, parking fees, driver night allowances and fuel charges',
    'Dedicated 24x7 Wanderphilia On-Trip Concierge & Operational Assistance'
  ],
  exclusions: [
    '5% GST (applicable extra)',
    'Lunches, en-route highway snacks, bottled water, or personal refreshments',
    'Any monument, monastery entrance fees, or photography/camera permits',
    'Any personal expenses such as tips, laundry, porterage, or heater charges if requested extra',
    'Any cost arising from natural calamities (heavy snowfall, landslides, road closures requiring 4x4 snow chains or additional stays)',
    'Anything not explicitly mentioned in the package inclusions'
  ],
  perAdultPrice: 27659,
  baseQuotationAmount: 82977,
  finalQuotationAmount: 82977,
  adults: 3,
  kids: 0,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const bhutanHeerManualItinerary: ManualItinerary = {
  id: 'bhutan-heer',
  slug: 'bhutan-heer',
  title: "Wonderful Bhutan Road Trip Specially Curated for Ms. Heer",
  subtitle: '6N/7D Scenic Himalayan Valleys, Tiger’s Nest Hike, Punakha River Rafting & Hot Stone Bath',
  duration: '6 Nights / 7 Days | 22 Dec – 28 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '22 Dec – 28 Dec 2026',
  route: 'Navi Mumbai ✈ Bagdogra → Phuentsholing (1N) → Thimphu (2N) → Paro (2N) → Siliguri (1N) → Bagdogra ✈ Navi Mumbai',
  routeSummary: '1N Phuentsholing | 2N Thimphu | 2N Paro | 1N Siliguri',
  destination: 'Bhutan',
  travelStyle: 'Curated Mountain Expedition',
  tripType: 'Girls Trip / Customised Private Holiday',
  leadName: 'Ms Heer',
  vehicleType: 'Innova Crysta (Indian Sector) + Dedicated Toyota Hiace / Tata Winger (Bhutan Sector)',
  mealPlan: 'Daily Breakfast & Dinner (Breakfast except Day 1 & Dinner except Day 7)',
  heroImage: '/images/bhutan-cover1.jpg',
  galleryImages: [
    '/images/bhutan-cover1.jpg',
    '/images/bhutan-cover2.jpg',
    '/images/bhutan-cover3.PNG',
    '/images/bhutan-cover4.PNG',
    '/images/bhutan1.jpg',
    '/images/bhutan2.jpg',
    '/images/bhutan3.jpg',
    '/images/bhutan5.PNG',
    '/images/bhutan6.PNG',
    '/images/bhutan7.PNG'
  ],
  accommodations: [
    { city: 'Phuentsholing', nights: 1, hotelName: 'Hotel Lakhi / Similar', roomCategory: '01 Double Room + 01 Triple Room (Deluxe Stay | MAP Plan)' },
    { city: 'Thimphu', nights: 2, hotelName: 'Hotel White Tara / Similar', roomCategory: '01 Double Room + 01 Triple Room (Deluxe Stay | MAP Plan)' },
    { city: 'Paro', nights: 2, hotelName: 'Udhumara Resort / Similar', roomCategory: '01 Double Room + 01 Triple Room (Deluxe Stay | MAP Plan)' },
    { city: 'Siliguri', nights: 1, hotelName: 'Hotel Yashi Imperial / Similar', roomCategory: '01 Double Room + 01 Triple Room (Deluxe Stay | MAP Plan)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '22 Dec',
      title: 'Day 1 | 22 Dec Arrival in Bagdogra — Transfer to Phuentsholing',
      route: 'Bagdogra Airport (IXB) → Jaigaon → Phuentsholing',
      durationNote: 'Scenic Drive (approx. 4 - 4.5 hrs)',
      intro: 'Upon arrival at Bagdogra Airport, meet our representative who will help you board your private Innova Crysta transfer to Bhutan. Enjoy your drive to the last Indian border town called Jaigaon, after which you will enter Bhutan. Arrive in Phuentsholing in the evening, check in to your hotel, and relax.',
      timeline: [
        'Arrival at Bagdogra Airport (IXB) and warm meet-and-greet by our representative',
        'Board your comfortable Innova Crysta for a scenic drive through Dooars tea estates to Jaigaon',
        'Cross the vibrant Indo-Bhutan border into Phuentsholing',
        'Check-in to your hotel in Phuentsholing & freshen up',
        'Evening free to explore the peaceful border town and colorful local markets',
        'Delicious dinner and overnight stay in Phuentsholing [1N]'
      ],
      stayLocation: 'Phuentsholing (Hotel Lakhi / Similar)',
      image: '/images/bhutan2.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '23 Dec',
      title: 'Day 2 | 23 Dec Phuentsholing to Thimphu — Travel to the Capital City of Bhutan',
      route: 'Phuentsholing → Chuzom Confluence → Thimphu',
      durationNote: 'Scenic Mountain Drive (approx. 5 - 6 hrs)',
      intro: 'Post breakfast, complete the permit formalities at Jaigaon/Phuentsholing and start your drive to Thimphu. Today’s road journey will take you through some of the most beautiful countryside landscapes of Bhutan.',
      timeline: [
        'Post breakfast at hotel, complete tourist permit formalities',
        'Board your dedicated Toyota Hiace / Tata Winger with professional Bhutanese chauffeur & local guide',
        'Pass through meandering mountain roads lined with broad-leaved forests, waterfalls, and quaint villages',
        'En route, take a small stopover at Chuzom Bridge — the beautiful confluence of the Paro and Thimphu rivers with portraits of the King and Queen',
        'By evening, reach Thimphu (2,334m) and check in to your hotel',
        'Explore Thimphu — the only capital city in the world without traffic lights — or stroll through local handicraft markets',
        'Dinner and overnight stay in Thimphu [1N]'
      ],
      stayLocation: 'Thimphu (Hotel White Tara / Similar)',
      image: '/images/bhutan-cover2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '24 Dec',
      title: 'Day 3 | 24 Dec Excursion to Punakha — Dochu La Pass, Chimi Lhakhang & River Rafting',
      route: 'Thimphu → Dochula Pass (3,100m) → Punakha Valley → Thimphu',
      durationNote: 'Full Day Excursion & Adventure',
      intro: 'Have your breakfast in the morning and get ready for a memorable day. Today, we take you to Punakha, located 75 km to the east of Thimphu, crossing the scenic Dochula Pass and enjoying an exhilarating river rafting experience.',
      timeline: [
        'Breakfast at hotel in Thimphu',
        'First stop at Dochu La (3,100m) — one of Bhutan’s most scenic mountain passes',
        'Admire panoramic views of the snow-clad eastern Himalayas while sipping hot tea/coffee at the pass café',
        'Visit the 108 Druk Wangyal Chortens built in memory of fallen Bhutanese soldiers',
        'Descend into the warm subtropical Punakha Valley',
        'Experience thrilling River Rafting on the scenic Mo Chhu / Po Chhu river',
        'Short hike across picturesque paddy fields to Chimi Lhakhang (the famed Temple of Fertility dedicated to Lam Drukpa Kuenley)',
        'Marvel at the architectural grandeur of Punakha Dzong at the confluence of two rivers',
        'Scenic drive back to Thimphu by evening',
        'Dinner and overnight stay in Thimphu [2N]'
      ],
      sections: [
        {
          title: 'Included Punakha Highlights:',
          items: [
            '108 Druk Wangyal Chortens & Himalayan viewpoint at Dochula Pass (3,100m)',
            'River Rafting session in Punakha included for the group',
            'Chimi Lhakhang fertility temple hike & Punakha Dzong view'
          ]
        }
      ],
      stayLocation: 'Thimphu (Hotel White Tara / Similar)',
      image: '/images/bhutan6.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '25 Dec',
      title: 'Day 4 | 25 Dec Thimphu Local Sightseeing & Transfer to Paro',
      route: 'Thimphu City Sightseeing → Paro Valley',
      durationNote: 'Sightseeing & 1.5 hr Drive',
      intro: 'Wake up to a joyful Christmas morning in Bhutan. Post breakfast, explore the spiritual and cultural highlights of Thimphu before boarding your transfers along the scenic river to Paro.',
      timeline: [
        'Breakfast at hotel and check-out',
        'Visit the colossal Buddha Dordenma (Buddha Point) overlooking the entire Thimphu valley',
        'Visit Simply Bhutan — living cultural museum showcasing traditional dress, music, and Bhutanese heritage',
        'Board your transfers to Paro along the scenic Pa Chhu river (approx. 1.5 hrs drive)',
        'Arrive in Paro and check in to your hotel/resort',
        'Afternoon leisure to stroll through Paro town and quaint handicraft shops',
        'Dinner and overnight stay in Paro [1N]'
      ],
      sections: [
        {
          title: 'Included Highlights Today:',
          items: [
            'Buddha Dordenma (Great Buddha Statue) viewpoint visit',
            'Simply Bhutan living cultural museum experience',
            'Scenic valley transfer from Thimphu to Paro'
          ]
        }
      ],
      stayLocation: 'Paro (Udhumara Resort / Similar)',
      image: '/images/bhutan-cover3.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '26 Dec',
      title: 'Day 5 | 26 Dec Paro Sightseeing — Hike to Iconic Tiger’s Nest & Hot Stone Bath',
      route: 'Paro → Taktsang Hiking Trail → Traditional Hot Stone Bath → Paro',
      durationNote: 'Pilgrimage Hike & Rejuvenation',
      intro: 'Post breakfast, get ready to watch the most magical sight of Bhutan — the famous Taktsang Monastery (Tiger’s Nest), clinging impossibly to a sheer cliff 900 meters above the valley. In the evening, rejuvenate with a traditional Bhutanese Hot Stone Bath.',
      timeline: [
        'Early breakfast at hotel',
        'Drive to the starting point of the Taktsang hiking trail (11 km from Paro)',
        'Begin your hike through beautiful pine forests and fluttering prayer flags',
        'Hike for 2-4 hours to reach the magnificent Tiger’s Nest Monastery perched at 3,120m',
        'Spend peaceful time walking around the monastery, listening to prayer chants, and meditating in holy caves',
        'Return trek to the base and drive back to Paro',
        'Indulge in a unique Traditional Bhutanese Hot Stone Bath in Paro — river stones heated in wood fire infuse therapeutic minerals into fresh mountain spring water',
        'Delicious dinner and overnight stay in Paro [2N]'
      ],
      sections: [
        {
          title: 'Included Signature Experiences:',
          items: [
            'Guided hike to Paro Taktsang (Tiger’s Nest Monastery)',
            'Traditional Bhutanese Hot Stone Bath experience in Paro included for the group'
          ]
        }
      ],
      stayLocation: 'Paro (Udhumara Resort / Similar)',
      image: '/images/bhutan-cover1.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '27 Dec',
      title: 'Day 6 | 27 Dec Paro to Siliguri — Scenic Mountain Descent & Border Crossing',
      route: 'Paro Valley → Chuzom → Phuentsholing / Jaigaon → Siliguri',
      durationNote: 'Scenic Return Journey (approx. 5 - 6 hrs)',
      intro: 'Have your breakfast in Paro and start your return road trip descending through Bhutan’s picturesque mountain corridors back across the border to Siliguri. Staying in Siliguri tonight ensures you are just 20 minutes away from Bagdogra Airport for your early morning flight tomorrow.',
      timeline: [
        'Breakfast at resort and check-out',
        'Board your dedicated Toyota Hiace / Tata Winger and embark on a scenic downhill return road trip from Paro',
        'Enjoy panoramic mountain vistas, valleys, and river streams along the drive',
        'Reach Phuentsholing by afternoon and complete border crossing formalities into Jaigaon',
        'Board your private Innova Crysta for a smooth drive through Dooars tea estates to Siliguri',
        'Check-in to Hotel Yashi Imperial / Similar in Siliguri',
        'Relax and unwind after the road journey',
        'Dinner and overnight stay in Siliguri [1N]'
      ],
      stayLocation: 'Siliguri (Hotel Yashi Imperial / Similar)',
      image: '/images/bhutan-cover4.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '28 Dec',
      title: 'Day 7 | 28 Dec Morning Departure — Bagdogra to Navi Mumbai via Akasa Air',
      route: 'Siliguri Hotel → Bagdogra Airport (IXB) ✈ Navi Mumbai (NMI)',
      durationNote: 'Airport Transfer & Return Flight (QP - 2034)',
      intro: 'After early morning breakfast, take a quick 20-30 minute transfer from your Siliguri hotel to Bagdogra International Airport. Board your direct Akasa Air flight back to Navi Mumbai with sweet smiles and unforgettable Bhutan memories!',
      timeline: [
        'Early breakfast at hotel and check-out',
        'Transfer from Siliguri hotel to Bagdogra International Airport (IXB)',
        '09:50 AM: Depart Bagdogra on Akasa Air (QP - 2034) direct to Navi Mumbai',
        '01:10 PM: Land at Navi Mumbai International Airport (NMI) (3 h 20 m Non Stop)',
        'Tour concludes with wonderful lifelong memories of your Bhutan girls expedition with Wanderphilia! 🇧🇹✨'
      ],
      stayLocation: 'Onward Flight to Navi Mumbai — Tour Concludes',
      image: '/images/bhutan3.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Heer and friends a magical, safe, and joyful journey with Wanderphilia! 🌸✨'
    }
  ],
  inclusions: [
    '6 Nights Deluxe stay accommodation on Triple & Double sharing basis (01 Double Room + 01 Triple Room for 5 Adults + 2 Kids)',
    'Stay Details: Hotel Lakhi / Similar (Phuentsholing) + Hotel White Tara / Similar (Thimphu) + Udhumara Resort / Similar (Paro) + Hotel Yashi Imperial / Similar (Siliguri)',
    'Daily Breakfast & Dinner included (Breakfast except Day 1 & Dinner except Day 7)',
    'Kids Stay Complimentary (2 Children aged 3 yrs stay free)',
    'Exciting River Rafting experience in Punakha included',
    'Unique Traditional Bhutanese Hot Stone Bath in Paro included',
    'Comfortable & Spacious Toyota Hiace or Tata Winger for 6 Days in Bhutan Sector',
    'Innova Crysta Car for Indian Sector (Bagdogra Airport ↔ Jaigaon / Phuentsholing & Siliguri)',
    'Professional Local English-Speaking Bhutanese Guide to make your journey comfortable & memorable',
    'Bhutan Government Sustainable Development Fee (SDF) included for all nights in Bhutan',
    'All toll charges, parking fees, fuel, driver allowances & driver night charges included',
    '24x7 Dedicated Wanderphilia trip assistance throughout the tour'
  ],
  exclusions: [
    'Return flight tickets: Akasa Air Navi Mumbai ⇄ Bagdogra (Quoted separately at ₹1,40,478/- all-inclusive for 5 Adults + 2 Children)',
    'GST (5%) is applicable extra on land package',
    'Entry tickets to monuments, museums, or attractions (payable directly on spot)',
    'Any food or beverage not included in the package (highway meals, refreshments, mineral water, alcoholic drinks)',
    'Any personal expenses (tips to drivers/guide, camera fees, laundry, telephone bills, etc.)',
    'Return transfer from Siliguri hotel to airport (self-conveyance / auto / cab as per flight timings)',
    'Any cost arising due to natural calamities such as landslides or roadblocks',
    'Cost arising due to any change in tourism policy between Bhutan and India',
    'Cost arising due to change or delay in flight timings',
    'Travel insurance or anything not specifically mentioned in inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity or original Voter ID Card',
    'Passport-size photographs (minimum 4 copies)',
    'Warm woolens, thermal innerwear, windbreaker jacket & gloves (December is chilly in Thimphu & Paro)',
    'Sturdy trekking shoes / sneakers with good grip for Tiger’s Nest hike',
    'Modest attire covering shoulders and knees for visiting Dzongs and Monasteries',
    'Personal medicines, motion sickness tablets & lip balm / moisturizer',
    'Sunglasses, sun hat & high SPF sunscreen',
    'Universal power adapter & mobile power bank',
    'Indian Currency notes (INR notes of ₹10, ₹20, ₹50, ₹100 & ₹500 are widely accepted in Bhutan)'
  ],
  flightQuotations: [
    {
      optionId: 'bhutan-heer-flights',
      optionTitle: 'Roundtrip Flights (Akasa Air: Navi Mumbai ⇄ Bagdogra)',
      totalPrice: 140478,
      paxDetails: '5 Adults, 2 Children (Economy | Navi Mumbai ⇄ Bagdogra)',
      isExcludedFromPackage: true,
      note: 'Akasa Air (QP-2033 NMI-IXB 06:05-09:00 & QP-2034 IXB-NMI 09:50-13:10). Total price ₹1,40,478/- inclusive of taxes. Airline ticket pricing is dynamic. Fares are valid as of now and might change at the time of issuance. For assistance contact: Bhavin Thakker (+91 9987602328 / experiences@wanderphilia.com).',
      sectors: [
        {
          fromCity: 'Navi Mumbai (NMI)',
          toCity: 'Bagdogra (IXB)',
          fromAirport: 'Navi Mumbai International Airport (NMI)',
          toAirport: 'Bagdogra International Airport (IXB)',
          fromCode: 'NMI',
          toCode: 'IXB',
          airline: 'Akasa Air',
          flightNumber: 'QP - 2033',
          journeyType: 'Onward Flight',
          departureDate: 'Tue, 22 Dec 2026',
          departureTime: '06:05',
          arrivalDate: 'Tue, 22 Dec 2026',
          arrivalTime: '09:00',
          duration: '2 h 55 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        },
        {
          fromCity: 'Bagdogra (IXB)',
          toCity: 'Navi Mumbai (NMI)',
          fromAirport: 'Bagdogra International Airport (IXB)',
          toAirport: 'Navi Mumbai International Airport (NMI)',
          fromCode: 'IXB',
          toCode: 'NMI',
          airline: 'Akasa Air',
          flightNumber: 'QP - 2034',
          journeyType: 'Return Flight',
          departureDate: 'Mon, 28 Dec 2026',
          departureTime: '09:50',
          arrivalDate: 'Mon, 28 Dec 2026',
          arrivalTime: '13:10',
          duration: '3 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 5,
  kids: 2,
  perAdultPrice: 35500,
  perKidPrice: 0,
  baseAmount: 177500,
  gstPercentage: 5,
  gstAmount: 8875,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 186375,
  childPricingNote: '₹35,500/- per adult for 5 Adults (Total Package: ₹1,77,500/- for 5 Adults in 01 Double Room + 01 Triple Room on MAP Plan; 5% GST applicable extra). Kids Stay Complimentary (2 Children aged 3 yrs stay free). Roundtrip Flight fare of ₹1,40,478/- for 5 Adults + 2 Kids is quoted separately.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const bhutanVanishreeManualItinerary: ManualItinerary = {
  id: 'bhutan-vanishree',
  slug: 'bhutan-vanishree',
  title: 'Wonderful Bhutan Road Trip Specially Curated for Vanishree',
  subtitle: '6N/7D Scenic Himalayan Valleys, Tiger’s Nest Hike, Punakha River Rafting & Hot Stone Bath (2 Adults)',
  duration: '6 Nights / 7 Days',
  numNights: 6,
  numDays: 7,
  dates: 'Customised Dates',
  route: 'Bagdogra → Phuentsholing (1N) → Thimphu (2N) → Paro (2N) → Siliguri (1N) → Bagdogra',
  routeSummary: '1N Phuentsholing | 2N Thimphu | 2N Paro | 1N Siliguri',
  destination: 'Bhutan',
  travelStyle: 'Curated Private Mountain Expedition (Deluxe & Premium Options)',
  tripType: 'Customised Private Holiday (2 Adults · 1 Double Room)',
  leadName: 'Vanishree',
  vehicleType: 'Swift Dzire / Similar (Indian Sector) + Dedicated Creta / MG / BYD (Bhutan Sector)',
  mealPlan: 'Daily Breakfast & Dinner (Breakfast except Day 1 & Dinner except Day 7)',
  heroImage: '/images/bhutan-cover1.jpg',
  galleryImages: [
    '/images/bhutan-cover1.jpg',
    '/images/bhutan-cover2.jpg',
    '/images/bhutan-cover3.PNG',
    '/images/bhutan-cover4.PNG',
    '/images/bhutan1.jpg',
    '/images/bhutan2.jpg',
    '/images/bhutan3.jpg',
    '/images/bhutan5.PNG',
    '/images/bhutan6.PNG',
    '/images/bhutan7.PNG'
  ],
  accommodations: [
    { city: 'Phuentsholing (Option 1 · Deluxe)', nights: 1, hotelName: 'Meta Pemo / Similar', roomCategory: '1 Double Room (MAP Plan)' },
    { city: 'Thimphu (Option 1 · Deluxe)', nights: 2, hotelName: 'Ugyen / Tsenden / Similar', roomCategory: '1 Double Room (MAP Plan)' },
    { city: 'Paro (Option 1 · Deluxe)', nights: 2, hotelName: 'Eco Nest / Similar', roomCategory: '1 Double Room (MAP Plan)' },
    { city: 'Siliguri (Option 1 · Deluxe)', nights: 1, hotelName: 'Cinderella / Similar', roomCategory: '1 Double Room (MAP Plan)' }
  ],
  options: [
    {
      id: 'deluxe-option-1',
      title: 'Option 1: Deluxe Hotels (₹41,159/- Per Person)',
      subtitle: 'Meta Pemo (Phuentsholing) · Ugyen / Tsenden (Thimphu) · Eco Nest (Paro) · Cinderella (Siliguri)',
      badge: 'Option 1 · ₹41,159/pp',
      isDefault: true,
      perAdultPrice: 41159,
      adults: 2,
      kids: 0,
      baseAmount: 82318,
      gstPercentage: 5,
      gstAmount: 4116,
      tcsPercentage: 0,
      tcsAmount: 0,
      finalQuotationAmount: 86434,
      accommodations: [
        { city: 'Phuentsholing', nights: 1, hotelName: 'Meta Pemo / Similar', roomCategory: '1 Double Room (Deluxe · MAP Plan)' },
        { city: 'Thimphu', nights: 2, hotelName: 'Ugyen / Tsenden / Similar', roomCategory: '1 Double Room (Deluxe · MAP Plan)' },
        { city: 'Paro', nights: 2, hotelName: 'Eco Nest / Similar', roomCategory: '1 Double Room (Deluxe · MAP Plan)' },
        { city: 'Siliguri', nights: 1, hotelName: 'Cinderella / Similar', roomCategory: '1 Double Room (Deluxe · MAP Plan)' }
      ]
    },
    {
      id: 'premium-option-2',
      title: 'Option 2: Upgraded Hotels (₹47,149/- Per Person)',
      subtitle: 'Lotus Villa (Phuentsholing) · City Heritage (Thimphu) · Metta Resort (Paro) · Yashshree Imperial (Siliguri)',
      badge: 'Option 2 · ₹47,149/pp',
      isDefault: false,
      perAdultPrice: 47149,
      adults: 2,
      kids: 0,
      baseAmount: 94298,
      gstPercentage: 5,
      gstAmount: 4715,
      tcsPercentage: 0,
      tcsAmount: 0,
      finalQuotationAmount: 99013,
      accommodations: [
        { city: 'Phuentsholing', nights: 1, hotelName: 'Lotus Villa / Similar', roomCategory: '1 Double Room (MAP Plan)' },
        { city: 'Thimphu', nights: 2, hotelName: 'City Heritage / Similar', roomCategory: '1 Double Room (MAP Plan)' },
        { city: 'Paro', nights: 2, hotelName: 'Metta Resort / Similar', roomCategory: '1 Double Room (MAP Plan)' },
        { city: 'Siliguri', nights: 1, hotelName: 'Yashshree Imperial / Similar', roomCategory: '1 Double Room (MAP Plan)' }
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      title: 'Day 1 | Arrival in Bagdogra — Scenic Drive to Phuentsholing',
      route: 'Bagdogra Airport (IXB) → Jaigaon → Phuentsholing',
      durationNote: 'Scenic Drive (approx. 4 - 4.5 hrs)',
      intro: 'Upon arrival at Bagdogra Airport, meet our representative who will help you board your private Swift Dzire / Similar transfer to Bhutan. Enjoy your drive to the last Indian border town called Jaigaon, after which you will enter Bhutan. Arrive in Phuentsholing in the evening, check in to your hotel, and relax.',
      timeline: [
        'Arrival at Bagdogra Airport (IXB) and warm meet-and-greet by our representative',
        'Board your comfortable Swift Dzire / Similar for a scenic drive through Dooars tea estates to Jaigaon',
        'Cross the vibrant Indo-Bhutan border into Phuentsholing',
        'Check-in to your hotel in Phuentsholing & freshen up',
        'Evening free to explore the peaceful border town and colorful local markets',
        'Delicious dinner and overnight stay in Phuentsholing [1N]'
      ],
      stayLocation: 'Phuentsholing',
      image: '/images/bhutan2.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      title: 'Day 2 | Phuentsholing to Thimphu — Mountain Drive to Bhutan’s Capital',
      route: 'Phuentsholing → Chuzom Confluence → Thimphu',
      durationNote: 'Scenic Mountain Drive (approx. 5 - 6 hrs)',
      intro: 'Post breakfast, complete the permit formalities at Jaigaon/Phuentsholing and start your drive to Thimphu. Today’s road journey will take you through some of the most beautiful countryside landscapes of Bhutan.',
      timeline: [
        'Post breakfast at hotel, complete tourist permit formalities',
        'Board your dedicated Creta / MG / BYD with professional Bhutanese chauffeur & local guide',
        'Pass through meandering mountain roads lined with broad-leaved forests, waterfalls, and quaint villages',
        'En route, take a small stopover at Chuzom Bridge — the beautiful confluence of the Paro and Thimphu rivers with portraits of the King and Queen',
        'By evening, reach Thimphu (2,334m) and check in to your hotel',
        'Explore Thimphu — the only capital city in the world without traffic lights — or stroll through local handicraft markets',
        'Dinner and overnight stay in Thimphu [1N]'
      ],
      stayLocation: 'Thimphu',
      image: '/images/bhutan-cover2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      title: 'Day 3 | Excursion to Punakha — Dochu La Pass, Chimi Lhakhang & River Rafting',
      route: 'Thimphu → Dochula Pass (3,100m) → Punakha Valley → Thimphu',
      durationNote: 'Full Day Excursion & Adventure',
      intro: 'Have your breakfast in the morning and get ready for a memorable day. Today, we take you to Punakha, located 75 km to the east of Thimphu, crossing the scenic Dochula Pass and enjoying an exhilarating river rafting experience.',
      timeline: [
        'Breakfast at hotel in Thimphu',
        'First stop at Dochu La (3,100m) — one of Bhutan’s most scenic mountain passes',
        'Admire panoramic views of the snow-clad eastern Himalayas while sipping hot tea/coffee at the pass café',
        'Visit the 108 Druk Wangyal Chortens built in memory of fallen Bhutanese soldiers',
        'Descend into the warm subtropical Punakha Valley',
        'Experience thrilling River Rafting on the scenic Mo Chhu / Po Chhu river',
        'Short hike across picturesque paddy fields to Chimi Lhakhang (the famed Temple of Fertility dedicated to Lam Drukpa Kuenley)',
        'Marvel at the architectural grandeur of Punakha Dzong at the confluence of two rivers',
        'Scenic drive back to Thimphu by evening',
        'Dinner and overnight stay in Thimphu [2N]'
      ],
      sections: [
        {
          title: 'Included Punakha Highlights:',
          items: [
            '108 Druk Wangyal Chortens & Himalayan viewpoint at Dochula Pass (3,100m)',
            'River Rafting session in Punakha included',
            'Chimi Lhakhang fertility temple hike & Punakha Dzong view'
          ]
        }
      ],
      stayLocation: 'Thimphu',
      image: '/images/bhutan6.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      title: 'Day 4 | Thimphu Local Sightseeing & Scenic Transfer to Paro Valley',
      route: 'Thimphu City Sightseeing → Paro Valley',
      durationNote: 'Sightseeing & 1.5 hr Drive',
      intro: 'Post breakfast, explore the spiritual and cultural highlights of Thimphu before boarding your transfer along the scenic river to Paro.',
      timeline: [
        'Breakfast at hotel and check-out',
        'Visit the colossal Buddha Dordenma (Buddha Point) overlooking the entire Thimphu valley',
        'Visit Simply Bhutan — living cultural museum showcasing traditional dress, music, and Bhutanese heritage',
        'Board your transfer to Paro along the scenic Pa Chhu river (approx. 1.5 hrs drive)',
        'Arrive in Paro and check in to your hotel/resort',
        'Afternoon leisure to stroll through Paro town and quaint handicraft shops',
        'Dinner and overnight stay in Paro [1N]'
      ],
      sections: [
        {
          title: 'Included Highlights Today:',
          items: [
            'Buddha Dordenma (Great Buddha Statue) viewpoint visit',
            'Simply Bhutan living cultural museum experience',
            'Scenic valley transfer from Thimphu to Paro'
          ]
        }
      ],
      stayLocation: 'Paro',
      image: '/images/bhutan-cover3.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      title: 'Day 5 | Paro Sightseeing — Hike to Iconic Tiger’s Nest & Hot Stone Bath',
      route: 'Paro → Taktsang Hiking Trail → Traditional Hot Stone Bath → Paro',
      durationNote: 'Pilgrimage Hike & Rejuvenation',
      intro: 'Post breakfast, get ready to watch the most magical sight of Bhutan — the famous Taktsang Monastery (Tiger’s Nest), clinging impossibly to a sheer cliff 900 meters above the valley. In the evening, rejuvenate with a traditional Bhutanese Hot Stone Bath.',
      timeline: [
        'Early breakfast at hotel',
        'Drive to the starting point of the Taktsang hiking trail (11 km from Paro)',
        'Begin your hike through beautiful pine forests and fluttering prayer flags',
        'Hike for 2-4 hours to reach the magnificent Tiger’s Nest Monastery perched at 3,120m',
        'Spend peaceful time walking around the monastery, listening to prayer chants, and meditating in holy caves',
        'Return trek to the base and drive back to Paro',
        'Indulge in a unique Traditional Bhutanese Hot Stone Bath in Paro — river stones heated in wood fire infuse therapeutic minerals into fresh mountain spring water',
        'Delicious dinner and overnight stay in Paro [2N]'
      ],
      sections: [
        {
          title: 'Included Signature Experiences:',
          items: [
            'Guided hike to Paro Taktsang (Tiger’s Nest Monastery)',
            'Traditional Bhutanese Hot Stone Bath experience in Paro included'
          ]
        }
      ],
      stayLocation: 'Paro',
      image: '/images/bhutan-cover1.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      title: 'Day 6 | Paro to Siliguri — Scenic Mountain Descent & Border Crossing',
      route: 'Paro Valley → Chuzom → Phuentsholing / Jaigaon → Siliguri',
      durationNote: 'Scenic Return Journey (approx. 5 - 6 hrs)',
      intro: 'Have your breakfast in Paro and start your return road trip descending through Bhutan’s picturesque mountain corridors back across the border to Siliguri.',
      timeline: [
        'Breakfast at resort and check-out',
        'Board your dedicated Creta / MG / BYD and embark on a scenic downhill return road trip from Paro',
        'Enjoy panoramic mountain vistas, valleys, and river streams along the drive',
        'Reach Phuentsholing by afternoon and complete border crossing formalities into Jaigaon',
        'Board your private Swift Dzire / Similar for a smooth drive through Dooars tea estates to Siliguri',
        'Check-in to your hotel in Siliguri',
        'Relax and unwind after the road journey',
        'Dinner and overnight stay in Siliguri [1N]'
      ],
      stayLocation: 'Siliguri',
      image: '/images/bhutan-cover4.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      title: 'Day 7 | Departure — Siliguri to Bagdogra Airport Transfer',
      route: 'Siliguri Hotel → Bagdogra Airport (IXB)',
      durationNote: 'Airport Transfer (approx. 20 - 30 mins)',
      intro: 'After breakfast, take a smooth transfer from your Siliguri hotel to Bagdogra International Airport for your onward flight home with unforgettable Bhutan memories!',
      timeline: [
        'Breakfast at hotel and check-out',
        'Transfer from Siliguri hotel to Bagdogra International Airport (IXB) in Swift Dzire / Similar',
        'Tour concludes with wonderful lifelong memories of your Bhutan journey with Wanderphilia! 🇧🇹✨'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/bhutan3.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Vanishree & partner a magical, safe, and joyful Bhutan journey with Wanderphilia! 🌸✨'
    }
  ],
  inclusions: [
    '6 Nights Accommodation for 2 Adults in 1 Double Room on MAP Plan (Option 1 Deluxe: Meta Pemo Phuentsholing, Ugyen / Tsenden Thimphu, Eco Nest Paro, Cinderella Siliguri | Option 2: Lotus Villa Phuentsholing, City Heritage Thimphu, Metta Resort Paro, Yashshree Imperial Siliguri)',
    'Daily Breakfast & Dinner included (Breakfast except Day 1 & Dinner except Day 7)',
    'Exciting River Rafting experience in Punakha included',
    'Unique Traditional Bhutanese Hot Stone Bath in Paro included',
    'Dedicated Creta / MG / BYD for 6 Days in Bhutan Sector',
    'Private Swift Dzire / Similar for Indian Sector (Bagdogra Airport ↔ Jaigaon / Phuentsholing & Siliguri)',
    'Professional Local English-Speaking Bhutanese Guide throughout Bhutan sightseeing',
    'Bhutan Government Sustainable Development Fee (SDF) included for all nights in Bhutan',
    'All toll charges, parking fees, fuel, driver allowances & driver night charges included',
    '24x7 Dedicated Wanderphilia trip assistance throughout the tour'
  ],
  exclusions: [
    'Any flight or train tickets',
    'GST (5%) is applicable extra on land package',
    'Entry tickets to monuments, museums, or attractions (payable directly on spot)',
    'Any food or beverage not included in the package (highway meals, refreshments, mineral water, alcoholic drinks)',
    'Any personal expenses (tips to drivers/guide, camera fees, laundry, telephone bills, etc.)',
    'Any cost arising due to natural calamities such as landslides or roadblocks',
    'Cost arising due to any change in tourism policy between Bhutan and India',
    'Cost arising due to change or delay in flight timings',
    'Travel insurance or anything not specifically mentioned in inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity or original Voter ID Card',
    'Passport-size photographs (minimum 4 copies)',
    'Warm woolens, layered jacket & gloves for cool evenings in Thimphu & Paro',
    'Sturdy trekking shoes / sneakers with good grip for Tiger’s Nest hike',
    'Modest attire covering shoulders and knees for visiting Dzongs and Monasteries',
    'Personal medicines, motion sickness tablets & lip balm / moisturizer',
    'Sunglasses, sun hat & high SPF sunscreen',
    'Universal power adapter & mobile power bank',
    'Indian Currency notes (INR notes of ₹10, ₹20, ₹50, ₹100 & ₹500 are widely accepted in Bhutan)'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 41159,
  baseAmount: 82318,
  gstPercentage: 5,
  gstAmount: 4116,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 86434,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};


export const bhutanKunalManualItinerary: ManualItinerary = {
  id: 'bhutan-kunal',
  slug: 'bhutan-kunal',
  title: 'Wonderful Bhutan Road Trip Specially Curated for Mr. Kunal',
  subtitle: '7N/8D Super Deluxe Premium · Phuentsholing, Thimphu, Punakha, Phobjika Valley & Paro',
  duration: '7 Nights / 8 Days | 15 Mar – 22 Mar 2027',
  numNights: 7,
  numDays: 8,
  dates: '15 Mar – 22 Mar 2027',
  route: 'Bagdogra → Phuentsholing (1N) → Thimphu (1N) → Punakha (2N) → Phobjika Valley → Paro (2N) → Siliguri (1N) → Bagdogra',
  routeSummary: '1N Phuentsholing | 1N Thimphu | 2N Punakha | 2N Paro | 1N Siliguri',
  destination: 'Bhutan',
  travelStyle: 'Super Deluxe Premium Mountain Expedition',
  tripType: 'Customised Private Family Holiday (6 Guests)',
  leadName: 'Mr. Kunal',
  vehicleType: 'Toyota Hiace / Tata Winger (6 Days Bhutan Sector) + 1 Innova Car (Indian Sector)',
  mealPlan: 'Breakfast & Dinner Included (Except Day 1 Breakfast & Day 8 Dinner)',
  heroImage: '/images/bhutan-cover1.jpg',
  galleryImages: [
    '/images/bhutan-cover1.jpg',
    '/images/bhutan-cover2.jpg',
    '/images/bhutan-cover3.PNG',
    '/images/bhutan-cover4.PNG',
    '/images/bhutan1.jpg',
    '/images/bhutan2.jpg',
    '/images/bhutan3.jpg',
    '/images/bhutan5.PNG',
    '/images/bhutan6.PNG',
    '/images/bhutan7.PNG'
  ],
  moments: [
    'Scenic Drive Across Iconic Dochu La Pass & 108 Druk Wangyal Chortens',
    'Visit the Towering Buddha Dordenma Statue Overlooking Thimphu Valley',
    'Majestic Punakha Dzong at the Confluence of Two Rivers & Suspension Bridge Walk',
    'Thrilling White Water River Rafting in Punakha',
    'Day Excursion to Peaceful Phobjika Valley & Historic Gangtey Monastery',
    'Guided Hike to Cliffside Taktsang Monastery (Tiger’s Nest) 900m Above Paro Valley',
    'Traditional Bhutanese Hot Stone Bath Experience in Paro'
  ],
  highlights: [
    'Scenic Drive Across Iconic Dochu La Pass & 108 Druk Wangyal Chortens',
    'Visit the Towering Buddha Dordenma Statue Overlooking Thimphu Valley',
    'Majestic Punakha Dzong at the Confluence of Two Rivers & Suspension Bridge Walk',
    'Thrilling White Water River Rafting in Punakha',
    'Day Excursion to Peaceful Phobjika Valley & Historic Gangtey Monastery',
    'Guided Hike to Cliffside Taktsang Monastery (Tiger’s Nest) 900m Above Paro Valley',
    'Traditional Bhutanese Hot Stone Bath Experience in Paro'
  ],
  accommodations: [
    { city: 'Phuntsholing', nights: 1, hotelName: 'Hotel Tashi Namgay Resort / Similar', roomCategory: 'Super Deluxe Stay (MAP: Breakfast & Dinner)' },
    { city: 'Thimphu', nights: 1, hotelName: 'Overland Thimphu Boutique Stay or Lemon Tree Hotel / Similar', roomCategory: 'Super Deluxe Stay (MAP: Breakfast & Dinner)' },
    { city: 'Punakha', nights: 2, hotelName: 'River Valley / Similar', roomCategory: 'Super Deluxe Stay (MAP: Breakfast & Dinner)' },
    { city: 'Paro', nights: 2, hotelName: 'Udhumara Resort or Rema Resort / Similar', roomCategory: 'Super Deluxe Stay (MAP: Breakfast & Dinner)' },
    { city: 'Siliguri', nights: 1, hotelName: 'Yashshree Imperial / Similar', roomCategory: 'Super Deluxe Stay (MAP: Breakfast & Dinner)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Mon, 15 Mar',
      title: 'Day 1 | Arrival in Bagdogra. Transfer to Phuentsholing.',
      route: 'Bagdogra Airport (IXB) → Jaigaon → Phuentsholing',
      durationNote: 'Indian Sector Transfer in Private Innova',
      intro: 'Upon arrival at Bagdogra Airport, meet our representative who will help you board your transfer to Bhutan. Enjoy your drive to the last Indian border town called Jaigaon, after which you will enter Bhutan and arrive in Phuentsholing in the evening.',
      timeline: [
        'Upon arrival at Bagdogra Airport, meet our representative who will help you board your transfer to Bhutan.',
        'Enjoy your drive to the last Indian border town called Jaigaon, after which you will enter Bhutan.',
        'Arrive in Phuentsholing in the evening.',
        'Reach your hotel in Phuentsholing (Hotel Tashi Namgay Resort / Similar) and check in.',
        'Overnight stay in Phuentsholing.'
      ],
      stayLocation: 'Phuntsholing (Hotel Tashi Namgay Resort / Similar)',
      image: '/images/bhutan1.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: 'Tue, 16 Mar',
      title: 'Day 2 | Phuentsholing to Thimphu — Travel to the Capital City of Bhutan',
      route: 'Phuentsholing → Jaigaon Permit Formalities → Chuzom Bridge → Thimphu',
      durationNote: 'Scenic Mountain Drive in Toyota Hiace / Tata Winger',
      intro: 'Post breakfast, complete the permit formalities at Jaigaon and start your drive to Thimphu. Pass through meandering mountain roads lined with broad-leaved forests, waterfalls, quaint villages, and stop at Chuzom Bridge before reaching Thimphu by evening.',
      timeline: [
        'Post breakfast, complete the permit formalities at Jaigaon and start your drive to Thimphu.',
        'Today\'s road journey takes you through some of the most beautiful countryside landscapes of Bhutan — meandering mountain roads lined with broad-leaved forests, waterfalls, quaint villages, and towns.',
        'En route, take a small stopover at Chuzom Bridge to witness the confluence of the Paro and Thimphu rivers, along with portraits of the King and Queen welcoming visitors to Bhutan.',
        'By evening, reach Thimphu and check in to your hotel (Overland Thimphu Boutique Stay or Lemon Tree Hotel / Similar).',
        'If time permits, explore Thimphu — the only capital city in the world without traffic lights — or stroll through local markets.',
        'Overnight stay in Thimphu.'
      ],
      stayLocation: 'Thimphu (Overland Thimphu Boutique Stay / Lemon Tree Hotel)',
      image: '/images/bhutan2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: 'Wed, 17 Mar',
      title: 'Day 3 | Drive to Punakha via Dochu La Pass — Buddha Dordenma, Punakha Dzong & River Rafting',
      route: 'Thimphu → Buddha Dordenma → Dochu La Pass (108 Chortens) → Punakha Dzong → Punakha',
      durationNote: 'Approx. 75 km · Sightseeing & River Rafting',
      intro: 'Have your breakfast and drive to Punakha, located 75 km east of Thimphu. Stop at the iconic Buddha Dordenma Statue and scenic Dochu La Pass (108 Druk Wangyal Chortens), then explore Punakha Dzong, walk the Suspension Bridge, and enjoy thrilling white-water rafting.',
      timeline: [
        'Have your breakfast in the morning and get ready for the day as we drive 75 km east from Thimphu to Punakha.',
        'Stop at the iconic Buddha Dordenma Statue for panoramic views of Thimphu Valley and peaceful moments.',
        'Visit Dochu La Pass — one of the most scenic mountain passes in Bhutan — and admire Himalayan views while sipping hot tea/coffee at the pass café.',
        'Visit the 108 Druk Wangyal Chortens built on the pass in memory of Bhutanese soldiers.',
        'In Punakha, visit the majestic Punakha Dzong beautifully set at the confluence of two rivers, followed by a walk across the famous Punakha Suspension Bridge.',
        'Enjoy thrilling white-water river rafting on the Mo Chhu / Pho Chhu river — an adventure worth remembering.',
        'By evening, reach your hotel in Punakha (River Valley / Similar) and relax. Overnight stay in Punakha [1N].'
      ],
      sections: [
        {
          title: 'Included Adventure & Sightseeing:',
          items: [
            'White Water River Rafting in Punakha (Included)',
            'Buddha Dordenma Statue, Dochu La Pass & 108 Chortens',
            'Punakha Dzong & Suspension Bridge walk'
          ]
        }
      ],
      stayLocation: 'Punakha (River Valley / Similar)',
      image: '/images/bhutan3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: 'Thu, 18 Mar',
      title: 'Day 4 | Day Excursion to Phobjika Valley (Gangtey Valley)',
      route: 'Punakha → Phobjika Valley → Gangtey Monastery → Punakha',
      durationNote: 'Full Day Valley Excursion',
      intro: 'After breakfast, start your scenic drive from Punakha to Phobjika Valley (Gangtey Valley), one of the most peaceful glacial valleys in Bhutan. Visit Gangtey Monastery, enjoy a nature trail walk, and return to Punakha.',
      timeline: [
        'After breakfast, start your scenic drive from Punakha to Phobjika Valley (Gangtey Valley), one of the most beautiful and peaceful valleys in Bhutan.',
        'Visit the historic Gangtey Monastery, an important Nyingma school monastery located on a hilltop overlooking the valley.',
        'Enjoy a short nature trail walk around the valley to soak in the scenic views and experience the calm and charm of this magical place.',
        'During season, get a chance to spot the rare and graceful Black-Necked Cranes for which the valley is famous.',
        'Drive back to Punakha after the excursion. Overnight stay in Punakha [2N].'
      ],
      stayLocation: 'Punakha (River Valley / Similar)',
      image: '/images/bhutan5.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: 'Fri, 19 Mar',
      title: 'Day 5 | Punakha to Paro via Chimi Lhakhang (Fertility Temple) & Hot Stone Bath',
      route: 'Punakha → Chimi Lhakhang (Lobesa) → Paro',
      durationNote: 'Scenic Valley Drive & Unique Hot Stone Bath',
      intro: 'After breakfast, check out and proceed towards Paro. Visit Chimi Lhakhang (Fertility Temple) near Lobesa on a short scenic trail, continue through mountain valleys to Paro, check in, and unwind with a unique traditional Bhutanese Hot Stone Bath.',
      timeline: [
        'After breakfast, check out from Punakha and get ready to proceed towards Paro.',
        'Visit Chimi Lhakhang (Fertility Temple) located near Lobesa, widely known for blessings related to fertility and happiness (a short trail walk).',
        'After the visit, continue your scenic journey towards Paro, passing through beautiful valleys and mountain roads.',
        'Check in to your hotel in Paro (Udhumara Resort or Rema Resort / Similar) and take some time to relax after the drive.',
        'Experience a Unique Traditional Hot Stone Bath in Paro (Included) to rejuvenate.',
        'Spend the evening exploring Paro town, visiting local cafés, or soaking in the peaceful surroundings. Overnight stay in Paro [1N].'
      ],
      stayLocation: 'Paro (Udhumara Resort / Rema Resort)',
      image: '/images/bhutan6.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: 'Sat, 20 Mar',
      title: 'Day 6 | Trek to the Iconic Taktsang Monastery (Tiger’s Nest Monastery)',
      route: 'Paro Hotel → Taktsang Base (11 km) → Tiger’s Nest Hike → Paro',
      durationNote: '2–4 Hrs Scenic Pine Forest Hike',
      intro: 'Post breakfast, get ready to witness the most iconic sight of Bhutan — Taktsang Monastery (Tiger’s Nest Temple), perched 900 meters above Paro Valley on a sheer cliff face.',
      timeline: [
        'Post breakfast in the morning, drive 11 km from Paro to the starting point of the Taktsang Monastery (Tiger’s Nest Temple) hiking trail.',
        'Begin the hike through a serene pine forest to reach the magnificent Taktsang Monastery.',
        'Hike for 2–4 hours (depending on your pace) to reach one of the holiest sites in Bhutan clinging dramatically to a sheer cliff face 900 meters above the valley.',
        'Spend peaceful time walking around the monastery listening to prayer chants, the sound of fluttering prayer flags, or quietly meditating in the monastery caves.',
        'Start your return descent and drive back to your hotel in Paro.',
        'Overnight stay at the hotel in Paro [2N].'
      ],
      stayLocation: 'Paro (Udhumara Resort / Rema Resort)',
      image: '/images/bhutan-cover2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: 'Sun, 21 Mar',
      title: 'Day 7 | Paro → Phuentsholing → Siliguri',
      route: 'Paro → Phuentsholing → Siliguri',
      durationNote: 'Approx. 300 km | 8–9 Hrs',
      intro: 'After breakfast, start your return journey from Paro, driving back through Phuentsholing and re-entering Indian soil to reach Siliguri by evening.',
      timeline: [
        'After breakfast, check out from Paro and begin your scenic return drive towards Phuentsholing.',
        'Cross the border at Phuentsholing / Jaigaon back into Indian soil and board your Innova for the onward drive.',
        'Reach Siliguri by evening after a long, scenic mountain-to-plains drive (Approx. 300 km | 8–9 hrs).',
        'Check in at Yashshree Imperial / Similar in Siliguri. Overnight stay in Siliguri.'
      ],
      stayLocation: 'Siliguri (Yashshree Imperial / Similar)',
      image: '/images/bhutan7.PNG',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 8,
      date: 'Mon, 22 Mar',
      title: 'Day 8 | Departure to Bagdogra Airport',
      route: 'Siliguri Hotel → Bagdogra Airport (IXB)',
      durationNote: 'Tour Concludes',
      intro: 'After breakfast in the morning, check out from your Siliguri hotel and proceed for your onward departure from Bagdogra Airport with lifelong memories of Bhutan.',
      timeline: [
        'After breakfast in the morning, check out from Yashshree Imperial / Similar.',
        'Proceed to Bagdogra Airport (IXB) for your onward flight home.',
        'Take back a treasure of happy memories of Bhutan to cherish for a lifetime!'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/bhutan-cover1.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Mr. Kunal & family an unforgettable Super Deluxe Bhutan Road Trip with Wanderphilia! 🇧🇹🏔️'
    }
  ],
  inclusions: [
    '7 Nights Super Deluxe accommodation for 6 Guests (4 Adults + 2 Kids aged 11 & 12 Years)',
    'Breakfast & Dinner included (Breakfast except Day 1 & Dinner except Day 8)',
    'River Rafting in Punakha included',
    'Unique Traditional Hot Stone Bath in Paro included',
    'Comfortable & Spacious Toyota Hiace or Tata Winger for 6 Days Bhutan Sector',
    '1 Innova Car for Indian Sector transfers',
    'Professional Local English-Speaking Guide throughout the Bhutan journey',
    'Sustainable Development Fee (SDF) included for all nights in Bhutan',
    'All Toll, Parking & Driver Night Charges included'
  ],
  exclusions: [
    'GST (5%) is applicable extra',
    'Any food or beverage not included in the package such as alcoholic drinks, mineral water, highway meals or refreshments',
    'Any personal expenses such as tips to drivers, camera/video charges, laundry, telephone bills etc.',
    'Any cost arising due to natural calamities such as landslides or roadblocks',
    'Anything not specifically mentioned in the inclusions',
    'Cost arising due to any change in tourism policy between Bhutan and India',
    'Cost arising due to change or delay in flight timings',
    'Entry tickets to monuments or attractions are not included',
    'Return transfer from Siliguri Hotel to Airport is excluded (self-conveyance as per flight timings)'
  ],
  thingsToCarry: [
    'Original Passport (minimum 6 months validity) or Voter ID Card (original) for Bhutan permit formalities',
    'Birth Certificate / School ID / Passport for Kids (Ages 11 & 12 Years)',
    'Passport-size photographs (4–6 copies per traveler)',
    'Comfortable trekking shoes / sneakers with good grip for Tiger’s Nest hike',
    'Warm layered clothing, fleece jacket, and windcheater for cool mountain evenings & Dochu La Pass',
    'Modest attire covering shoulders and knees when visiting monasteries and Dzongs',
    'Sunglasses, high SPF sunscreen, lip balm, and personal medications',
    'Power bank, universal adapter, and sufficient INR cash (₹100/₹200/₹500 notes accepted in Bhutan)'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 2,
  perAdultPrice: 40840,
  perKidPrice: 40840,
  baseAmount: 245040,
  gstPercentage: 5,
  gstAmount: 12252,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 257292,
  childPricingNote: '₹40,840/- per person × 6 Guests (4 Adults + 2 Kids aged 11 & 12 Years) = ₹2,45,040/- (+ 5% GST applicable extra; No TCS). Super Deluxe Premium Package with River Rafting in Punakha, Hot Stone Bath in Paro, Toyota Hiace/Tata Winger (Bhutan Sector), 1 Innova (Indian Sector), Professional English-Speaking Guide & Bhutan SDF included.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const thailandDimpleRevisedManualItinerary: ManualItinerary = {
  id: 'thailand-dimple-revised',
  slug: 'thailand-dimple-revised',
  title: "7 Days Curated Thailand Getaway Specially Curated for Ms. Dimple",
  subtitle: 'Bangkok, Krabi & Phuket Tropical Holiday (Revised Itinerary)',
  duration: '6 Nights / 7 Days | 06 Dec – 12 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '06 Dec – 12 Dec 2026',
  route: 'New Delhi → Bangkok (2N) → Krabi (2N) → Phuket (2N) → New Delhi',
  routeSummary: '2N Bangkok | 2N Krabi | 2N Phuket',
  destination: 'Thailand',
  travelStyle: 'Curated Tropical Escape',
  tripType: 'Customised Private Holiday',
  leadName: 'Ms. Dimple',
  vehicleType: 'Private SUV (1-SUV) for Airport, Inter-City & Sightseeing Transfers',
  mealPlan: 'Self-Booked (Chao Phraya Indian Dinner Cruise, Krabi 4-Island Lunch & Phi Phi Island Lunch Included)',
  heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85',
  galleryImages: [
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80'
  ],
  accommodations: [
    { city: 'Bangkok', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Krabi', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Phuket', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '06 Dec',
      title: 'Day 1 | 06 Dec Welcome to Bangkok — Private 1-SUV Airport Transfer & Leisure',
      route: 'Bangkok Airport (BKK) → Bangkok Hotel',
      durationNote: 'Arrival & Private Transfer',
      intro: 'Sawasdee! Arrive in vibrant Bangkok at 14:10 on Air India from New Delhi. Meet our representative and board your dedicated private SUV (1-SUV) for a smooth transfer to your Bangkok hotel. Check-in, unpack, and enjoy your evening at leisure exploring nearby night markets or relaxing.',
      timeline: [
        '02:10 PM - Land at Bangkok Suvarnabhumi Airport (BKK) via Air India',
        'Warm meet-and-greet by our representative at the airport arrival hall',
        'Private SUV (1-SUV) transfer from Bangkok Airport to Bangkok hotel',
        'Check-in at your hotel, freshen up and relax',
        'Evening at leisure to explore local night markets, riverside cafés, or Thai massage centers',
        'Overnight stay in Bangkok [1N]'
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '07 Dec',
      title: 'Day 2 | 07 Dec Grand Palace, Emerald Buddha & Wat Arun Tour + Chao Phraya Dinner Cruise',
      route: 'Grand Palace & Temples → Gems Gallery → Chao Phraya River Pier',
      durationNote: 'Full Day Sightseeing & River Cruise',
      intro: 'Explore the crown jewels of Thai royal heritage in your dedicated 1-SUV, visiting the iconic Grand Palace, Wat Phra Kaew (Emerald Buddha), Wat Arun (Temple of Dawn), and Gems Gallery. In the evening, savor a lavish Indian buffet dinner cruise along the illuminated Chao Phraya River.',
      timeline: [
        'Breakfast at hotel',
        'Private SUV (1-SUV) pickup for Bangkok Grand Palace & Temples Tour',
        'Visit the majestic Grand Palace & Wat Phra Kaew (Temple of the Emerald Buddha) — entrance tickets included for 4 Adults',
        'Visit the iconic Wat Arun Ratchawararam (Temple of Dawn) along the Chao Phraya River — entrance tickets included for 4 Adults',
        'Visit Gems Gallery world-class handcrafted gemstone and jewelry center with dedicated transfer',
        'Return to hotel to relax and freshen up',
        'Evening SIC transfer to Chao Phraya River Pier',
        'Board the Chao Phraya Dinner Cruise with Indian Buffet Dinner, live band music, and illuminated views of the riverfront for 4 Adults',
        'SIC return transfer back to hotel',
        'Overnight stay in Bangkok [2N]'
      ],
      sections: [
        {
          title: 'Included Sightseeing & Attractions Today:',
          items: [
            'Grand Palace & Emerald Buddha Temple tickets included for 4 Adults',
            'Wat Arun Ratchawararam Temple tickets included for 4 Adults',
            'Private 1-SUV for Grand Palace, Temples & Gems Gallery tour',
            'Chao Phraya Dinner Cruise with Indian Buffet Dinner & SIC Transfers for 4 Adults'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Cruise Dinner'
    },
    {
      day: 3,
      date: '08 Dec',
      title: 'Day 3 | 08 Dec Fly to Krabi — Private 1-SUV Airport Transfers & Beachside Leisure',
      route: 'Bangkok Hotel → BKK Airport ✈ Krabi Airport (KBV) → Krabi Hotel',
      durationNote: 'Domestic Flight & Private Transfers',
      intro: 'Say goodbye to bustling Bangkok and fly south to the limestone cliff paradise of Krabi with seamless private 1-SUV airport transfers at both ends.',
      timeline: [
        'Early morning check-out from Bangkok hotel',
        'Private SUV (1-SUV) transfer from Bangkok hotel to Bangkok Airport (BKK)',
        '07:00 AM - 08:30 AM: Flight Vietjet Air to Krabi International Airport (KBV)',
        'Arrival at Krabi Airport & private SUV (1-SUV) transfer to your Krabi hotel',
        'Check-in at hotel and relax amidst lush tropical greenery',
        'Afternoon & evening at leisure to explore Ao Nang Beach, vibrant night street markets, and seaside cafés',
        'Overnight stay in Krabi [1N]'
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: '09 Dec',
      title: 'Day 4 | 09 Dec Krabi 4-Island Tour by Long Tail Boat with Lunch',
      route: 'Ao Nang Pier ⛵ Koh Poda, Chicken Island, Tup Island & Phra Nang Cave Beach',
      durationNote: 'Island Hopping Excursion (SIC Transfer - Tuk Tuk)',
      intro: 'Set sail on a traditional Long Tail Boat to Krabi’s iconic 4 islands, known for breathtaking sandbars, limestone formations, and turquoise snorkeling bays.',
      timeline: [
        'Breakfast at hotel',
        'Morning pickup by Tuk Tuk / SIC transfer from hotel to the boat pier',
        'Board traditional Long Tail Boat for Krabi 4 Island Tour (4 Adults)',
        'Visit Koh Poda with white powdery sands and clear blue sea',
        'Cruise past unique Chicken Island with photo stops and snorkeling',
        'Walk across the miraculous sandbar connecting Tup and Mor Islands during low tide',
        'Visit sacred Phra Nang Cave Beach with towering limestone cliffs and emerald waters',
        'Picnic lunch included on the island',
        'Afternoon boat ride back to mainland pier and Tuk Tuk transfer back to hotel',
        'Evening at leisure in Ao Nang',
        'Overnight stay in Krabi [2N]'
      ],
      sections: [
        {
          title: 'Krabi 4-Island Tour Details:',
          items: [
            'Long Tail Boat 4-Island Tour with life jackets & snorkeling masks (4 Adults)',
            'Boxed picnic lunch & drinking water included',
            'Roundtrip Tuk Tuk / SIC pier transfers included',
            'Note: National Park Fee (NPF) payable directly on spot if applicable'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 5,
      date: '10 Dec',
      title: 'Day 5 | 10 Dec Scenic Overland Drive to Phuket with Enroute Phuket City Tour',
      route: 'Krabi Hotel → Scenic Overland Route → Enroute Phuket City Tour → Phuket Hotel',
      durationNote: 'Inter-City Drive & City Sightseeing (1-SUV)',
      intro: 'Enjoy breakfast in Krabi before boarding your private SUV for a scenic overland journey across Phang Nga into Phuket, combined with an enroute city highlights tour.',
      timeline: [
        'Breakfast at hotel and check-out',
        'Private SUV (1-SUV) pickup from Krabi hotel',
        'Scenic overland road journey from Krabi to Phuket',
        'Cross the iconic Sarasin Bridge connecting the mainland to Phuket Island',
        'Enroute Phuket City Tour in your private 1-SUV — explore historic Old Phuket Town, Sino-Portuguese colonial shophouses, street murals, and scenic coastal viewpoints',
        'Arrive at your Phuket hotel and check-in',
        'Evening free to stroll along Patong Beach or experience nightlife at Bangla Road',
        'Overnight stay in Phuket [1N]'
      ],
      sections: [
        {
          title: 'Highlights Today:',
          items: [
            'Private SUV (1-SUV) for entire Krabi to Phuket overland transfer',
            'Enroute Phuket City Tour included in the private SUV'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '11 Dec',
      title: 'Day 6 | 11 Dec Phuket to Phi Phi Islands Tour by Speed Boat with Lunch',
      route: 'Phuket Boat Pier 🚤 Phi Phi Don, Maya Bay, Viking Cave & Coral Reefs',
      durationNote: 'Full Day Speedboat Excursion (SIC Transfer)',
      intro: 'Experience Thailand’s ultimate marine jewel — the world-famous Phi Phi Islands — on an exhilarating speedboat tour with snorkeling and lunch.',
      timeline: [
        'Early breakfast at hotel',
        'SIC transfer pickup from hotel to the Phuket boat pier',
        'Board high-speed Speed Boat for full day Phi Phi Island Tour (4 Adults)',
        'Cruise into world-famous Maya Bay (featured in the movie "The Beach")',
        'Sightseeing at Viking Cave, Pileh Lagoon, and Monkey Beach',
        'Snorkeling in crystal-clear emerald waters amongst colorful coral reefs and marine life',
        'Delicious buffet lunch included at a beachside restaurant on Phi Phi Don',
        'Relax on pristine white sand beaches and take stunning tropical photos',
        'Afternoon speedboat cruise back to Phuket pier',
        'SIC transfer back to your hotel',
        'Overnight stay in Phuket [2N]'
      ],
      sections: [
        {
          title: 'Phi Phi Tour Inclusions:',
          items: [
            'Speed Boat excursion to Phi Phi Islands with life jackets & snorkeling gear (4 Adults)',
            'Buffet lunch on the island included',
            'Roundtrip hotel-pier SIC transfers included',
            'Note: National Park Fee (NPF) payable directly on spot if applicable'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 7,
      date: '12 Dec',
      title: 'Day 7 | 12 Dec Phuket Leisure & Private 1-SUV Departure Transfer to Airport',
      route: 'Phuket Hotel → Phuket International Airport (HKT) → New Delhi (DEL)',
      durationNote: 'Leisure Day & Departure Transfer (1-SUV)',
      intro: 'Spend your final day in Phuket relaxing, shopping, and taking in the tropical vibes before your private 1-SUV evening airport transfer.',
      timeline: [
        'Breakfast at hotel and check-out (luggage stored securely at hotel reception)',
        'Full day at leisure for beachside relaxation, Thai massage, and shopping at Jungceylon or Central Phuket',
        '07:30 PM: Dedicated Private SUV (1-SUV) pickup from Phuket hotel',
        'Smooth private transfer to Phuket International Airport (HKT)',
        '10:40 PM: Board IndiGo flight back to New Delhi',
        '02:00 AM (+1 day, 13 Dec): Land at New Delhi (DEL) with unforgettable memories of your Thailand vacation!'
      ],
      stayLocation: 'Onward Flight to New Delhi — Tour Concludes',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Dimple a magical and unforgettable Thailand holiday with Wanderphilia! 🌴✈️'
    }
  ],
  inclusions: [
    'Hotels / Accommodations: Self-Booked',
    'Bangkok Airport to Bangkok Hotel Private Transfer (1-SUV)',
    'Grand Palace & Emerald Buddha Tour with 2 Temples & Gems Gallery in Bangkok (1-SUV, 4 Adults)',
    'Grand Palace & Wat Phra Kaew (Emerald Buddha) Temple Entrance Tickets included (4 Adults)',
    'Wat Arun Ratchawararam Temple Entrance Tickets included (4 Adults)',
    'Chao Phraya River Dinner Cruise with Indian Buffet & SIC Transfers included (4 Adults)',
    'Bangkok Hotel to Bangkok Airport Private Transfer (1-SUV)',
    'Krabi Airport to Krabi Hotel Private Transfer (1-SUV)',
    'Krabi 4 Island Tour by Long Tail Boat with Lunch & SIC Tuk-Tuk Transfers (4 Adults)',
    'Krabi Hotel to Phuket Hotel Private Transfer with Enroute Phuket City Tour (1-SUV)',
    'Phuket Phi Phi Islands Tour by Speed Boat with Lunch & SIC Transfers (4 Adults)',
    'Phuket Hotel to Phuket Airport Private Transfer (1-SUV)',
    'All driver allowances, fuel, tolls, and inter-city transport charges',
    'On-ground 24x7 Wanderphilia customer support throughout the trip'
  ],
  exclusions: [
    'Hotels / Resort Accommodations (Self-Booked)',
    'Flights (Self-Booked - Details shown for travel schedule reference)',
    'National Park Fees (NPF) for Krabi 4 Island Tour & Phi Phi Island Tour (payable directly on spot)',
    'Personal expenses, tips, porterage, telephone calls, laundry, room mini-bar',
    'Meals and drinks not mentioned under package inclusions',
    'Any early check-in or late check-out charges',
    'Travel insurance or anything not mentioned under package inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return date',
    'Printout of return flight tickets and hotel vouchers',
    'Lightweight cotton clothes and swimwear for beaches and islands',
    'Modest attire covering shoulders and knees for Bangkok Grand Palace & Temples',
    'Comfortable walking shoes & flip-flops for beach excursions',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Waterproof pouch for mobile phone and electronics during boat tours',
    'Universal travel adapter (Thailand plugs Type A, B, C & O)',
    'Forex card / Thai Baht currency for local shopping & personal expenses'
  ],
  flightQuotations: [
    {
      optionId: 'thailand-dimple-revised-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + Vietjet + IndiGo)',
      totalPrice: 0,
      paxDetails: '4 Adults (New Delhi - Bangkok - Krabi - Phuket - New Delhi)',
      isExcludedFromPackage: false,
      note: 'Flights as per traveler schedule: Air India (DEL-BKK 08:20-14:10), Vietjet Air (BKK-KBV 07:00-08:30), IndiGo (HKT-DEL 22:40-02:00+1).',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Bangkok (BKK)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Suvarnabhumi Airport (BKK)',
          fromCode: 'DEL',
          toCode: 'BKK',
          airline: 'Air India',
          flightNumber: 'Air India',
          journeyType: 'Onward International',
          departureDate: 'Sun, 06 Dec 2026',
          departureTime: '08:20',
          arrivalDate: 'Sun, 06 Dec 2026',
          arrivalTime: '14:10',
          duration: '4 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 20 KG'
        },
        {
          fromCity: 'Bangkok (BKK)',
          toCity: 'Krabi (KBV)',
          fromAirport: 'Suvarnabhumi Airport (BKK)',
          toAirport: 'Krabi International Airport (KBV)',
          fromCode: 'BKK',
          toCode: 'KBV',
          airline: 'Vietjet Air (Aero V.I.P. Ltd)',
          flightNumber: 'Vietjet Air',
          journeyType: 'Domestic Transfer',
          departureDate: 'Tue, 08 Dec 2026',
          departureTime: '07:00',
          arrivalDate: 'Tue, 08 Dec 2026',
          arrivalTime: '08:30',
          duration: '1 h 30 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Standard Baggage'
        },
        {
          fromCity: 'Phuket (HKT)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Phuket International Airport (HKT)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'HKT',
          toCode: 'DEL',
          airline: 'IndiGo',
          flightNumber: 'IndiGo',
          journeyType: 'Return International',
          departureDate: 'Sat, 12 Dec 2026',
          departureTime: '22:40',
          arrivalDate: 'Sun, 13 Dec 2026',
          arrivalTime: '02:00',
          duration: '4 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 20450,
  baseAmount: 81800,
  gstPercentage: 5,
  gstAmount: 4090,
  tcsPercentage: 2,
  tcsAmount: 1636,
  finalQuotationAmount: 87526,
  childPricingNote: '₹20,450/- per adult for 4 Adults (Total Package: ₹81,800/-; 5% GST & 2% TCS applicable extra). Includes Private 1-SUV Transfers, Grand Palace & Wat Arun Tickets, Chao Phraya Dinner Cruise, Krabi 4-Island Tour & Phi Phi Island Speedboat Tour. Note: Accommodations & Flights are Self-Booked.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const thailandDimpleRevised2ManualItinerary: ManualItinerary = {
  id: 'thailand-dimple-revised-2',
  slug: 'thailand-dimple-revised-2',
  title: "7 Days Curated Thailand Getaway Specially Curated for Ms. Dimple",
  subtitle: 'Bangkok, Krabi & Phuket Tropical Holiday',
  duration: '6 Nights / 7 Days | 06 Dec – 12 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '06 Dec – 12 Dec 2026',
  route: 'New Delhi → Bangkok (2N) → Krabi (2N) → Phuket (2N) → New Delhi',
  routeSummary: '2N Bangkok | 2N Krabi | 2N Phuket',
  destination: 'Thailand',
  travelStyle: 'Curated Tropical Escape',
  tripType: 'Customised Private Holiday',
  leadName: 'Ms. Dimple',
  vehicleType: 'Private 1-SUV for Airport & Overland Transfers + 2 Private Sedans Bangkok Airport Arrival',
  mealPlan: 'Self-Booked (Chao Phraya Indian Dinner Cruise, Krabi 4-Island Lunch & Phi Phi Island Lunch Included)',
  heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85',
  galleryImages: [
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80'
  ],
  accommodations: [
    { city: 'Bangkok', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Krabi', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Phuket', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Sun, 06 Dec',
      title: 'Day 1 | Welcome to Bangkok — Private Transfer (2 Sedans) & Leisure',
      route: 'Bangkok Suvarnabhumi Airport (BKK) → Bangkok Hotel',
      durationNote: 'Arrival & Private Transfer (1-Sedan + 1-Sedan)',
      intro: 'Sawasdee! Arrive in vibrant Bangkok at 14:10 on Air India from New Delhi. Meet our representative at the airport arrival hall and board your two private sedans (1-Sedan + 1-Sedan) for a smooth and comfortable transfer to your Bangkok hotel. Check-in, unpack, and enjoy your evening at leisure exploring nearby night markets, riverside cafés, or relaxing with authentic Thai massage.',
      timeline: [
        '02:10 PM - Land at Bangkok Suvarnabhumi Airport (BKK) via Air India Flight from New Delhi',
        'Warm meet-and-greet by our representative at the airport arrival hall',
        'Private transfer from Bangkok Airport to Bangkok hotel in 2 private sedans (1-Sedan + 1-Sedan)',
        'Check-in at your hotel, freshen up and relax',
        'Evening at leisure to explore local night markets, vibrant street food, or riverside walkways',
        'Overnight stay in Bangkok [1N]'
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Mon, 07 Dec',
      title: 'Day 2 | Bangkok City Highlights Tour (Golden Buddha & Mini Reclining Buddha) + Chao Phraya Dinner Cruise',
      route: 'Wat Traimit (Golden Buddha) → Wat Pho / Mini Reclining Buddha → Gems Gallery → Chao Phraya River Pier',
      durationNote: 'City Tour with Guide & Evening Indian Dinner Cruise (SIC Transfers)',
      intro: 'Embark on a captivating Bangkok city tour with a professional English-speaking guide. Visit the world-renowned Wat Traimit housing the 5.5-ton solid gold Golden Buddha, the revered Mini Reclining Buddha temple, and the world-class Gems Gallery. In the evening, board the romantic Chao Phraya Dinner Cruise featuring a delicious Indian buffet dinner, live band entertainment, and panoramic night views of Bangkok\'s illuminated riverside landmarks.',
      timeline: [
        'Morning: Breakfast at your hotel',
        'Guided Bangkok City Tour pickup with professional guide (SIC Transfer for 4 Adults)',
        'Visit Wat Traimit – admire the world-famous Golden Buddha, the world\'s largest solid-gold statue',
        'Visit Mini Reclining Buddha temple – witness the intricate craftsmanship and spiritual heritage',
        'Visit Gems Gallery – Asia\'s largest international gemstone and jewelry center with guided jewelry presentation',
        'Return to hotel to freshen up and relax',
        'Evening: SIC transfer to Chao Phraya River Pier',
        'Board the Chao Phraya River Dinner Cruise – indulge in an exquisite Indian buffet dinner, live band music, and illuminated views of Bangkok\'s historic riverside temples and bridges',
        'SIC return transfer back to hotel',
        'Overnight stay in Bangkok [2N]'
      ],
      sections: [
        {
          title: 'Included Sightseeing & Attractions Today:',
          items: [
            'Bangkok City Tour: Golden Buddha + Mini Reclining Buddha + Gems Gallery with Guide (SIC Transfer for 4 Adults)',
            'Gems Gallery visit with transfer',
            'Chao Phraya River Dinner Cruise with Indian Buffet Dinner & roundtrip SIC transfers for 4 Adults'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Cruise Dinner'
    },
    {
      day: 3,
      date: 'Tue, 08 Dec',
      title: 'Day 3 | Fly to Krabi — Private 1-SUV Airport Transfers & Beachside Relaxation',
      route: 'Bangkok Hotel → BKK Airport ✈ Krabi Airport (KBV) → Krabi Hotel',
      durationNote: 'Domestic Flight & Private 1-SUV Transfers',
      intro: 'Check out from Bangkok and transfer in your private SUV (1-SUV) to Bangkok Airport for your morning flight to Krabi. On arrival at Krabi International Airport, your private SUV awaits to whisk you to your tropical resort. Spend the afternoon and evening at leisure on Ao Nang Beach.',
      timeline: [
        'Early morning check-out from Bangkok hotel',
        'Private SUV (1-SUV) transfer from Bangkok hotel to Bangkok Airport (BKK)',
        '07:00 AM - 08:30 AM: Flight Vietjet Air to Krabi International Airport (KBV)',
        'Arrival at Krabi Airport & private SUV (1-SUV) transfer to your Krabi hotel',
        'Check-in at your hotel and relax amidst lush limestone cliffs and sea breeze',
        'Afternoon & evening at leisure to explore Ao Nang Beach, local night markets, and seaside cafés',
        'Overnight stay in Krabi [1N]'
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Wed, 09 Dec',
      title: 'Day 4 | Krabi 4-Island Tour by Long Tail Boat with Lunch',
      route: 'Ao Nang Pier ⛵ Koh Poda, Chicken Island, Tup Island & Phra Nang Cave Beach',
      durationNote: 'Island Hopping Excursion (SIC Transfer - Tuk Tuk)',
      intro: 'Embark on Krabi\'s signature island hopping adventure by traditional Long Tail Boat! Cruise across turquoise Andaman waters to Koh Poda, Chicken Island, the famous sandbar at Tup Island, and dramatic Phra Nang Cave Beach. Enjoy snorkeling among coral reefs and a delicious island lunch.',
      timeline: [
        'Breakfast at hotel',
        'Morning pickup by Tuk Tuk / SIC transfer from hotel to the boat pier',
        'Board traditional Long Tail Boat for Krabi 4 Island Tour (4 Adults)',
        'Visit Koh Poda with powdery white sands and crystal-clear waters',
        'Cruise past Chicken Island for photo opportunities and vibrant reef snorkeling',
        'Walk across the miraculous sandbar connecting Tup and Mor Islands during low tide',
        'Visit sacred Phra Nang Cave Beach surrounded by limestone karsts and emerald lagoons',
        'Picnic lunch included on the island',
        'Afternoon boat ride back to pier and Tuk Tuk transfer back to hotel',
        'Evening at leisure in Ao Nang',
        'Overnight stay in Krabi [2N]'
      ],
      sections: [
        {
          title: 'Krabi 4-Island Tour Details:',
          items: [
            'Long Tail Boat 4-Island Tour with life jackets & snorkeling masks (4 Adults)',
            'Boxed picnic lunch & drinking water included',
            'Roundtrip Tuk Tuk / SIC pier transfers included',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 5,
      date: 'Thu, 10 Dec',
      title: 'Day 5 | Scenic Overland Drive to Phuket with Enroute Phuket City Tour',
      route: 'Krabi Hotel → Scenic Overland Route across Sarasin Bridge → Enroute Phuket City Tour → Phuket Hotel',
      durationNote: 'Inter-City Drive & City Sightseeing in Private 1-SUV',
      intro: 'After breakfast, board your private 1-SUV for a picturesque overland drive from Krabi to Phuket Island via Phang Nga. Along the way, enjoy an enroute Phuket City Tour discovering historic Sino-Portuguese architecture in Old Phuket Town, street murals, and scenic coastal viewpoints before checking into your Phuket hotel.',
      timeline: [
        'Breakfast at hotel and check-out',
        'Private SUV (1-SUV) pickup from Krabi hotel',
        'Scenic overland journey from Krabi through Phang Nga province',
        'Cross the iconic Sarasin Bridge connecting the mainland to Phuket Island',
        'Enroute Phuket City Tour in your private 1-SUV — explore historic Old Phuket Town, colonial Sino-Portuguese shophouses, street art murals, and scenic island viewpoints',
        'Arrive at your Phuket hotel and check-in',
        'Evening free to stroll along Patong Beach or experience vibrant night markets',
        'Overnight stay in Phuket [1N]'
      ],
      sections: [
        {
          title: 'Highlights Today:',
          items: [
            'Private SUV (1-SUV) for entire Krabi to Phuket overland transfer',
            'Enroute Phuket City Tour included in the private SUV'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Fri, 11 Dec',
      title: 'Day 6 | Phuket to Phi Phi Islands Excursion by Speed Boat with Lunch',
      route: 'Phuket Boat Pier 🚤 Maya Bay, Viking Cave, Pileh Lagoon, Monkey Beach & Phi Phi Don',
      durationNote: 'Full Day Speedboat Excursion (SIC Transfer)',
      intro: 'Discover the world-famous Phi Phi Islands on an exhilarating high-speed speedboat tour! Cruise into world-famous Maya Bay, swim in the turquoise waters of Pileh Lagoon, see Viking Cave and Monkey Beach, and snorkel with exotic marine life before enjoying a buffet lunch on Phi Phi Don.',
      timeline: [
        'Early breakfast at hotel',
        'SIC transfer pickup from hotel to the Phuket boat pier',
        'Board high-speed Speed Boat for full day Phi Phi Island Tour (4 Adults)',
        'Cruise into world-famous Maya Bay (featured in the movie "The Beach")',
        'Sightseeing at Viking Cave, emerald Pileh Lagoon, and Monkey Beach',
        'Snorkeling in crystal-clear waters amongst colorful coral reefs and exotic fish',
        'Delicious buffet lunch included at a beachside restaurant on Phi Phi Don',
        'Relax on white powdery sands and capture unforgettable tropical photos',
        'Afternoon speedboat cruise back to Phuket pier',
        'SIC transfer back to your hotel',
        'Overnight stay in Phuket [2N]'
      ],
      sections: [
        {
          title: 'Phi Phi Tour Inclusions:',
          items: [
            'Speed Boat excursion to Phi Phi Islands with life jackets & snorkeling gear (4 Adults)',
            'Buffet lunch on the island included',
            'Roundtrip hotel-pier SIC transfers included',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 7,
      date: 'Sat, 12 Dec',
      title: 'Day 7 | Leisure Day in Phuket & Private 1-SUV Departure Airport Transfer',
      route: 'Phuket Hotel → Phuket International Airport (HKT) → New Delhi (DEL)',
      durationNote: 'Leisure Day & Departure Transfer in Private 1-SUV',
      intro: 'Enjoy your final day at leisure in Phuket for beachside relaxation, last-minute shopping at Jungceylon or Central Phuket, and indulging in Thai street food before your private 1-SUV evening transfer to Phuket International Airport for your flight home to New Delhi.',
      timeline: [
        'Breakfast at hotel and check-out (luggage stored safely at hotel reception)',
        'Full day at leisure for beach activities, Thai massage, and souvenir shopping',
        '07:30 PM: Private SUV (1-SUV) pickup from Phuket hotel',
        'Smooth private transfer to Phuket International Airport (HKT)',
        '10:40 PM: Board IndiGo flight back to New Delhi',
        '02:00 AM (+1 day, 13 Dec): Land safely at New Delhi (DEL) with wonderful, lifelong memories of your Thailand vacation!'
      ],
      stayLocation: 'Onward Flight to New Delhi — Tour Concludes',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Dimple a magical and unforgettable Thailand holiday with Wanderphilia! 🌴✈️'
    }
  ],
  inclusions: [
    'Hotels / Accommodations: Self-Booked',
    'Bangkok Airport to Bangkok Hotel Private Transfer (1-Sedan + 1-Sedan)',
    'Bangkok City Tour: Golden Buddha + Mini Reclining Buddha + Gems Gallery with Guide (SIC Transfer, 4 Adults)',
    'Chao Phraya River Dinner Cruise with Indian Buffet & SIC Transfers (4 Adults)',
    'Bangkok Hotel to Bangkok Airport Private Transfer (1-SUV)',
    'Krabi Airport to Krabi Hotel Private Transfer (1-SUV)',
    'Krabi 4 Island Tour by Long Tail Boat with Lunch & SIC Tuk-Tuk Transfers (4 Adults)',
    'Krabi Hotel to Phuket Hotel Private Transfer with Enroute Phuket City Tour (1-SUV)',
    'Phuket Phi Phi Islands Tour by Speed Boat with Lunch & SIC Transfers (4 Adults)',
    'Phuket Hotel to Phuket Airport Private Transfer (1-SUV)',
    'All driver allowances, fuel, tolls, and inter-city transport charges',
    'On-ground 24x7 Wanderphilia customer support throughout the trip'
  ],
  exclusions: [
    'Hotels / Resort Accommodations (Self-Booked)',
    'Flights (Self-Booked - Details shown for travel schedule reference)',
    'National Park Fees (NPF) for Krabi 4 Island Tour & Phi Phi Island Tour (payable directly on spot)',
    'Personal expenses, tips, porterage, telephone calls, laundry, room mini-bar',
    'Meals and drinks not mentioned under package inclusions',
    'Any early check-in or late check-out charges',
    'Travel insurance or anything not mentioned under package inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return date',
    'Printout of return flight tickets and hotel vouchers',
    'Lightweight cotton clothes and swimwear for beaches and islands',
    'Modest attire covering shoulders and knees for Bangkok Temples',
    'Comfortable walking shoes & flip-flops for beach excursions',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Waterproof pouch for mobile phone and electronics during boat tours',
    'Universal travel adapter (Thailand plugs Type A, B, C & O)',
    'Forex card / Thai Baht currency for local shopping & personal expenses'
  ],
  flightQuotations: [
    {
      optionId: 'thailand-dimple-revised-2-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + Vietjet + IndiGo)',
      totalPrice: 0,
      paxDetails: '4 Adults (New Delhi - Bangkok - Krabi - Phuket - New Delhi)',
      isExcludedFromPackage: false,
      note: 'Flights as per traveler schedule: Air India (DEL-BKK 08:20-14:10), Vietjet Air (BKK-KBV 07:00-08:30), IndiGo (HKT-DEL 22:40-02:00+1).',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Bangkok (BKK)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Suvarnabhumi Airport (BKK)',
          fromCode: 'DEL',
          toCode: 'BKK',
          airline: 'Air India',
          flightNumber: 'Air India',
          journeyType: 'Onward International',
          departureDate: 'Sun, 06 Dec',
          departureTime: '08:20',
          arrivalDate: 'Sun, 06 Dec',
          arrivalTime: '14:10',
          duration: '4 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 20 KG'
        },
        {
          fromCity: 'Bangkok (BKK)',
          toCity: 'Krabi (KBV)',
          fromAirport: 'Suvarnabhumi Airport (BKK)',
          toAirport: 'Krabi International Airport (KBV)',
          fromCode: 'BKK',
          toCode: 'KBV',
          airline: 'Vietjet Air (Aero V.I.P. Ltd)',
          flightNumber: 'Vietjet Air',
          journeyType: 'Domestic Transfer',
          departureDate: 'Tue, 08 Dec',
          departureTime: '07:00',
          arrivalDate: 'Tue, 08 Dec',
          arrivalTime: '08:30',
          duration: '1 h 30 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Standard Baggage'
        },
        {
          fromCity: 'Phuket (HKT)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Phuket International Airport (HKT)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'HKT',
          toCode: 'DEL',
          airline: 'IndiGo',
          flightNumber: 'IndiGo',
          journeyType: 'Return International',
          departureDate: 'Sat, 12 Dec',
          departureTime: '22:40',
          arrivalDate: 'Sun, 13 Dec',
          arrivalTime: '02:00',
          duration: '4 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 19659,
  baseAmount: 78636,
  gstPercentage: 5,
  gstAmount: 3932,
  tcsPercentage: 2,
  tcsAmount: 1573,
  finalQuotationAmount: 84141,
  childPricingNote: '₹19,659/- per adult for 4 Adults (Total Package: ₹78,636/-; 5% GST & 2% TCS applicable extra). Includes 2 Sedans arrival transfer, Bangkok City Tour (Golden Buddha & Mini Reclining Buddha) with Gems Gallery & Guide, Chao Phraya Indian Dinner Cruise, 1-SUV Bangkok & Krabi airport transfers, Krabi 4-Island Tour by Long Tail Boat with Lunch, 1-SUV Krabi to Phuket transfer with enroute City Tour, Phi Phi Island Speedboat Tour with Lunch & 1-SUV Phuket departure transfer. Note: Accommodations & Flights are Self-Booked.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const thailandDimpleRevised3ManualItinerary: ManualItinerary = {
  id: 'thailand-dimple-revised-3',
  slug: 'thailand-dimple-revised-3',
  title: "7 Days Curated Thailand Getaway Specially Curated for Ms. Dimple",
  subtitle: 'Bangkok, Krabi & Phuket with Grand Palace & Yona Beach Club (Revised 3)',
  duration: '6 Nights / 7 Days | 06 Dec – 12 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '06 Dec – 12 Dec 2026',
  route: 'New Delhi → Bangkok (2N) → Krabi (2N) → Phuket (2N) → New Delhi',
  routeSummary: '2N Bangkok | 2N Krabi | 2N Phuket',
  destination: 'Thailand',
  travelStyle: 'Curated Tropical Escape with Beach Club',
  tripType: 'Customised Private Holiday',
  leadName: 'Ms. Dimple',
  vehicleType: 'Private 1-SUV for Airport, Sightseeing & Inter-City Transfers + 2 Private Sedans Bangkok Airport Arrival',
  hideMealPlan: true,
  mealPlan: 'Self-Booked (Chao Phraya Indian Dinner Cruise, Krabi 4-Island Lunch & Phi Phi Island Lunch Included)',
  heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85',
  galleryImages: [
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80'
  ],
  accommodations: [
    { city: 'Bangkok', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Krabi', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Phuket', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Sun, 06 Dec',
      title: 'Day 1 | Welcome to Bangkok — Private Transfer (2 Sedans) & Leisure',
      route: 'Bangkok Suvarnabhumi Airport (BKK) → Bangkok Hotel',
      durationNote: 'Arrival & Private Transfer (1-Sedan + 1-Sedan)',
      intro: 'Sawasdee! Arrive in vibrant Bangkok at 14:10 on Air India from New Delhi. Meet our representative at the airport arrival hall and board your two private sedans (1-Sedan + 1-Sedan) for a smooth and comfortable transfer to your Bangkok hotel. Check-in, unpack, and enjoy your evening at leisure exploring nearby night markets, riverside cafés, or relaxing with authentic Thai massage.',
      timeline: [
        '02:10 PM - Land at Bangkok Suvarnabhumi Airport (BKK) via Air India Flight from New Delhi',
        'Warm meet-and-greet by our representative at the airport arrival hall',
        'Private transfer from Bangkok Airport to Bangkok hotel in 2 private sedans (1-Sedan + 1-Sedan)',
        'Check-in at your hotel, freshen up and relax',
        'Evening at leisure to explore local night markets, vibrant street food, or riverside walkways',
        'Overnight stay in Bangkok [1N]'
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Mon, 07 Dec',
      title: 'Day 2 | Grand Palace & Emerald Buddha + Wat Arun & Wat Pho Tour (1-SUV) + Chao Phraya Dinner Cruise',
      route: 'Bangkok Hotel → Grand Palace (Emerald Buddha) → Wat Pho (Reclining Buddha) → Wat Arun → Gems Gallery → Chao Phraya River Pier',
      durationNote: '10:00 AM Private 1-SUV City & Temple Tour + 05:00 PM SIC Indian Dinner Cruise',
      intro: 'A culturally immersive day in Bangkok! At 10:00 AM, board your private 1-SUV to explore Thailand\'s most sacred royal and religious sanctuaries with all entrance tickets included: the magnificent Grand Palace and Temple of the Emerald Buddha, the revered Wat Pho with its giant Reclining Buddha, the stunning riverside Wat Arun (Temple of Dawn), and the world-class Gems Gallery. In the evening at 05:00 PM, transfer to board the romantic Chao Phraya Dinner Cruise featuring a delicious Indian buffet, live music, and illuminated river views.',
      timeline: [
        'Morning: Breakfast at your hotel',
        '10:00 AM: Private 1-SUV pickup from hotel lobby for comprehensive Royal & Temple Tour',
        'Visit The Grand Palace & Wat Phra Kaew (Emerald Buddha) — marvel at Thailand\'s most iconic royal sanctuary with intricate gold leaf carvings and sacred Buddha (Tickets Included for 4 Adults)',
        'Visit Wat Pho (Temple of the Reclining Buddha) — see the majestic 46-meter-long gold-plated reclining Buddha and birth home of traditional Thai massage (Tickets Included for 4 Adults)',
        'Visit Wat Arun Ratchawararam (Temple of Dawn) — admire the iconic towering riverside prang adorned with colorful porcelain and seashells (Tickets Included for 4 Adults)',
        'Visit Gems Gallery — Asia\'s largest certified gemstone and jewelry center with guided demonstration',
        'Return to hotel to relax and freshen up',
        '05:00 PM: SIC pickup from hotel lobby to Chao Phraya River Pier',
        'Board the Chao Phraya River Dinner Cruise — savor a sumptuous Indian buffet dinner, enjoy live band performances, and admire night-lit views of Bangkok\'s historic riverside landmarks',
        'SIC return transfer back to hotel',
        'Overnight stay in Bangkok [2N]'
      ],
      sections: [
        {
          title: 'Included Sightseeing & Attractions Today:',
          items: [
            'Private 1-SUV for Grand Palace Tour + 2 Temples + Gems Gallery (10:00 AM Pick up)',
            'Grand Palace & Emerald Buddha admission tickets included (4 Adults)',
            'Wat Arun Ratchawararam (Temple of Dawn) admission tickets included (4 Adults)',
            'Wat Pho (Reclining Buddha) admission tickets included (4 Adults)',
            'Gems Gallery visit included',
            'Chao Phraya River Dinner Cruise with Indian Dinner & roundtrip SIC transfers included (5:00 PM Pick up, 4 Adults)'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Cruise Dinner'
    },
    {
      day: 3,
      date: 'Tue, 08 Dec',
      title: 'Day 3 | Fly to Krabi — Private 1-SUV Airport Transfers & Beachside Relaxation',
      route: 'Bangkok Hotel → BKK Airport ✈ Krabi Airport (KBV) → Krabi Hotel',
      durationNote: 'Domestic Flight & Private 1-SUV Transfers',
      intro: 'Check out from Bangkok and transfer in your private 1-SUV to Bangkok Airport for your morning flight to Krabi. On arrival at Krabi International Airport, your private 1-SUV awaits to whisk you to your tropical beach resort. Spend the afternoon and evening at leisure on Ao Nang Beach.',
      timeline: [
        'Early morning check-out from Bangkok hotel',
        'Private 1-SUV transfer from Bangkok hotel to Bangkok Airport (BKK)',
        '07:00 AM - 08:30 AM: Flight Vietjet Air to Krabi International Airport (KBV) [Self-Booked]',
        'Arrival at Krabi Airport & private 1-SUV transfer to your Krabi hotel',
        'Check-in at your hotel and relax amidst lush limestone cliffs and sea breeze',
        'Afternoon & evening at leisure to explore Ao Nang Beach, local night markets, and seaside cafés',
        'Overnight stay in Krabi [1N]'
      ],
      sections: [
        {
          title: 'Transfers Included Today:',
          items: [
            'Private 1-SUV transfer: Bangkok Hotel to Bangkok Airport',
            'Private 1-SUV transfer: Krabi Airport to Krabi Hotel'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Wed, 09 Dec',
      title: 'Day 4 | Krabi 4-Island Tour by Long Tail Boat with Lunch',
      route: 'Ao Nang Pier ⛵ Koh Poda, Chicken Island, Tup Island & Phra Nang Cave Beach',
      durationNote: '08:00 AM Island Hopping Excursion (SIC Transfer - Tuk Tuk)',
      intro: 'Embark on Krabi\'s signature island hopping adventure by traditional Long Tail Boat! Cruise across turquoise Andaman waters to Koh Poda, Chicken Island, the famous sandbar at Tup Island, and dramatic Phra Nang Cave Beach. Enjoy snorkeling among coral reefs and a delicious island lunch.',
      timeline: [
        'Breakfast at hotel',
        '08:00 AM: Tuk Tuk / SIC transfer pickup from hotel to the boat pier',
        'Board traditional Long Tail Boat for Krabi 4 Island Tour (4 Adults)',
        'Visit Koh Poda with powdery white sands and crystal-clear waters',
        'Cruise past Chicken Island for photo opportunities and vibrant reef snorkeling',
        'Walk across the miraculous sandbar connecting Tup and Mor Islands during low tide',
        'Visit sacred Phra Nang Cave Beach surrounded by limestone karsts and emerald lagoons',
        'Boxed picnic lunch included on the island',
        'Afternoon boat ride back to pier and Tuk Tuk transfer back to hotel',
        'Evening at leisure in Ao Nang',
        'Overnight stay in Krabi [2N]'
      ],
      sections: [
        {
          title: 'Krabi 4-Island Tour Details:',
          items: [
            'Long Tail Boat 4-Island Tour with life jackets & snorkeling masks (4 Adults)',
            'Boxed picnic lunch & drinking water included',
            'Roundtrip Tuk Tuk / SIC pier transfers included (08:00 AM Pick up)',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 5,
      date: 'Thu, 10 Dec',
      title: 'Day 5 | Scenic Drive to Phuket with Enroute City Tour + Yona Beach Club Afternoon Pass',
      route: 'Krabi Hotel → Scenic Drive across Sarasin Bridge → Enroute Phuket City Tour → Phuket Hotel → Yona Beach Club (Patong Area)',
      durationNote: '08:00 AM Overland Transfer (1-SUV) & 03:30 PM Yona Beach Club Transfer (1-SUV)',
      intro: 'After breakfast, depart Krabi in your private 1-SUV for a picturesque overland journey to Phuket Island. Along the way, enjoy an enroute Phuket City Tour discovering historic Sino-Portuguese heritage in Old Phuket Town and coastal viewpoints before checking into your Phuket hotel. In the afternoon at 03:30 PM, transfer by private 1-SUV to the world-famous Yona Beach Club — the ultimate multi-level floating beach club offering infinity pools, vibrant music, and panoramic Andaman sunset views!',
      timeline: [
        'Breakfast at hotel and check-out',
        '08:00 AM: Private 1-SUV pickup from Krabi hotel',
        'Scenic overland journey from Krabi through Phang Nga province and across iconic Sarasin Bridge',
        'Enroute Phuket City Tour in private 1-SUV — explore historic Old Phuket Town, vibrant Sino-Portuguese architecture, street murals, and island viewpoints',
        'Arrive at your Phuket hotel and check-in',
        '03:30 PM: Private 1-SUV pickup from hotel to Yona Beach Club pier (Patong Area)',
        'Board shuttle boat to Yona Beach Club — Thailand\'s premier luxury floating oasis',
        'Enjoy Yona Beach Club Afternoon Pass (2 Male Passes + 2 Lady Passes included for 4 Adults)',
        'Soak in the 22-meter infinity pool, 360-degree ocean views, curated DJ lounge music, and sunset atmosphere',
        'Evening: Boat & private transfer back to hotel',
        'Overnight stay in Phuket [1N]'
      ],
      sections: [
        {
          title: 'Highlights Included Today:',
          items: [
            'Private 1-SUV for Krabi to Phuket overland transfer with Enroute Phuket City Tour (08:00 AM Pick up)',
            'Private 1-SUV transfer from Phuket Hotel to Yona Beach Club pier (Patong Area, 03:30 PM Pick up)',
            'Yona Beach Club Afternoon Pass (MALE): 2 Adults included',
            'Yona Beach Club Afternoon Pass (LADY): 2 Adults included',
            'Access to multi-level floating beach club, pools, and sunset entertainment'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Fri, 11 Dec',
      title: 'Day 6 | Phuket — Excursion to Phi Phi Island & Monkey Beach with Lunch on Phi Phi Don',
      route: 'Phuket Boat Pier 🚤 Excursion to Phi Phi Island, Monkey Beach & Phi Phi Don',
      durationNote: '08:00 AM Full Day Speedboat Excursion (SIC Transfer)',
      intro: 'Experience an exciting excursion to the famous Phi Phi Islands aboard a speed boat! Head out across the turquoise Andaman waters to explore Monkey Beach, admire scenic island vistas, and enjoy a delicious buffet lunch on Phi Phi Don.',
      timeline: [
        'Early breakfast at hotel',
        '08:00 AM: SIC transfer pickup from hotel to the Phuket boat pier',
        'Board Speed Boat for excursion to Phi Phi Island (4 Adults)',
        'Visit and explore Monkey Beach with opportunities for sightseeing and photography',
        'Delicious buffet lunch included at a beachside restaurant on Phi Phi Don',
        'Free time to relax, take photos, and explore Phi Phi Don island at leisure',
        'Afternoon speed boat cruise back to Phuket pier',
        'SIC transfer back to your hotel',
        'Overnight stay in Phuket [2N]'
      ],
      sections: [
        {
          title: 'Phi Phi Tour Inclusions:',
          items: [
            'Speed Boat excursion to Phi Phi Island & Monkey Beach (4 Adults)',
            'Buffet lunch on Phi Phi Don included',
            'Roundtrip hotel-pier SIC transfers included (08:00 AM Pick up)',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 7,
      date: 'Sat, 12 Dec',
      title: 'Day 7 | Leisure Day in Phuket & Private 1-SUV Departure Airport Transfer',
      route: 'Phuket Hotel → Phuket International Airport (HKT) → New Delhi (DEL)',
      durationNote: 'Leisure Day & Departure Transfer in Private 1-SUV',
      intro: 'Enjoy your final day at leisure in Phuket for beachside relaxation, last-minute shopping at Jungceylon or Central Phuket, and indulging in Thai street food before your private 1-SUV evening transfer to Phuket International Airport for your flight home to New Delhi.',
      timeline: [
        'Breakfast at hotel and check-out (luggage stored safely at hotel reception)',
        'Full day at leisure for beach activities, Thai massage, and souvenir shopping',
        '07:30 PM: Private 1-SUV pickup from Phuket hotel',
        'Smooth private transfer to Phuket International Airport (HKT)',
        '10:40 PM: Board IndiGo flight back to New Delhi',
        '02:00 AM (+1 day, 13 Dec): Land safely at New Delhi (DEL) with wonderful, lifelong memories of your Thailand vacation!'
      ],
      sections: [
        {
          title: 'Transfer Included Today:',
          items: [
            'Private 1-SUV transfer: Phuket Hotel to Phuket Airport (07:30 PM Pick up)'
          ]
        }
      ],
      stayLocation: 'Onward Flight to New Delhi — Tour Concludes',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Dimple a magical and unforgettable Thailand holiday with Wanderphilia! 🌴✈️'
    }
  ],
  inclusions: [
    'Hotels / Accommodations: Self-Booked',
    'Bangkok Airport to Bangkok Hotel Private Transfer (1-Sedan + 1-Sedan)',
    'Bangkok Grand Palace & Emerald Buddha + Wat Arun + Wat Pho (Reclining Buddha) Tour + Gems Gallery in Private 1-SUV (10:00 AM Pick up)',
    'All Temple & Palace Admission Tickets: Grand Palace (Emerald Buddha), Wat Arun & Wat Pho for 4 Adults',
    'Chao Phraya River Dinner Cruise with Indian Buffet & Roundtrip SIC Transfers (5:00 PM Pick up, 4 Adults)',
    'Bangkok Hotel to Bangkok Airport Private Transfer (1-SUV)',
    'Krabi Airport to Krabi Hotel Private Transfer (1-SUV)',
    'Krabi 4 Island Tour by Long Tail Boat with Lunch & SIC Tuk-Tuk Transfers (8:00 AM Pick up, 4 Adults)',
    'Krabi Hotel to Phuket Hotel Private Transfer with Enroute Phuket City Tour (8:00 AM Pick up, 1-SUV)',
    'Phuket Hotel to Yona Beach Club Private Transfer (3:30 PM Pick up, 1-SUV, Patong Area)',
    'Yona Beach Club Afternoon Admission Passes (2 Male Passes + 2 Lady Passes for 4 Adults)',
    'Phuket Phi Phi Islands Tour by Speed Boat with Lunch & Roundtrip SIC Transfers (8:00 AM Pick up, 4 Adults)',
    'Phuket Hotel to Phuket Airport Private Transfer (1-SUV)',
    'All driver allowances, fuel, tolls, and inter-city vehicle charges',
    'On-ground 24x7 Wanderphilia customer support throughout the trip'
  ],
  exclusions: [
    'Hotels / Resort Accommodations (Self-Booked)',
    'Flights (Self-Booked - Details shown for travel schedule reference)',
    'National Park Fees (NPF) for Krabi 4 Island Tour & Phi Phi Island Tour (payable directly on spot)',
    'Food, beverage credits or cabana minimum spend at Yona Beach Club beyond admission passes',
    'Personal expenses, tips, porterage, telephone calls, laundry, room mini-bar',
    'Meals and drinks not mentioned under package inclusions',
    'Any early check-in or late check-out charges',
    'Travel insurance or anything not mentioned under package inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return date',
    'Printout of return flight tickets and hotel vouchers',
    'Lightweight cotton clothes and swimwear for beaches and islands',
    'Modest attire covering shoulders and knees for Bangkok Temples & Grand Palace',
    'Comfortable walking shoes & flip-flops for beach excursions',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Waterproof pouch for mobile phone and electronics during boat tours',
    'Universal travel adapter (Thailand plugs Type A, B, C & O)',
    'Forex card / Thai Baht currency for local shopping & personal expenses'
  ],
  flightQuotations: [
    {
      optionId: 'thailand-dimple-revised-3-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + Vietjet + IndiGo)',
      totalPrice: 0,
      paxDetails: '4 Adults (New Delhi - Bangkok - Krabi - Phuket - New Delhi)',
      isExcludedFromPackage: false,
      note: 'Flights as per traveler schedule: Air India (DEL-BKK 08:20-14:10), Vietjet Air (BKK-KBV 07:00-08:30), IndiGo (HKT-DEL 22:40-02:00+1).',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Bangkok (BKK)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Suvarnabhumi Airport (BKK)',
          fromCode: 'DEL',
          toCode: 'BKK',
          airline: 'Air India',
          flightNumber: 'Air India',
          journeyType: 'Onward International',
          departureDate: 'Sun, 06 Dec',
          departureTime: '08:20',
          arrivalDate: 'Sun, 06 Dec',
          arrivalTime: '14:10',
          duration: '4 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 20 KG'
        },
        {
          fromCity: 'Bangkok (BKK)',
          toCity: 'Krabi (KBV)',
          fromAirport: 'Suvarnabhumi Airport (BKK)',
          toAirport: 'Krabi International Airport (KBV)',
          fromCode: 'BKK',
          toCode: 'KBV',
          airline: 'Vietjet Air (Aero V.I.P. Ltd)',
          flightNumber: 'Vietjet Air',
          journeyType: 'Domestic Transfer',
          departureDate: 'Tue, 08 Dec',
          departureTime: '07:00',
          arrivalDate: 'Tue, 08 Dec',
          arrivalTime: '08:30',
          duration: '1 h 30 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Standard Baggage'
        },
        {
          fromCity: 'Phuket (HKT)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Phuket International Airport (HKT)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'HKT',
          toCode: 'DEL',
          airline: 'IndiGo',
          flightNumber: 'IndiGo',
          journeyType: 'Return International',
          departureDate: 'Sat, 12 Dec',
          departureTime: '22:40',
          arrivalDate: 'Sun, 13 Dec',
          arrivalTime: '02:00',
          duration: '4 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 31800,
  baseAmount: 127200,
  gstPercentage: 5,
  gstAmount: 6360,
  tcsPercentage: 2,
  tcsAmount: 2544,
  finalQuotationAmount: 136104,
  childPricingNote: '₹31,800/- per adult for 4 Adults (Total Land Package: ₹1,27,200/-; 5% GST & 2% TCS applicable extra). Includes 2 Sedans arrival transfer, Bangkok Grand Palace & Emerald Buddha Tour with Wat Arun, Wat Pho & Gems Gallery in Private 1-SUV with all temple admission tickets, Chao Phraya Indian Dinner Cruise with SIC transfers, 1-SUV Bangkok & Krabi airport transfers, Krabi 4-Island Tour by Long Tail Boat with Lunch, 1-SUV Krabi to Phuket transfer with enroute City Tour, Private 1-SUV transfer & Afternoon Passes to Yona Beach Club (2 Male + 2 Lady passes), Phi Phi Island Speedboat Tour with Lunch & 1-SUV Phuket departure transfer. Note: Accommodations & Flights are Self-Booked.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const thailandDimpleRevised4ManualItinerary: ManualItinerary = {
  id: 'thailand-dimple-revised-4',
  slug: 'thailand-dimple-revised-4',
  title: "7 Days Curated Thailand Getaway Specially Curated for Ms. Dimple",
  subtitle: 'Bangkok, Krabi & Phuket with Grand Palace & Phi Phi Island (Revised 4)',
  duration: '6 Nights / 7 Days | 06 Dec – 12 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '06 Dec – 12 Dec 2026',
  route: 'New Delhi → Bangkok (2N) → Krabi (2N) → Phuket (2N) → New Delhi',
  routeSummary: '2N Bangkok | 2N Krabi | 2N Phuket',
  destination: 'Thailand',
  travelStyle: 'Curated Tropical Escape',
  tripType: 'Customised Private Holiday',
  leadName: 'Ms. Dimple',
  vehicleType: 'Private 1-SUV for Airport, Sightseeing & Inter-City Transfers + 2 Private Sedans Bangkok Airport Arrival',
  hideMealPlan: true,
  mealPlan: 'Self-Booked (Chao Phraya Indian Dinner Cruise, Krabi 4-Island Lunch & Phi Phi Island Lunch Included)',
  heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85',
  galleryImages: [
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80'
  ],
  accommodations: [
    { city: 'Bangkok', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Krabi', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Phuket', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Sun, 06 Dec',
      title: 'Day 1 | Welcome to Bangkok — Private Transfer (2 Sedans) & Leisure',
      route: 'Bangkok Suvarnabhumi Airport (BKK) → Bangkok Hotel',
      durationNote: 'Arrival & Private Transfer (1-Sedan + 1-Sedan)',
      intro: 'Sawasdee! Arrive in vibrant Bangkok at 14:10 on Air India from New Delhi. Meet our representative at the airport arrival hall and board your two private sedans (1-Sedan + 1-Sedan) for a smooth and comfortable transfer to your Bangkok hotel. Check-in, unpack, and enjoy your evening at leisure exploring nearby night markets, riverside cafés, or relaxing with authentic Thai massage.',
      timeline: [
        '02:10 PM - Land at Bangkok Suvarnabhumi Airport (BKK) via Air India Flight from New Delhi',
        'Warm meet-and-greet by our representative at the airport arrival hall',
        'Private transfer from Bangkok Airport to Bangkok hotel in 2 private sedans (1-Sedan + 1-Sedan)',
        'Check-in at your hotel, freshen up and relax',
        'Evening at leisure to explore local night markets, vibrant street food, or riverside walkways',
        'Overnight stay in Bangkok [1N]'
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Mon, 07 Dec',
      title: 'Day 2 | Grand Palace & Emerald Buddha + Wat Arun & Wat Pho Tour (1-SUV) + Chao Phraya Dinner Cruise',
      route: 'Bangkok Hotel → Grand Palace (Emerald Buddha) → Wat Pho (Reclining Buddha) → Wat Arun → Gems Gallery → Chao Phraya River Pier',
      durationNote: '10:00 AM Private 1-SUV City & Temple Tour + 05:00 PM SIC Indian Dinner Cruise',
      intro: 'A culturally immersive day in Bangkok! At 10:00 AM, board your private 1-SUV to explore Thailand\'s most sacred royal and religious sanctuaries with all entrance tickets included: the magnificent Grand Palace and Temple of the Emerald Buddha, the revered Wat Pho with its giant Reclining Buddha, the stunning riverside Wat Arun (Temple of Dawn), and the world-class Gems Gallery. In the evening at 05:00 PM, transfer to board the romantic Chao Phraya Dinner Cruise featuring a delicious Indian buffet, live music, and illuminated river views.',
      timeline: [
        'Morning: Breakfast at your hotel',
        '10:00 AM: Private 1-SUV pickup from hotel lobby for comprehensive Royal & Temple Tour',
        'Visit The Grand Palace & Wat Phra Kaew (Emerald Buddha) — marvel at Thailand\'s most iconic royal sanctuary with intricate gold leaf carvings and sacred Buddha (Tickets Included for 4 Adults)',
        'Visit Wat Pho (Temple of the Reclining Buddha) — see the majestic 46-meter-long gold-plated reclining Buddha and birth home of traditional Thai massage (Tickets Included for 4 Adults)',
        'Visit Wat Arun Ratchawararam (Temple of Dawn) — admire the iconic towering riverside prang adorned with colorful porcelain and seashells (Tickets Included for 4 Adults)',
        'Visit Gems Gallery — Asia\'s largest certified gemstone and jewelry center with guided demonstration',
        'Return to hotel to relax and freshen up',
        '05:00 PM: SIC pickup from hotel lobby to Chao Phraya River Pier',
        'Board the Chao Phraya River Dinner Cruise — savor a sumptuous Indian buffet dinner, enjoy live band performances, and admire night-lit views of Bangkok\'s historic riverside landmarks',
        'SIC return transfer back to hotel',
        'Overnight stay in Bangkok [2N]'
      ],
      sections: [
        {
          title: 'Included Sightseeing & Attractions Today:',
          items: [
            'Private 1-SUV for Grand Palace Tour + 2 Temples + Gems Gallery (10:00 AM Pick up)',
            'Grand Palace & Emerald Buddha admission tickets included (4 Adults)',
            'Wat Arun Ratchawararam (Temple of Dawn) admission tickets included (4 Adults)',
            'Wat Pho (Reclining Buddha) admission tickets included (4 Adults)',
            'Gems Gallery visit included',
            'Chao Phraya River Dinner Cruise with Indian Dinner & roundtrip SIC transfers included (5:00 PM Pick up, 4 Adults)'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Cruise Dinner'
    },
    {
      day: 3,
      date: 'Tue, 08 Dec',
      title: 'Day 3 | Fly to Krabi — Private 1-SUV Airport Transfers & Beachside Relaxation',
      route: 'Bangkok Hotel → BKK Airport ✈ Krabi Airport (KBV) → Krabi Hotel',
      durationNote: 'Domestic Flight & Private 1-SUV Transfers',
      intro: 'Check out from Bangkok and transfer in your private 1-SUV to Bangkok Airport for your morning flight to Krabi. On arrival at Krabi International Airport, your private 1-SUV awaits to whisk you to your tropical beach resort. Spend the afternoon and evening at leisure on Ao Nang Beach.',
      timeline: [
        'Early morning check-out from Bangkok hotel',
        'Private 1-SUV transfer from Bangkok hotel to Bangkok Airport (BKK)',
        '07:00 AM - 08:30 AM: Flight Vietjet Air to Krabi International Airport (KBV) [Self-Booked]',
        'Arrival at Krabi Airport & private 1-SUV transfer to your Krabi hotel',
        'Check-in at your hotel and relax amidst lush limestone cliffs and sea breeze',
        'Afternoon & evening at leisure to explore Ao Nang Beach, local night markets, and seaside cafés',
        'Overnight stay in Krabi [1N]'
      ],
      sections: [
        {
          title: 'Transfers Included Today:',
          items: [
            'Private 1-SUV transfer: Bangkok Hotel to Bangkok Airport',
            'Private 1-SUV transfer: Krabi Airport to Krabi Hotel'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Wed, 09 Dec',
      title: 'Day 4 | Krabi 4-Island Tour by Long Tail Boat with Lunch',
      route: 'Ao Nang Pier ⛵ Koh Poda, Chicken Island, Tup Island & Phra Nang Cave Beach',
      durationNote: '08:00 AM Island Hopping Excursion (SIC Transfer - Tuk Tuk)',
      intro: 'Embark on Krabi\'s signature island hopping adventure by traditional Long Tail Boat! Cruise across turquoise Andaman waters to Koh Poda, Chicken Island, the famous sandbar at Tup Island, and dramatic Phra Nang Cave Beach. Enjoy snorkeling among coral reefs and a delicious island lunch.',
      timeline: [
        'Breakfast at hotel',
        '08:00 AM: Tuk Tuk / SIC transfer pickup from hotel to the boat pier',
        'Board traditional Long Tail Boat for Krabi 4 Island Tour (4 Adults)',
        'Visit Koh Poda with powdery white sands and crystal-clear waters',
        'Cruise past Chicken Island for photo opportunities and vibrant reef snorkeling',
        'Walk across the miraculous sandbar connecting Tup and Mor Islands during low tide',
        'Visit sacred Phra Nang Cave Beach surrounded by limestone karsts and emerald lagoons',
        'Boxed picnic lunch included on the island',
        'Afternoon boat ride back to pier and Tuk Tuk transfer back to hotel',
        'Evening at leisure in Ao Nang',
        'Overnight stay in Krabi [2N]'
      ],
      sections: [
        {
          title: 'Krabi 4-Island Tour Details:',
          items: [
            'Long Tail Boat 4-Island Tour with life jackets & snorkeling masks (4 Adults)',
            'Boxed picnic lunch & drinking water included',
            'Roundtrip Tuk Tuk / SIC pier transfers included (08:00 AM Pick up)',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 5,
      date: 'Thu, 10 Dec',
      title: 'Day 5 | Scenic Drive to Phuket with Enroute Phuket City Tour & Evening at Leisure',
      route: 'Krabi Hotel → Scenic Drive across Sarasin Bridge → Enroute Phuket City Tour → Phuket Hotel',
      durationNote: '08:00 AM Overland Transfer & Enroute City Tour (Private 1-SUV)',
      intro: 'After breakfast, depart Krabi in your private 1-SUV for a picturesque overland journey to Phuket Island. Along the way, enjoy an enroute Phuket City Tour discovering historic Sino-Portuguese heritage in Old Phuket Town and coastal viewpoints before checking into your Phuket hotel. Spend the evening relaxing at leisure.',
      timeline: [
        'Breakfast at hotel and check-out',
        '08:00 AM: Private 1-SUV pickup from Krabi hotel',
        'Scenic overland journey from Krabi through Phang Nga province and across iconic Sarasin Bridge',
        'Enroute Phuket City Tour in private 1-SUV — explore historic Old Phuket Town, vibrant Sino-Portuguese architecture, street murals, and island viewpoints',
        'Arrive at your Phuket hotel and check-in',
        'Evening at leisure to relax at the resort, stroll along Patong Beach, or explore local night markets and cafés',
        'Overnight stay in Phuket [1N]'
      ],
      sections: [
        {
          title: 'Highlights Included Today:',
          items: [
            'Private 1-SUV for Krabi to Phuket overland transfer with Enroute Phuket City Tour (08:00 AM Pick up)',
            'Old Phuket Town heritage walk & coastal viewpoints'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Fri, 11 Dec',
      title: 'Day 6 | Phuket — Excursion to Phi Phi Island & Monkey Beach with Lunch on Phi Phi Don',
      route: 'Phuket Boat Pier 🚤 Excursion to Phi Phi Island, Monkey Beach & Phi Phi Don',
      durationNote: '08:00 AM Full Day Speedboat Excursion (SIC Transfer)',
      intro: 'Experience an exciting excursion to the famous Phi Phi Islands aboard a speed boat! Head out across the turquoise Andaman waters to explore Monkey Beach, admire scenic island vistas, and enjoy a delicious buffet lunch on Phi Phi Don.',
      timeline: [
        'Early breakfast at hotel',
        '08:00 AM: SIC transfer pickup from hotel to the Phuket boat pier',
        'Board Speed Boat for excursion to Phi Phi Island (4 Adults)',
        'Visit and explore Monkey Beach with opportunities for sightseeing and photography',
        'Delicious buffet lunch included at a beachside restaurant on Phi Phi Don',
        'Free time to relax, take photos, and explore Phi Phi Don island at leisure',
        'Afternoon speed boat cruise back to Phuket pier',
        'SIC transfer back to your hotel',
        'Overnight stay in Phuket [2N]'
      ],
      sections: [
        {
          title: 'Phi Phi Tour Inclusions:',
          items: [
            'Speed Boat excursion to Phi Phi Island & Monkey Beach (4 Adults)',
            'Buffet lunch on Phi Phi Don included',
            'Roundtrip hotel-pier SIC transfers included (08:00 AM Pick up)',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 7,
      date: 'Sat, 12 Dec',
      title: 'Day 7 | Leisure Day in Phuket & Private 1-SUV Departure Airport Transfer',
      route: 'Phuket Hotel → Phuket International Airport (HKT) → New Delhi (DEL)',
      durationNote: 'Leisure Day & Departure Transfer in Private 1-SUV',
      intro: 'Enjoy your final day at leisure in Phuket for beachside relaxation, last-minute shopping at Jungceylon or Central Phuket, and indulging in Thai street food before your private 1-SUV evening transfer to Phuket International Airport for your flight home to New Delhi.',
      timeline: [
        'Breakfast at hotel and check-out (luggage stored safely at hotel reception)',
        'Full day at leisure for beach activities, Thai massage, and souvenir shopping',
        '07:30 PM: Private 1-SUV pickup from Phuket hotel',
        'Smooth private transfer to Phuket International Airport (HKT)',
        '10:40 PM: Board IndiGo flight back to New Delhi',
        '02:00 AM (+1 day, 13 Dec): Land safely at New Delhi (DEL) with wonderful, lifelong memories of your Thailand vacation!'
      ],
      sections: [
        {
          title: 'Transfer Included Today:',
          items: [
            'Private 1-SUV transfer: Phuket Hotel to Phuket Airport (07:30 PM Pick up)'
          ]
        }
      ],
      stayLocation: 'Onward Flight to New Delhi — Tour Concludes',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Dimple a magical and unforgettable Thailand holiday with Wanderphilia! 🌴✈️'
    }
  ],
  inclusions: [
    'Hotels / Accommodations: Self-Booked',
    'Bangkok Airport to Bangkok Hotel Private Transfer (1-Sedan + 1-Sedan)',
    'Bangkok Grand Palace & Emerald Buddha + Wat Arun + Wat Pho (Reclining Buddha) Tour + Gems Gallery in Private 1-SUV (10:00 AM Pick up)',
    'All Temple & Palace Admission Tickets: Grand Palace (Emerald Buddha), Wat Arun & Wat Pho for 4 Adults',
    'Chao Phraya River Dinner Cruise with Indian Buffet & Roundtrip SIC Transfers (5:00 PM Pick up, 4 Adults)',
    'Bangkok Hotel to Bangkok Airport Private Transfer (1-SUV)',
    'Krabi Airport to Krabi Hotel Private Transfer (1-SUV)',
    'Krabi 4 Island Tour by Long Tail Boat with Lunch & SIC Tuk-Tuk Transfers (8:00 AM Pick up, 4 Adults)',
    'Krabi Hotel to Phuket Hotel Private Transfer with Enroute Phuket City Tour (8:00 AM Pick up, 1-SUV)',
    'Phuket Phi Phi Islands Tour by Speed Boat with Lunch & Roundtrip SIC Transfers (8:00 AM Pick up, 4 Adults)',
    'Phuket Hotel to Phuket Airport Private Transfer (1-SUV)',
    'All driver allowances, fuel, tolls, and inter-city vehicle charges',
    'On-ground 24x7 Wanderphilia customer support throughout the trip'
  ],
  exclusions: [
    'Hotels / Resort Accommodations (Self-Booked)',
    'Flights (Self-Booked - Details shown for travel schedule reference)',
    'National Park Fees (NPF) for Krabi 4 Island Tour & Phi Phi Island Tour (payable directly on spot)',
    'Personal expenses, tips, porterage, telephone calls, laundry, room mini-bar',
    'Meals and drinks not mentioned under package inclusions',
    'Any early check-in or late check-out charges',
    'Travel insurance or anything not mentioned under package inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return date',
    'Printout of return flight tickets and hotel vouchers',
    'Lightweight cotton clothes and swimwear for beaches and islands',
    'Modest attire covering shoulders and knees for Bangkok Temples & Grand Palace',
    'Comfortable walking shoes & flip-flops for beach excursions',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Waterproof pouch for mobile phone and electronics during boat tours',
    'Universal travel adapter (Thailand plugs Type A, B, C & O)',
    'Forex card / Thai Baht currency for local shopping & personal expenses'
  ],
  flightQuotations: [
    {
      optionId: 'thailand-dimple-revised-4-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + Vietjet + IndiGo)',
      totalPrice: 0,
      paxDetails: '4 Adults (New Delhi - Bangkok - Krabi - Phuket - New Delhi)',
      isExcludedFromPackage: false,
      note: 'Flights as per traveler schedule: Air India (DEL-BKK 08:20-14:10), Vietjet Air (BKK-KBV 07:00-08:30), IndiGo (HKT-DEL 22:40-02:00+1).',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Bangkok (BKK)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Suvarnabhumi Airport (BKK)',
          fromCode: 'DEL',
          toCode: 'BKK',
          airline: 'Air India',
          flightNumber: 'Air India',
          journeyType: 'Onward International',
          departureDate: 'Sun, 06 Dec',
          departureTime: '08:20',
          arrivalDate: 'Sun, 06 Dec',
          arrivalTime: '14:10',
          duration: '4 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 20 KG'
        },
        {
          fromCity: 'Bangkok (BKK)',
          toCity: 'Krabi (KBV)',
          fromAirport: 'Suvarnabhumi Airport (BKK)',
          toAirport: 'Krabi International Airport (KBV)',
          fromCode: 'BKK',
          toCode: 'KBV',
          airline: 'Vietjet Air (Aero V.I.P. Ltd)',
          flightNumber: 'Vietjet Air',
          journeyType: 'Domestic Transfer',
          departureDate: 'Tue, 08 Dec',
          departureTime: '07:00',
          arrivalDate: 'Tue, 08 Dec',
          arrivalTime: '08:30',
          duration: '1 h 30 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Standard Baggage'
        },
        {
          fromCity: 'Phuket (HKT)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Phuket International Airport (HKT)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'HKT',
          toCode: 'DEL',
          airline: 'IndiGo',
          flightNumber: 'IndiGo',
          journeyType: 'Return International',
          departureDate: 'Sat, 12 Dec',
          departureTime: '22:40',
          arrivalDate: 'Sun, 13 Dec',
          arrivalTime: '02:00',
          duration: '4 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 25400,
  baseAmount: 101600,
  gstPercentage: 5,
  gstAmount: 5080,
  tcsPercentage: 2,
  tcsAmount: 2032,
  finalQuotationAmount: 108712,
  childPricingNote: '₹25,400/- per adult for 4 Adults (Total Land Package: ₹1,01,600/-; 5% GST & 2% TCS applicable extra). Includes 2 Sedans arrival transfer, Bangkok Grand Palace & Emerald Buddha Tour with Wat Arun, Wat Pho & Gems Gallery in Private 1-SUV with all temple admission tickets, Chao Phraya Indian Dinner Cruise with SIC transfers, 1-SUV Bangkok & Krabi airport transfers, Krabi 4-Island Tour by Long Tail Boat with Lunch, 1-SUV Krabi to Phuket transfer with enroute City Tour, Phi Phi Island Speedboat Tour with Lunch & 1-SUV Phuket departure transfer. Note: Accommodations & Flights are Self-Booked.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const thailandDimpleRevised5ManualItinerary: ManualItinerary = {
  id: 'thailand-dimple-revised-5',
  slug: 'thailand-dimple-revised-5',
  title: "7 Days Curated Thailand Getaway Specially Curated for Ms. Dimple",
  subtitle: 'Bangkok, Krabi & Phuket with Chao Phraya Dinner Cruise & Phi Phi Island (Revised 5)',
  duration: '6 Nights / 7 Days | 06 Dec – 12 Dec 2026',
  numNights: 6,
  numDays: 7,
  dates: '06 Dec – 12 Dec 2026',
  route: 'New Delhi → Bangkok (2N) → Krabi (2N) → Phuket (2N) → New Delhi',
  routeSummary: '2N Bangkok | 2N Krabi | 2N Phuket',
  destination: 'Thailand',
  travelStyle: 'Curated Tropical Escape',
  tripType: 'Customised Private Holiday',
  leadName: 'Ms. Dimple',
  vehicleType: 'Private 1-SUV for Airport, Sightseeing & Inter-City Transfers + 2 Private Sedans Bangkok Airport Arrival',
  hideMealPlan: true,
  mealPlan: 'Self-Booked (Chao Phraya Indian Dinner Cruise, Krabi 4-Island Lunch & Phi Phi Island Lunch Included)',
  heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85',
  galleryImages: [
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80'
  ],
  accommodations: [
    { city: 'Bangkok', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Krabi', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' },
    { city: 'Phuket', nights: 2, hotelName: 'Self-Booked', roomCategory: 'Self-Booked' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Sun, 06 Dec',
      title: 'Day 1 | Welcome to Bangkok — Private Transfer (2 Sedans) & Leisure',
      route: 'Bangkok Suvarnabhumi Airport (BKK) → Bangkok Hotel',
      durationNote: 'Arrival & Private Transfer (1-Sedan + 1-Sedan)',
      intro: 'Sawasdee! Arrive in vibrant Bangkok at 14:10 on Air India from New Delhi. Meet our representative at the airport arrival hall and board your two private sedans (1-Sedan + 1-Sedan) for a smooth and comfortable transfer to your Bangkok hotel. Check-in, unpack, and enjoy your evening at leisure exploring nearby night markets, riverside cafés, or relaxing with authentic Thai massage.',
      timeline: [
        '02:10 PM - Land at Bangkok Suvarnabhumi Airport (BKK) via Air India Flight from New Delhi',
        'Warm meet-and-greet by our representative at the airport arrival hall',
        'Private transfer from Bangkok Airport to Bangkok hotel in 2 private sedans (1-Sedan + 1-Sedan)',
        'Check-in at your hotel, freshen up and relax',
        'Evening at leisure to explore local night markets, vibrant street food, or riverside walkways',
        'Overnight stay in Bangkok [1N]'
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Mon, 07 Dec',
      title: 'Day 2 | Bangkok Day at Leisure & Evening Chao Phraya Dinner Cruise',
      route: 'Bangkok Hotel → Chao Phraya River Pier → Bangkok Hotel',
      durationNote: 'Day at Leisure + 05:00 PM SIC Indian Dinner Cruise',
      intro: 'Enjoy a relaxed day at leisure in Bangkok — sleep in, explore vibrant shopping hubs like Siam Paragon, MBK, or Platinum Fashion Mall, or savor street food at your own pace. In the evening at 05:00 PM, board the romantic Chao Phraya Dinner Cruise featuring a delicious Indian buffet, live music, and illuminated river views.',
      timeline: [
        'Morning: Breakfast at your hotel',
        'Daytime at leisure for shopping, spa relaxation, or exploring Bangkok cafés at your own pace',
        'Return to hotel to relax and freshen up',
        '05:00 PM: SIC pickup from hotel lobby to Chao Phraya River Pier',
        'Board the Chao Phraya River Dinner Cruise — savor a sumptuous Indian buffet dinner, enjoy live band performances, and admire night-lit views of Bangkok\'s historic riverside landmarks',
        'SIC return transfer back to hotel',
        'Overnight stay in Bangkok [2N]'
      ],
      sections: [
        {
          title: 'Included Experiences Today:',
          items: [
            'Chao Phraya River Dinner Cruise with Indian Dinner & roundtrip SIC transfers included (5:00 PM Pick up, 4 Adults)'
          ]
        }
      ],
      stayLocation: 'Bangkok (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Cruise Dinner'
    },
    {
      day: 3,
      date: 'Tue, 08 Dec',
      title: 'Day 3 | Fly to Krabi — Private 1-SUV Airport Transfers & Beachside Relaxation',
      route: 'Bangkok Hotel → BKK Airport ✈ Krabi Airport (KBV) → Krabi Hotel',
      durationNote: 'Domestic Flight & Private 1-SUV Transfers',
      intro: 'Check out from Bangkok and transfer in your private 1-SUV to Bangkok Airport for your morning flight to Krabi. On arrival at Krabi International Airport, your private 1-SUV awaits to whisk you to your tropical beach resort. Spend the afternoon and evening at leisure on Ao Nang Beach.',
      timeline: [
        'Early morning check-out from Bangkok hotel',
        'Private 1-SUV transfer from Bangkok hotel to Bangkok Airport (BKK)',
        '07:00 AM - 08:30 AM: Flight Vietjet Air to Krabi International Airport (KBV) [Self-Booked]',
        'Arrival at Krabi Airport & private 1-SUV transfer to your Krabi hotel',
        'Check-in at your hotel and relax amidst lush limestone cliffs and sea breeze',
        'Afternoon & evening at leisure to explore Ao Nang Beach, local night markets, and seaside cafés',
        'Overnight stay in Krabi [1N]'
      ],
      sections: [
        {
          title: 'Transfers Included Today:',
          items: [
            'Private 1-SUV transfer: Bangkok Hotel to Bangkok Airport',
            'Private 1-SUV transfer: Krabi Airport to Krabi Hotel'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Wed, 09 Dec',
      title: 'Day 4 | Krabi 4-Island Tour by Long Tail Boat with Lunch',
      route: 'Ao Nang Pier ⛵ Koh Poda, Chicken Island, Tup Island & Phra Nang Cave Beach',
      durationNote: '08:00 AM Island Hopping Excursion (SIC Transfer - Tuk Tuk)',
      intro: 'Embark on Krabi\'s signature island hopping adventure by traditional Long Tail Boat! Cruise across turquoise Andaman waters to Koh Poda, Chicken Island, the famous sandbar at Tup Island, and dramatic Phra Nang Cave Beach. Enjoy snorkeling among coral reefs and a delicious island lunch.',
      timeline: [
        'Breakfast at hotel',
        '08:00 AM: Tuk Tuk / SIC transfer pickup from hotel to the boat pier',
        'Board traditional Long Tail Boat for Krabi 4 Island Tour (4 Adults)',
        'Visit Koh Poda with powdery white sands and crystal-clear waters',
        'Cruise past Chicken Island for photo opportunities and vibrant reef snorkeling',
        'Walk across the miraculous sandbar connecting Tup and Mor Islands during low tide',
        'Visit sacred Phra Nang Cave Beach surrounded by limestone karsts and emerald lagoons',
        'Boxed picnic lunch included on the island',
        'Afternoon boat ride back to pier and Tuk Tuk transfer back to hotel',
        'Evening at leisure in Ao Nang',
        'Overnight stay in Krabi [2N]'
      ],
      sections: [
        {
          title: 'Krabi 4-Island Tour Details:',
          items: [
            'Long Tail Boat 4-Island Tour with life jackets & snorkeling masks (4 Adults)',
            'Boxed picnic lunch & drinking water included',
            'Roundtrip Tuk Tuk / SIC pier transfers included (08:00 AM Pick up)',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Krabi (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 5,
      date: 'Thu, 10 Dec',
      title: 'Day 5 | Scenic Drive to Phuket + Phuket City Tour (4 Hrs: Big Buddha, Wat Chalong, Old Town & Karon View Point)',
      route: 'Krabi Hotel → Sarasin Bridge → Phuket City Tour (4 Hrs: Big Buddha, Wat Chalong, Old Town & Karon View Point) → Phuket Hotel',
      durationNote: '08:00 AM Overland Transfer & 4 Hrs Phuket City Tour (Private 1-SUV)',
      intro: 'After breakfast, depart Krabi in your private 1-SUV for a picturesque overland journey to Phuket Island. Enjoy a comprehensive 4-hour Phuket City Tour covering the iconic Big Buddha, sacred Wat Chalong Temple, charming Sino-Portuguese Old Phuket Town, and scenic Karon View Point before checking into your Phuket hotel. Spend the evening relaxing at leisure.',
      timeline: [
        'Breakfast at hotel and check-out',
        '08:00 AM: Private 1-SUV pickup from Krabi hotel',
        'Scenic overland journey from Krabi through Phang Nga province and across iconic Sarasin Bridge',
        'Phuket City Tour (4 Hrs) in private 1-SUV:',
        'Visit Big Buddha — Phuket\'s iconic 45-meter hilltop marble statue with sweeping panoramic views',
        'Visit Wat Chalong — Phuket\'s largest, most revered Buddhist temple complex',
        'Explore Old Phuket Town — stroll past colorful Sino-Portuguese shophouses, heritage streets, and local cafés',
        'Stop at Karon View Point — admire stunning three-bay views of Kata Noi, Kata, and Karon beaches',
        'Arrive at your Phuket hotel and check-in',
        'Evening at leisure to relax at the resort, stroll along Patong Beach, or explore local night markets and cafés',
        'Overnight stay in Phuket [1N]'
      ],
      sections: [
        {
          title: 'Highlights Included Today:',
          items: [
            'Private 1-SUV for Krabi to Phuket overland transfer (08:00 AM Pick up)',
            'Phuket City Tour (4 Hrs) covering Big Buddha, Wat Chalong, Old Phuket Town & Karon View Point'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Fri, 11 Dec',
      title: 'Day 6 | Phuket — Excursion to Phi Phi Island & Monkey Beach with Lunch on Phi Phi Don',
      route: 'Phuket Boat Pier 🚤 Excursion to Phi Phi Island, Monkey Beach & Phi Phi Don',
      durationNote: '08:00 AM Full Day Speedboat Excursion (SIC Transfer)',
      intro: 'Experience an exciting excursion to the famous Phi Phi Islands aboard a speed boat! Head out across the turquoise Andaman waters to explore Monkey Beach, admire scenic island vistas, and enjoy a delicious buffet lunch on Phi Phi Don.',
      timeline: [
        'Early breakfast at hotel',
        '08:00 AM: SIC transfer pickup from hotel to the Phuket boat pier',
        'Board Speed Boat for excursion to Phi Phi Island (4 Adults)',
        'Visit and explore Monkey Beach with opportunities for sightseeing and photography',
        'Delicious buffet lunch included at a beachside restaurant on Phi Phi Don',
        'Free time to relax, take photos, and explore Phi Phi Don island at leisure',
        'Afternoon speed boat cruise back to Phuket pier',
        'SIC transfer back to your hotel',
        'Overnight stay in Phuket [2N]'
      ],
      sections: [
        {
          title: 'Phi Phi Tour Inclusions:',
          items: [
            'Speed Boat excursion to Phi Phi Island & Monkey Beach (4 Adults)',
            'Buffet lunch on Phi Phi Don included',
            'Roundtrip hotel-pier SIC transfers included (08:00 AM Pick up)',
            'Note: National Park Fee (NPF) payable directly on spot as per government rules'
          ]
        }
      ],
      stayLocation: 'Phuket (Self-Booked)',
      image: 'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast & Island Lunch'
    },
    {
      day: 7,
      date: 'Sat, 12 Dec',
      title: 'Day 7 | Leisure Day in Phuket & Private 1-SUV Departure Airport Transfer',
      route: 'Phuket Hotel → Phuket International Airport (HKT) → New Delhi (DEL)',
      durationNote: 'Leisure Day & Departure Transfer in Private 1-SUV',
      intro: 'Enjoy your final day at leisure in Phuket for beachside relaxation, last-minute shopping at Jungceylon or Central Phuket, and indulging in Thai street food before your private 1-SUV evening transfer to Phuket International Airport for your flight home to New Delhi.',
      timeline: [
        'Breakfast at hotel and check-out (luggage stored safely at hotel reception)',
        'Full day at leisure for beach activities, Thai massage, and souvenir shopping',
        '07:30 PM: Private 1-SUV pickup from Phuket hotel',
        'Smooth private transfer to Phuket International Airport (HKT)',
        '10:40 PM: Board IndiGo flight back to New Delhi',
        '02:00 AM (+1 day, 13 Dec): Land safely at New Delhi (DEL) with wonderful, lifelong memories of your Thailand vacation!'
      ],
      sections: [
        {
          title: 'Transfer Included Today:',
          items: [
            'Private 1-SUV transfer: Phuket Hotel to Phuket Airport (07:30 PM Pick up)'
          ]
        }
      ],
      stayLocation: 'Onward Flight to New Delhi — Tour Concludes',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Dimple a magical and unforgettable Thailand holiday with Wanderphilia! 🌴✈️'
    }
  ],
  inclusions: [
    'Hotels / Accommodations: Self-Booked',
    'Bangkok Airport to Bangkok Hotel Private Transfer (1-Sedan + 1-Sedan)',
    'Chao Phraya River Dinner Cruise with Indian Buffet & Roundtrip SIC Transfers (5:00 PM Pick up, 4 Adults)',
    'Bangkok Hotel to Bangkok Airport Private Transfer (1-SUV)',
    'Krabi Airport to Krabi Hotel Private Transfer (1-SUV)',
    'Krabi 4 Island Tour by Long Tail Boat with Lunch & SIC Tuk-Tuk Transfers (8:00 AM Pick up, 4 Adults)',
    'Krabi Hotel to Phuket Hotel Private Transfer with Phuket City Tour (4 Hrs: Big Buddha, Wat Chalong, Old Town & Karon View Point) (8:00 AM Pick up, 1-SUV)',
    'Phuket Phi Phi Islands Tour by Speed Boat with Lunch & Roundtrip SIC Transfers (8:00 AM Pick up, 4 Adults)',
    'Phuket Hotel to Phuket Airport Private Transfer (1-SUV)',
    'All driver allowances, fuel, tolls, and inter-city vehicle charges',
    'On-ground 24x7 Wanderphilia customer support throughout the trip'
  ],
  exclusions: [
    'Hotels / Resort Accommodations (Self-Booked)',
    'Flights (Self-Booked - Details shown for travel schedule reference)',
    'National Park Fees (NPF) for Krabi 4 Island Tour & Phi Phi Island Tour (payable directly on spot)',
    'Personal expenses, tips, porterage, telephone calls, laundry, room mini-bar',
    'Meals and drinks not mentioned under package inclusions',
    'Any early check-in or late check-out charges',
    'Travel insurance or anything not mentioned under package inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity from return date',
    'Printout of return flight tickets and hotel vouchers',
    'Lightweight cotton clothes and swimwear for beaches and islands',
    'Comfortable walking shoes & flip-flops for beach excursions',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Waterproof pouch for mobile phone and electronics during boat tours',
    'Universal travel adapter (Thailand plugs Type A, B, C & O)',
    'Forex card / Thai Baht currency for local shopping & personal expenses'
  ],
  flightQuotations: [
    {
      optionId: 'thailand-dimple-revised-5-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + Vietjet + IndiGo)',
      totalPrice: 0,
      paxDetails: '4 Adults (New Delhi - Bangkok - Krabi - Phuket - New Delhi)',
      isExcludedFromPackage: false,
      note: 'Flights as per traveler schedule: Air India (DEL-BKK 08:20-14:10), Vietjet Air (BKK-KBV 07:00-08:30), IndiGo (HKT-DEL 22:40-02:00+1).',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Bangkok (BKK)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Suvarnabhumi Airport (BKK)',
          fromCode: 'DEL',
          toCode: 'BKK',
          airline: 'Air India',
          flightNumber: 'Air India',
          journeyType: 'Onward International',
          departureDate: 'Sun, 06 Dec',
          departureTime: '08:20',
          arrivalDate: 'Sun, 06 Dec',
          arrivalTime: '14:10',
          duration: '4 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 20 KG'
        },
        {
          fromCity: 'Bangkok (BKK)',
          toCity: 'Krabi (KBV)',
          fromAirport: 'Suvarnabhumi Airport (BKK)',
          toAirport: 'Krabi International Airport (KBV)',
          fromCode: 'BKK',
          toCode: 'KBV',
          airline: 'Vietjet Air (Aero V.I.P. Ltd)',
          flightNumber: 'Vietjet Air',
          journeyType: 'Domestic Transfer',
          departureDate: 'Tue, 08 Dec',
          departureTime: '07:00',
          arrivalDate: 'Tue, 08 Dec',
          arrivalTime: '08:30',
          duration: '1 h 30 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Standard Baggage'
        },
        {
          fromCity: 'Phuket (HKT)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Phuket International Airport (HKT)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'HKT',
          toCode: 'DEL',
          airline: 'IndiGo',
          flightNumber: 'IndiGo',
          journeyType: 'Return International',
          departureDate: 'Sat, 12 Dec',
          departureTime: '22:40',
          arrivalDate: 'Sun, 13 Dec',
          arrivalTime: '02:00',
          duration: '4 h 50 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 15 KG'
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 17590,
  baseAmount: 70360,
  gstPercentage: 5,
  gstAmount: 3518,
  tcsPercentage: 2,
  tcsAmount: 1407,
  finalQuotationAmount: 75285,
  childPricingNote: '₹17,590/- per adult for 4 Adults (Total Land Package: ₹70,360/-; 5% GST & 2% TCS applicable extra). Includes 2 Sedans arrival transfer, Chao Phraya Indian Dinner Cruise with SIC transfers, 1-SUV Bangkok & Krabi airport transfers, Krabi 4-Island Tour by Long Tail Boat with Lunch, 1-SUV Krabi to Phuket transfer with enroute City Tour, Phi Phi Island Speedboat Tour with Lunch & 1-SUV Phuket departure transfer. Note: Accommodations & Flights are Self-Booked.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};



export const kashmirNetraManualItinerary: ManualItinerary = {
  id: 'kashmir-netra',
  slug: 'kashmir-netra',
  title: 'Kashmir Experience 7 Nights 8 Days Specially Curated for Netra',
  subtitle: '8D7N Srinagar, Sonamarg, Pahalgam, Gulmarg & Luxury Dal Lake Houseboat',
  duration: '7 Nights / 8 Days | 21 Dec – 28 Dec',
  numNights: 7,
  numDays: 8,
  dates: '21 December – 28 December',
  route: 'Srinagar (2N) → Pahalgam (2N) → Gulmarg (1N) → Srinagar (1N) → Srinagar Houseboat (1N)',
  routeSummary: '2N Srinagar | 2N Pahalgam | 1N Gulmarg | 1N Srinagar | 1N Houseboat',
  destination: 'Kashmir',
  travelStyle: 'Super Deluxe Hotels + Luxury Houseboat Winter Escape',
  tripType: 'Customised Holiday (2 Adults)',
  leadName: 'Netra',
  vehicleType: 'Private Sedan Car (Swift Dzire)',
  mealPlan: 'Daily Breakfast (Except Day 1) + Special Candlelight Dinner at Houseboat',
  heroImage: '/images/kashmir.jpg',
  galleryImages: [
    '/images/kashmir.jpg',
    '/images/kashmir/sonamarg-winter.jpg',
    '/images/kashmir/pahalgam-lidder-valley.jpg',
    '/images/kashmir/pahalgam-betaab-snow.jpg',
    '/images/kashmir/gulmarg-winter-snow.jpg',
    '/images/kashmir/gulmarg-gondola.jpg',
    '/images/kashmir/srinagar-houseboat.jpg'
  ],
  moments: [
    'Romantic Shikara Ride on Dal Lake & Floating Markets with Traditional Kashmiri Kahwa',
    'Winter Wonderland Excursion to Sonamarg & Thajiwas Glacier Viewpoints',
    'Scenic Drive Past Pampore Saffron Fields, Avantipura Ruins & Apple Orchards to Pahalgam',
    'Pahalgam Valley Exploration: Aru Valley, Betaab Valley & Chandanwari',
    'Christmas in the Snow at Gulmarg with Gondola Phase 1 (Kongdoori) Experience',
    'Srinagar Mughal Gardens: Shalimar Bagh, Nishat Bagh & Old Srinagar Heritage Walk',
    'Luxury Traditional Houseboat Stay on Dal Lake with Special Candlelight Dinner'
  ],
  highlights: [
    '6 Nights in Super Deluxe Centrally Located Hotels + 1 Night in Luxury Dal Lake Houseboat',
    '8 Days Private Sedan Car (Swift Dzire) with All Driver, Toll & Parking Charges',
    'Shikara Ride Experience on Dal Lake',
    'Gulmarg Gondola Phase 1 (Kongdoori) Tickets Included',
    'Special Candlelight Dinner Arrangement on Srinagar Houseboat',
    '24/7 Wanderphilia Assistance Throughout the Trip'
  ],
  accommodations: [
    { city: 'Srinagar (Days 1–2 & Day 6)', nights: 3, hotelName: 'Hotel Grand Mamta / Similar', roomCategory: 'Super Deluxe (Centrally Located)' },
    { city: 'Pahalgam (Days 3–4)', nights: 2, hotelName: 'Pahalgam Shore / Similar', roomCategory: 'Super Deluxe' },
    { city: 'Gulmarg (Day 5)', nights: 1, hotelName: 'Shaw Inn By Stay Pattern / Similar', roomCategory: 'Super Deluxe Resort' },
    { city: 'Srinagar Houseboat (Day 7)', nights: 1, hotelName: 'Akbar Houseboat / Similar', roomCategory: 'Luxury Houseboat' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '21 Dec',
      title: 'Day 1 | 21 December – Arrival in Srinagar | A Romantic Winter Welcome',
      route: 'Srinagar Airport (SXR) → Srinagar Hotel → Dal Lake',
      durationNote: 'Airport Transfer + Dal Lake Shikara Ride',
      intro: 'Arrive at Srinagar Airport and transfer privately to your hotel. Check in, relax, and step out for a serene Shikara ride on Dal Lake with floating markets and traditional Kashmiri Kahwa.',
      timeline: [
        'Arrive at Srinagar Airport.',
        'Private transfer to the hotel (Hotel Grand Mamta / Similar).',
        'Check-in and relax.',
        'Enjoy a beautiful Shikara ride on Dal Lake, weather permitting.',
        'Explore the floating markets.',
        'Enjoy traditional Kashmiri Kahwa.',
        'Evening at leisure.',
        'Overnight in Srinagar.'
      ],
      stayLocation: 'Srinagar (Hotel Grand Mamta / Similar)',
      image: '/images/kashmir.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '22 Dec',
      title: 'Day 2 | 22 December – Srinagar to Sonamarg | Winter Wonderland',
      route: 'Srinagar → Sonamarg → Thajiwas Glacier → Srinagar',
      durationNote: 'Full Day Scenic Excursion',
      intro: 'After breakfast, drive towards Sonamarg to take in snow-covered Himalayan landscapes, accessible snow viewpoints, and Thajiwas Glacier before returning to Srinagar for the night.',
      timeline: [
        'Breakfast at the hotel.',
        'Drive towards Sonamarg.',
        'Enjoy spectacular snow-covered Himalayan landscapes.',
        'Explore the Sonamarg valley and accessible snow viewpoints.',
        'Visit Thajiwas Glacier (subject to accessibility).',
        'Enjoy snow photography and seasonal activities wherever available.',
        'Experience the beautiful winter scenery.',
        'Return to Srinagar.',
        'Overnight in Srinagar.'
      ],
      stayLocation: 'Srinagar (Hotel Grand Mamta / Similar)',
      image: '/images/kashmir/sonamarg-winter.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '23 Dec',
      title: 'Day 3 | 23 December – Srinagar to Pahalgam | Into the Valley of Shepherds',
      route: 'Srinagar → Pampore → Avantipura → Pahalgam',
      durationNote: 'Scenic Valley Transfer',
      intro: 'Check out after breakfast and drive to Pahalgam, stopping en route at the Pampore Saffron Fields, Avantipura Ruins, and Apple Orchards. Unwind with a Lidder River walk and cosy café evening.',
      timeline: [
        'Breakfast and check out.',
        'Drive towards Pahalgam.',
        'En route visit Pampore Saffron Fields, Avantipura Ruins, and Apple Orchards.',
        'Arrive in Pahalgam and hotel check-in (Pahalgam Shore / Similar).',
        'Evening walk around the Lidder River, depending on weather and accessibility.',
        'Enjoy a cosy café experience.',
        'Overnight in Pahalgam.'
      ],
      stayLocation: 'Pahalgam (Pahalgam Shore / Similar)',
      image: '/images/kashmir/pahalgam-lidder-valley.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: '24 Dec',
      title: 'Day 4 | 24 December – Pahalgam Exploration | Snow, Mountains & Romance',
      route: 'Pahalgam → Aru Valley → Betaab Valley → Chandanwari → Pahalgam',
      durationNote: 'Local Sightseeing (Union Taxi Direct Payment)',
      intro: 'Spend the day exploring Pahalgam\'s iconic valleys — Aru Valley, Betaab Valley, and Chandanwari (subject to road openings) — with optional pony rides and scenic winter viewpoints.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Aru Valley.',
        'Visit Betaab Valley.',
        'Explore Chandanwari if roads are open.',
        'Enjoy scenic winter viewpoints.',
        'Optional pony ride or local experiences, depending on weather.',
        'Return to the hotel.',
        'Overnight in Pahalgam.'
      ],
      sections: [
        {
          title: 'Important Local Transport Note:',
          items: [
            'Aru Valley, Betaab Valley & Chandanwari Valley can only be visited in a local Union Taxi, payable directly on the spot. Our chauffeur will guide you perfectly.'
          ]
        }
      ],
      stayLocation: 'Pahalgam (Pahalgam Shore / Similar)',
      image: '/images/kashmir/pahalgam-betaab-snow.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '25 Dec',
      title: 'Day 5 | 25 December – Pahalgam to Gulmarg | Christmas in the Snow',
      route: 'Pahalgam → Drung Waterfall → Gulmarg',
      durationNote: 'Scenic Mountain Transfer',
      intro: 'Check out after breakfast and drive to Gulmarg with an en-route stop at Drung Waterfall (subject to road and weather conditions). Check in to your resort and enjoy Christmas evening in the snow.',
      timeline: [
        'Breakfast and check out.',
        'Beautiful drive towards Gulmarg.',
        'En route visit Drung Waterfall (subject to road and weather conditions; Union Taxi payable directly if applicable).',
        'Arrive in Gulmarg and check in to the resort (Shaw Inn By Stay Pattern / Similar).',
        'Enjoy the winter landscapes and snow-covered surroundings.',
        'Spend the evening together at the property.',
        'Overnight in Gulmarg.'
      ],
      stayLocation: 'Gulmarg (Shaw Inn By Stay Pattern / Similar)',
      image: '/images/kashmir/gulmarg-winter-snow.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '26 Dec',
      title: 'Day 6 | 26 December – Gulmarg Snow Experience | Above the Clouds',
      route: 'Gulmarg → Kongdoori (Gondola Phase 1) → Srinagar',
      durationNote: 'Gondola Phase 1 + Return to Srinagar',
      intro: 'Ride the famous Gulmarg Gondola Phase 1 to Kongdoori, enjoy snow play, skiing, and couple photography amidst the Himalayas, then return to Srinagar for a relaxed evening.',
      timeline: [
        'Breakfast at the hotel.',
        'Experience the famous Gulmarg Gondola — Phase 1 (Kongdoori).',
        'Enjoy snow activities, skiing and snow play.',
        'Couple photography amidst the Himalayan landscapes.',
        'Return to Srinagar.',
        'Evening at leisure.',
        'Overnight in Srinagar.'
      ],
      stayLocation: 'Srinagar (Hotel Grand Mamta / Similar)',
      image: '/images/kashmir/gulmarg-gondola.jpg',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: '27 Dec',
      title: 'Day 7 | 27 December – Srinagar City Tour & Premium Houseboat Experience',
      route: 'Srinagar City → Mughal Gardens → Old Srinagar → Dal Lake Houseboat',
      durationNote: 'City Tour + Luxury Houseboat Check-in',
      intro: 'Tour Srinagar\'s Mughal Gardens — Shalimar Bagh and Nishat Bagh — plus an Old Srinagar Heritage Walk, shopping and cafés, before checking into your luxury Dal Lake houseboat for a special candlelight dinner.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Mughal Gardens, Shalimar Bagh, Nishat Bagh & Old Srinagar Heritage Walk.',
        'Shopping & Local Cafés.',
        'Return to Srinagar and check into a premium traditional Kashmiri houseboat (Akbar Houseboat / Similar).',
        'Enjoy a relaxing evening on Dal Lake.',
        'Special candlelight dinner arrangement.',
        'Overnight in Srinagar Houseboat.'
      ],
      stayLocation: 'Srinagar Houseboat (Akbar Houseboat / Similar)',
      image: '/images/kashmir/srinagar-houseboat.jpg',
      meals: 'Breakfast & Candlelight Dinner'
    },
    {
      day: 8,
      date: '28 Dec',
      title: 'Day 8 | 28 December – Departure | Until We Meet Again',
      route: 'Srinagar Houseboat → Srinagar Airport (SXR)',
      durationNote: 'Airport Transfer',
      intro: 'Enjoy breakfast on the houseboat, check out, and take your private transfer to Srinagar Airport with unforgettable winter memories of Kashmir.',
      timeline: [
        'Breakfast at the houseboat.',
        'Check out.',
        'Private transfer to Srinagar Airport.',
        'Depart with beautiful memories of Kashmir.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/kashmir.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Netra & partner a magical winter holiday in Kashmir with Wanderphilia!'
    }
  ],
  inclusions: [
    '6 Nights Accommodation in Super Deluxe Hotel (Centrally Located: Srinagar, Pahalgam & Gulmarg)',
    '1 Night Accommodation in Luxury Houseboat (Akbar Houseboat / Similar)',
    '8 Days Transportation in Private Sedan Car (Swift Dzire)',
    'Shikara Ride Experience on Dal Lake',
    'Gulmarg Gondola Phase 1 Tickets (Kongdoori)',
    'Special Candlelight Dinner Arrangement at Srinagar Houseboat',
    'All Driver, Toll & Parking Charges Included',
    'Wanderphilia assistance throughout the trip 24/7'
  ],
  exclusions: [
    'Union Taxi charges for Aru Valley, Betaab Valley, Chandanwari Valley & Drung Waterfall (payable directly on the spot; our chauffeur will guide you perfectly)',
    'Flight / Train tickets to and from Srinagar',
    'Gulmarg Gondola Phase 2 tickets, pony rides, skiing & personal snow activities',
    'Lunches & Dinners not mentioned in inclusions',
    'Monument entry fees, tips & personal expenses'
  ],
  thingsToCarry: [
    'Valid Government Photo ID (Aadhaar / Passport / Driving Licence)',
    'Heavy thermal wear, fleece layers, waterproof down jacket, woollen socks, gloves & snow boots',
    'Sunglasses (UV protected for snow glare), sunscreen & lip balm',
    'Personal medicines, power bank & camera',
    'Sufficient cash for Union Taxis (Aru, Betaab, Chandanwari, Drung) & local shopping'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 37625,
  baseAmount: 75250,
  gstPercentage: 5,
  gstAmount: 3763,
  finalQuotationAmount: 79013,
  childPricingNote: '₹37,625/- per person × 2 Adults = ₹75,250/- (+ 5% GST applicable extra). Note: Aru Valley, Betaab Valley, Chandanwari Valley & Drung Waterfall can only be done in a local Union Taxi and must be paid directly on the spot; our chauffeur will guide you perfectly.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};


export const vietnamAmritaRevisedManualItinerary: ManualItinerary = {
  id: 'vietnam-amrita-revised',
  slug: 'vietnam-amrita-revised',
  title: '9 Days Da Nang & Phu Quoc Escape Specially Curated for Mrs. Amrita',
  subtitle: '9D8N Da Nang, Ba Na Hills Golden Bridge, Hoi An, Phu Quoc, VinWonders & Island Hopping (16 Dec – 24 Dec)',
  duration: '8 Nights / 9 Days | 16 Dec – 24 Dec 2026',
  numNights: 8,
  numDays: 9,
  dates: '16 Dec – 24 Dec 2026',
  route: 'Da Nang (4N) → Ba Na Hills → Hoi An → Phu Quoc (4N) → VinWonders & Island Tour',
  routeSummary: '4N Da Nang | Ba Na Hills & Hoi An | 4N Phu Quoc | VinWonders & Island Tour',
  destination: 'Vietnam',
  travelStyle: '3-Star & 4-Star Curated Coastal & Island Escape',
  tripType: 'Customised Holiday (3 Adults)',
  leadName: 'Mrs. Amrita',
  vehicleType: '07-Seater Private Car + Joining Express Speedboat',
  mealPlan: 'Daily Breakfast at Hotel (Except Day 1)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-dreamy.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam/da-nang-coast.jpg'
  ],
  moments: [
    'Ba Na Hills Scenic Cable Car, Iconic Golden Bridge, French Village & Fantasy Park',
    'Da Nang Highlights: Han Bridge, Han Market, Dragon Bridge & Love Bridge',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest Basket Boat Ride & Hoi An Lantern Walk',
    'Vinpearl Safari Open Zoo, VinWonders Theme & Water Park & Grand World Phu Quoc',
    'Joining Speedboat Island Tour: Gam Ghi, Xuong & May Rut Islands',
    'World\'s Longest Over-Sea Hon Thom Cable Car & Aquatopia Water Park',
    'Kiss Bridge & Sunset Town Panoramic Sea Views in Phu Quoc'
  ],
  highlights: [
    '4 Nights in Da Nang + 4 Nights in Phu Quoc (Choice of 3-Star or 4-Star Hotels)',
    'Transfers on 07-Seater Private Car with English-Speaking Guide (As Mentioned)',
    'Ba Na Hills Cable Car, Golden Bridge, French Village & Fantasy Park',
    'Da Nang City Tour, Coconut Forest Basket Boat & Hoi An Ancient Town',
    'Vinpearl Safari, VinWonders Phu Quoc & Grand World',
    'Island Hopping Speedboat Tour, Hon Thom Cable Car, Aquatopia Water Park, Kiss Bridge & Sunset Town'
  ],
  accommodations: [
    { city: 'Da Nang (Option 1 – 3★)', nights: 4, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Triple Room (3-Star)' },
    { city: 'Phu Quoc (Option 1 – 3★)', nights: 4, hotelName: 'Nam Chau Stella Hotel / Similar', roomCategory: 'Family Superior (3-Star)' }
  ],
  options: [
    {
      id: '3-star-option',
      title: 'Option 1: 3-Star Tour Package',
      subtitle: 'Sepon Blue Hotel (Da Nang) + Nam Chau Stella Hotel (Phu Quoc)',
      badge: '3-Star Option',
      isDefault: true,
      perAdultPrice: 55900,
      adults: 3,
      kids: 0,
      baseAmount: 167700,
      gstPercentage: 5,
      gstAmount: 8385,
      tcsPercentage: 2,
      tcsAmount: 3354,
      finalQuotationAmount: 179439,
      childPricingNote: '3-Star Option: ₹55,900/- per person × 3 Adults = ₹1,67,700/- (+ 5% GST & 2% TCS applicable extra). Hotels: Sepon Blue Hotel (Triple Room) in Da Nang + Nam Chau Stella Hotel (Family Sup) in Phu Quoc.',
      accommodations: [
        { city: 'Da Nang', nights: 4, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Triple Room (3-Star)' },
        { city: 'Phu Quoc', nights: 4, hotelName: 'Nam Chau Stella Hotel / Similar', roomCategory: 'Family Superior (3-Star)' }
      ]
    },
    {
      id: '4-star-option',
      title: 'Option 2: 4-Star Tour Package',
      subtitle: 'Maximilian Hotel (Da Nang) + Tahiti Beach Hotel (Phu Quoc)',
      badge: '4-Star Upgrade',
      isDefault: false,
      perAdultPrice: 73080,
      adults: 3,
      kids: 0,
      baseAmount: 219240,
      gstPercentage: 5,
      gstAmount: 10962,
      tcsPercentage: 2,
      tcsAmount: 4385,
      finalQuotationAmount: 234587,
      childPricingNote: '4-Star Option: ₹73,080/- per person × 3 Adults = ₹2,19,240/- (+ 5% GST & 2% TCS applicable extra). Hotels: Maximilian Hotel (Deluxe) in Da Nang + Tahiti Beach Hotel (Deluxe Garden View) in Phu Quoc.',
      accommodations: [
        { city: 'Da Nang', nights: 4, hotelName: 'Maximilian Hotel / Similar', roomCategory: 'Deluxe Room (4-Star)' },
        { city: 'Phu Quoc', nights: 4, hotelName: 'Tahiti Beach Hotel / Similar', roomCategory: 'Deluxe Garden View (4-Star)' }
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Wed, 16 Dec',
      title: 'Day 1 | 16 Dec — Da Nang Arrival',
      route: 'Da Nang Airport (DAD) → Da Nang Hotel',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'Upon arrival at Da Nang Airport, meet your driver and transfer to your hotel for check-in (early check-in not included). Overnight stay in Da Nang.',
      timeline: [
        'Upon arrival at Da Nang Airport, meet your private driver.',
        'Transfer to your hotel for check-in (early check-in not included).',
        'Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Maximilian Hotel)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Thu, 17 Dec',
      title: 'Day 2 | 17 Dec — Ba Na Hills & Da Nang City Bridges',
      route: 'Da Nang → Ba Na Hills (Golden Bridge) → Da Nang Bridges & Han Market',
      durationNote: 'Driver + Guide (Full Day)',
      intro: 'After breakfast, depart for Ba Na Hills for a scenic cable car ride, Golden Bridge, French Village, and Fantasy Park. Return to Da Nang to visit Han Bridge, Han Market, Dragon Bridge, and Love Bridge.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and visit Han Bridge, Han Market, Dragon Bridge, and the romantic Love Bridge.',
        'Return to the hotel and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Maximilian Hotel)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: 'Fri, 18 Dec',
      title: 'Day 3 | 18 Dec — Da Nang, Coconut Forest & Hoi An Ancient Town',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'Driver + Guide (Full Day)',
      intro: 'Explore Linh Ung Pagoda (Lady Buddha), ride a traditional basket boat at Coconut Forest, and take a guided walking tour of lantern-lit Hoi An Ancient Town before returning to Da Nang.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Continue to Coconut Forest to take a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour: Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and enjoy the picturesque riverside atmosphere.',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Maximilian Hotel)',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: 'Sat, 19 Dec',
      title: 'Day 4 | 19 Dec — Da Nang Free Day at Leisure',
      route: 'Da Nang (Free Day — No Service)',
      durationNote: 'No Guide & No Driver',
      intro: 'Enjoy a completely free day in Da Nang to relax by the beach, explore cafés, or shop at your own pace. No guide and driver service on this day.',
      timeline: [
        'Breakfast at the hotel.',
        'Free day at leisure in Da Nang (no guide and driver on this day).',
        'Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Maximilian Hotel)',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: 'Sun, 20 Dec',
      title: 'Day 5 | 20 Dec — Da Nang to Phu Quoc Arrival',
      route: 'Da Nang Hotel → Da Nang Airport → Phu Quoc Airport → Phu Quoc Hotel',
      durationNote: 'Driver Only (Both Airport Transfers)',
      intro: 'After breakfast, transfer to Da Nang Airport for your flight to Phu Quoc. Upon arrival in Phu Quoc, meet your driver and transfer to your hotel for check-in.',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Da Nang Airport for the flight to Phu Quoc (flight ticket excluded).',
        'Upon arrival in Phu Quoc, transfer to the hotel for check-in (early check-in not included).',
        'Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Nam Chau Stella / Tahiti Beach Hotel)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Mon, 21 Dec',
      title: 'Day 6 | 21 Dec — Vinpearl Safari, VinWonders & Grand World',
      route: 'Phu Quoc Hotel → Vinpearl Safari → VinWonders → Grand World → Hotel',
      durationNote: 'Driver Only (Full Day)',
      intro: 'Enjoy a full day at Phu Quoc\'s top theme parks and wildlife attractions — Vinpearl Safari, VinWonders Phu Quoc, and Grand World — before returning to your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Vinpearl Safari, including the open zoo and a shared safari bus ride through the semi-wild area.',
        'Visit VinWonders Phu Quoc, featuring themed zones, exciting rides, a water park, and the Sea Shell Aquarium.',
        'Discover Grand World, a vibrant entertainment and cultural complex (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded).',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      sections: [
        {
          title: 'Important Ticket Note:',
          items: [
            'Entrance tickets only; internal buggy rides, coin-operated games, Fast Pass, and other optional services are excluded.'
          ]
        }
      ],
      stayLocation: 'Phu Quoc (Nam Chau Stella / Tahiti Beach Hotel)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: 'Tue, 22 Dec',
      title: 'Day 7 | 22 Dec — Southern Islands, Hon Thom Cable Car & Sunset Town',
      route: 'Phu Quoc → Gam Ghi, Xuong & May Rut Islands → Hon Thom → Sunset Town',
      durationNote: 'Driver + Guide (08:00 AM Start)',
      intro: 'Board a joining speedboat tour to Gam Ghi, Xuong, and May Rut Islands, ride the Hon Thom over-sea cable car to Aquatopia Water Park, and visit Kiss Bridge & Sunset Town.',
      timeline: [
        'Breakfast at the hotel.',
        '08:00 AM: Embark on a joining speedboat tour to Gam Ghi Island (coral reef views), Xuong Island (scenic seascapes), and May Rut Island (swimming & relaxation).',
        'Ride the Hon Thom Cable Car — the world\'s longest over-sea cable car — and enjoy water slides and attractions at Aquatopia Water Park.',
        'Visit Kiss Bridge and Sunset Town, famous for their striking architecture and panoramic sea views.',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Nam Chau Stella / Tahiti Beach Hotel)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: 'Wed, 23 Dec',
      title: 'Day 8 | 23 Dec — Phu Quoc Free Day at Leisure',
      route: 'Phu Quoc (Free Day — No Service)',
      durationNote: 'No Guide & No Driver',
      intro: 'Spend a relaxed free day on the island at your own pace. No guide and driver service on this day.',
      timeline: [
        'Breakfast at the hotel.',
        'Free day at leisure in Phu Quoc (no guide and driver on this day).',
        'Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Nam Chau Stella / Tahiti Beach Hotel)',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast'
    },
    {
      day: 9,
      date: 'Thu, 24 Dec',
      title: 'Day 9 | 24 Dec — Departure from Phu Quoc',
      route: 'Phu Quoc Hotel → Phu Quoc Airport (PQC)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'After breakfast and check-out (late check-out not included), transfer privately to the airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'Check-out from hotel (late check-out not included).',
        'Transfer to the airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Mrs. Amrita & family an unforgettable Da Nang & Phu Quoc holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '8 Nights Accommodation (4N Da Nang + 4N Phu Quoc) as per chosen 3-Star or 4-Star option',
    'Transfers on 07-seater private car',
    'Daily breakfast at the hotel (except Day 1)',
    'Ba Na Hills tour with Cable Car, Golden Bridge, French Village & Fantasy Park (no lunch)',
    'Da Nang City Tour (Linh Ung Pagoda, Han Bridge, Han Market, Dragon Bridge & Love Bridge)',
    'Coconut Forest basket boat ride & Hoi An Ancient Town walking tour',
    'VinWonders Phu Quoc & Vinpearl Safari entrance',
    'Grand World Phu Quoc visit (Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
    'Island tour with joining express speedboat (Gam Ghi, Xuong & May Rut Islands)',
    'Hon Thom Cable Car with Aquatopia Water Park',
    'Kiss Bridge and Sunset Town visit',
    'English-speaking guide as mentioned',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All International & Domestic Flight tickets, and meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD / 1 PAX / 1 DAY',
    'Lunch & Dinner with transfer',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; Tinh Hoa Show, Venice boat ride & Teddy Bear Museum at Grand World; internal buggy rides, Fast Pass & coin-operated games',
    'Early check-in / late check-out & other items not mentioned'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets & hotel vouchers',
    'Swimwear, quick-dry towel & flip-flops for Aquatopia Water Park & Island Speedboat Tour',
    'Comfortable walking shoes for Ba Na Hills & Hoi An Ancient Town',
    'Sunscreen, sunglasses, sun hat & power bank',
    'USD / VND cash for compulsory driver & guide tipping (5 USD/pax/day) & personal expenses'
  ],
  showWithoutTaxesInProposal: true,
  adults: 3,
  kids: 0,
  perAdultPrice: 55900,
  baseAmount: 167700,
  gstPercentage: 5,
  gstAmount: 8385,
  tcsPercentage: 2,
  tcsAmount: 3354,
  finalQuotationAmount: 179439,
  childPricingNote: 'Option 1 (3-Star): ₹55,900/pax | Option 2 (4-Star): ₹73,080/pax (for 3 Adults; + 5% GST & 2% TCS applicable extra). Select your preferred option when booking.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamShashwatManualItinerary: ManualItinerary = {
  id: 'vietnam-shashwat',
  slug: 'vietnam-shashwat',
  title: '7 Days Da Nang & Phu Quoc Family Escape Specially Curated for Mr. Shashwat',
  subtitle: '7D6N Da Nang, Ba Na Hills Golden Bridge, Hoi An, Phu Quoc, VinWonders & Island Tour (09 Jan – 15 Jan)',
  duration: '6 Nights / 7 Days | 09 Jan – 15 Jan',
  numNights: 6,
  numDays: 7,
  dates: '09 Jan – 15 Jan',
  route: 'Da Nang (3N) → Ba Na Hills → Hoi An → Phu Quoc (3N) → VinWonders & Island Tour',
  routeSummary: '3N Da Nang | Ba Na Hills & Hoi An | 3N Phu Quoc',
  destination: 'Vietnam',
  travelStyle: '3-Star & 4-Star Curated Coastal & Island Family Escape',
  tripType: 'Customised Family Holiday (4 Adults + 2 Kids: 5 yrs & 1 yr)',
  leadName: 'Mr. Shashwat',
  vehicleType: 'Van Transfers + SIC Coach & Express Speedboat Tours',
  mealPlan: 'Daily Breakfast (Except Day 1) + Hoi An Local Dinner (Day 3) + Hon Thom Buffet Lunch (Day 6)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-dreamy.png',
    '/images/vietnam/da-nang-coast.jpg'
  ],
  moments: [
    'Ba Na Hills Scenic Cable Car, Iconic Golden Bridge, French Village & Fantasy Park',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest Basket Boat Ride & Hoi An Lantern Walk with Dinner',
    'Vinpearl Safari Open Zoo, VinWonders Theme & Water Park & Grand World Phu Quoc',
    'Phu Quoc Joining Speedboat Tour: Gam Ghi, Xuong & May Rut Islands with Hon Thom Buffet Lunch',
    'World’s Longest Over-Sea Hon Thom Cable Car, Aquatopia Water Park & Kiss Bridge at Sunset Town'
  ],
  highlights: [
    '3N Da Nang + 3N Phu Quoc (Choice of 3-Star or 4-Star Hotel Options)',
    'Transfer on Van with English-Speaking Guide (As Mentioned)',
    'SIC Ba Na Hills Tour with Cable Car & Golden Bridge (No Lunch)',
    'SIC Linh Ung Pagoda, Coconut Forest & Hoi An Ancient Town with Local Dinner',
    'VinWonders Phu Quoc, Vinpearl Safari & Grand World Visit',
    'SIC Island Tour with Hon Thom Cable Car, Aquatopia Water Park & Buffet Lunch'
  ],
  accommodations: [
    { city: 'Da Nang (Option 1 – 3★)', nights: 3, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room (3-Star)' },
    { city: 'Phu Quoc (Option 1 – 3★)', nights: 3, hotelName: 'La Racine Grand World Hotel / Similar', roomCategory: 'Deluxe Room (other 3-star fully booked)' }
  ],
  options: [
    {
      id: '3-star-option',
      title: 'Option 1: 3-Star Tour Package',
      subtitle: 'Sepon Blue Hotel (Da Nang) + La Racine Grand World Hotel (Phu Quoc)',
      badge: '3-Star Option',
      isDefault: true,
      perAdultPrice: 57500,
      perKidPrice: 24500,
      adults: 4,
      kids: 1,
      baseAmount: 254500,
      gstPercentage: 5,
      gstAmount: 12725,
      tcsPercentage: 2,
      tcsAmount: 5090,
      finalQuotationAmount: 272315,
      childPricingNote: '3-Star Option: 4 Adults × ₹57,500/- + 1 Child (5 yrs, no extra bed) × ₹24,500/- + 1 Child (1 yr) FOC (extras paid by parents onsite) = ₹2,54,500/- (+ 5% GST & 2% TCS extra). Note: Other 3-star hotels in Phu Quoc are fully booked; no rooms/services reserved at this stage.',
      accommodations: [
        { city: 'Da Nang', nights: 3, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room (3-Star)' },
        { city: 'Phu Quoc', nights: 3, hotelName: 'La Racine Grand World Hotel / Similar', roomCategory: 'Deluxe Room (other 3-star fully booked)' }
      ]
    },
    {
      id: '4-star-option',
      title: 'Option 2: 4-Star Tour Package',
      subtitle: 'Canvas Hotel Classic King (Da Nang) + La Racine Grand World Hotel (Phu Quoc)',
      badge: '4-Star Upgrade',
      isDefault: false,
      perAdultPrice: 59500,
      perKidPrice: 24500,
      adults: 4,
      kids: 1,
      baseAmount: 262500,
      gstPercentage: 5,
      gstAmount: 13125,
      tcsPercentage: 2,
      tcsAmount: 5250,
      finalQuotationAmount: 280875,
      childPricingNote: '4-Star Option: 4 Adults × ₹59,500/- + 1 Child (5 yrs, no extra bed) × ₹24,500/- + 1 Child (1 yr) FOC (extras paid by parents onsite) = ₹2,62,500/- (+ 5% GST & 2% TCS extra). Note: No rooms or services reserved at this stage.',
      accommodations: [
        { city: 'Da Nang', nights: 3, hotelName: 'Canvas Hotel / Similar', roomCategory: 'Classic King (4-Star)' },
        { city: 'Phu Quoc', nights: 3, hotelName: 'La Racine Grand World Hotel / Similar', roomCategory: 'Deluxe Room' }
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: '09 Jan',
      title: 'Day 1 | 09 Jan — Da Nang Arrival',
      route: 'Da Nang Airport (DAD) → Da Nang Hotel',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'Upon arrival at Da Nang Airport, meet your driver and check in at your hotel (early check-in is not included). Evening free at leisure.',
      timeline: [
        'Upon arrival at Da Nang Airport, meet your driver.',
        'Transfer to Sepon Blue / Canvas Hotel and check in (early check-in is not included).',
        'Evening: Free at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Canvas Hotel)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '10 Jan',
      title: 'Day 2 | 10 Jan — Ba Na Hills & Golden Bridge',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      durationNote: 'SIC Tour (Full Day)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views, Golden Bridge, French Village, and Fantasy Park.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy the attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Canvas Hotel)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '11 Jan',
      title: 'Day 3 | 11 Jan — Da Nang, Coconut Forest & Hoi An Ancient Town',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'SIC Tour (With Local Dinner)',
      intro: 'After breakfast, visit Linh Ung Pagoda (Lady Buddha), take a basket boat ride at Coconut Forest, walk through lantern-lit Hoi An Ancient Town, and have a local dinner on SIC tour.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Continue to Coconut Forest to take a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour, visiting the iconic Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and picturesque riverside atmosphere, and have a local dinner on SIC tour.',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue / Canvas Hotel)',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '12 Jan',
      title: 'Day 4 | 12 Jan — Da Nang to Phu Quoc Arrival',
      route: 'Da Nang Hotel → Da Nang Airport → Phu Quoc Airport → Phu Quoc Hotel',
      durationNote: 'Driver Only (Both Airport Transfers)',
      intro: 'After breakfast, transfer to Da Nang Airport for your flight to Phu Quoc. Upon arrival in Phu Quoc, transfer to your hotel for check-in (early check-in not included).',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Da Nang Airport for the flight to Phu Quoc (flight ticket excluded).',
        'Upon arrival in Phu Quoc, transfer to La Racine Grand World Hotel / Similar for check-in (early check-in not included).',
        'Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (La Racine Grand World Hotel / Similar)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '13 Jan',
      title: 'Day 5 | 13 Jan — Vinpearl Safari, VinWonders & Grand World',
      route: 'Phu Quoc Hotel → Vinpearl Safari → VinWonders → Grand World → Hotel',
      durationNote: 'Driver Only (Full Day)',
      intro: 'After breakfast, enjoy a full day exploring Phu Quoc’s top attractions: Vinpearl Safari, VinWonders Phu Quoc, and Grand World before returning to your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Vinpearl Safari, including the open zoo and a shared safari bus ride through the semi-wild area.',
        'Visit VinWonders Phu Quoc, featuring themed zones, exciting rides, a water park, and the Sea Shell Aquarium.',
        'Discover Grand World, a vibrant entertainment and cultural complex (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded).',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      sections: [
        {
          title: 'Important Ticket Note:',
          items: [
            'Entrance tickets only; internal buggy rides, coin-operated games, Fast Pass, and other optional services are excluded.'
          ]
        }
      ],
      stayLocation: 'Phu Quoc (La Racine Grand World Hotel / Similar)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '14 Jan',
      title: 'Day 6 | 14 Jan — Phu Quoc Island Tour, Hon Thom Cable Car & Sunset Town',
      route: 'Phu Quoc → Gam Ghi, Xuong & May Rut Islands → Hon Thom → Sunset Town',
      durationNote: 'SIC Tour (08:00 AM · Includes Buffet Lunch)',
      intro: 'Embark on a joining speedboat tour to Gam Ghi, Xuong, and May Rut Islands, enjoy a buffet lunch on Hon Thom Island, ride the over-sea cable car to Aquatopia Water Park, and visit Kiss Bridge.',
      timeline: [
        'Breakfast at the hotel.',
        '08:00: Embark on a joining speedboat tour to Gam Ghi Island (coral reef views), Xuong Island (scenic seascapes), and May Rut Island (swimming and relaxation).',
        'Have a Buffet Lunch on Hon Thom Island.',
        'Ride the Hon Thom Cable Car — the world’s longest over-sea cable car — and enjoy water slides and attractions at Aquatopia Water Park.',
        'Visit Kiss Bridge and Sunset Town, famous for their striking architecture and panoramic sea views.',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (La Racine Grand World Hotel / Similar)',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast & Buffet Lunch'
    },
    {
      day: 7,
      date: '15 Jan',
      title: 'Day 7 | 15 Jan — Departure from Phu Quoc',
      route: 'Phu Quoc Hotel → Phu Quoc Airport (PQC)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'After check-out (late check-out not included), transfer privately to the airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'After check-out (late check-out not included), transfer to the airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
      signOff: 'Wishing Mr. Shashwat & family a wonderful Da Nang & Phu Quoc holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '6 Nights Hotel Accommodation (3N Da Nang + 3N Phu Quoc) as per chosen 3-Star or 4-Star option',
    'Transfer on Van',
    'Daily breakfast at the hotel (except Day 1)',
    'SIC Tour Ba Na Hills (no lunch)',
    'SIC Linh Ung Pagoda – Coconut Forest – Hoi An Ancient Town with local dinner',
    'VinWonders Phu Quoc & Vinpearl Safari',
    'Grand World Phu Quoc (Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
    'SIC Island Tour with Hon Thom Cable Car and Buffet Lunch',
    'English-speaking guide as mentioned',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All Flight tickets, meals NOT mentioned',
    'Tipping for driver and guide',
    'Lunch (except Day 6 Buffet Lunch) & Dinner with transfer (except Day 3 Hoi An local dinner)',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; Tinh Hoa Show, Venice boat ride & Teddy Bear Museum at Grand World; internal buggy rides, Fast Pass & coin-operated games',
    'Child (1 yr) extra expenses onsite (to be paid by parents onsite)',
    'Early check-in / late check-out & other items not mentioned (note: no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets & hotel vouchers',
    'Swimwear, quick-dry towel & baby/kids essentials for Aquatopia Water Park & Island Tour',
    'Comfortable walking shoes & light jacket for Ba Na Hills & Hoi An Ancient Town',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 1,
  perAdultPrice: 57500,
  perKidPrice: 24500,
  baseAmount: 254500,
  gstPercentage: 5,
  gstAmount: 12725,
  tcsPercentage: 2,
  tcsAmount: 5090,
  finalQuotationAmount: 272315,
  childPricingNote: 'Option 1 (3-Star): 4 Adults × ₹57,500/- + 1 Kid (5 yrs, no extra bed) × ₹24,500/- + 1 Kid (1 yr) FOC = ₹2,54,500/- | Option 2 (4-Star): 4 Adults × ₹59,500/- + 1 Kid (5 yrs, no extra bed) × ₹24,500/- + 1 Kid (1 yr) FOC = ₹2,62,500/- (+ 5% GST & 2% TCS extra).',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamShashwatRevisedManualItinerary: ManualItinerary = {
  id: 'vietnam-shashwat-revised',
  slug: 'vietnam-shashwat-revised',
  title: '8 Days Phu Quoc, Da Nang & Hanoi Family Escape Specially Curated for Mr. Shashwat',
  subtitle: '8D7N Phu Quoc, VinWonders & Island Tour, Da Nang, Ba Na Hills Golden Bridge, Hoi An & Hanoi (06 Jan – 13 Jan)',
  duration: '7 Nights / 8 Days | 06 Jan – 13 Jan',
  numNights: 7,
  numDays: 8,
  dates: '06 Jan – 13 Jan',
  route: 'Phu Quoc (3N) → Da Nang (3N) → Ba Na Hills → Hoi An → Hanoi (1N)',
  routeSummary: '3N Phu Quoc | 3N Da Nang | 1N Hanoi',
  destination: 'Vietnam',
  travelStyle: '4-Star Curated Island, Coastal & Heritage Family Escape',
  tripType: 'Customised Family Holiday (2 Adults + 1 Child: 5 yrs + 1 Infant: 1 yr)',
  leadName: 'Mr. Shashwat',
  vehicleType: 'Van Transfers + SIC Coach & Express Speedboat Tours',
  mealPlan: 'Daily Breakfast (Except Day 1) + Hon Thom Buffet Lunch (Day 3) + Hoi An Local Dinner (Day 6)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-dreamy.png',
    '/images/vietnam/da-nang-coast.jpg',
    '/images/vietnam/hanoi-heritage.jpg'
  ],
  moments: [
    'Vinpearl Safari Open Zoo, VinWonders Theme & Water Park & Grand World Phu Quoc',
    'Phu Quoc Joining Speedboat Tour: Gam Ghi, Xuong & May Rut Islands with Hon Thom Buffet Lunch',
    'World’s Longest Over-Sea Hon Thom Cable Car, Aquatopia Water Park & Kiss Bridge at Sunset Town',
    'Ba Na Hills Scenic Cable Car, Iconic Golden Bridge, French Village & Fantasy Park',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest Basket Boat Ride & Hoi An Lantern Walk with Dinner',
    'Hanoi City Tour: Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple, Old Quarter & Train Street'
  ],
  highlights: [
    '3N Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View) + 3N Da Nang (Maximilian Hotel — Deluxe) + 1N Hanoi (Sunway Hotel — Superior)',
    'Transfer on Van with English-Speaking Guide (As Mentioned)',
    'VinWonders Phu Quoc, Vinpearl Safari & Grand World Visit',
    'SIC Island Tour with Hon Thom Cable Car, Aquatopia Water Park & Buffet Lunch',
    'SIC Ba Na Hills Tour with Cable Car & Golden Bridge (No Lunch)',
    'SIC Linh Ung Pagoda, Coconut Forest & Hoi An Ancient Town with Local Dinner',
    'Guided Hanoi City Tour (Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple, Old Quarter & Train Street)'
  ],
  accommodations: [
    { city: 'Phu Quoc', nights: 3, hotelName: 'Tahiti Beach Hotel / Similar (4-Star)', roomCategory: 'Deluxe Partial Sea View' },
    { city: 'Da Nang', nights: 3, hotelName: 'Maximilian Hotel / Similar (4-Star)', roomCategory: 'Deluxe Room' },
    { city: 'Hanoi', nights: 1, hotelName: 'Sunway Hotel / Similar (4-Star)', roomCategory: 'Superior Room (Garden Flower fully booked)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '06 Jan',
      title: 'Day 1 | 06 Jan — Phu Quoc Arrival',
      route: 'Phu Quoc Airport (PQC) → Phu Quoc Hotel',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'Upon arrival in Phu Quoc, transfer to your hotel for check-in (early check-in not included). Overnight stay in Phu Quoc.',
      timeline: [
        'Upon arrival at Phu Quoc Airport, meet your driver.',
        'Transfer to Tahiti Beach Hotel / Similar for check-in (early check-in not included).',
        'Evening free at leisure. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '07 Jan',
      title: 'Day 2 | 07 Jan — Vinpearl Safari, VinWonders & Grand World',
      route: 'Phu Quoc Hotel → Vinpearl Safari → VinWonders → Grand World → Hotel',
      durationNote: 'Driver Only (Full Day)',
      intro: 'After breakfast, enjoy a full day exploring Phu Quoc’s top attractions: Vinpearl Safari, VinWonders Phu Quoc, and Grand World before returning to your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Vinpearl Safari, including the open zoo and a shared safari bus ride through the semi-wild area.',
        'Visit VinWonders Phu Quoc, featuring themed zones, exciting rides, a water park, and the Sea Shell Aquarium.',
        'Discover Grand World, a vibrant entertainment and cultural complex (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded).',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      sections: [
        {
          title: 'Important Ticket Note:',
          items: [
            'Entrance tickets only; internal buggy rides, coin-operated games, Fast Pass, and other optional services are excluded.'
          ]
        }
      ],
      stayLocation: 'Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '08 Jan',
      title: 'Day 3 | 08 Jan — Phu Quoc Island Tour, Hon Thom Cable Car & Sunset Town',
      route: 'Phu Quoc → Gam Ghi, Xuong & May Rut Islands → Hon Thom → Sunset Town',
      durationNote: 'SIC Tour (08:00 AM · Includes Buffet Lunch)',
      intro: 'After breakfast, embark on a joining speedboat tour to Gam Ghi, Xuong, and May Rut Islands, enjoy a buffet lunch on Hon Thom Island, ride the over-sea cable car to Aquatopia Water Park, and visit Kiss Bridge & Symphony of the Sea Show & Fireworks.',
      timeline: [
        'Breakfast at the hotel.',
        '08:00: Embark on a joining speedboat tour to Gam Ghi Island (coral reef views), Xuong Island (scenic seascapes), and May Rut Island (swimming and relaxation).',
        'Have a Buffet Lunch on Hon Thom Island.',
        'Ride the Hon Thom Cable Car — the world’s longest over-sea cable car — and enjoy water slides and attractions at Aquatopia Water Park.',
        'Visit Kiss Bridge and Sunset Town, famous for their striking architecture and panoramic sea views.',
        'Experience the spectacular Symphony of the Sea Show & Fireworks at Sunset Town.',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View)',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast & Buffet Lunch'
    },
    {
      day: 4,
      date: '09 Jan',
      title: 'Day 4 | 09 Jan — Phu Quoc to Da Nang Arrival',
      route: 'Phu Quoc Hotel → Phu Quoc Airport → Da Nang Airport → Da Nang Hotel',
      durationNote: 'Driver Only (Both Airport Transfers)',
      intro: 'After breakfast, transfer to Phu Quoc Airport for your flight to Da Nang. Upon arrival in Da Nang, transfer to your hotel for check-in (early check-in not included).',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Phu Quoc Airport for the flight to Da Nang (flight ticket excluded).',
        'Upon arrival in Da Nang, transfer to Maximilian Hotel / Similar for check-in (early check-in not included).',
        'Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '10 Jan',
      title: 'Day 5 | 10 Jan — Ba Na Hills & Golden Bridge',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      durationNote: 'SIC Tour (Full Day)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views, Golden Bridge, French Village, and Fantasy Park.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy the attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '11 Jan',
      title: 'Day 6 | 11 Jan — Da Nang, Coconut Forest & Hoi An Ancient Town',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'SIC Tour (With Local Dinner)',
      intro: 'After breakfast, explore Da Nang and Hoi An Ancient Town: Linh Ung Pagoda (Lady Buddha), Coconut Forest basket boat ride, Hoi An walking tour, and a local dinner on SIC tour.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Continue to Coconut Forest to take a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour, visiting the iconic Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and picturesque riverside atmosphere, and have a local dinner on SIC tour.',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '12 Jan',
      title: 'Day 7 | 12 Jan — Da Nang to Hanoi Arrival & City Tour',
      route: 'Da Nang Hotel → Da Nang Airport → Hanoi Airport → Hanoi City Tour → Hotel',
      durationNote: 'Driver (Da Nang Airport) + Driver & Guide (Hanoi)',
      intro: 'After breakfast, transfer to Da Nang Airport for your flight to Hanoi. Upon arrival in Hanoi, meet your guide, explore the city’s highlights, and check in to your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Da Nang Airport for the flight to Hanoi (flight ticket excluded).',
        'Upon arrival in Hanoi, meet your guide and begin exploring the city’s highlights.',
        'Discover the Temple of Literature, Vietnam’s first national university.',
        'Enjoy scenic Hoan Kiem Lake, visit Ngoc Son Temple, and explore the vibrant Old Quarter.',
        'Visit the famous Train Street (access is subject to local authority on the day; drinks paid on your own).',
        'Transfer to Sunway Hotel / Similar for check-in (early check-in not included) and enjoy your evening at leisure. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi (Sunway Hotel — Superior)',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: '13 Jan',
      title: 'Day 8 | 13 Jan — Departure from Hanoi',
      route: 'Hanoi Hotel → Hanoi Airport (HAN)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'After breakfast and check-out (late check-out not included), transfer to Hanoi Airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'After check-out (late check-out not included), transfer to the airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
      signOff: 'Wishing Mr. Shashwat & family a wonderful Phu Quoc, Da Nang & Hanoi holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '7 Nights 4-Star Hotel Accommodation: 3N Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View), 3N Da Nang (Maximilian Hotel — Deluxe) & 1N Hanoi (Sunway Hotel — Superior)',
    'Transfer on Van',
    'Daily breakfast at the hotel (except Day 1)',
    'VinWonders Phu Quoc & Vinpearl Safari',
    'Grand World Phu Quoc (Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
    'SIC Island Tour with Hon Thom Cable Car and Buffet Lunch',
    'Symphony of the Sea Show & Fireworks at Sunset Town (Day 3)',
    'SIC Tour Ba Na Hills (no lunch)',
    'SIC Linh Ung Pagoda – Coconut Forest – Hoi An Ancient Town with local dinner',
    'Hanoi City Tour (Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple, Old Quarter & Train Street)',
    'English-speaking guide as mentioned',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All Flight tickets, meals NOT mentioned',
    'Tipping for driver and guide (5 USD/pax/day with tour guide on PVT tour)',
    'Lunch (except Day 3 Buffet Lunch) & Dinner with transfer (except Day 6 Hoi An local dinner)',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; Tinh Hoa Show, Venice boat ride & Teddy Bear Museum at Grand World; internal buggy rides, Fast Pass & coin-operated games',
    'Train Street drinks & Child (1 yr) extra expenses onsite (to be paid by parents onsite)',
    'Early check-in / late check-out & other items not mentioned (note: no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets & hotel vouchers',
    'Swimwear, quick-dry towel & baby/kids essentials for Aquatopia Water Park & Island Tour',
    'Comfortable walking shoes & light jacket for Ba Na Hills, Hoi An & Hanoi',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 1,
  perAdultPrice: 69495,
  perKidPrice: 25459,
  baseAmount: 164449,
  gstPercentage: 5,
  gstAmount: 8222,
  tcsPercentage: 2,
  tcsAmount: 3289,
  finalQuotationAmount: 175960,
  childPricingNote: '4-Star Package: 2 Adults × ₹69,495/- + 1 Child (5 yrs, no extra bed) × ₹25,459/- + 1 Infant (1 yr) FOC (any extras to be paid by parents onsite) = ₹1,64,449/- (+ 5% GST & 2% TCS extra). Note: No rooms or services have been reserved at this stage.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamShashwatRevised2ManualItinerary: ManualItinerary = {
  id: 'vietnam-shashwat-revised-2',
  slug: 'vietnam-shashwat-revised-2',
  title: '7 Days Phu Quoc & Da Nang Family Escape Specially Curated for Mr. Shashwat',
  subtitle: '7D6N Phu Quoc, VinWonders & Island Tour, Da Nang, Ba Na Hills Golden Bridge & Hoi An (06 Jan – 12 Jan)',
  duration: '6 Nights / 7 Days | 06 Jan – 12 Jan',
  numNights: 6,
  numDays: 7,
  dates: '06 Jan – 12 Jan',
  route: 'Phu Quoc (3N) → Da Nang (3N) → Ba Na Hills → Hoi An',
  routeSummary: '3N Phu Quoc | 3N Da Nang | Ba Na Hills & Hoi An',
  destination: 'Vietnam',
  travelStyle: '4-Star Curated Island & Coastal Family Escape',
  tripType: 'Customised Family Holiday (2 Adults + 1 Child: 5 yrs + 1 Infant: 1 yr)',
  leadName: 'Mr. Shashwat',
  vehicleType: 'Van Transfers + SIC Coach & Express Speedboat Tours',
  mealPlan: 'Daily Breakfast (Except Day 1) + Hon Thom Buffet Lunch (Day 3) + Hoi An Local Dinner (Day 6)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-dreamy.png',
    '/images/vietnam/da-nang-coast.jpg'
  ],
  moments: [
    'Vinpearl Safari Open Zoo, VinWonders Theme & Water Park & Grand World Phu Quoc',
    'Phu Quoc Joining Speedboat Tour: Gam Ghi, Xuong & May Rut Islands with Hon Thom Buffet Lunch',
    'World’s Longest Over-Sea Hon Thom Cable Car, Aquatopia Water Park & Kiss Bridge at Sunset Town',
    'Ba Na Hills Scenic Cable Car, Iconic Golden Bridge, French Village & Fantasy Park',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest Basket Boat Ride & Hoi An Lantern Walk with Dinner'
  ],
  highlights: [
    '3N Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View) + 3N Da Nang (Maximilian Hotel — Deluxe)',
    'Transfer on Van with English-Speaking Guide (As Mentioned)',
    'VinWonders Phu Quoc, Vinpearl Safari & Grand World Visit',
    'SIC Island Tour with Hon Thom Cable Car, Aquatopia Water Park & Buffet Lunch',
    'SIC Ba Na Hills Tour with Cable Car & Golden Bridge (No Lunch)',
    'SIC Linh Ung Pagoda, Coconut Forest & Hoi An Ancient Town with Local Dinner'
  ],
  accommodations: [
    { city: 'Phu Quoc', nights: 3, hotelName: 'Tahiti Beach Hotel / Similar (4-Star)', roomCategory: 'Deluxe Partial Sea View' },
    { city: 'Da Nang', nights: 3, hotelName: 'Maximilian Hotel / Similar (4-Star)', roomCategory: 'Deluxe Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '06 Jan',
      title: 'Day 1 | 06 Jan — Phu Quoc Arrival',
      route: 'Phu Quoc Airport (PQC) → Phu Quoc Hotel',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'Upon arrival in Phu Quoc, transfer to your hotel for check-in (early check-in not included). Overnight stay in Phu Quoc.',
      timeline: [
        'Upon arrival at Phu Quoc Airport, meet your driver.',
        'Transfer to Tahiti Beach Hotel / Similar for check-in (early check-in not included).',
        'Evening free at leisure. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '07 Jan',
      title: 'Day 2 | 07 Jan — Vinpearl Safari, VinWonders & Grand World',
      route: 'Phu Quoc Hotel → Vinpearl Safari → VinWonders → Grand World → Hotel',
      durationNote: 'Driver Only (Full Day)',
      intro: 'After breakfast, enjoy a full day exploring Phu Quoc’s top attractions: Vinpearl Safari, VinWonders Phu Quoc, and Grand World before returning to your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Vinpearl Safari, including the open zoo and a shared safari bus ride through the semi-wild area.',
        'Visit VinWonders Phu Quoc, featuring themed zones, exciting rides, a water park, and the Sea Shell Aquarium.',
        'Discover Grand World, a vibrant entertainment and cultural complex (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded).',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      sections: [
        {
          title: 'Important Ticket Note:',
          items: [
            'Entrance tickets only; internal buggy rides, coin-operated games, Fast Pass, and other optional services are excluded.'
          ]
        }
      ],
      stayLocation: 'Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '08 Jan',
      title: 'Day 3 | 08 Jan — Phu Quoc Island Tour, Hon Thom Cable Car & Sunset Town',
      route: 'Phu Quoc → Gam Ghi, Xuong & May Rut Islands → Hon Thom → Sunset Town',
      durationNote: 'SIC Tour (08:00 AM · Includes Buffet Lunch)',
      intro: 'After breakfast, embark on a joining speedboat tour to Gam Ghi, Xuong, and May Rut Islands, enjoy a buffet lunch on Hon Thom Island, ride the over-sea cable car to Aquatopia Water Park, and visit Kiss Bridge.',
      timeline: [
        'Breakfast at the hotel.',
        '08:00: Embark on a joining speedboat tour to Gam Ghi Island (coral reef views), Xuong Island (scenic seascapes), and May Rut Island (swimming and relaxation).',
        'Have a Buffet Lunch on Hon Thom Island.',
        'Ride the Hon Thom Cable Car — the world’s longest over-sea cable car — and enjoy water slides and attractions at Aquatopia Water Park.',
        'Visit Kiss Bridge and Sunset Town, famous for their striking architecture and panoramic sea views.',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View)',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast & Buffet Lunch'
    },
    {
      day: 4,
      date: '09 Jan',
      title: 'Day 4 | 09 Jan — Phu Quoc to Da Nang Arrival',
      route: 'Phu Quoc Hotel → Phu Quoc Airport → Da Nang Airport → Da Nang Hotel',
      durationNote: 'Driver Only (Both Airport Transfers)',
      intro: 'After breakfast, transfer to Phu Quoc Airport for your flight to Da Nang. Upon arrival in Da Nang, transfer to your hotel for check-in (early check-in not included).',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Phu Quoc Airport for the flight to Da Nang (flight ticket excluded).',
        'Upon arrival in Da Nang, transfer to Maximilian Hotel / Similar for check-in (early check-in not included).',
        'Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '10 Jan',
      title: 'Day 5 | 10 Jan — Ba Na Hills & Golden Bridge',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      durationNote: 'SIC Tour (Full Day)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views, Golden Bridge, French Village, and Fantasy Park.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy the attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '11 Jan',
      title: 'Day 6 | 11 Jan — Da Nang, Coconut Forest & Hoi An Ancient Town',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'SIC Tour (With Local Dinner)',
      intro: 'After breakfast, explore Da Nang and Hoi An Ancient Town: Linh Ung Pagoda (Lady Buddha), Coconut Forest basket boat ride, Hoi An walking tour, and a local dinner on SIC tour.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Continue to Coconut Forest to take a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour, visiting the iconic Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and picturesque riverside atmosphere, and have a local dinner on SIC tour.',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '12 Jan',
      title: 'Day 7 | 12 Jan — Departure from Da Nang',
      route: 'Da Nang Hotel → Da Nang Airport (DAD)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'After breakfast and check-out (late check-out not included), transfer to Da Nang Airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'After check-out (late check-out not included), transfer to the airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
      signOff: 'Wishing Mr. Shashwat & family a wonderful Phu Quoc & Da Nang holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '6 Nights 4-Star Hotel Accommodation: 3N Phu Quoc (Tahiti Beach Hotel — Deluxe Partial Sea View) & 3N Da Nang (Maximilian Hotel — Deluxe)',
    'Transfer on Van',
    'Daily breakfast at the hotel (except Day 1)',
    'VinWonders Phu Quoc & Vinpearl Safari',
    'Grand World Phu Quoc (Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
    'SIC Island Tour with Hon Thom Cable Car and Buffet Lunch',
    'SIC Tour Ba Na Hills (no lunch)',
    'SIC Linh Ung Pagoda – Coconut Forest – Hoi An Ancient Town with local dinner',
    'English-speaking guide as mentioned',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All Flight tickets, meals NOT mentioned',
    'Tipping for driver and guide',
    'Lunch (except Day 3 Buffet Lunch) & Dinner with transfer (except Day 6 Hoi An local dinner)',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; Tinh Hoa Show, Venice boat ride & Teddy Bear Museum at Grand World; internal buggy rides, Fast Pass & coin-operated games',
    'Child (1 yr) extra expenses onsite (to be paid by parents onsite)',
    'Early check-in / late check-out & other items not mentioned (note: no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets & hotel vouchers',
    'Swimwear, quick-dry towel & baby/kids essentials for Aquatopia Water Park & Island Tour',
    'Comfortable walking shoes & light jacket for Ba Na Hills & Hoi An Ancient Town',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 1,
  perAdultPrice: 59499,
  perKidPrice: 25459,
  baseAmount: 144457,
  gstPercentage: 5,
  gstAmount: 7223,
  tcsPercentage: 2,
  tcsAmount: 2889,
  finalQuotationAmount: 154569,
  childPricingNote: '4-Star Package: 2 Adults × ₹59,499/- + 1 Child (5 yrs, no extra bed) × ₹25,459/- + 1 Infant (1 yr) FOC (any extras to be paid by parents onsite) = ₹1,44,457/- (+ 5% GST & 2% TCS extra). Note: No rooms or services have been reserved at this stage.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const himachalJainikManualItinerary: ManualItinerary = {
  id: 'himachal-jainik',
  slug: 'himachal-jainik',
  title: '6 Nights / 7 Days Himachal Tour Itinerary Specially Curated for Jainik',
  subtitle: '7D6N Manali, Sissu & Solang Valley, Kasol, Parvati Valley & Bir Billing Paragliding (16 Jan – 22 Jan)',
  duration: '6 Nights / 7 Days | 16 Jan – 22 Jan',
  numNights: 6,
  numDays: 7,
  dates: '16 Jan – 22 Jan',
  route: 'Ambala Cantt → Manali (3N) → Kasol (2N) → Bir Billing (1N) → Ambala Cantt',
  routeSummary: '3N Manali | 2N Kasol | 1N Bir Billing',
  destination: 'Himachal',
  travelStyle: 'Adventure & Leisure Escape',
  tripType: 'Customised Group Holiday (4 Adults)',
  leadName: 'Jainik',
  vehicleType: 'Private SUV (Toyota Rumion / Similar) — Ambala Cantt to Ambala Cantt',
  mealPlan: 'Jain Breakfast & Dinner (Except Day 1 Breakfast & Day 7 Dinner)',
  heroImage: '/images/himachal.jpg',
  galleryImages: [
    '/images/himachal.jpg',
    '/images/himachal_hero.jpg',
    '/images/Himachal1.jpg',
    '/images/himachal2.jpg',
    '/images/himachal3.jpg',
    '/images/himachal4.jpg'
  ],
  moments: [
    'Tandem Paragliding Flight from World-Renowned Billing Takeoff Site',
    'Scenic Mountain Drive Through the Iconic Atal Tunnel into Lahaul Valley',
    'Exploring the Turquoise Sissu Waterfall & High-Altitude Himalayan Landscapes',
    'Hadimba Devi Temple Walk Surrounded by Ancient Deodar Cedars in Old Manali',
    'Cosy Bohemian Café Hopping & Riverside Strolls in Old Manali & Kasol',
    'Peaceful Nature Trail from Kasol Along the Parvati River to Chalal Village',
    'Spiritual Visit to Sacred Manikaran Sahib Gurudwara & Natural Hot Springs',
    'Discovering Bir’s Serene Tibetan Monasteries & Watching Colourful Gliders Land'
  ],
  highlights: [
    '3N Manali (Hotel Conifer / Similar) + 2N Kasol (Royal Castle / Similar) + 1N Bir Billing (Hotel The Grand View / Similar)',
    'Pick Up & Drop from Ambala Cantt in Private SUV (Toyota Rumion / Similar)',
    'Atal Tunnel, Sissu Lake & Solang Valley Adventure Day',
    'Old Manali Cafés, Hadimba Devi Temple, Vashisth Village & Mall Road',
    'Kasol Riverside Cafés, Chalal Forest Trail & Manikaran Sahib Gurudwara',
    'Bir Tibetan Colony, Monasteries & Tandem Paragliding Flight at Bir Billing'
  ],
  accommodations: [
    { city: 'Manali', nights: 3, hotelName: 'Hotel Conifer / Similar', roomCategory: 'Deluxe Room' },
    { city: 'Kasol', nights: 2, hotelName: 'Royal Castle / Similar', roomCategory: 'Deluxe Room' },
    { city: 'Bir Billing', nights: 1, hotelName: 'Hotel The Grand View / Similar', roomCategory: 'Deluxe Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '16 Jan',
      title: 'Day 1 | 16 Jan — Ambala Cantt Evening Pickup (7:00 PM) & Drive to Manali (3:00 AM Arrival)',
      route: 'Ambala Cantt → Manali (Overnight Drive)',
      durationNote: 'Private Transfer (7:00 PM Pickup · 3:00 AM Manali Arrival)',
      intro: 'Reach Ambala Cantt by 7:00 PM in the evening, meet your private driver, and embark on an overnight drive reaching Manali by approx. 3:00 AM.',
      timeline: [
        'Reach Ambala Cantt in the evening around 7:00 PM and meet your private driver.',
        'Board your private SUV (Toyota Rumion / Similar) for the overnight drive to Manali.',
        'Arrive in Manali by approx. 3:00 AM and check into Hotel Conifer / Similar to rest and freshen up.'
      ],
      stayLocation: 'Manali (Hotel Conifer / Similar — ~3:00 AM Arrival)',
      image: '/images/himachal.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '17 Jan',
      title: 'Day 2 | 17 Jan — Sissu & Solang Valley | Adventure Day',
      route: 'Manali → Atal Tunnel → Sissu → Solang Valley → Manali',
      durationNote: 'Full Day Excursion',
      intro: 'A full day dedicated to adventure and beautiful Himalayan landscapes across Atal Tunnel, Sissu Lake, and Solang Valley.',
      timeline: [
        'Relish a hearty breakfast at the hotel to energize for the day’s experiences.',
        'A full day dedicated to adventure and beautiful Himalayan landscapes.',
        'Visit offbeat beautiful Sissu Lake via Atal Tunnel (dependent on weather conditions).',
        'Try tandem paragliding, subject to weather and operating conditions.',
        'Enjoy adventure activities available that day, such as ziplining or other seasonal activities.',
        'Take a scenic drive towards the Atal Tunnel and Lahaul side if conditions permit.',
        'Visit Sissu for mountain views and a relaxed café stop.',
        'Return to Manali by evening.',
        'In the evening, relish a delightful dinner at the hotel / local venue. Overnight in Manali.'
      ],
      stayLocation: 'Manali (Hotel Conifer / Similar)',
      image: '/images/himachal2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '18 Jan',
      title: 'Day 3 | 18 Jan — Manali | Hidden Trails & Local Experiences',
      route: 'Manali Local Sightseeing',
      durationNote: 'Relaxed Sightseeing Day',
      intro: 'Keep this day relaxed after your adventure day — explore Hadimba Devi Temple, Old Manali cafés, Vashisth Village, a scenic waterfall walk, and Mall Road.',
      timeline: [
        'Keep this day a little slower after the previous day’s adventure.',
        'Breakfast at the hotel / mountain café.',
        'Visit Hadimba Devi Temple, surrounded by beautiful cedar forests, and walk around Old Manali cafés and local streets.',
        'Visit Vashisth Village and explore traditional villages and lanes.',
        'Take a scenic walk toward a scenic waterfall.',
        'Enjoy a relaxed lunch and explore Mall Road in the evening.',
        'Optional: bonfire or live music at the stay, where permitted.',
        'In the evening, relish a delightful dinner at the hotel / local venue. Overnight in Manali.'
      ],
      stayLocation: 'Manali (Hotel Conifer / Similar)',
      image: '/images/himachal3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '19 Jan',
      title: 'Day 4 | 19 Jan — Kullu River Rafting | Kasol',
      route: 'Manali → Kullu → Kasol',
      durationNote: 'Scenic Drive & Optional Rafting',
      intro: 'Check out after breakfast and drive towards Kullu for optional Beas River rafting before continuing to riverside Kasol.',
      timeline: [
        'Check out after breakfast and drive towards Kullu.',
        'Head to the Beas River rafting zone around Pirdi or Babeli (optional rafting).',
        'Have lunch and continue towards Kasol.',
        'Check into Royal Castle / Similar, a riverside or mountain-view stay.',
        'Spend the evening exploring Kasol cafés and the riverside atmosphere.',
        'The Beas in the Kullu Valley is one of Himachal’s best-known recreational rafting stretches.',
        'In the evening, relish a delightful dinner at the hotel / local venue. Overnight in Kasol.'
      ],
      stayLocation: 'Kasol (Royal Castle / Similar)',
      image: '/images/himachal4.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '20 Jan',
      title: 'Day 5 | 20 Jan — Kasol | Parvati Valley Exploration',
      route: 'Kasol → Chalal → Manikaran → Kasol',
      durationNote: 'Valley Exploration Day',
      intro: 'Experience the relaxed side of the trip with a forest trail to Chalal, Manikaran Sahib Gurudwara, and optional Tosh.',
      timeline: [
        'Start with breakfast overlooking the mountains.',
        'Walk the forest trail to Chalal.',
        'Visit Manikaran Sahib Gurudwara and its natural hot springs.',
        'Enjoy the forest, river views and small cafés along the way.',
        'Continue towards Tosh if the group wants more village scenery and the road conditions are suitable.',
        'Return to Kasol and enjoy a relaxed evening with dinner.',
        'Overnight in Kasol.'
      ],
      stayLocation: 'Kasol (Royal Castle / Similar)',
      image: '/images/himachal5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '21 Jan',
      title: 'Day 6 | 21 Jan — Kasol to Bir-Billing | Café & Mountain Vibes',
      route: 'Kasol → Bir Billing',
      durationNote: 'Scenic Transfer & Monastery Walk',
      intro: 'After breakfast and check-out, drive to Bir, explore the Tibetan Colony and monasteries, and watch gliders land at sunset.',
      timeline: [
        'Breakfast and check out.',
        'Drive to Bir.',
        'Check into Hotel The Grand View / Similar with mountain views.',
        'Explore Bir’s Tibetan Colony, monasteries and cafés.',
        'Visit the paragliding landing site and watch the colourful gliders land.',
        'Sunset at a scenic viewpoint.',
        'Dinner and a relaxed evening with the group. Overnight in Bir.'
      ],
      stayLocation: 'Bir Billing (Hotel The Grand View / Similar)',
      image: '/images/himachal6.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: '22 Jan',
      title: 'Day 7 | 22 Jan — Bir-Billing Paragliding | Fly & Return',
      route: 'Bir Billing → Ambala Cantt',
      durationNote: 'Paragliding & Return Drop',
      intro: 'After an early breakfast, head to Billing for your included tandem paragliding flight, then begin your return journey to Ambala Cantt.',
      timeline: [
        'Early breakfast and check-out from Hotel The Grand View / Similar.',
        'Head towards Billing for a tandem paragliding experience.',
        'Fly with a qualified tandem pilot, subject to weather and wind conditions.',
        'Enjoy the landing-site atmosphere and celebrate the final adventure.',
        'Have lunch and begin the return journey to Ambala Cantt for your onward drop.'
      ],
      stayLocation: 'Ambala Cantt Drop — Tour Concludes',
      image: '/images/himachal_hero.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Jainik & friends an unforgettable Himachal adventure with Wanderphilia! 🏔️🪂'
    }
  ],
  inclusions: [
    '6 Nights Accommodation in Deluxe Hotels (Manali 3N, Kasol 2N, Bir Billing 1N)',
    'Private SUV (Toyota Rumion / Similar) for the whole trip from Ambala Cantt – Ambala Cantt',
    'Meals: Jain Breakfast & Dinner (Except for Day 1 Breakfast & Day 7 Dinner)',
    'Paragliding in Bir Billing included',
    'Driver Cum Guide, Fuel, Toll & Parking Charges included',
    'Wanderphilia assistance throughout the trip'
  ],
  exclusions: [
    'Additional Activities Optional: River Rafting in Kullu',
    'Day 1 Breakfast & Day 7 Dinner',
    'Any monument entry tickets or camera fees',
    'Personal expenses, laundry, tips or anything not mentioned in inclusions'
  ],
  thingsToCarry: [
    'Warm layered clothing, thermal wear, woollen cap & gloves',
    'Sturdy walking / trekking shoes with good grip',
    'Sunscreen, sunglasses, lip balm & reusable water bottle',
    'Personal medications & valid Photo ID (Aadhaar / Driving Licence)'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 29240,
  baseAmount: 116960,
  gstPercentage: 5,
  gstAmount: 5848,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 122808,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const himachalJainikOption2ManualItinerary: ManualItinerary = {
  id: 'himachal-jainik-option-2',
  slug: 'himachal-jainik-option-2',
  title: 'Manali – Kasol – Kullu Winter Escape Specially Curated for Jainik (Option 2)',
  subtitle: '6 Nights / 7 Days • Ambala Cantt – Manali (3N) – Kullu – Kasol (3N) – Ambala Cantt (16–22 Jan 2027)',
  duration: '6 Nights / 7 Days | 16 Jan – 22 Jan 2027',
  numNights: 6,
  numDays: 7,
  dates: '16 Jan – 22 Jan 2027',
  route: 'Ambala Cantt → Manali (3N) → Kullu → Kasol (3N) → Ambala Cantt',
  routeSummary: '3N Manali | 3N Kasol',
  destination: 'Himachal',
  travelStyle: 'Winter Mountain & Valley Escape',
  tripType: 'Customised Group Holiday (4 Adults · 2 Rooms)',
  leadName: 'Jainik',
  vehicleType: 'Private SUV (Toyota Rumion / Similar) — Ambala Cantt to Ambala Cantt',
  mealPlan: 'Breakfast + Dinner (MAP) at Both Hotels',
  heroImage: '/images/himachal.jpg',
  galleryImages: [
    '/images/himachal.jpg',
    '/images/himachal_hero.jpg',
    '/images/Himachal1.jpg',
    '/images/himachal2.jpg',
    '/images/himachal3.jpg',
    '/images/himachal4.jpg'
  ],
  moments: [
    'Snow Activities at Solang Valley & Scenic Drive to Atal Tunnel / Sissu',
    'Exploring Hadimba Temple, Old Manali Cafés & Mall Road at Leisure',
    'Scenic Drive via Kullu Valley Along the Beas River to Kasol',
    'Forest Walk to Chalal Village & Spiritual Visit to Manikaran Sahib Hot Springs',
    'Day Excursion to Scenic Tosh / Kalga–Pulga Villages in Parvati Valley'
  ],
  highlights: [
    '3 Nights in Manali at Hotel Conifer / Similar (2 Heated Rooms, Early Check-in Included)',
    '3 Nights in Kasol at Royal Castle / Similar (2 Heated Rooms, Room Heating Included)',
    'Private SUV (Toyota Rumion / Similar) Exclusively for 4 Adults (Ambala Cantt – Ambala Cantt)',
    'Daily Breakfast & Dinner (MAP) at Both Hotels Including Early/Packed Breakfast on 22 Jan',
    'Solang Valley Snow Day, Atal Tunnel / Sissu, Kullu, Chalal, Manikaran & Tosh / Kalga–Pulga'
  ],
  accommodations: [
    { city: 'Manali', nights: 3, hotelName: 'Hotel Conifer / Similar', roomCategory: '2 Heated Rooms (Early Check-in 17 Jan)' },
    { city: 'Kasol', nights: 3, hotelName: 'Royal Castle / Similar', roomCategory: '2 Heated Rooms (Heater / Electric Blanket)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Sat, 16 Jan',
      title: 'Day 1 | 16 Jan — Ambala Cantt Evening Pickup (7:00 PM) & Overnight Drive to Manali (3:00 AM Arrival)',
      route: 'Ambala Cantt → Manali (Overnight Drive)',
      durationNote: 'Private SUV Rumion (7:00 PM Pickup · 3:00 AM Arrival)',
      intro: 'Reach Ambala Cantt railway station in the evening around 7:00 PM, meet your private driver, and embark on an overnight drive reaching Manali by approx. 3:00 AM.',
      timeline: [
        'Arrival at Ambala Cantt railway station in the evening (~7:00 PM) and meet your private driver.',
        'Board your private SUV (Toyota Rumion / Similar) for the overnight drive to Manali.',
        'Arrive in Manali by approx. 3:00 AM (early morning) for hotel check-in and rest.'
      ],
      stayLocation: 'En route / Manali (~3:00 AM Arrival)',
      image: '/images/himachal.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Sun, 17 Jan',
      title: 'Day 2 | 17 Jan — Manali Early Check-in & Local Sightseeing',
      route: 'Manali Arrival & Local Sightseeing',
      durationNote: 'Early Check-in (3:00–4:30 AM) + Leisure Sightseeing',
      intro: 'Early morning arrival in Manali (approx. 3:00–4:30 AM) with guaranteed early check-in and rest, followed by local sightseeing at Hadimba Temple, Old Manali and Mall Road.',
      timeline: [
        'Arrive in Manali in the early hours (approx. 3:00–4:30 AM) with guaranteed early check-in at Hotel Conifer / Similar.',
        'Rest and freshen up in your heated rooms.',
        'Later, head out for local sightseeing covering Hadimba Devi Temple, Old Manali cafés, and Mall Road at leisure.',
        'Enjoy dinner at the hotel. Overnight in Manali.'
      ],
      stayLocation: 'Manali (Hotel Conifer / Similar)',
      image: '/images/himachal2.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: 'Mon, 18 Jan',
      title: 'Day 3 | 18 Jan — Solang Valley Snow Day & Atal Tunnel / Sissu',
      route: 'Manali → Solang Valley → Atal Tunnel / Sissu → Manali',
      durationNote: 'Full Day Snow & Mountain Excursion',
      intro: 'After breakfast, enjoy a full day for snow activities at Solang Valley, with a visit to Atal Tunnel / Sissu subject to road and weather conditions.',
      timeline: [
        'Breakfast at the hotel.',
        'Full day at Solang Valley for snow activities.',
        'Visit Atal Tunnel / Sissu, subject to road and weather conditions on the day (4x4 / local union taxi, if required, payable separately).',
        'Return to Manali by evening and enjoy dinner at the hotel. Overnight in Manali.'
      ],
      stayLocation: 'Manali (Hotel Conifer / Similar)',
      image: '/images/himachal3.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: 'Tue, 19 Jan',
      title: 'Day 4 | 19 Jan — Manali to Kasol via Kullu',
      route: 'Manali → Kullu → Kasol',
      durationNote: 'Scenic Drive & Afternoon Check-in',
      intro: 'After breakfast, drive from Manali to Kasol with en-route sightseeing in Kullu (time permitting) and check in at your Kasol hotel by afternoon.',
      timeline: [
        'Breakfast at the hotel and check-out from Manali.',
        'Drive to Kasol with sightseeing en route in Kullu, time permitting.',
        'Check in at Royal Castle / Similar in Kasol by afternoon.',
        'Evening at leisure followed by dinner at the hotel. Overnight in Kasol.'
      ],
      stayLocation: 'Kasol (Royal Castle / Similar)',
      image: '/images/himachal4.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: 'Wed, 20 Jan',
      title: 'Day 5 | 20 Jan — Kasol, Chalal Village & Manikaran Sahib',
      route: 'Kasol → Chalal → Manikaran → Kasol',
      durationNote: 'Valley Walk & Hot Springs',
      intro: 'After breakfast, walk the forest trail to Chalal village, visit Manikaran Sahib Gurudwara and its hot springs, and spend the evening in Kasol.',
      timeline: [
        'Breakfast at the hotel.',
        'Scenic walk to Chalal village along the Parvati River.',
        'Visit Manikaran Sahib Gurudwara and the natural hot springs.',
        'Spend time exploring Kasol town and cafés.',
        'Dinner at the hotel. Overnight in Kasol.'
      ],
      stayLocation: 'Kasol (Royal Castle / Similar)',
      image: '/images/himachal5.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: 'Thu, 21 Jan',
      title: 'Day 6 | 21 Jan — Tosh / Kalga–Pulga Day Excursion',
      route: 'Kasol → Tosh / Kalga–Pulga → Kasol',
      durationNote: 'Day Excursion (Weather Dependent)',
      intro: 'After breakfast, head out for a day excursion to Tosh / Kalga–Pulga (subject to road conditions), returning to Kasol for a relaxed evening.',
      timeline: [
        'Breakfast at the hotel.',
        'Day excursion to Tosh / Kalga–Pulga, subject to January road conditions (local transport beyond Barshaini, if required, as per actuals).',
        'Return to Kasol with the evening at leisure.',
        'Dinner at the hotel. Overnight in Kasol.'
      ],
      stayLocation: 'Kasol (Royal Castle / Similar)',
      image: '/images/himachal6.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 7,
      date: 'Fri, 22 Jan',
      title: 'Day 7 | 22 Jan — Kasol to Ambala Cantt Departure',
      route: 'Kasol → Ambala Cantt Railway Station',
      durationNote: 'Early Departure (6:30–7:00 AM for 4:00 PM Train)',
      intro: 'Check out after an early or packed breakfast, depart Kasol by 6:30–7:00 AM, and drive comfortably to Ambala Cantt for your 4:00 PM return train.',
      timeline: [
        'Early or packed breakfast at the hotel before 6:30–7:00 AM departure.',
        'Check out from Royal Castle / Similar and depart for Ambala Cantt.',
        'Drop at Ambala Cantt railway station comfortably before your approx. 4:00 PM return train.'
      ],
      stayLocation: 'Ambala Cantt Drop — Tour Concludes',
      image: '/images/himachal_hero.jpg',
      meals: 'Breakfast (Early / Packed)',
      signOff: 'Wishing Jainik & group a memorable winter trip across Manali, Kullu & Kasol with Wanderphilia! 🏔️❄️'
    }
  ],
  inclusions: [
    '6 Nights Accommodation in 2 Heated Rooms for 4 Adults: 3N Manali (Hotel Conifer / Similar with early check-in on 17 Jan) & 3N Kasol (Royal Castle / Similar)',
    'Room heating (central heating / heater / electric blanket) included in tariff',
    'Meals: Daily Breakfast & Dinner (MAP) at both hotels, including early/packed breakfast on 22 Jan',
    'Private SUV (Toyota Rumion / Similar) exclusively for the group from Ambala Cantt to Ambala Cantt',
    'Fuel, toll charges, parking, state taxes, Manali green tax & driver allowance, food and stay'
  ],
  exclusions: [
    'Train / Flight tickets & meals not mentioned (lunches)',
    'Local union taxi / 4x4 vehicle for Solang Valley or Atal Tunnel–Sissu (if required due to snow/weather)',
    'Local transport beyond Barshaini for Tosh / Kalga–Pulga (if charged separately)',
    'Adventure activities such as river rafting or paragliding (payable directly on spot)',
    'Rohtang Pass (closed in January), monument entry tickets & personal expenses'
  ],
  thingsToCarry: [
    'Heavy winter jacket, thermals, woollen cap, gloves & warm socks',
    'Waterproof snow/trekking shoes with good grip',
    'Sunscreen, sunglasses, lip balm & personal medications',
    'Valid Photo ID (Aadhaar / Driving Licence) & train tickets'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 26490,
  baseAmount: 105960,
  gstPercentage: 5,
  gstAmount: 5298,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 111258,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const rajasthanDeepmalaShahManualItinerary: ManualItinerary = {
  id: 'rajasthan-deepmala-shah',
  slug: 'rajasthan-deepmala-shah',
  title: 'Royal Rajasthan Wanderphilia Exclusive Specially Curated for Deepmala Shah',
  subtitle: 'Art, Culture, Adventure, Dining Experiences & Sunsets · 4 Nights / 5 Days in Jaipur (+ Ganges Wellness & Delhi Departure, 12–17 Feb)',
  duration: '4 Nights / 5 Days in Jaipur | 12 Feb – 17 Feb',
  numNights: 4,
  numDays: 6,
  dates: '12 Feb – 17 Feb',
  route: 'Dehradun (Ganges Yoga) ✈ Jaipur (4N — Lily Pool Heritage Mahal) → Delhi Departure',
  routeSummary: 'Ganges Wellness | 4N Jaipur (Lily Pool Heritage Mahal) | Delhi Drop',
  destination: 'Rajasthan',
  travelStyle: 'Wanderphilia Exclusive · Art, Culture, Adventure & Dining',
  tripType: 'Customised Private Holiday (2 Adults)',
  leadName: 'Deepmala Shah',
  vehicleType: 'Innova Crysta Throughout (Dehradun & Jaipur)',
  mealPlan: 'Daily Breakfast & Dinner + Curated Dining Experiences (Chokhi Dhani, Nahargarh & The Johri)',
  heroImage: '/images/Rajasthan/jaipur/amer-fort-jaipur.webp',
  galleryImages: [
    '/images/Rajasthan/jaipur/amer-fort-jaipur.webp',
    '/images/Rajasthan/jaipur/hawa-mahal-jaipur.webp',
    '/images/Rajasthan/jaipur/city-palace-jaipur.webp',
    '/images/Rajasthan/jaipur/nahargarh-fort-sunset.webp',
    '/images/Rajasthan/jaipur/jal-mahal-sunset.webp',
    '/images/Rajasthan/jaipur/albert-hall-museum.webp'
  ],
  moments: [
    'Morning Yoga Session by the Sacred Ganges in Dehradun / Rishikesh',
    'Chokhi Dhani Immersive Rajasthani Cultural & Traditional Dining Experience',
    'Traditional Elephant Ride at Amber Fort, Panna Meena Ka Kund & Jaigarh Fort',
    'Nahargarh Fort Sunset & Memorable Dining Overlooking the Pink City',
    'Sunrise Hot Air Balloon Experience Over Jaipur’s Landscapes & Heritage',
    'Guided Pink City Tour: Hawa Mahal, City Palace, Albert Hall, Birla Temple & Patrika Gate',
    'Intimate Culinary Finale Dining Experience at The Johri in Jaipur'
  ],
  highlights: [
    '4 Nights Stay at Lily Pool Heritage Mahal (Beautiful Premium Property in Jaipur)',
    'Innova Crysta Throughout in Dehradun & Jaipur with All Tolls, Parking & Driver Charges',
    'Daily Breakfast & Dinner Included',
    'Morning Yoga Session on the Ganges + Chokhi Dhani + Nahargarh Sunset Dining + The Johri',
    'Hot Air Balloon Experience in Jaipur & Traditional Elephant Ride at Amer Fort',
    'Dedicated Local Guide for 2 Days in Jaipur (Fort Tour & City Tour)'
  ],
  accommodations: [
    { city: 'Jaipur', nights: 4, hotelName: 'Lily Pool Heritage Mahal', roomCategory: 'Premium Heritage Stay (4 Nights)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '12 Feb',
      title: 'Day 1 | 12 Feb — A Morning of Wellness by the Ganges',
      route: 'Dehradun Hotel → Ganges Yoga Session',
      durationNote: 'Innova Crysta Pickup & Wellness Session',
      intro: 'Pick-up from your hotel and experience a serene morning Yoga Session on the banks of the Ganges.',
      timeline: [
        'Pick-up from your hotel in Innova Crysta.',
        'Experience a rejuvenating morning Yoga Session on the Ganges.',
        'Return transfer and time at leisure to prepare for your onward flight to Jaipur.'
      ],
      stayLocation: 'Dehradun (Self-Arranged / Pre-Jaipur)',
      image: '/images/Rajasthan/ganges-yoga-morning.jpg',
      meals: 'As per Dehradun stay'
    },
    {
      day: 2,
      date: '13 Feb',
      title: 'Day 2 | 13 Feb — From the Mountains to the Royal Pink City',
      route: 'Dehradun Airport ✈ Jaipur → Chokhi Dhani',
      durationNote: 'Airport Transfer, Flight & Evening Cultural Dining',
      intro: 'Transfer to Dehradun Airport for your flight to Jaipur, check into Lily Pool Heritage Mahal, explore colourful local markets, and enjoy Chokhi Dhani in the evening.',
      timeline: [
        'Hotel pickup and transfer to Dehradun Airport in Innova Crysta.',
        'Board your flight to Jaipur (airfare excluded).',
        'Arrival assistance at Jaipur Airport and private transfer to Lily Pool Heritage Mahal.',
        'Spend the afternoon relaxing and exploring Jaipur’s colourful local markets at your own pace.',
        'As evening approaches, head to Chokhi Dhani for an immersive Rajasthani cultural and dining experience celebrating traditions, folk performances, local flavours and hospitality.',
        'Overnight stay in Jaipur.'
      ],
      stayLocation: 'Jaipur (Lily Pool Heritage Mahal)',
      image: '/images/Rajasthan/jaipur/hawa-mahal-jaipur.webp',
      meals: 'Dinner (Chokhi Dhani)'
    },
    {
      day: 3,
      date: '14 Feb',
      title: 'Day 3 | 14 Feb — Royal Forts, Heritage & Magical Sunsets',
      route: 'Jaipur (Amber Fort → Panna Meena Ka Kund → Jaigarh → Jal Mahal → Nahargarh)',
      durationNote: 'Guided Fort Tour (Day 1 of 2-Day Guide) + Sunset Dining',
      intro: 'After a leisurely breakfast, meet your local guide to explore Amber Fort with a traditional elephant ride, Panna Meena Ka Kund, Jaigarh Fort, Jal Mahal, and Nahargarh Fort sunset dining.',
      timeline: [
        'Leisurely breakfast at Lily Pool Heritage Mahal.',
        'Meet your local guide and explore the majestic Amber Fort, known for its grand architecture and royal history.',
        'Experience the traditional elephant ride at Amber Fort (subject to availability and responsible operating practices).',
        'Discover the beautiful architectural stepwell, Panna Meena Ka Kund.',
        'Explore historic Jaigarh Fort overlooking the Aravalli hills.',
        'Stop for memorable photographs at picturesque Jal Mahal.',
        'As the day ends, head to Nahargarh Fort for a beautiful sunset and memorable dining experience overlooking the Pink City.',
        'Return to your hotel. Overnight stay in Jaipur.'
      ],
      stayLocation: 'Jaipur (Lily Pool Heritage Mahal)',
      image: '/images/Rajasthan/jaipur/nahargarh-fort-sunset.webp',
      meals: 'Breakfast & Dinner (Nahargarh Sunset Dining)'
    },
    {
      day: 4,
      date: '15 Feb',
      title: 'Day 4 | 15 Feb — Sunrise Adventures, Art & The Pink City’s Charms',
      route: 'Jaipur (Hot Air Balloon → Pink City Heritage & Optional Crafts)',
      durationNote: 'Sunrise Hot Air Balloon + Guided City Tour (Day 2 of 2-Day Guide)',
      intro: 'Start early with a sunrise Hot Air Balloon Experience over Jaipur, followed by a guided exploration of Hawa Mahal, City Palace, Albert Hall Museum, Birla Temple, Patrika Gate & Toran Dwar.',
      timeline: [
        'Early morning Hot Air Balloon Experience — witness sunrise and breathtaking aerial views of Jaipur’s landscapes and heritage (subject to weather conditions).',
        'Return to the hotel for breakfast before setting out on your guided exploration of Jaipur.',
        'Hawa Mahal — admire the iconic Palace of Winds.',
        'City Palace — discover Jaipur’s royal heritage and architecture.',
        'Albert Hall Museum — explore Rajasthan’s art, history and cultural treasures.',
        'Birla Temple — experience the serenity of this white-marble temple.',
        'Patrika Gate & Toran Dwar — beautiful architectural photo stops.',
        'Optional artistic stops: Anokhi Museum (traditional hand-block printing) & Blue Pottery Experience (craftsmanship).',
        'Return to your hotel for dinner. Overnight stay in Jaipur.'
      ],
      stayLocation: 'Jaipur (Lily Pool Heritage Mahal)',
      image: '/images/Rajasthan/jaipur/city-palace-jaipur.webp',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '16 Feb',
      title: 'Day 5 | 16 Feb — Leisure, Local Discoveries & A Grand Culinary Finale',
      route: 'Jaipur Markets → The Johri Dining Experience',
      durationNote: 'Leisure Day & Fine Heritage Dining',
      intro: 'Enjoy a relaxed morning, browse Jaipur’s vibrant bazaars for handicrafts, jewellery and textiles, and celebrate your evening with a special dining experience at The Johri.',
      timeline: [
        'Enjoy a relaxed morning and a leisurely breakfast at Lily Pool Heritage Mahal.',
        'Spend the day discovering Jaipur’s vibrant local markets — exploring traditional handicrafts, jewellery, textiles and souvenirs.',
        'In the evening, enjoy a special dining experience at The Johri, celebrating Rajasthan’s culinary heritage in an intimate and elegant setting.',
        'Overnight stay in Jaipur.'
      ],
      stayLocation: 'Jaipur (Lily Pool Heritage Mahal)',
      image: '/images/Rajasthan/jaipur/albert-hall-museum.webp',
      meals: 'Breakfast & Dinner (The Johri)'
    },
    {
      day: 6,
      date: '17 Feb',
      title: 'Day 6 | 17 Feb — Departure to Delhi for International Flight to Canada',
      route: 'Jaipur → Delhi Airport (DEL)',
      durationNote: 'Private Transfer in Innova Crysta',
      intro: 'After breakfast, check out from Lily Pool Heritage Mahal and proceed with your private transfer to Delhi for your onward international flight to Canada.',
      timeline: [
        'Enjoy breakfast at Lily Pool Heritage Mahal and complete check-out formalities.',
        'Proceed in your private Innova Crysta to Delhi for your onward international flight to Canada.'
      ],
      stayLocation: 'Delhi Departure — Tour Concludes',
      image: '/images/Rajasthan/jaipur/jal-mahal-sunset.webp',
      meals: 'Breakfast',
      signOff: 'Wishing Deepmala Shah a truly royal and unforgettable Rajasthan experience with Wanderphilia! 👑✨'
    }
  ],
  inclusions: [
    '4 Nights Accommodation at Lily Pool Heritage Mahal (Beautiful Premium Property in Jaipur)',
    'Meals: Daily Breakfast & Dinner',
    'Transportation in Dehradun & Jaipur in Innova Crysta throughout',
    'Morning Yoga Session on the Ganges (Day 1)',
    'Chokhi Dhani Cultural & Dining Experience in Jaipur',
    'Elephant Ride Experience at Amer Fort',
    'Hot Air Balloon Experience in Jaipur',
    'Nahargarh Fort Sunset Dining Experience',
    'Special Dining Experience at The Johri',
    'Guide for 2 Days in Jaipur for the City Tour & Fort Tour',
    'All sightseeing as mentioned in the itinerary',
    'Toll, parking & driver charges all included',
    'Wanderphilia assistance throughout the trip'
  ],
  exclusions: [
    '5% GST is applicable extra on total package cost.',
    'Flight tickets (Dehradun–Jaipur domestic flight & international airfare) and rail tickets.',
    'Monument entry tickets, museum entry fees and camera charges not explicitly listed.',
    'Optional activities: Anokhi Museum & Blue Pottery Experience.',
    'Lunches and personal beverages/refreshments.',
    'Any personal expenses like laundry, room service, telephone calls, tips or gratuities.',
    'Anything not explicitly mentioned under Inclusions.'
  ],
  thingsToCarry: [
    'Valid Passport & Government Photo ID proofs',
    'Comfortable walking shoes for fort and palace tours',
    'Light cottons for daytime + warm jacket/shawl for early-morning Hot Air Balloon & February evenings',
    'Sunscreen, sunglasses, hat & camera'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 66354,
  baseAmount: 132708,
  gstPercentage: 5,
  gstAmount: 6635,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 139343,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const uttarakhandDarshanWeddingManualItinerary: ManualItinerary = {
  id: 'uttarakhand-darshan-wedding',
  slug: 'uttarakhand-darshan-wedding',
  title: 'Uttarakhand Triyuginarayan Wedding Special Trip Specially Curated for Darshan',
  subtitle: '2 Nights / 3 Days · Haridwar → Guptkashi / Sitapur → Triyuginarayan Temple Wedding → Rishikesh → Haridwar (10–12 Mar 2027)',
  duration: '2 Nights / 3 Days | 10 Mar – 12 Mar 2027',
  numNights: 2,
  numDays: 3,
  dates: '10 Mar – 12 Mar 2027',
  route: 'Haridwar → Guptkashi / Sitapur (2N) → Triyuginarayan Temple → Rishikesh → Haridwar',
  routeSummary: '2N Guptkashi / Sitapur | Triyuginarayan Wedding | 20 Adults',
  destination: 'Uttarakhand',
  travelStyle: 'Triyuginarayan Temple Wedding Special · 2 Hotel Options',
  tripType: 'Customised Wedding Group (20 Adults · 10 Rooms)',
  leadName: 'Darshan',
  vehicleType: '2 × 12-Seater Tempo Travellers (Haridwar – Haridwar)',
  mealPlan: 'Night 1: Hi-Tea & Dinner | Day 2: Breakfast, Lunch, Hi-Tea & Dinner | Day 3: Breakfast',
  heroImage: '/images/uttarakhand/triyuginarayan-wedding.jpg',
  galleryImages: [
    '/images/uttarakhand/triyuginarayan-wedding.jpg',
    '/images/uttarakhand/triyuginarayan-temple.jpg',
    '/images/uttarakhand/guptkashi-mountain-retreat.jpg',
    '/images/uttarakhand/haridwar-ghats.jpg',
    '/images/uttarakhand/rishikesh-ganga-bridge.jpg',
    '/images/Rajasthan/ganges-yoga-morning.jpg'
  ],
  moments: [
    'Sacred Wedding Ceremony at Historic Triyuginarayan Temple with Pooja Samagri & Pandit Arrangement',
    'Celebratory Haldi Ceremony with Decoration & DJ at the Hotel for All 20 Guests',
    'Evening Hi-Tea Gatherings on Both Nights Amidst the Garhwal Himalayas',
    'Scenic Mountain Drive from Haridwar to Guptkashi / Sitapur & Return via Rishikesh'
  ],
  highlights: [
    '2 Nights Stay in 10 Mix-Category Rooms for 20 Adults (Check-in: 10 Mar | Check-out: 12 Mar 2027)',
    'Choice of 2 Hotel Packages: Manni Shree Hotel (₹13,750/pp) or Village Retreat Hotel (₹25,500/pp)',
    '2 × 12-Seater Tempo Travellers for All Transfers & Wedding Day Sightseeing (Haridwar – Haridwar)',
    'Special Wedding Inclusions: Haldi Decoration & DJ, Pooja Samagri & Pandit Arrangement, Hi-Tea & Day 2 Lunch',
    'All Tolls, Parking & Driver Food/Allowance Included'
  ],
  accommodations: [
    { city: 'Guptkashi / Sonprayag Sitapur (Option 1)', nights: 2, hotelName: 'Manni Shree Hotel / Similar', roomCategory: '10 Mix Categories (Double Sharing · 20 Pax)' }
  ],
  options: [
    {
      id: 'manni-shree-option',
      title: 'Option 1: Manni Shree Hotel (Sonprayag / Sitapur)',
      subtitle: 'Manni Shree Hotel, Guptkashi / Sitapur · 10 Mix Rooms (20 Pax)',
      badge: 'Option 1 · ₹13,750/pp',
      isDefault: true,
      perAdultPrice: 13750,
      adults: 20,
      kids: 0,
      baseAmount: 275000,
      gstPercentage: 5,
      gstAmount: 13750,
      tcsPercentage: 0,
      tcsAmount: 0,
      finalQuotationAmount: 288750,
      accommodations: [
        { city: 'Guptkashi / Sonprayag Sitapur', nights: 2, hotelName: 'Manni Shree Hotel / Similar', roomCategory: '10 Mix Categories (20 Pax · Check-in 10 Mar, Check-out 12 Mar)' }
      ],
      inclusions: [
        'Pick up from Haridwar and drop at Haridwar via Rishikesh',
        '2 Nights / 3 Days Hotel Accommodation at Manni Shree Hotel (10 Mix Categories for 20 Pax)',
        'Meals: Night 1 (Hi-Tea, Dinner + Breakfast), Night 2 (Hi-Tea, Lunch, Dinner + Breakfast)',
        '2 × 12-Seater Tempo Travellers for transfers & sightseeing as per itinerary',
        'Haldi Decoration & DJ at Manni Shree Hotel (2nd Night)',
        'Pooja Samagri & Pandit Arrangement (2nd Night / Wedding Day)',
        'All toll, parking, driver accommodation, food and allowance'
      ]
    },
    {
      id: 'village-retreat-option',
      title: 'Option 2: Village Retreat Hotel (Sitapur)',
      subtitle: 'Village Retreat Hotel, Sitapur · 10 Mix Rooms (20 Pax)',
      badge: 'Option 2 · ₹25,500/pp',
      isDefault: false,
      perAdultPrice: 25500,
      adults: 20,
      kids: 0,
      baseAmount: 510000,
      gstPercentage: 5,
      gstAmount: 25500,
      tcsPercentage: 0,
      tcsAmount: 0,
      finalQuotationAmount: 535500,
      accommodations: [
        { city: 'Sitapur', nights: 2, hotelName: 'Village Retreat Hotel / Similar', roomCategory: '10 Mix Categories (20 Pax · Check-in 10 Mar, Check-out 12 Mar)' }
      ],
      inclusions: [
        'Pick up from Haridwar and drop at Haridwar via Rishikesh',
        '2 Nights / 3 Days Hotel Accommodation at Village Retreat Hotel (10 Mix Categories for 20 Pax)',
        'Meals: Night 1 (Hi-Tea, Dinner + Breakfast), Night 2 (Hi-Tea, Lunch, Dinner + Breakfast)',
        '2 × 12-Seater Tempo Travellers for transfers & sightseeing as per itinerary',
        'Haldi Decoration & DJ at Village Retreat Hotel (2nd Night)',
        'Pooja Samagri & Pandit Arrangement at Temple (2nd Night / Wedding Day)',
        'All toll, parking, driver accommodation, food and allowance'
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Wed, 10 Mar 2027',
      title: 'Day 1 | 10 Mar — Haridwar Pickup & Transfer to Guptkashi / Sitapur',
      route: 'Haridwar → Guptkashi / Sitapur',
      durationNote: '2 × 12-Seater Tempo Travellers',
      intro: 'Pick up from Haridwar and embark on a scenic Himalayan drive to Guptkashi / Sitapur. Check in to your hotel, unwind with evening Hi-Tea, and enjoy dinner.',
      timeline: [
        'Pick up from Haridwar in 2 × 12-Seater Tempo Travellers.',
        'Scenic drive towards Guptkashi / Sitapur.',
        'Check in to the hotel (10 Mix-Category Rooms for 20 Adults).',
        'Evening Hi-Tea at the hotel.',
        'Dinner and overnight stay at the hotel.'
      ],
      stayLocation: 'Guptkashi / Sitapur (Manni Shree / Village Retreat)',
      image: '/images/uttarakhand/haridwar-ghats.jpg',
      meals: 'Hi-Tea & Dinner'
    },
    {
      day: 2,
      date: 'Thu, 11 Mar 2027',
      title: 'Day 2 | 11 Mar — Haldi & DJ Celebration, Triyuginarayan Temple Wedding & Lunch',
      route: 'Hotel (Haldi & DJ) → Triyuginarayan Temple (Wedding) → Hotel (Lunch & Dinner)',
      durationNote: 'Haldi, DJ & Wedding Day · 2 × 12-Seater Tempo Travellers',
      intro: 'Begin the auspicious day with Breakfast and Haldi Ceremony with Decoration & DJ together at the hotel, proceed to Triyuginarayan Temple for the Sacred Wedding Ceremony, return to the hotel for Lunch, followed by Evening Hi-Tea & Dinner.',
      timeline: [
        'Breakfast at the hotel.',
        'Morning Haldi Ceremony with Decoration & DJ celebration together at the hotel.',
        'Proceed in 2 × 12-Seater Tempo Travellers to Triyuginarayan Temple for the Sacred Wedding Ceremony.',
        'Sacred Wedding Ceremony at Triyuginarayan Temple with complete Pooja Samagri and Pandit arrangement.',
        'Return to the hotel and enjoy Lunch.',
        'Evening Hi-Tea at the hotel.',
        'Dinner and overnight stay at the hotel.'
      ],
      stayLocation: 'Guptkashi / Sitapur (Manni Shree / Village Retreat)',
      image: '/images/uttarakhand/triyuginarayan-wedding.jpg',
      meals: 'Breakfast, Lunch, Hi-Tea & Dinner'
    },
    {
      day: 3,
      date: 'Fri, 12 Mar 2027',
      title: 'Day 3 | 12 Mar — Guptkashi / Sitapur to Haridwar via Rishikesh',
      route: 'Guptkashi / Sitapur → Rishikesh → Haridwar',
      durationNote: 'Departure · 2 × 12-Seater Tempo Travellers',
      intro: 'Enjoy breakfast at the hotel, check out, and drive back to Haridwar via Rishikesh carrying cherished wedding memories.',
      timeline: [
        'Breakfast at the hotel and check-out formalities.',
        'Depart from Guptkashi / Sitapur in 2 × 12-Seater Tempo Travellers.',
        'Scenic return drive via Rishikesh to Haridwar for onward departure.'
      ],
      stayLocation: 'Haridwar Drop — Tour Concludes',
      image: '/images/uttarakhand/rishikesh-ganga-bridge.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Darshan & family a blessed and joyous Triyuginarayan Temple Wedding with Wanderphilia! 💐🛕✨'
    }
  ],
  inclusions: [
    'Pick up from Haridwar and drop at Haridwar via Rishikesh',
    'Hotel accommodation for 02 Nights / 03 Days in 10 Mix Categories (20 Adults, Double Sharing)',
    'Meals: Night 1 (Hi-Tea, Dinner + Breakfast), Night 2 (Hi-Tea, Lunch, Dinner + Breakfast)',
    '2 × 12-Seater Tempo Travellers for transfers & sightseeing as per itinerary only',
    'Haldi Decoration & DJ at the hotel (2nd Night)',
    'Pooja Samagri and Pandit Arrangement',
    'All toll, parking, driver accommodation, food and allowance'
  ],
  exclusions: [
    'GST 5% applicable extra',
    'Any type of train and flight tickets',
    'Extra sightseeing (Neelkanth Temple, Lakhamandal, Ukhimath, Kalimath, Chopta, Auli)',
    'Note: Anything not mentioned in the inclusions is excluded'
  ],
  thingsToCarry: [
    'Valid Government Photo ID proofs for all 20 guests',
    'Traditional wedding attire, warm shawls / jackets & comfortable footwear',
    'Personal medications & power bank'
  ],
  paymentTerms: [
    'As per Hotel Policy, room holding does not mean that the room is confirmed.',
    'Booking will be confirmed after receiving 20% amount in advance.',
    '50% payable before 07 days of arrival.',
    'Modification or amendment will be accepted in compliance with the cancellation policy.'
  ],
  showWithoutTaxesInProposal: true,
  adults: 20,
  kids: 0,
  perAdultPrice: 13750,
  baseAmount: 275000,
  gstPercentage: 5,
  gstAmount: 13750,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 288750,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const kashmirAditiManualItinerary: ManualItinerary = {
  id: 'kashmir-aditi',
  slug: 'kashmir-aditi',
  title: 'Kashmir Escape Wanderphilia Exclusive Specially Curated for Aditi',
  subtitle: '5 Days / 4 Nights | Srinagar • Gulmarg • Pahalgam · Snow & Valley Experience (11 Feb – 15 Feb)',
  duration: '4 Nights / 5 Days | 11 Feb – 15 Feb',
  numNights: 4,
  numDays: 5,
  dates: '11 Feb – 15 Feb',
  route: 'Srinagar (1N) → Gulmarg (1N) → Pahalgam (1N) → Srinagar Houseboat (1N) → Srinagar',
  routeSummary: '1N Srinagar | 1N Gulmarg | 1N Pahalgam | 1N Srinagar Houseboat',
  destination: 'Kashmir',
  travelStyle: 'Snow & Valley Experience · Super Deluxe Stay',
  tripType: 'Customised Private Holiday (4 Adults · 1 Room Quad Sharing)',
  leadName: 'Aditi',
  vehicleType: 'Private SUV for 5 Days (Airport Transfers & Sightseeing)',
  mealPlan: 'Breakfast & Dinner (Except Day 1 Breakfast & Day 5 Dinner)',
  heroImage: '/images/kashmir/gulmarg-winter-snow.jpg',
  galleryImages: [
    '/images/kashmir/gulmarg-winter-snow.jpg',
    '/images/kashmir/gulmarg-gondola.jpg',
    '/images/kashmir/pahalgam-betaab-snow.jpg',
    '/images/kashmir/pahalgam-lidder-valley.jpg',
    '/images/kashmir/srinagar-houseboat.jpg',
    '/images/kashmir.jpg'
  ],
  moments: [
    'Serene Sunset Shikara Ride on Dal Lake Surrounded by Floating Gardens & Zabarwan Peaks',
    'Scenic Gulmarg Gondola Ride (Phase 1) & Snow Activities Across Winter Landscapes',
    'Exploring the Alpine Valleys of Pahalgam — Aru Valley, Betaab Valley & Lidder River',
    'Traditional Kashmiri Houseboat Overnight Experience on Dal / Nigeen Lake'
  ],
  highlights: [
    '3 Nights Accommodation in Super Deluxe Property + 1 Night Traditional Houseboat Experience (1 Room Quad Sharing)',
    'Private SUV Transportation for All 5 Days with Tolls & Driver Charges Included',
    'Meals: Breakfast & Dinner (Except Day 1 Breakfast & Day 5 Dinner)',
    'Shikara Ride on Dal Lake & Gulmarg Gondola Phase 1 Tickets Included',
    'Wanderphilia Assistance Throughout the Trip'
  ],
  accommodations: [
    { city: 'Srinagar', nights: 1, hotelName: 'Hotel Grand Mamta / Similar', roomCategory: '1 Room (Quad Sharing · Super Deluxe)' },
    { city: 'Gulmarg', nights: 1, hotelName: 'Shawn Inn By Stay Pattern / Similar', roomCategory: '1 Room (Quad Sharing · Super Deluxe)' },
    { city: 'Pahalgam', nights: 1, hotelName: 'Hotel Pahalgam Shore / Similar', roomCategory: '1 Room (Quad Sharing · Super Deluxe)' },
    { city: 'Srinagar Houseboat', nights: 1, hotelName: 'Premium Houseboat', roomCategory: '1 Room (Quad Sharing)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '11 Feb',
      title: 'Day 1 | 11 Feb — Welcome to Kashmir – Srinagar & Dal Lake Shikara Ride',
      route: 'Srinagar Airport → Srinagar Hotel & Dal Lake',
      durationNote: 'Private SUV & Shikara Ride Included',
      intro: 'Arrive at Srinagar Airport, check into your Super Deluxe stay, explore Srinagar’s local attractions, and enjoy a serene Shikara ride on Dal Lake.',
      timeline: [
        'Arrival at Srinagar Airport and meet your private SUV driver.',
        'Transfer to your Super Deluxe property in Srinagar and check in (1 Room Quad Sharing).',
        'Explore Srinagar’s local attractions and Mughal Gardens.',
        'Enjoy a scenic Shikara ride on Dal Lake.',
        'Dinner and overnight stay in Srinagar.'
      ],
      stayLocation: 'Srinagar (Hotel Grand Mamta / Similar)',
      image: '/images/kashmir.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '12 Feb',
      title: 'Day 2 | 12 Feb — Gulmarg – A Day in the Snow & Gondola Phase 1',
      route: 'Srinagar → Gulmarg',
      durationNote: 'Private SUV · Gondola Phase 1 Tickets Included',
      intro: 'Drive to Gulmarg to experience its snow-covered landscapes, enjoy the included Gondola Ride (Phase 1), and partake in snow activities.',
      timeline: [
        'Breakfast at the hotel and check-out.',
        'Scenic drive to Gulmarg through snow-clad pine valleys.',
        'Enjoy the Gulmarg Gondola Ride (Phase 1 tickets included) and snow activities.',
        'Check in to your Super Deluxe property in Gulmarg (1 Room Quad Sharing).',
        'Dinner and overnight stay in Gulmarg.'
      ],
      stayLocation: 'Gulmarg (Shawn Inn By Stay Pattern / Similar)',
      image: '/images/kashmir/gulmarg-gondola.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '13 Feb',
      title: 'Day 3 | 13 Feb — Gulmarg to Pahalgam – Valley Exploration',
      route: 'Gulmarg → Pahalgam',
      durationNote: 'Private SUV · Pahalgam Local Sightseeing via Union Taxi (Extra)',
      intro: 'Drive towards the picturesque valley of Pahalgam and explore Aru Valley and Betaab Valley (subject to accessibility via local Union Taxi on additional cost).',
      timeline: [
        'Breakfast at the hotel and check-out from Gulmarg.',
        'Drive towards the scenic valley of Pahalgam.',
        'Explore Aru Valley, Betaab Valley, and Chandanwari (subject to accessibility; Union Taxi required at additional cost on spot).',
        'Check in to your Super Deluxe property in Pahalgam (1 Room Quad Sharing).',
        'Dinner and overnight stay in Pahalgam.'
      ],
      sections: [
        {
          title: 'Important Pahalgam Transport Note:',
          items: [
            'For Pahalgam sightseeing (Aru Valley, Betaab Valley & Chandanwari), guests need to hire a local Union Taxi on additional cost directly on spot.'
          ]
        }
      ],
      stayLocation: 'Pahalgam (Hotel Pahalgam Shore / Similar)',
      image: '/images/kashmir/pahalgam-betaab-snow.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '14 Feb',
      title: 'Day 4 | 14 Feb — Pahalgam to Srinagar – Houseboat Experience',
      route: 'Pahalgam → Srinagar Houseboat',
      durationNote: 'Private SUV · Traditional Houseboat Stay',
      intro: 'Enjoy the scenic drive back to Srinagar and spend a relaxing evening aboard a traditional Kashmiri houseboat.',
      timeline: [
        'Breakfast at the hotel and check-out from Pahalgam.',
        'Enjoy a scenic drive back to Srinagar.',
        'Check in to your traditional Kashmiri Houseboat (1 Room Quad Sharing) and enjoy a relaxing evening on the lake.',
        'Dinner and overnight stay in Srinagar Houseboat.'
      ],
      stayLocation: 'Srinagar (Premium Houseboat)',
      image: '/images/kashmir/srinagar-houseboat.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '15 Feb',
      title: 'Day 5 | 15 Feb — Departure – Until We Wander Again!',
      route: 'Srinagar Houseboat → Srinagar Airport',
      durationNote: 'Private SUV Airport Drop',
      intro: 'Enjoy breakfast aboard the houseboat and transfer to Srinagar Airport with beautiful memories of Kashmir.',
      timeline: [
        'Breakfast at the houseboat and check-out.',
        'Private SUV transfer to Srinagar Airport for your onward flight home.'
      ],
      stayLocation: 'Srinagar Airport Drop — Tour Concludes',
      image: '/images/kashmir/pahalgam-lidder-valley.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Aditi & friends a magical snowy Kashmir escape with Wanderphilia! ❄️🏔️'
    }
  ],
  inclusions: [
    '3 Nights Accommodation in Super Deluxe Properties (1 Room Quad Sharing): 1N Hotel Grand Mamta / Similar (Srinagar), 1N Shawn Inn By Stay Pattern / Similar (Gulmarg) & 1N Hotel Pahalgam Shore / Similar (Pahalgam)',
    '1 Night Traditional Premium Houseboat Experience in Srinagar (1 Room Quad Sharing)',
    'Transportation on Private SUV for 5 Days',
    'Meals: Breakfast & Dinner (Except Day 1 Breakfast & Day 5 Dinner)',
    'Shikara Ride on Dal Lake',
    'Gulmarg Gondola Phase 1 Tickets',
    'Toll & Driver Charges throughout the trip',
    'Wanderphilia assistance throughout the trip'
  ],
  exclusions: [
    '5% GST applicable extra on total package cost',
    'Pahalgam Union Taxi for Aru Valley, Betaab Valley & Chandanwari (payable directly on spot at additional cost)',
    'Flight / train tickets & lunches',
    'Gulmarg Gondola Phase 2, snow activities, pony rides, monument entry tickets & personal expenses'
  ],
  thingsToCarry: [
    'Heavy winter jacket, thermals, woollen cap, gloves & waterproof snow shoes',
    'Sunglasses, sunscreen, lip balm & personal medications',
    'Valid Government Photo ID proofs for all 4 travelers'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 21849,
  baseAmount: 87396,
  gstPercentage: 5,
  gstAmount: 4370,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 91766,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const kashmirAditiOption2ManualItinerary: ManualItinerary = {
  id: 'kashmir-aditi-option-2',
  slug: 'kashmir-aditi-option-2',
  title: 'Kashmir Relaxed Getaway Wanderphilia Exclusive Specially Curated for Aditi (Option 2)',
  subtitle: '5 Days / 4 Nights | Srinagar (2N) • Gulmarg Excursion • Pahalgam (1N) • Srinagar Houseboat (1N) (11 Feb – 15 Feb)',
  duration: '4 Nights / 5 Days | 11 Feb – 15 Feb',
  numNights: 4,
  numDays: 5,
  dates: '11 Feb – 15 Feb',
  route: 'Srinagar (2N) → Gulmarg Excursion → Pahalgam (1N) → Srinagar Houseboat (1N) → Srinagar',
  routeSummary: '2N Srinagar | Gulmarg Day Excursion | 1N Pahalgam | 1N Srinagar Houseboat',
  destination: 'Kashmir',
  travelStyle: 'Relaxed Getaway · Snow & Valley Experience',
  tripType: 'Customised Private Holiday (4 Adults · 1 Room Quad Sharing)',
  leadName: 'Aditi',
  vehicleType: 'Private SUV for 5 Days (Airport Transfers & Sightseeing)',
  mealPlan: 'Breakfast & Dinner (Except Day 1 Breakfast & Day 5 Dinner)',
  heroImage: '/images/kashmir/gulmarg-winter-snow.jpg',
  galleryImages: [
    '/images/kashmir/gulmarg-winter-snow.jpg',
    '/images/kashmir/gulmarg-gondola.jpg',
    '/images/kashmir/pahalgam-betaab-snow.jpg',
    '/images/kashmir/pahalgam-lidder-valley.jpg',
    '/images/kashmir/srinagar-houseboat.jpg',
    '/images/kashmir.jpg'
  ],
  moments: [
    'Serene Sunset Shikara Ride on Dal Lake Surrounded by Floating Gardens & Zabarwan Peaks',
    'Full-Day Gulmarg Snow Adventure with Gondola Ride (Phase 1) & Return to Srinagar',
    'Exploring the Alpine Valleys of Pahalgam — Aru Valley, Betaab Valley & Lidder River',
    'Traditional Kashmiri Houseboat Overnight Experience on Dal / Nigeen Lake'
  ],
  highlights: [
    '3 Nights Accommodation in Super Deluxe Properties (2N Srinagar + 1N Pahalgam) + 1 Night Premium Houseboat (1 Room Quad Sharing)',
    'Private SUV Transportation for All 5 Days with Tolls & Driver Charges Included',
    'Meals: Breakfast & Dinner (Except Day 1 Breakfast & Day 5 Dinner)',
    'Shikara Ride on Dal Lake & Gulmarg Gondola Phase 1 Tickets Included',
    'Wanderphilia Assistance Throughout the Trip'
  ],
  accommodations: [
    { city: 'Srinagar', nights: 2, hotelName: 'Hotel Grand Mamta / Similar', roomCategory: '1 Room (Quad Sharing · Super Deluxe)' },
    { city: 'Pahalgam', nights: 1, hotelName: 'Hotel Pahalgam Shore / Similar', roomCategory: '1 Room (Quad Sharing · Super Deluxe)' },
    { city: 'Srinagar Houseboat', nights: 1, hotelName: 'Premium Houseboat', roomCategory: '1 Room (Quad Sharing)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '11 Feb',
      title: 'Day 1 | 11 Feb — Welcome to Kashmir – Srinagar & Dal Lake Shikara Ride',
      route: 'Srinagar Airport → Srinagar Hotel & Dal Lake',
      durationNote: 'Private SUV & Shikara Ride Included',
      intro: 'Arrive at Srinagar Airport, check into Hotel Grand Mamta / Similar, explore local attractions, and enjoy a memorable Shikara ride on Dal Lake.',
      timeline: [
        'Arrival at Srinagar Airport and meet your private SUV driver.',
        'Transfer to Hotel Grand Mamta / Similar in Srinagar and check in (1 Room Quad Sharing).',
        'Explore local attractions in Srinagar.',
        'Enjoy a memorable Shikara ride on Dal Lake.',
        'Dinner and overnight stay in Srinagar.'
      ],
      stayLocation: 'Srinagar (Hotel Grand Mamta / Similar)',
      image: '/images/kashmir.jpg',
      meals: 'Dinner'
    },
    {
      day: 2,
      date: '12 Feb',
      title: 'Day 2 | 12 Feb — Gulmarg – Snow Adventure Day Excursion',
      route: 'Srinagar → Gulmarg → Srinagar',
      durationNote: 'Private SUV Day Excursion · Gondola Phase 1 Tickets Included',
      intro: 'Enjoy a full-day excursion to Gulmarg, experience the Gondola Ride and exciting snow activities, and return to Srinagar for a comfortable overnight stay.',
      timeline: [
        'Breakfast at Hotel Grand Mamta / Similar.',
        'Depart for a full-day excursion to Gulmarg.',
        'Experience the Gulmarg Gondola Ride (Phase 1 tickets included) and exciting snow activities.',
        'Return to Srinagar in the evening.',
        'Dinner and overnight stay in Srinagar.'
      ],
      stayLocation: 'Srinagar (Hotel Grand Mamta / Similar)',
      image: '/images/kashmir/gulmarg-gondola.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 3,
      date: '13 Feb',
      title: 'Day 3 | 13 Feb — Srinagar to Pahalgam – Into the Valleys',
      route: 'Srinagar → Pahalgam',
      durationNote: 'Private SUV · Pahalgam Local Sightseeing via Union Taxi (Extra)',
      intro: 'Drive towards the picturesque valley of Pahalgam and explore Aru Valley and Betaab Valley (subject to accessibility via local Union Taxi on additional cost).',
      timeline: [
        'Breakfast at the hotel and check-out from Srinagar.',
        'Drive towards the picturesque valley of Pahalgam.',
        'Explore Aru Valley, Betaab Valley, and Chandanwari (subject to accessibility; Union Taxi required at additional cost on spot).',
        'Check in to Hotel Pahalgam Shore / Similar (1 Room Quad Sharing).',
        'Dinner and overnight stay in Pahalgam.'
      ],
      sections: [
        {
          title: 'Important Pahalgam Transport Note:',
          items: [
            'For Pahalgam sightseeing (Aru Valley, Betaab Valley & Chandanwari), guests need to hire a local Union Taxi on additional cost directly on spot.'
          ]
        }
      ],
      stayLocation: 'Pahalgam (Hotel Pahalgam Shore / Similar)',
      image: '/images/kashmir/pahalgam-betaab-snow.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '14 Feb',
      title: 'Day 4 | 14 Feb — Pahalgam to Srinagar – Houseboat Stay',
      route: 'Pahalgam → Srinagar Houseboat',
      durationNote: 'Private SUV · Traditional Houseboat Stay',
      intro: 'Enjoy a scenic drive back to Srinagar and spend a relaxing evening experiencing the charm of a traditional Kashmiri houseboat.',
      timeline: [
        'Breakfast at the hotel and check-out from Pahalgam.',
        'Enjoy a scenic drive back to Srinagar.',
        'Check in to your Premium Houseboat (1 Room Quad Sharing) and spend a relaxing evening on the lake.',
        'Dinner and overnight stay in Srinagar Houseboat.'
      ],
      stayLocation: 'Srinagar (Premium Houseboat)',
      image: '/images/kashmir/srinagar-houseboat.jpg',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 5,
      date: '15 Feb',
      title: 'Day 5 | 15 Feb — Departure – Until We Wander Again!',
      route: 'Srinagar Houseboat → Srinagar Airport',
      durationNote: 'Private SUV Airport Drop',
      intro: 'Enjoy breakfast aboard the houseboat and transfer to Srinagar Airport taking back beautiful memories and experiences from Kashmir.',
      timeline: [
        'Breakfast at the houseboat and check-out.',
        'Private SUV transfer to Srinagar Airport for your onward flight home.'
      ],
      stayLocation: 'Srinagar Airport Drop — Tour Concludes',
      image: '/images/kashmir/pahalgam-lidder-valley.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Aditi & friends a relaxed and memorable Kashmir getaway with Wanderphilia! ❄️🏔️'
    }
  ],
  inclusions: [
    '3 Nights Accommodation in Super Deluxe Properties (1 Room Quad Sharing): 2N Hotel Grand Mamta / Similar (Srinagar) & 1N Hotel Pahalgam Shore / Similar (Pahalgam)',
    '1 Night Traditional Premium Houseboat Experience in Srinagar (1 Room Quad Sharing)',
    'Transportation on Private SUV for 5 Days',
    'Meals: Breakfast & Dinner (Except Day 1 Breakfast & Day 5 Dinner)',
    'Shikara Ride on Dal Lake',
    'Gulmarg Gondola Phase 1 Tickets',
    'Toll & Driver Charges throughout the trip',
    'Wanderphilia assistance throughout the trip'
  ],
  exclusions: [
    '5% GST applicable extra on total package cost',
    'Pahalgam Union Taxi for Aru Valley, Betaab Valley & Chandanwari (payable directly on spot at additional cost)',
    'Flight / train tickets & lunches',
    'Gulmarg Gondola Phase 2, snow activities, pony rides, monument entry tickets & personal expenses'
  ],
  thingsToCarry: [
    'Heavy winter jacket, thermals, woollen cap, gloves & waterproof snow shoes',
    'Sunglasses, sunscreen, lip balm & personal medications',
    'Valid Government Photo ID proofs for all 4 travelers'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 0,
  perAdultPrice: 19259,
  baseAmount: 77036,
  gstPercentage: 5,
  gstAmount: 3852,
  tcsPercentage: 0,
  tcsAmount: 0,
  finalQuotationAmount: 80888,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamSanjhnaManualItinerary: ManualItinerary = {
  id: 'vietnam-sanjhna',
  slug: 'vietnam-sanjhna',
  title: '8 Days Vietnam Explorer Specially Curated for Ms. Sanjana',
  subtitle: '8D7N Hanoi, Ninh Binh, Ha Long Bay Cruise, Sapa Overnight Train, Fansipan, Hoi An & Ba Na Hills (28 Apr – 05 May)',
  duration: '7 Nights / 8 Days | 28 Apr – 05 May',
  numNights: 7,
  numDays: 8,
  dates: '28 Apr – 05 May',
  route: 'Hanoi (2N) → Ha Long Bay → Sapa Train (1N) → Sapa (1N) → Hanoi Train (1N) → Da Nang (2N) → Hoi An & Ba Na Hills',
  routeSummary: '2N Hanoi | 1N Sapa Train | 1N Sapa | 1N Return Train | 2N Da Nang',
  destination: 'Vietnam',
  travelStyle: '4-Star Curated Heritage, Mountains & Coastal Escape',
  tripType: 'Customised Private Holiday (2 Adults)',
  leadName: 'Ms. Sanjana',
  vehicleType: '07-Seater Private Car + Overnight Sleeper Trains (4-Berth Cabin) + Aurora Halong Day Cruise',
  mealPlan: 'Daily Breakfast at Hotels (Except Day 1) + Buffet Lunch on Aurora Halong Cruises (Day 3)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam/hanoi-heritage.jpg',
    '/images/vietnam/ninh-binh-tam-coc.jpg',
    '/images/banner-vietnam-cruise.png',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/hoi-an-lanterns.jpg'
  ],
  moments: [
    'Hanoi Heritage Tour: Ba Dinh Square, Ho Chi Minh Mausoleum, One Pillar Pagoda, Temple of Literature & Old Quarter',
    'Ninh Binh Bamboo Boat Ride Through Tam Coc Caves, Bich Dong Pagoda & Hoa Lu Ancient Capital',
    'Aurora Halong Cruises Luxury Day Cruise: Sung Sot Cave, Luon Cave Kayaking/Bamboo Boat, Titop Island & Sunset Party',
    'Overnight Sleeper Train Experience to Sapa & Exploring Traditional Cat Cat Hmong Village',
    'Thrilling Walk Across Rong May Glass Bottom Bridge Suspended Above the Clouds',
    'Fansipan Legend Peak ("Roof of Indochina") via Muong Hoa Mountain Train, Cable Car & Summit Funicular',
    'Lantern-Lit Hoi An Ancient Town Guided Walk & Ba Na Hills Iconic Golden Bridge'
  ],
  highlights: [
    '4-Star Hotels: 2N Hanoi (La Casa Hotel), 1N Sapa (De Sapa Hotel) & 2N Da Nang (Maximilian Hotel) + 2N Overnight Trains',
    '07-Seater Private Car Transfers with English-Speaking Guide (As Mentioned)',
    'Aurora Halong Bay Luxury Day Cruise with Buffet Lunch & Sunset Party',
    'Rong May Glass Bottom Bridge, Cat Cat Village & Fansipan Peak (Train + Cable Car + Funicular)',
    'Hoi An Ancient Town, Ba Na Hills Golden Bridge & Da Nang City Tour'
  ],
  accommodations: [
    { city: 'Hanoi', nights: 2, hotelName: 'La Casa Hotel / Similar (4-Star)', roomCategory: 'Deluxe Room' },
    { city: 'Overnight Train (Hanoi → Sapa)', nights: 1, hotelName: 'Overnight Sleeper Train', roomCategory: 'Shared 4-Berth Cabin' },
    { city: 'Sapa', nights: 1, hotelName: 'De Sapa Hotel / Similar (4-Star)', roomCategory: 'Deluxe Room (Late Check-out Day 5 Included)' },
    { city: 'Overnight Train (Sapa → Hanoi)', nights: 1, hotelName: 'Overnight Sleeper Train', roomCategory: 'Shared 4-Berth Cabin' },
    { city: 'Da Nang', nights: 2, hotelName: 'Maximilian Hotel / Similar (4-Star)', roomCategory: 'Deluxe Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '28 Apr',
      title: 'Day 1 | 28 Apr — Hanoi Arrival & City Heritage Tour',
      route: 'Hanoi Airport (HAN) → Hanoi City Tour → Hotel',
      durationNote: 'Driver + Guide',
      intro: 'Upon arrival in Hanoi, meet your guide and begin exploring the city’s highlights before checking into La Casa Hotel for an evening at leisure.',
      timeline: [
        'Upon arrival in Hanoi, meet your guide and begin exploring the city’s highlights.',
        'Transfer to La Casa Hotel / Similar for check-in (early check-in not included).',
        'Visit Ba Dinh Square, view the Ho Chi Minh Mausoleum from outside, and see the iconic One Pillar Pagoda.',
        'Discover the Temple of Literature, Vietnam’s first national university.',
        'Enjoy scenic Hoan Kiem Lake, visit Ngoc Son Temple, and explore the vibrant Old Quarter.',
        'Return back to the hotel and enjoy your evening at leisure. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi (La Casa Hotel — Deluxe)',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '29 Apr',
      title: 'Day 2 | 29 Apr — Hanoi to Ninh Binh Excursion (Tam Coc, Bich Dong & Hoa Lu)',
      route: 'Hanoi → Ninh Binh → Tam Coc → Bich Dong → Hoa Lu → Hanoi',
      durationNote: 'Driver + Guide (Full Day)',
      intro: 'After breakfast, depart for Ninh Binh to explore Tam Coc’s three caves by bamboo boat, Bich Dong Pagoda, and Hoa Lu Ancient Capital before returning to Hanoi.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ninh Binh to explore its natural and cultural highlights.',
        'Enjoy a bamboo boat ride through Tam Coc’s three caves: Hang Ca, Hang Hai, and Hang Ba, surrounded by limestone mountains and rice fields.',
        'Visit Bich Dong Pagoda, a charming ancient pagoda nestled in the mountains.',
        'Discover Hoa Lu Ancient Capital, Vietnam’s former capital.',
        'Return back to the hotel in Hanoi and enjoy your evening at leisure. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi (La Casa Hotel — Deluxe)',
      image: '/images/vietnam/ninh-binh-tam-coc.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '30 Apr',
      title: 'Day 3 | 30 Apr — Ha Long Bay Luxury Day Cruise & Overnight Train to Sapa',
      route: 'Hanoi → Ha Long Bay (Aurora Cruise) → Hanoi Railway Station → Sapa Train',
      durationNote: 'Driver + Aurora Halong Cruises · Overnight 4-Berth Cabin',
      intro: 'After breakfast, pack your luggage and leave it at reception (late check-out not included). Transfer ~3 hours to Ha Long Bay for the Aurora Halong Luxury Day Cruise, then return to Hanoi to board your overnight sleeper train to Sapa.',
      timeline: [
        'Breakfast at the hotel, pack luggage and leave it at reception (late check-out not included).',
        'Warm welcome by our guide and transfer to Ha Long (~3-hour drive).',
        '11:30–11:45: Welcome aboard Aurora Halong Cruises at Halong International Port with welcome drink & safety briefing.',
        '12:00–13:15: Enjoy Buffet Lunch on board while sailing past Bai Tho Mountain, Turtle Island, and Human Head Island.',
        '13:15–14:15: Visit Sung Sot Cave (Surprise Cave), discovered in 1901 by French explorers.',
        '14:30–15:15: Discover Luon Cave by local bamboo boat or kayak (choose one option) through the lagoon.',
        '15:30–16:30: Visit Titop Island for panoramic views and relaxing sandy beach.',
        '16:45: Sunset Party with music & Happy Hours on the sundeck while cruising back to Halong International Port.',
        'Return to Hanoi, collect your luggage from the hotel, and transfer to Hanoi Railway Station for the overnight train to Sapa (shared 4-berth cabin).'
      ],
      stayLocation: 'On Overnight Sleeper Train to Sapa (4-Berth Cabin)',
      image: '/images/banner-vietnam-cruise.png',
      meals: 'Breakfast & Cruise Buffet Lunch'
    },
    {
      day: 4,
      date: '01 May',
      title: 'Day 4 | 01 May — Lao Cai Arrival, Cat Cat Village & Rong May Glass Bridge',
      route: 'Lao Cai Station → Sapa → Cat Cat Village → Rong May Glass Bridge → Sapa',
      durationNote: 'Driver + Guide in Sapa',
      intro: 'Arrive at Lao Cai Railway Station, transfer to De Sapa Hotel to leave your luggage, and explore traditional Cat Cat Village and the thrilling Rong May Glass Bottom Bridge.',
      timeline: [
        'Upon arrival at Lao Cai Railway Station, meet your driver and transfer to De Sapa Hotel / Similar to leave your luggage.',
        'Meet your tour guide and start exploring Sapa.',
        'Visit Cat Cat Village, a traditional Hmong village famous for its wooden houses, waterfalls, and traditional weaving.',
        'Later, visit Rong May Glass Bottom Bridge for a thrilling walk above the clouds with panoramic mountain views.',
        'Transfer back to the hotel. Overnight in Sapa.'
      ],
      stayLocation: 'Sapa (De Sapa Hotel — Deluxe)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '02 May',
      title: 'Day 5 | 02 May — Fansipan Legend Peak, Sapa Town & Overnight Train to Hanoi',
      route: 'Sapa → Fansipan Peak → Sapa Town → Lao Cai Station → Hanoi Train',
      durationNote: 'Driver + Guide in Sapa · Late Check-out Included · Overnight 4-Berth Cabin',
      intro: 'After breakfast, ascend Fansipan Legend Peak ("Roof of Indochina"), explore Sapa town, relax with late check-out at your hotel, and board the overnight train back to Hanoi.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Fansipan Legend Peak, the "Roof of Indochina": take the Muong Hoa mountain train (round-trip), scenic Fansipan cable car (round-trip), and summit funicular (one-way uphill) to reach the peak.',
        'Discover Sapa town, visiting the iconic Stone Church, central square, and cultural landmarks in the centre area.',
        'Return to De Sapa Hotel to relax (late check-out included on this day before going to the train station).',
        'Private car pickup at your hotel and transfer to the railway station for the overnight journey to Hanoi by train (shared 4-berth cabin).'
      ],
      stayLocation: 'On Overnight Sleeper Train to Hanoi (4-Berth Cabin)',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '03 May',
      title: 'Day 6 | 03 May — Hanoi Arrival, Flight to Da Nang & Hoi An Ancient Town',
      route: 'Hanoi Station → Hanoi Airport ✈ Da Nang → Hoi An → Da Nang',
      durationNote: 'Driver (Hanoi) + Driver & Guide (Da Nang)',
      intro: 'Arrive early morning at Hanoi Railway Station, transfer to Noi Bai Airport for your flight to Da Nang (after 10:00 AM recommended), and enjoy a guided lantern-lit walking tour of Hoi An Ancient Town.',
      timeline: [
        'Arrive at Hanoi Railway Station in the early morning.',
        'Private car transfer from the railway station to Noi Bai International Airport for your flight to Da Nang (a flight departing after 10:00 AM is recommended; airfare excluded).',
        'Upon arrival in Da Nang, transfer to Maximilian Hotel / Similar to rest or leave luggage if the room is not yet available (early check-in not included).',
        'Later, depart for Hoi An Ancient Town and enjoy a guided walking tour visiting the Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and enjoy the picturesque riverside atmosphere.',
        'Return to Da Nang and check in at the hotel for an overnight stay.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam/hoi-an-lanterns.jpg',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: '04 May',
      title: 'Day 7 | 04 May — Ba Na Hills Golden Bridge & Da Nang City Tour',
      route: 'Da Nang → Ba Na Hills → Da Nang City Landmarks',
      durationNote: 'Driver + Guide (Full Day)',
      intro: 'After breakfast, take the scenic cable car up Ba Na Hills to visit the Golden Bridge, French Village & Fantasy Park, followed by Da Nang’s iconic bridges and Han Market.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and visit Han Bridge, Han Market, Dragon Bridge, and the romantic Love Bridge.',
        'Return to the hotel and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Maximilian Hotel — Deluxe)',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: '05 May',
      title: 'Day 8 | 05 May — Departure from Da Nang',
      route: 'Da Nang Hotel → Da Nang Airport (DAD)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'Enjoy breakfast, complete check-out (late check-out not included), and transfer privately to Da Nang Airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'After check-out (late check-out not included), private transfer to Da Nang Airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Sanjana & partner an unforgettable 8-day Vietnam journey with Wanderphilia! 🇻🇳✨'
    }
  ],
  inclusions: [
    '4-Star Hotel Accommodation: 2N Hanoi (La Casa Hotel — Deluxe), 1N Sapa (De Sapa Hotel — Deluxe, incl. Day 5 late check-out) & 2N Da Nang (Maximilian Hotel — Deluxe)',
    'Transfer on 07-seater car',
    'Daily breakfast at the hotel (except Day 1)',
    'Hanoi City Tour',
    'Ninh Binh — Tam Coc & Hoa Lu Temple',
    'Ha Long Bay Day Cruise (Aurora Halong Cruises with Buffet Lunch & Sunset Party)',
    'Overnight journey to Sapa by train (shared 4-berth cabin)',
    'Overnight journey to Hanoi by train (shared 4-berth cabin)',
    'Cat Cat Village',
    'Rong May Glass Bottom Bridge',
    'Fansipan Legend Peak including 2-way Muong Hoa Train, 2-way cable car & one-way funicular to the summit',
    'Sapa City Tour',
    'Hoi An Ancient Town',
    'Ba Na Hills (no lunch)',
    'Da Nang City Tour',
    'English-speaking guide as mentioned',
    'Water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All flight tickets, meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD/pax/day with tour guide',
    'Lunch (except Day 3 Cruise Buffet Lunch)',
    'Dinner with transfer',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; early check-in / late check-out (except Day 5 Sapa) & other items not mentioned (no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets, train tickets & hotel vouchers',
    'Comfortable walking shoes & light jacket for Sapa / Fansipan Peak & Ba Na Hills',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 91855,
  baseAmount: 183710,
  gstPercentage: 5,
  gstAmount: 9186,
  tcsPercentage: 2,
  tcsAmount: 3674,
  finalQuotationAmount: 196570,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamSanjhna9dManualItinerary: ManualItinerary = {
  id: 'vietnam-sanjhna-2',
  slug: 'vietnam-sanjhna-2',
  title: '9 Days Vietnam Explorer Specially Curated for Ms. Sanjana',
  subtitle: '9D8N Hanoi, Ninh Binh, Ha Long Bay Cruise, Da Nang, Ba Na Hills, Hoi An & Ho Chi Minh City (24 Apr – 02 May 2027)',
  duration: '8 Nights / 9 Days | 24 Apr – 02 May 2027',
  numNights: 8,
  numDays: 9,
  dates: '24 Apr – 02 May 2027',
  route: 'Hanoi (4N) → Da Nang (3N) → Ho Chi Minh City (1N)',
  routeSummary: '4N Hanoi | 3N Da Nang | 1N Ho Chi Minh City',
  destination: 'Vietnam',
  travelStyle: '3-Star & 4-Star Curated Heritage, Coastal & City Explorer (Internal Flights & Visa Included)',
  tripType: 'Customised Private Holiday (2 Adults)',
  leadName: 'Ms. Sanjana',
  vehicleType: '07-Seater Private Car + Aurora Halong Day Cruise + Included Internal Flights (HAN–DAD & DAD–SGN)',
  mealPlan: 'Daily Breakfast at Hotels (Except Day 1) + Ninh Binh Lunch (Day 3) + Cruise Buffet Lunch (Day 4) + Ba Na Hills Indian Buffet Lunch (Day 6)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam/hanoi-heritage.jpg',
    '/images/vietnam/ninh-binh-tam-coc.jpg',
    '/images/banner-vietnam-cruise.png',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/hoi-an-lanterns.jpg'
  ],
  moments: [
    'Hanoi Heritage Tour: Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple, Old Quarter & Iconic Train Street',
    'Ninh Binh Full-Day Tour: Hoa Lu Ancient Citadel, Rural Cycling, Trang An Sampan Caves & Mua Cave Ngoa Long Peak',
    'Aurora Halong Cruises Luxury Day Cruise: Sung Sot Cave, Luon Cave Kayaking/Bamboo Boat, Titop Island & Sunset Party',
    'Ba Na Hills Cable Car, Iconic Golden Bridge, French Village & Indian Buffet Lunch',
    'Hoi An Coconut Forest Basket Boat, Ancient Town Walk, Lantern Boat Ride, Relaxing Spa & Birthday Gift Vietnamese Cooking Class',
    'Marble Mountain Elevator Tour, Linh Ung Pagoda & Ho Chi Minh City Heritage Highlights (War Remnants Museum, Reunification Palace & Ben Thanh Market)'
  ],
  highlights: [
    'Choice of 3-Star (₹76,649/pp) or 4-Star (₹84,095/pp) Hotels across 4N Hanoi, 3N Da Nang & 1N Ho Chi Minh City',
    'Included Internal Flights: VJ505 Hanoi → Da Nang (28 Apr) & VJ637 Da Nang → Ho Chi Minh City (01 May) with 7kg Cabin + 20kg Checked Baggage',
    'Vietnam E-Visa Included for Both Travellers',
    'Birthday Gift Experience: Vietnamese Cooking Class in Hoi An + Relaxing Spa Treatment in Hoi An',
    'Aurora Halong Bay Luxury Day Cruise, Ninh Binh Excursion & Ba Na Hills Golden Bridge with Included Lunches'
  ],
  accommodations: [
    { city: 'Hanoi (Option 1 · 3-Star)', nights: 4, hotelName: 'La Dolce Vita Hotel / Similar', roomCategory: 'Superior Twin (24 Apr – 28 Apr)' },
    { city: 'Da Nang (Option 1 · 3-Star)', nights: 3, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Twin (28 Apr – 01 May)' },
    { city: 'Ho Chi Minh City (Option 1 · 3-Star)', nights: 1, hotelName: 'Liberty Green View Hotel / Similar', roomCategory: 'Deluxe Twin (01 May – 02 May)' }
  ],
  flightQuotations: [
    {
      optionId: 'included-internal-flights',
      optionTitle: 'Included Internal Flights (VietJet Air)',
      totalPrice: 0,
      isExcludedFromPackage: false,
      paxDetails: '2 Adults',
      sectors: [
        {
          fromCity: 'Hanoi (HAN)',
          toCity: 'Da Nang (DAD)',
          fromCode: 'HAN',
          toCode: 'DAD',
          fromAirport: 'Noi Bai International Airport, Hanoi',
          toAirport: 'Da Nang International Airport, Da Nang',
          airline: 'VietJet Air',
          flightNumber: 'VJ505',
          departureDate: '28 Apr 2027',
          departureTime: '09:05',
          arrivalDate: '28 Apr 2027',
          arrivalTime: '10:25',
          duration: '1 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'ECONOMY',
          baggage: '7kg Cabin + 20kg Checked Baggage (per person)',
          refundPolicy: 'Included in Package'
        },
        {
          fromCity: 'Da Nang (DAD)',
          toCity: 'Ho Chi Minh City (SGN)',
          fromCode: 'DAD',
          toCode: 'SGN',
          fromAirport: 'Da Nang International Airport, Da Nang',
          toAirport: 'Tan Son Nhat International Airport, Ho Chi Minh City',
          airline: 'VietJet Air',
          flightNumber: 'VJ637',
          departureDate: '01 May 2027',
          departureTime: '16:40',
          arrivalDate: '01 May 2027',
          arrivalTime: '18:00',
          duration: '1 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'ECONOMY',
          baggage: '7kg Cabin + 20kg Checked Baggage (per person)',
          refundPolicy: 'Included in Package'
        }
      ]
    }
  ],
  options: [
    {
      id: '3-star-option',
      title: 'Option 1: 3-Star Hotels (Includes Internal Flights & Visa)',
      subtitle: 'La Dolce Vita (Hanoi) · Sepon Blue (Da Nang) · Liberty Green View (Ho Chi Minh City)',
      badge: '3-Star · ₹76,649/pp',
      isDefault: true,
      perAdultPrice: 76649,
      adults: 2,
      kids: 0,
      baseAmount: 153298,
      gstPercentage: 5,
      gstAmount: 7665,
      tcsPercentage: 2,
      tcsAmount: 3066,
      finalQuotationAmount: 164029,
      accommodations: [
        { city: 'Hanoi', nights: 4, hotelName: 'La Dolce Vita Hotel / Similar (3-Star)', roomCategory: 'Superior Twin (24 Apr – 28 Apr)' },
        { city: 'Da Nang', nights: 3, hotelName: 'Sepon Blue Hotel / Similar (3-Star)', roomCategory: 'Deluxe Twin (28 Apr – 01 May)' },
        { city: 'Ho Chi Minh City', nights: 1, hotelName: 'Liberty Green View Hotel / Similar (3-Star)', roomCategory: 'Deluxe Twin (01 May – 02 May)' }
      ]
    },
    {
      id: '4-star-option',
      title: 'Option 2: 4-Star Hotels (Includes Internal Flights & Visa)',
      subtitle: 'La Casa Hotel (Hanoi) · Maximilian Hotel (Da Nang) · Muong Thanh Luxury (Ho Chi Minh City)',
      badge: '4-Star · ₹84,095/pp',
      isDefault: false,
      perAdultPrice: 84095,
      adults: 2,
      kids: 0,
      baseAmount: 168190,
      gstPercentage: 5,
      gstAmount: 8410,
      tcsPercentage: 2,
      tcsAmount: 3364,
      finalQuotationAmount: 179964,
      accommodations: [
        { city: 'Hanoi', nights: 4, hotelName: 'La Casa Hotel / Similar (4-Star)', roomCategory: 'Deluxe Twin (24 Apr – 28 Apr)' },
        { city: 'Da Nang', nights: 3, hotelName: 'Maximilian Hotel / Similar (4-Star)', roomCategory: 'Deluxe Twin (28 Apr – 01 May)' },
        { city: 'Ho Chi Minh City', nights: 1, hotelName: 'Muong Thanh Luxury Hotel / Similar (4-Star)', roomCategory: 'Deluxe Twin (01 May – 02 May)' }
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: '24 Apr',
      title: 'Day 1 | 24 Apr — Arrival in Hanoi, Private Airport Pickup & Hotel Rest',
      route: 'Hanoi Airport (HAN) → Hotel',
      durationNote: 'Private Driver Transfer',
      intro: 'Welcome to Vietnam! Upon your early morning arrival in Hanoi, your private driver will pick you up from the airport and transfer you to your hotel for rest.',
      timeline: [
        'Early morning arrival at Noi Bai International Airport (HAN), Hanoi.',
        'Private pickup by driver and transfer to the hotel.',
        'Check-in at the hotel for rest (early check-in not included). Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '25 Apr',
      title: 'Day 2 | 25 Apr — Morning Airport Pickup, Hanoi City Tour & Train Street',
      route: 'Hanoi Airport (HAN) → Hotel → Hanoi City Tour',
      durationNote: 'Driver + Guide (13:00 – 21:30)',
      intro: 'Your driver will pick up your friends at the airport upon their early morning arrival and transfer them to the hotel for some rest before the guided Hanoi City Tour starts at 13:00.',
      timeline: [
        'Early morning airport pickup for your friends upon arrival in Hanoi and transfer to the hotel for rest.',
        'Breakfast at the hotel.',
        '13:00: Start the Hanoi City Tour with your driver and local guide.',
        'Visit the Temple of Literature, Vietnam’s first national university.',
        'Explore scenic Hoan Kiem Lake and visit Ngoc Son Temple, then stroll through the lively Old Quarter.',
        'Visit the famous Train Street (access subject to local authority on the day; drinks paid on your own).',
        'Optional: Water Puppet Show standard ticket (+6 USD/pax).',
        'Return to the hotel and enjoy your evening at leisure before 21:30. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '26 Apr',
      title: 'Day 3 | 26 Apr — Ninh Binh Excursion: Hoa Lu Citadel, Trang An Boat Ride & Mua Cave Trek',
      route: 'Hanoi → Hoa Lu → Trang An → Mua Cave → Hanoi',
      durationNote: 'SIC Tour (07:00 – 19:30)',
      intro: 'Full-day Ninh Binh excursion through limestone karsts, ancient temples, rural cycling, a Trang An sampan boat ride, and the Mua Cave viewpoint trek.',
      timeline: [
        'Breakfast at the hotel.',
        '07:00 – 07:45: Meet your guide at the meeting point for the 110 km bus journey through the countryside.',
        '10:15 – 10:30: Visit Hoa Lu Ancient Citadel with Dinh King Temple and Le King Temple dating back to the 17th century.',
        '11:30: Leisure cycling on rural roads alongside canals and limestone mountains.',
        '12:00: Enjoy local cuisine lunch at the restaurant.',
        '13:30: Leave for Trang An Grottoes and embark on a traditional sampan boat through Lam, Vang, Dai, Thanh Truot Caves and ancient temples.',
        '15:30: Arrive at Mua Cave and trek up Ngoa Long mountain for panoramic views over the rice valley.',
        '16:30: Return to the bus for Hanoi; 19:00 – 19:30 drop-off at the meeting point. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/ninh-binh-tam-coc.jpg',
      meals: 'Breakfast & Lunch'
    },
    {
      day: 4,
      date: '27 Apr',
      title: 'Day 4 | 27 Apr — Ha Long Bay Luxury Day Cruise: Sung Sot Cave, Kayaking, Titop Island & Sunset Party',
      route: 'Hanoi → Ha Long Bay → Hanoi',
      durationNote: 'SIC Tour · Aurora Halong Cruises',
      intro: 'Transfer approximately 3 hours to Ha Long International Port to board the modern luxury Aurora Halong Cruises for caves, kayaking, Titop Island, and a Sunset Party.',
      timeline: [
        'Breakfast at the hotel, followed by transfer to Ha Long (~3-hour drive).',
        '11:30 – 11:45: Welcome aboard Aurora Halong Cruises with a refreshing welcome drink and safety briefing.',
        '12:00 – 13:15: Buffet lunch on board while sailing past Bai Tho Mountain, Turtle Island, and Human Head Island.',
        '13:15 – 14:15: Explore Sung Sot Cave (Surprise Cave).',
        '14:30 – 15:15: Discover Luon Cave by local bamboo boat or kayak.',
        '15:30 – 16:30: Visit Titop Island for panoramic views and sandy beach relaxation.',
        '16:45: Sunset Party with music and Happy Hours on the sundeck while cruising back to port.',
        'Return to Hanoi and relax at the hotel. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/banner-vietnam-cruise.png',
      meals: 'Breakfast & Cruise Buffet Lunch'
    },
    {
      day: 5,
      date: '28 Apr',
      title: 'Day 5 | 28 Apr — Morning Flight to Da Nang & Coastal Evening at Leisure',
      route: 'Hanoi (HAN) → Da Nang (DAD)',
      durationNote: 'Flight VJ505: 09:05 – 10:25 (Included)',
      intro: 'After breakfast, transfer to Hanoi Airport for your included domestic flight to Da Nang, followed by hotel check-in and an evening at leisure.',
      timeline: [
        'Breakfast at the hotel and private transfer to Hanoi Airport (HAN).',
        'Board included flight VJ505: Hanoi (HAN) 09:05 → Da Nang (DAD) 10:25 (7kg cabin + 20kg checked baggage included).',
        'Upon arrival at Da Nang Airport, meet your driver and check in at the hotel (early check-in not included).',
        'Evening free at leisure in Da Nang. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '29 Apr',
      title: 'Day 6 | 29 Apr — Ba Na Hills Cable Car, Iconic Golden Bridge, French Village & Indian Buffet Lunch',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      durationNote: 'SIC Tour (Standard Tour with Shopping Stop)',
      intro: 'Ascend to Ba Na Hills by scenic cable car to walk the iconic Golden Bridge, explore the French Village, and enjoy an Indian buffet lunch.',
      timeline: [
        'Breakfast at the hotel, then depart for Ba Na Hills.',
        'Ride the scenic cable car with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, French Village, and Fantasy Park (excludes Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie).',
        'Enjoy an Indian buffet lunch on Ba Na Hills.',
        'Return to Da Nang hotel and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast & Indian Buffet Lunch'
    },
    {
      day: 7,
      date: '30 Apr',
      title: 'Day 7 | 30 Apr — Coconut Forest Basket Boat, Hoi An Ancient Town, Cooking Class, Spa & Lantern Boat Ride',
      route: 'Da Nang → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'Driver + Guide',
      intro: 'Experience Coconut Forest basket boating, a guided Hoi An Ancient Town walk, a special Birthday Gift Vietnamese Cooking Class, a relaxing spa treatment, and a lantern boat ride.',
      timeline: [
        'Breakfast at the hotel and relaxed morning departure.',
        'Head to Cam Thanh Coconut Forest for a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour: Japanese Covered Bridge, Phuc Kien Assembly Hall & Tan Ky Ancient House.',
        'Birthday Gift Experience: Vietnamese Cooking Class in Hoi An.',
        'Unwind with a relaxing Spa Treatment in Hoi An.',
        'Enjoy a peaceful lantern boat ride on the river in Hoi An (excluding floating lanterns).',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      sections: [
        {
          title: 'Optional Activity:',
          type: 'optional',
          items: [
            'Special Birthday Rooftop Dinner in Hoi An Riverside — ₹3,000 per person (optional add-on).'
          ]
        }
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/hoi-an-lanterns.jpg',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: '01 May',
      title: 'Day 8 | 01 May — Linh Ung Pagoda, Marble Mountain Elevator Tour & Flight to Ho Chi Minh City',
      route: 'Da Nang → Linh Ung Pagoda → Marble Mountain → Ho Chi Minh City (SGN)',
      durationNote: 'Driver + Guide + Flight VJ637: 16:40 – 18:00 (Included)',
      intro: 'Visit Linh Ung Pagoda and Marble Mountain in Da Nang before boarding your included late-afternoon flight to Ho Chi Minh City.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Discover Marble Mountain, taking the elevator up to explore its caves and ancient pagodas.',
        'Transfer to Da Nang Airport (DAD) for included flight VJ637: Da Nang 16:40 → Ho Chi Minh City (SGN) 18:00 (7kg cabin + 20kg checked baggage included).',
        'Upon arrival in Ho Chi Minh City, meet your driver and proceed to the hotel for check-in (early check-in not included). Overnight in Ho Chi Minh City.'
      ],
      stayLocation: 'Ho Chi Minh City',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 9,
      date: '02 May',
      title: 'Day 9 | 02 May — Ho Chi Minh City Heritage Tour, Ben Thanh Market & Departure',
      route: 'Ho Chi Minh City Tour → Tan Son Nhat Airport (SGN)',
      durationNote: 'Driver + Guide',
      intro: 'After check-out, explore Ho Chi Minh City’s iconic heritage landmarks and Ben Thanh Market before transferring to the airport for your onward flight.',
      timeline: [
        'Breakfast at the hotel and check-out (late check-out not included).',
        'Meet your local guide for the Ho Chi Minh City Tour: War Remnants Museum, Reunification Palace, Notre Dame Cathedral & Central Post Office.',
        'Lunch break (meals paid on your own).',
        'Shopping at Ben Thanh Market (if time permits).',
        'Private transfer to Ho Chi Minh City Airport (SGN) for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Sanjana & partner an unforgettable 9-day Vietnam journey & Happy Birthday celebrations with Wanderphilia! 🇻🇳✨'
    }
  ],
  inclusions: [
    '8 Nights Accommodation (Option 1: 3-Star — 4N La Dolce Vita Hanoi, 3N Sepon Blue Da Nang, 1N Liberty Green View HCMC | Option 2: 4-Star — 4N La Casa Hanoi, 3N Maximilian Da Nang, 1N Muong Thanh Luxury HCMC)',
    'Included Internal Flights: 28 Apr VJ505 Hanoi (HAN 09:05) → Da Nang (DAD 10:25) & 01 May VJ637 Da Nang (DAD 16:40) → Ho Chi Minh City (SGN 18:00) with 7kg cabin + 20kg checked baggage per person each way',
    'Vietnam E-Visa Included for 2 Adults',
    'Birthday Gift Experience: Vietnamese Cooking Class in Hoi An',
    'Relaxing Spa Treatment in Hoi An',
    'Transfer on a 07-seater car',
    'Daily breakfast at the hotel (except Day 1)',
    'Hanoi City Tour',
    'Ninh Binh — Hoa Lu, Trang An & Mua Cave SIC tour with local lunch',
    'Ha Long Bay Day Cruise (Aurora Halong Cruises) with buffet lunch on board',
    'Ba Na Hills SIC Tour (Standard tour with shopping stop) including Indian buffet lunch',
    'Coconut Forest basket boat ride',
    'Hoi An Ancient Town walking tour & peaceful lantern boat ride on the river (excluding floating lanterns)',
    'Marble Mountain with elevator & Linh Ung Pagoda',
    'Ho Chi Minh City Tour',
    'English-speaking guide as mentioned',
    'Water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'International flight tickets & meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD/pax/day with tour guide',
    'Optional Water Puppet Show standard ticket: +6 USD/pax',
    'Optional Activity: Special Birthday Rooftop Dinner in Hoi An Riverside — ₹3,000 per person',
    'Optional Birthday Cake / Roses / Candle decorations: 55 USD (food paid separately by guests)',
    'Lunch & Dinner with transfer (other than Ninh Binh lunch, Cruise lunch & Ba Na Hills lunch)',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; early check-in / late check-out; other items not mentioned (no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of international & internal flight tickets (VJ505 & VJ637) and hotel vouchers',
    'Comfortable walking shoes & light jacket for Ba Na Hills / evenings',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 76649,
  baseAmount: 153298,
  gstPercentage: 5,
  gstAmount: 7665,
  tcsPercentage: 2,
  tcsAmount: 3066,
  finalQuotationAmount: 164029,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamSanjana3ManualItinerary: ManualItinerary = {
  id: 'vietnam-sanjana-3',
  slug: 'vietnam-sanjana-3',
  title: '9 Days Vietnam Explorer Specially Curated for Ms. Sanjana',
  subtitle: '9D8N Hanoi, Ninh Binh, Ha Long Bay Cruise, Da Nang, Ba Na Hills, Hoi An, Cu Chi Tunnels & Ho Chi Minh City (24 Apr – 02 May 2027)',
  duration: '8 Nights / 9 Days | 24 Apr – 02 May 2027',
  numNights: 8,
  numDays: 9,
  dates: '24 Apr – 02 May 2027',
  route: 'Hanoi (4N) → Da Nang (3N) → Ho Chi Minh City (1N)',
  routeSummary: '4N Hanoi | 3N Da Nang | 1N Ho Chi Minh City',
  destination: 'Vietnam',
  travelStyle: '3-Star & 4-Star Curated Heritage, Coastal & City Explorer (Internal Flights, Visa & Spa Included)',
  tripType: 'Customised Private Holiday (2 Adults)',
  leadName: 'Ms. Sanjana',
  vehicleType: '07-Seater Private Car + Aurora Halong Day Cruise + Included Internal Flights (HAN–DAD & DAD–SGN)',
  mealPlan: 'Daily Breakfast at Hotels (Except Day 1) + Ninh Binh Lunch (Day 3) + Cruise Buffet Lunch (Day 4) + Ba Na Hills Indian Buffet Lunch (Day 6)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam/hanoi-heritage.jpg',
    '/images/vietnam/ninh-binh-tam-coc.jpg',
    '/images/banner-vietnam-cruise.png',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/hoi-an-lanterns.jpg'
  ],
  moments: [
    'Hanoi Heritage Tour: Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple, Old Quarter & Iconic Train Street',
    'Ninh Binh Full-Day Tour: Hoa Lu Ancient Citadel, Rural Cycling, Trang An Sampan Caves & Mua Cave Ngoa Long Peak',
    'Aurora Halong Cruises Luxury Day Cruise: Sung Sot Cave, Luon Cave Kayaking/Bamboo Boat, Titop Island & Sunset Party',
    'Ba Na Hills Cable Car, Iconic Golden Bridge, French Village & Indian Buffet Lunch',
    'Hoi An Coconut Forest Basket Boat, Ancient Town Walk, Lantern Boat Ride & Relaxing Spa Treatment',
    'Cu Chi Tunnels Historical Excursion & Ho Chi Minh City Highlights (War Remnants Museum, Reunification Palace & Ben Thanh Market)'
  ],
  highlights: [
    'Choice of 3-Star (₹86,350/pp) or 4-Star (₹93,730/pp) Hotels across 4N Hanoi, 3N Da Nang & 1N Ho Chi Minh City',
    'Included Internal Flights (Hanoi → Da Nang & Da Nang → Ho Chi Minh City) + Vietnam E-Visa Included for 2 Adults',
    'Relaxing Spa Treatment Included in Hoi An + Separate Airport Pickups & 2 Departure Transfers on Day 9',
    'Aurora Halong Bay Luxury Day Cruise, Ninh Binh Excursion & Ba Na Hills Golden Bridge with Included Lunches',
    'Cu Chi Tunnels Guided Excursion & Ho Chi Minh City Heritage Tour'
  ],
  accommodations: [
    { city: 'Hanoi (Option 1 · 3-Star)', nights: 4, hotelName: 'La Dolce Vita Hotel / Similar', roomCategory: 'Superior Twin (24 Apr – 28 Apr)' },
    { city: 'Da Nang (Option 1 · 3-Star)', nights: 3, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Twin (28 Apr – 01 May)' },
    { city: 'Ho Chi Minh City (Option 1 · 3-Star)', nights: 1, hotelName: 'Liberty Green View Hotel / Similar', roomCategory: 'Deluxe Twin (01 May – 02 May)' }
  ],
  flightQuotations: [
    {
      optionId: 'included-domestic-flights',
      optionTitle: 'Included Domestic Flights — VietJet Air',
      totalPrice: 0,
      isExcludedFromPackage: false,
      paxDetails: '2 Adults',
      sectors: [
        {
          fromCity: 'Hanoi (HAN)',
          toCity: 'Da Nang (DAD)',
          fromCode: 'HAN',
          toCode: 'DAD',
          fromAirport: 'Noi Bai International Airport, Hanoi',
          toAirport: 'Da Nang International Airport, Da Nang',
          airline: 'VietJet Air',
          flightNumber: 'VJ505',
          departureDate: '28 Apr 2027',
          departureTime: '09:05',
          arrivalDate: '28 Apr 2027',
          arrivalTime: '10:25',
          duration: '1 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'ECONOMY',
          baggage: '7kg Cabin + 20kg Checked Baggage (per person, each way)',
          refundPolicy: 'Included in Package'
        },
        {
          fromCity: 'Da Nang (DAD)',
          toCity: 'Ho Chi Minh City (SGN)',
          fromCode: 'DAD',
          toCode: 'SGN',
          fromAirport: 'Da Nang International Airport, Da Nang',
          toAirport: 'Tan Son Nhat International Airport, Ho Chi Minh City',
          airline: 'VietJet Air',
          flightNumber: 'VJ627',
          departureDate: '01 May 2027',
          departureTime: '08:55',
          arrivalDate: '01 May 2027',
          arrivalTime: '10:15',
          duration: '1 h 20 m',
          stops: 'Non Stop',
          cabinClass: 'ECONOMY',
          baggage: '7kg Cabin + 20kg Checked Baggage (per person, each way)',
          refundPolicy: 'Included in Package'
        }
      ]
    }
  ],
  options: [
    {
      id: '3-star-option',
      title: 'Option 1: 3-Star Hotels (Includes Internal Flights, Visa & Spa)',
      subtitle: 'La Dolce Vita (Hanoi) · Sepon Blue (Da Nang) · Liberty Green View (Ho Chi Minh City)',
      badge: '3-Star · ₹86,350/pp',
      isDefault: true,
      perAdultPrice: 86350,
      adults: 2,
      kids: 0,
      baseAmount: 172700,
      gstPercentage: 5,
      gstAmount: 8635,
      tcsPercentage: 2,
      tcsAmount: 3454,
      finalQuotationAmount: 184789,
      accommodations: [
        { city: 'Hanoi', nights: 4, hotelName: 'La Dolce Vita Hotel / Similar (3-Star)', roomCategory: 'Superior Twin (24 Apr – 28 Apr)' },
        { city: 'Da Nang', nights: 3, hotelName: 'Sepon Blue Hotel / Similar (3-Star)', roomCategory: 'Deluxe Twin (28 Apr – 01 May)' },
        { city: 'Ho Chi Minh City', nights: 1, hotelName: 'Liberty Green View Hotel / Similar (3-Star)', roomCategory: 'Deluxe Twin (01 May – 02 May)' }
      ]
    },
    {
      id: '4-star-option',
      title: 'Option 2: 4-Star Hotels (Includes Internal Flights, Visa & Spa)',
      subtitle: 'La Casa Hotel (Hanoi) · Maximilian Hotel (Da Nang) · Muong Thanh Luxury (Ho Chi Minh City)',
      badge: '4-Star · ₹93,730/pp',
      isDefault: false,
      perAdultPrice: 93730,
      adults: 2,
      kids: 0,
      baseAmount: 187460,
      gstPercentage: 5,
      gstAmount: 9373,
      tcsPercentage: 2,
      tcsAmount: 3749,
      finalQuotationAmount: 200582,
      accommodations: [
        { city: 'Hanoi', nights: 4, hotelName: 'La Casa Hotel / Similar (4-Star)', roomCategory: 'Deluxe Twin (24 Apr – 28 Apr)' },
        { city: 'Da Nang', nights: 3, hotelName: 'Maximilian Hotel / Similar (4-Star)', roomCategory: 'Deluxe Twin (28 Apr – 01 May)' },
        { city: 'Ho Chi Minh City', nights: 1, hotelName: 'Muong Thanh Luxury Hotel / Similar (4-Star)', roomCategory: 'Deluxe Twin (01 May – 02 May)' }
      ]
    }
  ],
  dayPlans: [
    {
      day: 1,
      date: '24 Apr',
      title: 'Day 1 | 24 Apr — Evening Arrival in Hanoi at 19:15, Airport Pickup & Hotel Check-In',
      route: 'Hanoi Airport (HAN) → Hotel',
      durationNote: 'Flight EK388 Arrives 19:15 · Private Driver Transfer',
      intro: 'Welcome to Vietnam! Upon your evening arrival in Hanoi at 19:15 on Emirates EK388, your private driver will meet you at the airport and transfer you to the hotel for check-in.',
      timeline: [
        '19:15: Arrival at Noi Bai International Airport (HAN), Hanoi via Emirates EK388.',
        'Private pickup by your driver and transfer to the hotel in Hanoi.',
        'Head to the hotel for check-in (early check-in not included). Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '25 Apr',
      title: 'Day 2 | 25 Apr — Morning Friend Airport Pickup, Hanoi Guided City Tour & Train Street',
      route: 'Hanoi Airport (HAN) → Hotel → Hanoi City Tour',
      durationNote: 'Driver + Guide (13:00 – 21:30)',
      intro: 'Your driver will pick up your friend at the airport upon their early morning arrival and transfer them to the hotel for some rest, followed by the guided Hanoi City Tour starting at 13:00.',
      timeline: [
        'Early morning airport pickup: Your driver will pick up your friend at Hanoi Airport upon their early morning arrival and transfer them to the hotel for some rest.',
        'Breakfast at the hotel.',
        '13:00: Start the Hanoi City Tour with your driver and local guide.',
        'Visit the Temple of Literature, Vietnam’s first national university.',
        'Explore Hoan Kiem Lake and visit Ngoc Son Temple, then stroll through the lively Old Quarter.',
        'Visit the famous Train Street (access subject to local authority on the day; drinks paid on your own).',
        'Optional: Water Puppet Show standard ticket (+6 USD/pax).',
        'Return to the hotel and enjoy your evening at leisure before 21:30. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '26 Apr',
      title: 'Day 3 | 26 Apr — Ninh Binh Excursion: Hoa Lu Citadel, Trang An Boat Ride & Mua Cave Trek',
      route: 'Hanoi → Hoa Lu → Trang An → Mua Cave → Hanoi',
      durationNote: 'SIC Tour (07:00 – 19:30)',
      intro: 'Full-day Ninh Binh excursion through limestone karsts, ancient temples, rural cycling, a Trang An sampan boat ride, and the Mua Cave viewpoint trek.',
      timeline: [
        'Breakfast at the hotel.',
        '07:00 – 07:45: Meet your guide at the meeting point for the 110 km bus journey through the countryside.',
        '10:15 – 10:30: Visit Hoa Lu Ancient Citadel with Dinh King Temple and Le King Temple dating back to the 17th century.',
        '11:30: Leisure cycling on rural roads alongside canals and limestone mountains.',
        '12:00: Enjoy local cuisine lunch at the restaurant.',
        '13:30: Leave for Trang An Grottoes and embark on a traditional sampan boat through Lam, Vang, Dai, Thanh Truot Caves and ancient temples.',
        '15:30: Arrive at Mua Cave and trek up Ngoa Long mountain for panoramic views over the rice valley.',
        '16:30: Return to the bus for Hanoi; 19:00 – 19:30 drop-off at the meeting point. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/ninh-binh-tam-coc.jpg',
      meals: 'Breakfast & Lunch'
    },
    {
      day: 4,
      date: '27 Apr',
      title: 'Day 4 | 27 Apr — Ha Long Bay Luxury Day Cruise: Sung Sot Cave, Kayaking, Titop Island & Sunset Party',
      route: 'Hanoi → Ha Long Bay → Hanoi',
      durationNote: 'SIC Tour · Aurora Halong Cruises',
      intro: 'Transfer approximately 3 hours to Ha Long International Port to board the modern luxury Aurora Halong Cruises for caves, kayaking, Titop Island, and a Sunset Party.',
      timeline: [
        'Breakfast at the hotel, followed by transfer to Ha Long (~3-hour drive).',
        '11:30 – 11:45: Welcome aboard Aurora Halong Cruises with a refreshing welcome drink and safety briefing.',
        '12:00 – 13:15: Buffet lunch on board while sailing past Bai Tho Mountain, Turtle Island, and Human Head Island.',
        '13:15 – 14:15: Explore Sung Sot Cave (Surprise Cave).',
        '14:30 – 15:15: Discover Luon Cave by local bamboo boat or kayak.',
        '15:30 – 16:30: Visit Titop Island for panoramic views and sandy beach relaxation.',
        '16:45: Sunset Party with music and Happy Hours on the sundeck while cruising back to port.',
        'Return to Hanoi and relax at the hotel. Overnight in Hanoi.'
      ],
      stayLocation: 'Hanoi',
      image: '/images/banner-vietnam-cruise.png',
      meals: 'Breakfast & Cruise Buffet Lunch'
    },
    {
      day: 5,
      date: '28 Apr',
      title: 'Day 5 | 28 Apr — Included Flight from Hanoi to Da Nang & Coastal Evening at Leisure',
      route: 'Hanoi (HAN) → Da Nang (DAD)',
      durationNote: 'Driver + Included Internal Flight',
      intro: 'After breakfast, transfer to Hanoi Airport for your included domestic flight to Da Nang, followed by hotel check-in and an evening at leisure.',
      timeline: [
        'Breakfast at the hotel and private transfer to Hanoi Airport (HAN).',
        'Board your included internal flight from Hanoi to Da Nang.',
        'Upon arrival at Da Nang Airport, meet your driver and check in at the hotel (early check-in not included).',
        'Evening free at leisure in Da Nang. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '29 Apr',
      title: 'Day 6 | 29 Apr — Ba Na Hills Cable Car, Iconic Golden Bridge, French Village & Indian Buffet Lunch',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      durationNote: 'SIC Tour (Standard Tour with Shopping Stop)',
      intro: 'Ascend to Ba Na Hills by scenic cable car to walk the iconic Golden Bridge, explore the French Village, and enjoy an Indian buffet lunch.',
      timeline: [
        'Breakfast at the hotel, then depart for Ba Na Hills.',
        'Ride the scenic cable car with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, French Village, and Fantasy Park (excludes Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie).',
        'Enjoy an Indian buffet lunch on Ba Na Hills.',
        'Return to Da Nang hotel and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast & Indian Buffet Lunch'
    },
    {
      day: 7,
      date: '30 Apr',
      title: 'Day 7 | 30 Apr — Coconut Forest Basket Boat, Hoi An Ancient Town, Lantern Boat Ride & Spa',
      route: 'Da Nang → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'Driver + Guide',
      intro: 'Enjoy a relaxed morning departure to Cam Thanh Coconut Forest, a guided Hoi An Ancient Town walk, a relaxing Spa Treatment, and a peaceful lantern boat ride.',
      timeline: [
        'Breakfast at the hotel and relaxed morning departure.',
        'Head to Cam Thanh Coconut Forest for a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour: Japanese Covered Bridge, Phuc Kien Assembly Hall & Tan Ky Ancient House.',
        'Unwind with an included Relaxing Spa Treatment in Hoi An.',
        'Enjoy a peaceful lantern boat ride on the river in Hoi An (excluding floating lanterns).',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/hoi-an-lanterns.jpg',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: '01 May',
      title: 'Day 8 | 01 May — Morning Flight to Ho Chi Minh City & Cu Chi Tunnels Historical Excursion',
      route: 'Da Nang (DAD) → Ho Chi Minh City (SGN) → Cu Chi Tunnels',
      durationNote: 'Included Morning Flight + Driver + Guide',
      intro: 'Board your included morning flight from Da Nang to Ho Chi Minh City, check in if time permits, and depart for a guided excursion to the historic Cu Chi Tunnels.',
      timeline: [
        'Breakfast at the hotel and transfer to Da Nang Airport for your included morning flight to Ho Chi Minh City.',
        'Upon arrival in Ho Chi Minh City, proceed to the hotel for check-in if time permits (early check-in not included).',
        'Meet your guide and depart for an excursion to the Cu Chi Tunnels, the historic underground network that played a crucial role during the Vietnam War.',
        'Note: Shooting at Cu Chi is available for on-site purchase only (cost depends on bullet type/quantity and is payable directly at the site).',
        'Return to Ho Chi Minh City to relax. Overnight in Ho Chi Minh City.'
      ],
      stayLocation: 'Ho Chi Minh City',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 9,
      date: '02 May',
      title: 'Day 9 | 02 May — Ho Chi Minh City Highlights, Ben Thanh Market & Dual Airport Transfers',
      route: 'Ho Chi Minh City Tour → Tan Son Nhat Airport (SGN)',
      durationNote: 'Driver + Guide · 2 Airport Transfers · EK393 Departs 23:50',
      intro: 'After check-out, explore Ho Chi Minh City’s heritage landmarks and Ben Thanh Market, followed by two separate private airport transfers matching each traveller’s departure time (including 23:50 EK393).',
      timeline: [
        'Breakfast at the hotel and check-out (late check-out not included).',
        'Meet your local guide for the Ho Chi Minh City Tour: War Remnants Museum, Reunification Palace, Notre Dame Cathedral & Central Post Office.',
        'Transfer for lunch (meals paid on your own).',
        'Shopping at Ben Thanh Market if time permits.',
        '2 Private Airport Transfers provided at respective departure times: transfer for your friend’s departure flight, and evening transfer to Tan Son Nhat Airport (SGN) for Ms. Sanjana’s Emirates flight EK393 departing at 23:50.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast',
      signOff: 'Wishing Ms. Sanjana & partner an unforgettable 9-day Vietnam journey with Wanderphilia! 🇻🇳✨'
    }
  ],
  inclusions: [
    '8 Nights Accommodation (Option 1: 3-Star — 4N La Dolce Vita Hanoi, 3N Sepon Blue Da Nang, 1N Liberty Green View HCMC | Option 2: 4-Star — 4N La Casa Hanoi, 3N Maximilian Da Nang, 1N Muong Thanh Luxury HCMC)',
    'Included Internal Flights (Hanoi → Da Nang on 28 Apr & Da Nang → Ho Chi Minh City morning flight on 01 May)',
    'Vietnam E-Visa Included for 2 Adults',
    'Relaxing Spa Treatment Included in Hoi An',
    'Separate Airport Pickups (Day 1 at 19:15 & Day 2 morning for friend) & 2 Airport Departure Transfers on Day 9 at respective departure times (incl. 23:50 EK393)',
    'Transfer on a 07-seater car',
    'Daily breakfast at the hotel (except Day 1)',
    'Hanoi City Tour',
    'Ninh Binh — Hoa Lu, Trang An & Mua Cave SIC tour with local lunch',
    'Ha Long Bay Day Cruise (Aurora Halong Cruises) with buffet lunch on board',
    'Ba Na Hills SIC Tour (Standard tour with shopping stop) including Indian buffet lunch',
    'Coconut Forest basket boat ride',
    'Hoi An Ancient Town walking tour & peaceful lantern boat ride on the river (excluding floating lanterns)',
    'Cu Chi Tunnels guided excursion',
    'Ho Chi Minh City Tour',
    'English-speaking guide as mentioned',
    'Water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'International flight tickets (Self Booked) & meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD/pax/day with tour guide',
    'Supplement cost for Water Puppet Show standard ticket: +6 USD/pax',
    'Lantern-making workshop in Hoi An (join-in class on 30 Apr): 10 USD/pax',
    'Optional Saffron Indian Restaurant, Hoi An (street-view table): Table decoration 35 USD (incl. small bouquet), Eggless birthday cake 36 USD (food & drinks paid directly at restaurant)',
    'Shooting at Cu Chi (on-site purchase only, payable directly by guests)',
    'Lunch & Dinner with transfer (other than Ninh Binh lunch, Cruise lunch & Ba Na Hills lunch)',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; early check-in / late check-out; other items not mentioned (no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of Emirates flight tickets (EK010/EK388/EK393/EK065), internal flight tickets & hotel vouchers',
    'Comfortable walking shoes & light jacket for Ba Na Hills / evenings',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 86350,
  baseAmount: 172700,
  gstPercentage: 5,
  gstAmount: 8635,
  tcsPercentage: 2,
  tcsAmount: 3454,
  finalQuotationAmount: 184789,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamVaishnaviManualItinerary: ManualItinerary = {
  id: 'vietnam-vaishnavi',
  slug: 'vietnam-vaishnavi',
  title: '7 Days Da Nang & Phu Quoc Family Escape Specially Curated for Mrs. Vaishnavi',
  subtitle: '7D6N Da Nang, Ba Na Hills Golden Bridge, Hoi An, Phu Quoc, VinWonders & Island Hopping (10 June – 16 June)',
  duration: '6 Nights / 7 Days | 10 June – 16 June',
  numNights: 6,
  numDays: 7,
  dates: '10 June – 16 June',
  route: 'Da Nang (3N) → Ba Na Hills → Hoi An → Phu Quoc (3N) → VinWonders & Island Tour',
  routeSummary: '3N Da Nang | Ba Na Hills & Hoi An | 3N Phu Quoc',
  destination: 'Vietnam',
  travelStyle: '3-Star Curated Coastal & Island Family Escape',
  tripType: 'Customised Family Holiday (4 Adults + 1 Child + 1 Infant)',
  leadName: 'Mrs. Vaishnavi',
  vehicleType: 'Van Transfers + SIC Coach & Express Speedboat Tours',
  mealPlan: 'Daily Breakfast (Except Day 1) + Hoi An Dinner (Day 3) + Island Buffet Lunch (Day 6)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-dreamy.png',
    '/images/vietnam/da-nang-coast.jpg'
  ],
  moments: [
    'Ba Na Hills Scenic Cable Car, Iconic Golden Bridge, French Village & Fantasy Park',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest Basket Boat Ride & Hoi An Lantern Walk with Dinner',
    'Vinpearl Safari Open Zoo, VinWonders Theme & Water Park & Grand World Phu Quoc',
    'Phu Quoc Speedboat Island Tour: Coral Park, May Rut Ngoai & Hon Roi Islands with Buffet Lunch',
    'World’s Longest Sea-Crossing Hon Thom Cable Car, Water Park & Kiss Bridge at Sunset Town'
  ],
  highlights: [
    '3N Da Nang (Sepon Blue Hotel – Deluxe) + 3N Phu Quoc (Night Sea Hotel – Superior Garden View)',
    'Transfer on Van with English-Speaking Guide (As Mentioned)',
    'SIC Ba Na Hills Standard Tour with Cable Car & Golden Bridge',
    'SIC Linh Ung Pagoda, Coconut Forest Basket Boat & Hoi An Ancient Town with Local Dinner',
    'VinWonders Phu Quoc, Vinpearl Safari & Grand World',
    'SIC Island Tour by Speedboat + Hon Thom Cable Car & Aquatopia Water Park (With Buffet Lunch)'
  ],
  accommodations: [
    { city: 'Da Nang', nights: 3, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room (3-Star)' },
    { city: 'Phu Quoc', nights: 3, hotelName: 'Night Sea Hotel / Similar', roomCategory: 'Superior Garden View (3-Star)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '10 June',
      title: 'Day 1 | 10 June — Da Nang Arrival',
      route: 'Da Nang Airport (DAD) → Da Nang Hotel',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'Upon arrival at Da Nang Airport, meet your driver and check in at the hotel (early check-in is not included). Evening free at leisure.',
      timeline: [
        'Upon arrival at Da Nang Airport, meet your driver.',
        'Transfer to Sepon Blue Hotel / Similar and check in (early check-in is not included).',
        'Evening: Free at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '11 June',
      title: 'Day 2 | 11 June — Ba Na Hills & Golden Bridge',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      durationNote: 'SIC Tour (Full Day)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views, Golden Bridge, French Village, and Fantasy Park.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy the attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '12 June',
      title: 'Day 3 | 12 June — Da Nang, Coconut Forest & Hoi An Ancient Town',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'SIC Tour (With Local Dinner)',
      intro: 'After breakfast, visit Linh Ung Pagoda (Lady Buddha), take a basket boat ride at Coconut Forest, explore lantern-lit Hoi An Ancient Town, and have dinner at a local restaurant.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Continue to Coconut Forest to take a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour, visiting the iconic Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and riverside atmosphere, followed by dinner at a local restaurant.',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 4,
      date: '13 June',
      title: 'Day 4 | 13 June — Da Nang to Phu Quoc Arrival',
      route: 'Da Nang Hotel → Da Nang Airport → Phu Quoc Airport → Phu Quoc Hotel',
      durationNote: 'Driver Only (Both Airport Transfers)',
      intro: 'After breakfast, transfer to Da Nang Airport for your flight to Phu Quoc. Upon arrival in Phu Quoc, transfer to your hotel for check-in (early check-in not included).',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Da Nang Airport for the flight to Phu Quoc (flight ticket excluded).',
        'Upon arrival in Phu Quoc, transfer to Night Sea Hotel / Similar for check-in (early check-in not included).',
        'Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Night Sea Hotel / Similar)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '14 June',
      title: 'Day 5 | 14 June — Vinpearl Safari, VinWonders & Grand World',
      route: 'Phu Quoc Hotel → Vinpearl Safari → VinWonders → Grand World → Hotel',
      durationNote: 'Driver Only (Full Day)',
      intro: 'After breakfast, enjoy a full day exploring Phu Quoc’s top attractions: Vinpearl Safari, VinWonders Phu Quoc, and Grand World before returning to your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Vinpearl Safari, including the open zoo and a shared safari bus ride through the semi-wild area.',
        'Visit VinWonders Phu Quoc, featuring themed zones, exciting rides, a water park, and the Sea Shell Aquarium.',
        'Discover Grand World, a vibrant entertainment and cultural complex (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded).',
        'Return to the hotel after the tour. Overnight in Phu Quoc.'
      ],
      sections: [
        {
          title: 'Important Ticket Note:',
          items: [
            'Entrance tickets only; internal buggy rides, coin-operated games, Fast Pass, and other optional services are excluded.'
          ]
        }
      ],
      stayLocation: 'Phu Quoc (Night Sea Hotel / Similar)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: '15 June',
      title: 'Day 6 | 15 June — Phu Quoc Island Tour, Hon Thom Cable Car & Sunset Town',
      route: 'Phu Quoc → Pearl Farm → Coral Park, May Rut & Hon Roi → Hon Thom → Sunset Town',
      durationNote: 'SIC Tour (07:00–17:20 · Includes Buffet Lunch)',
      intro: 'Board a speedboat to explore Coral Park, May Rut Ngoai Island, and Hon Roi Island, enjoy buffet lunch & Aquatopia Water Park at Hon Thom, ride the sea-crossing cable car, and visit Kiss Bridge.',
      timeline: [
        'Breakfast at the hotel.',
        '07:00 – 09:00: Pick up guests at the hotel or meeting point; visit Phu Quoc’s premier Pearl Farm and shopping center (meeting point).',
        '09:15: Arrive at the pier.',
        '09:30 – 15:00: Board the speedboat to explore Coral Park (sea walking at your own expense), May Rut Ngoai Island (swimming, flycam recording, professional camera & SUP photography), and Hon Roi / Nom Island (natural coral reef snorkeling).',
        '12:30 – 15:30: Speedboat transfer to Hon Thom, Buffet lunch, and enjoy the water park and theme park.',
        '16:00 – 16:45: Experience the World’s Longest Sea-Crossing Cable Car.',
        '16:45: Check-in at the romantic Kiss Bridge in Sunset Town.',
        '17:20: Drop off at the hotel and end of the tour. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Night Sea Hotel / Similar)',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast & Buffet Lunch'
    },
    {
      day: 7,
      date: '16 June',
      title: 'Day 7 | 16 June — Departure from Phu Quoc',
      route: 'Phu Quoc Hotel → Phu Quoc Airport (PQC)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'After breakfast and check-out (late check-out not included), transfer to the airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'After check-out (late check-out not included), transfer to the airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
      signOff: 'Wishing Mrs. Vaishnavi & family a wonderful Da Nang & Phu Quoc holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '6 Nights 3-Star Hotel Accommodation: 3N Sepon Blue Hotel Da Nang (Deluxe) + 3N Night Sea Hotel Phu Quoc (Superior Garden View)',
    'Transfer on Van',
    'Daily breakfast at the hotel (except Day 1)',
    'SIC Ba Na Hills standard tour (no lunch)',
    'SIC Linh Ung Pagoda – Coconut Forest – Hoi An Ancient Town with local dinner',
    'VinWonders Phu Quoc & Vinpearl Safari',
    'Grand World (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded)',
    'SIC Island Tour + Hon Thom Cable Car and Aquatopia Water Park (included buffet lunch)',
    'English-speaking guide as mentioned',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All Flight tickets, meals NOT mentioned',
    'Tipping for driver and guide',
    'Lunch (except Day 6 Buffet Lunch) & Dinner with transfer (except Day 3 Hoi An dinner)',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; Tinh Hoa Show, Venice boat ride & Teddy Bear Museum at Grand World; Sea walking at Coral Park',
    'Infant expenses (1 year old infant is Free of Charge; any additional expenses covered directly by parents)',
    'Early check-in / late check-out & other items not mentioned (note: no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets & hotel vouchers',
    'Swimwear, quick-dry towel, floaties & baby essentials for Aquatopia Water Park & Island Tour',
    'Comfortable walking shoes & light jacket for Ba Na Hills & Hoi An Ancient Town',
    'Sunscreen, sunglasses, sun hat & power bank'
  ],
  showWithoutTaxesInProposal: true,
  adults: 4,
  kids: 1,
  perAdultPrice: 42500,
  perKidPrice: 29500,
  baseAmount: 199500,
  gstPercentage: 5,
  gstAmount: 9975,
  tcsPercentage: 2,
  tcsAmount: 3990,
  finalQuotationAmount: 213465,
  childPricingNote: '4 Adults × ₹42,500/- = ₹1,70,000/- + 1 Child (7 yrs, no extra bed) × ₹29,500/- + 1 Infant (1 yr, no extra bed) Free of Charge (infant expenses covered directly by parents). Total Base = ₹1,99,500/- (+ 5% GST & 2% TCS extra). Note: No rooms or services reserved at this stage.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamAbhijeetManualItinerary: ManualItinerary = {
  id: 'vietnam-abhijeet',
  slug: 'vietnam-abhijeet',
  title: '8 Days Vietnam Explorer Specially Curated for Mr. Abhijeet',
  subtitle: '8D7N Sapa (Fansipan & Cat Cat), Da Nang (Ba Na Hills & Hoi An) & Phu Quoc (VinWonders & Island Tour)',
  duration: '7 Nights / 8 Days | 06 Jan – 13 Jan',
  numNights: 7,
  numDays: 8,
  dates: '06 Jan – 13 Jan',
  route: 'Hanoi Airport → Sapa (2N) → Da Nang (3N) → Phu Quoc (2N)',
  routeSummary: '2N Sapa | 3N Da Nang & Hoi An | 2N Phu Quoc',
  destination: 'Vietnam',
  travelStyle: '3-Star Curated Mountains, Heritage & Island Escape',
  tripType: 'Customised Holiday (2 Adults)',
  leadName: 'Mr. Abhijeet',
  vehicleType: 'Shared Limousine Seater Car (Hanoi–Sapa) + Van Transfers + SIC Tours',
  mealPlan: 'Daily Breakfast (Except Day 1) + Hoi An Local Dinner (Day 5) + Island Buffet Lunch (Day 7)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam/fansipan-peak.jpg',
    '/images/vietnam/sapa-catcat.jpg',
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-dreamy.png'
  ],
  moments: [
    'Fansipan Legend Peak (Roof of Indochina): Muong Hoa Mountain Train, Cable Car & Summit Funicular',
    'Cat Cat Village Traditional Hmong Settlement & Cascading Waterfalls in Sapa',
    'Ba Na Hills Scenic Cable Car, Iconic Golden Bridge, French Village & Fantasy Park',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest Basket Boat Ride & Hoi An Lantern Walk with Dinner',
    'VinWonders Phu Quoc & Grand World Exploration',
    'Phu Quoc Island Speedboat Tour (Coral Park, May Rut Ngoai & Hon Roi) with Buffet Lunch',
    'World’s Longest Sea-Crossing Hon Thom Cable Car, Aquatopia Water Park & Kiss Bridge at Sunset Town'
  ],
  highlights: [
    '2N Sapa (Sapa Village Hotel) + 3N Da Nang (Sepon Blue Hotel) + 2N Phu Quoc (Nam Chau Stella Hotel)',
    'Shared Limousine Seater Car (Hanoi Airport ↔ Sapa), Van Transfers & English-Speaking Guide',
    'Fansipan Legend Peak (2-Way Train & Cable Car + 1-Way Uphill Funicular) & Cat Cat Village',
    'SIC Ba Na Hills + Da Nang City Tour + Coconut Forest & Hoi An Ancient Town with Local Dinner',
    'VinWonders Phu Quoc & Grand World Visit',
    'SIC Island Tour by Speedboat + Hon Thom Cable Car + Kiss Bridge with Buffet Lunch'
  ],
  accommodations: [
    { city: 'Sapa', nights: 2, hotelName: 'Sapa Village Hotel / Similar', roomCategory: 'Superior Room (3-Star)' },
    { city: 'Da Nang', nights: 3, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room (3-Star)' },
    { city: 'Phu Quoc', nights: 2, hotelName: 'Nam Chau Stella Hotel / Similar', roomCategory: 'Deluxe Room (3-Star)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '06 Jan',
      title: 'Day 1 | 06 Jan — Hanoi Arrival & Scenic Drive to Sapa',
      route: 'Hanoi Airport (HAN) → Sapa Hotel',
      durationNote: 'Driver Only (~6 Hrs Drive by Shared Limousine)',
      intro: '14:30: Upon arrival at Hanoi Airport, begin the scenic six-hour drive to Sapa by shared Limousine seater car. Transfer to the hotel for check-in (early check-in not included) and enjoy a brief rest.',
      timeline: [
        '14:30: Arrive at Hanoi Airport and begin the scenic 6-hour drive to Sapa by shared Limousine seater car.',
        'Transfer to Sapa Village Hotel / Similar for check-in (early check-in not included) and enjoy a brief rest.',
        'Overnight in Sapa.'
      ],
      stayLocation: 'Sapa (Sapa Village Hotel / Similar)',
      image: '/images/vietnam/sapa-catcat.jpg',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: '07 Jan',
      title: 'Day 2 | 07 Jan — Fansipan Legend Peak & Cat Cat Village',
      route: 'Sapa → Muong Hoa Train → Fansipan Peak → Cat Cat Village → Sapa',
      durationNote: 'Driver + Guide (Full Day)',
      intro: 'After breakfast, ascend Fansipan Legend Peak — the "Roof of Indochina" — via the Muong Hoa mountain train, Fansipan cable car, and summit funicular, then visit Cat Cat Village.',
      timeline: [
        'Breakfast at the hotel.',
        'Explore Fansipan Legend Peak, the “Roof of Indochina”: take the Muong Hoa mountain train (round-trip), scenic Fansipan cable car (round-trip), and summit funicular (one-way uphill).',
        'Visit Cat Cat Village, a traditional Hmong settlement known for its wooden houses, cascading waterfalls, and traditional weaving.',
        'Return to the hotel and enjoy your evening at leisure. Overnight in Sapa.'
      ],
      stayLocation: 'Sapa (Sapa Village Hotel / Similar)',
      image: '/images/vietnam/fansipan-peak.jpg',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: '08 Jan',
      title: 'Day 3 | 08 Jan — Sapa → Hanoi Airport → Da Nang Arrival',
      route: 'Sapa → Noi Bai Airport (HAN) → Da Nang Airport (DAD) → Da Nang Hotel',
      durationNote: 'Driver Only (Recommended Flight After 17:30)',
      intro: '07:30: Check out from your hotel in Sapa and transfer to Noi Bai Airport by shared Limousine seater car for your flight to Da Nang (recommended after 17:30). Meet your driver at Da Nang Airport and check in.',
      timeline: [
        'Breakfast at the hotel.',
        '07:30: Check out at the hotel in Sapa and transfer to Noi Bai Airport for your flight to Da Nang by shared Limousine seater car (recommended flight after 17:30; flight excluded).',
        'Upon arrival at Da Nang Airport, meet your driver and check in at Sepon Blue Hotel / Similar (early check-in not included).',
        'Evening free at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 4,
      date: '09 Jan',
      title: 'Day 4 | 09 Jan — Ba Na Hills & Da Nang City Bridges',
      route: 'Da Nang → Ba Na Hills (Golden Bridge) → Da Nang Bridges & Han Market',
      durationNote: 'SIC Tour (Full Day)',
      intro: 'Following breakfast, depart for Ba Na Hills to ride the scenic cable car, walk the Golden Bridge, and explore French Village & Fantasy Park, followed by Da Nang’s iconic bridges.',
      timeline: [
        'Breakfast at the hotel.',
        'Depart for Ba Na Hills and enjoy a scenic cable car ride with breathtaking mountain views.',
        'Visit the iconic Golden Bridge, explore the charming French Village, and enjoy attractions at Fantasy Park (Exclusions: Debay Wine Cellar, Wax Museum, Alpine Coaster, and 10D Movie).',
        'Return to Da Nang and visit Han Bridge, Han Market, Dragon Bridge, and the romantic Love Bridge.',
        'Return to the hotel and enjoy your evening at leisure. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: '10 Jan',
      title: 'Day 5 | 10 Jan — Da Nang, Coconut Forest & Hoi An Ancient Town',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An → Da Nang',
      durationNote: 'SIC Tour (With Local Dinner)',
      intro: 'Explore Linh Ung Pagoda (Lady Buddha), take a basket boat ride in Coconut Forest, walk through lantern-lit Hoi An Ancient Town, and enjoy a local restaurant dinner before returning to Da Nang.',
      timeline: [
        'Breakfast at the hotel.',
        'Visit Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Head to Coconut Forest for a traditional basket boat ride.',
        'Explore Hoi An Ancient Town on a walking tour: Japanese Covered Bridge, Phuc Kien Assembly Hall, and Tan Ky Ancient House.',
        'Stroll through the charming lantern-lit streets and riverside atmosphere, followed by dinner at a local restaurant on SIC tour.',
        'Return to Da Nang in the evening and enjoy your leisure time. Overnight in Da Nang.'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast & Dinner'
    },
    {
      day: 6,
      date: '11 Jan',
      title: 'Day 6 | 11 Jan — Da Nang → Phu Quoc, VinWonders & Grand World',
      route: 'Da Nang Airport → Phu Quoc Airport → VinWonders → Grand World → Hotel',
      durationNote: 'Driver Only (Morning Arrival Recommended)',
      intro: 'After breakfast, transfer to Da Nang Airport for your flight to Phu Quoc (recommended morning arrival). On arrival, explore VinWonders and Grand World before checking into your hotel.',
      timeline: [
        'Breakfast at the hotel.',
        'Transfer to Da Nang Airport for the flight to Phu Quoc (should arrive Phu Quoc in the morning; flight excluded).',
        'Upon arrival in Phu Quoc, transfer to explore VinWonders.',
        'Continue the journey to Grand World (Tinh Hoa Show, Venice boat, and Teddy Bear Museum are not included).',
        'Transfer to Nam Chau Stella Hotel / Similar for check-in (check-in available from 14:00; early check-in not included). Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Nam Chau Stella Hotel / Similar)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast'
    },
    {
      day: 7,
      date: '12 Jan',
      title: 'Day 7 | 12 Jan — Phu Quoc Island Tour, Hon Thom Cable Car & Sunset Town',
      route: 'Phu Quoc → Pearl Farm → Coral Park, May Rut & Hon Roi → Hon Thom → Sunset Town',
      durationNote: 'SIC Tour (07:00–17:20 · Includes Buffet Lunch)',
      intro: 'Spend a full day island hopping by speedboat across Coral Park, May Rut Ngoai, and Hon Roi Islands with buffet lunch, water park, the world’s longest sea-crossing cable car, and Kiss Bridge.',
      timeline: [
        'Breakfast at the hotel.',
        '07:00 – 09:00: Pickup at hotel or meeting point; visit Phu Quoc’s premier Pearl Farm and shopping center (meeting point).',
        '09:15: Arrive at the pier.',
        '09:30 – 15:00: Board the speedboat to explore Coral Park (sea walking at your own expense), May Rut Ngoai Island (swimming, flycam recording, professional camera & SUP photography), and Hon Roi / Nom Island (natural coral reef snorkeling).',
        '12:30 – 15:30: Speedboat transfer to Hon Thom, Buffet lunch, and enjoy the water park and theme park.',
        '16:00 – 16:45: Experience the World’s Longest Sea-Crossing Cable Car.',
        '16:45: Check-in at the romantic Kiss Bridge in Sunset Town.',
        '17:20: Drop off at the hotel and end of the tour. Overnight in Phu Quoc.'
      ],
      stayLocation: 'Phu Quoc (Nam Chau Stella Hotel / Similar)',
      image: '/images/vietnam-dreamy.png',
      meals: 'Breakfast & Buffet Lunch'
    },
    {
      day: 8,
      date: '13 Jan',
      title: 'Day 8 | 13 Jan — Departure from Phu Quoc',
      route: 'Phu Quoc Hotel → Phu Quoc Airport (PQC)',
      durationNote: 'Driver Only (Airport Transfer)',
      intro: 'After breakfast and check-out (late check-out not included), transfer to the airport for your departure flight home.',
      timeline: [
        'Breakfast at the hotel.',
        'Check-out from hotel (late check-out not included).',
        'Transfer to the airport for your departure flight.'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
      signOff: 'Wishing Mr. Abhijeet & partner an unforgettable Vietnam holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '7 Nights 3-Star Hotel Accommodation: 2N Sapa Village Hotel (Superior) + 3N Sepon Blue Hotel Da Nang (Deluxe) + 2N Nam Chau Stella Hotel Phu Quoc (Deluxe)',
    'Transfer on Van & Shared Limousine Seater Car (Hanoi Airport ↔ Sapa)',
    'Daily breakfast at the hotel (except Day 1)',
    'Fansipan Legend Peak including 2-way Muong Hoa Train, 2-way Cable Car & 1-way uphill Funicular + Cat Cat Village',
    'SIC Ba Na Hills tour (no lunch) & Da Nang bridges',
    'SIC Linh Ung Pagoda, Coconut Forest basket boat ride & Hoi An Ancient Town with local dinner',
    'VinWonders Phu Quoc & Grand World (Tinh Hoa Show, Venice boat & Teddy Bear Museum excluded)',
    'SIC Island Tour by speedboat + Hon Thom Cable Car (with Buffet Lunch) + Kiss Bridge & Sunset Town',
    'English-speaking guide as mentioned',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All International & Domestic Flight tickets, and meals NOT mentioned',
    'Compulsory tipping for driver and guide: 5 USD / 1 PAX / 1 DAY WITH TOUR GUIDE',
    'Lunches (except Day 7 Buffet Lunch) & Dinners with transfer (except Day 5 Hoi An local dinner)',
    'Vietnam E-Visa fees',
    'Debay Wine Cellar, Wax Museum, Alpine Coaster & 10D Movie at Ba Na Hills; Tinh Hoa Show, Venice boat & Teddy Bear Museum at Grand World; Sea walking at Coral Park',
    'Early check-in / late check-out & other items not mentioned (note: no rooms or services reserved at this stage)'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Warm jacket / fleece & comfortable walking shoes for Sapa, Fansipan Peak & Ba Na Hills',
    'Swimwear, quick-dry towel & flip-flops for Phu Quoc Island Tour & Aquatopia Water Park',
    'Sunscreen, sunglasses, sun hat & power bank',
    'USD / VND cash for compulsory driver & guide tipping (5 USD/pax/day with guide) & personal expenses'
  ],
  showWithoutTaxesInProposal: true,
  adults: 2,
  kids: 0,
  perAdultPrice: 61500,
  baseAmount: 123000,
  gstPercentage: 5,
  gstAmount: 6150,
  tcsPercentage: 2,
  tcsAmount: 2460,
  finalQuotationAmount: 131610,
  childPricingNote: '3-Star Package: ₹61,500/- per person × 2 Adults = ₹1,23,000/- (+ 5% GST & 2% TCS applicable extra). Please note that no rooms or services have been reserved at this stage.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamAmritaManualItinerary: ManualItinerary = {
  id: 'vietnam-amrita',
  slug: 'vietnam-amrita',
  title: '8 Days Curated Vietnam Explorer Specially Curated for Mrs. Amrita',
  subtitle: '8D7N Hanoi, Ha Long Bay Luxury Day Cruise, Ba Na Hills Golden Bridge, Da Nang & Hoi An',
  duration: '7 Nights / 8 Days | 18 Dec – 26 Dec 2026',
  numNights: 7,
  numDays: 8,
  dates: '18 Dec – 26 Dec 2026',
  route: 'Hanoi (3N) → Ha Long Bay → Da Nang (4N) → Ba Na Hills → Hoi An → Da Nang',
  routeSummary: '3N Hanoi | Ha Long Bay Day Cruise | 4N Da Nang',
  destination: 'Vietnam',
  travelStyle: '3-Star Curated Heritage & Scenic Escape',
  tripType: 'Customised Holiday (3 Adults)',
  leadName: 'Mrs. Amrita',
  vehicleType: '7-Seater Private Car (Airport Transfers) + SIC Coach Tours',
  mealPlan: 'Daily Breakfast (Except Day 1) + Ha Long Bay Indian Set Lunch + Hoi An Local Dinner',
  heroImage: '/images/vietnam-wonders.png',
  galleryImages: [
    '/images/vietnam-wonders.png',
    '/images/vietnam/bana-hills-bridge.jpg',
        '/images/vietnam/da-nang-coast.jpg',
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-highlights.png'
  ],
  moments: [
    'Hanoi Heritage City Tour: Hoa Lo Prison, Temple of Literature, Tran Quoc Pagoda & Vietnamese Coffee',
    'Aurora Halong Cruises Luxury Day Cruise with Indian Set Lunch & Sunset Party',
    'Exploring Sung Sot (Surprise) Cave, Luon Cave Bamboo Boat / Kayaking & Titop Island',
    'Ba Na Hills Scenic Cable Car Ride & Iconic Giant Hands Golden Bridge',
    'Charming French Village & Thrilling Fantasy Park at Ba Na Hills',
    'Son Tra Peninsula Linh Ung Pagoda & Towering Lady Buddha Statue',
    'Coconut Forest Bamboo Basket Boat Ride & Lantern-Lit Hoi An Ancient Town Walk'
  ],
  highlights: [
    'Hanoi Heritage City Tour: Hoa Lo Prison, Temple of Literature, Tran Quoc Pagoda & Vietnamese Coffee',
    'Aurora Halong Cruises Luxury Day Cruise with Indian Set Lunch & Sunset Party',
    'Exploring Sung Sot (Surprise) Cave, Luon Cave Bamboo Boat / Kayaking & Titop Island',
    'Ba Na Hills Scenic Cable Car Ride & Iconic Giant Hands Golden Bridge',
    'Charming French Village & Thrilling Fantasy Park at Ba Na Hills',
    'Son Tra Peninsula Linh Ung Pagoda & Towering Lady Buddha Statue',
    'Coconut Forest Bamboo Basket Boat Ride & Lantern-Lit Hoi An Ancient Town Walk'
  ],
  accommodations: [
    { city: 'Hanoi', nights: 3, hotelName: 'Moon View Hotel / Similar', roomCategory: 'Superior Room (3-Star)' },
    { city: 'Da Nang', nights: 4, hotelName: 'Sepon Blue Hotel / Similar', roomCategory: 'Deluxe Room (3-Star)' }
  ],
  dayPlans: [
    {
      day: 1,
      date: 'Fri, 18 Dec',
      title: 'Day 1 | Hanoi Arrival — Free Day & Leisure',
      route: 'Noi Bai International Airport (HAN) → Hanoi Hotel',
      durationNote: 'Airport Transfer (Private Driver)',
      intro: 'Upon arrival in Hanoi, meet our representative/driver and transfer to your hotel for check-in. Enjoy the rest of your evening at leisure exploring Hanoi\'s lively Old Quarter.',
      timeline: [
        'Upon arrival at Hanoi Airport, meet our driver and transfer to Moon View Hotel / Similar.',
        'Proceed for hotel check-in (standard check-in time; early check-in not included).',
        'Enjoy your evening at leisure exploring Hanoi\'s vibrant streets and cafés.',
        'Overnight stay in Hanoi [1N].'
      ],
      stayLocation: 'Hanoi (Moon View Hotel / Similar)',
      image: '/images/vietnam-beauty.png',
      meals: 'Self-Arranged'
    },
    {
      day: 2,
      date: 'Sat, 19 Dec',
      title: 'Day 2 | Hanoi Half-Day City Tour (SIC) & Vietnamese Coffee',
      route: 'Hanoi Hotel → Hoa Lo Prison → Temple of Literature → Ho Chi Minh Mausoleum → Tran Quoc Pagoda',
      durationNote: '12:15 PM – 05:30 PM (SIC Tour)',
      intro: 'Discover Hanoi\'s rich history and culture on an afternoon SIC city tour covering Hoa Lo Prison, Temple of Literature, Ho Chi Minh Mausoleum (outside), Tran Quoc Pagoda, and an authentic Vietnamese Coffee.',
      timeline: [
        'Morning breakfast at your hotel.',
        '12:15 PM: SIC pick-up from hotel lobby.',
        '12:30 PM: Visit historic Hoa Lo Prison.',
        '01:30 PM: Visit the Temple of Literature — Vietnam\'s first national university.',
        '02:30 PM: Visit and take photos outside Ho Chi Minh Mausoleum.',
        '03:30 PM: Visit Tran Quoc Pagoda by West Lake.',
        '04:30 PM: Enjoy authentic Vietnamese Coffee.',
        '05:30 PM: Drop-off back at your hotel. Overnight stay in Hanoi [2N].'
      ],
      stayLocation: 'Hanoi (Moon View Hotel / Similar)',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast'
    },
    {
      day: 3,
      date: 'Sun, 20 Dec',
      title: 'Day 3 | Ha Long Bay Luxury Day Cruise (Aurora Halong Cruises)',
      route: 'Hanoi → Halong International Port → Sung Sot Cave → Luon Cave → Titop Island → Hanoi',
      durationNote: 'Full Day SIC Cruise Excursion (~3 Hrs Drive Each Way)',
      intro: 'After breakfast, drive ~3 hours to Halong International Port and board Aurora Halong Cruises for an unforgettable day cruise across emerald waters, limestone peaks, Sung Sot Cave, Luon Cave, Titop Island, and a Sunset Party.',
      timeline: [
        'After breakfast, meet our guide and transfer to Ha Long (approx. 3-hour drive).',
        '11:30 – 11:45 AM: Welcome aboard Aurora Halong Cruises at Halong International Port with a refreshing welcome drink & safety briefing.',
        '12:00 – 01:15 PM: Enjoy an Indian Set Menu Lunch on boat while sailing past Bai Tho Mountain, Turtle Island, and Human Head Island.',
        '01:15 – 02:15 PM: Visit Sung Sot Cave (Surprise Cave) — one of the most spectacular caves in Ha Long Bay.',
        '02:30 – 03:15 PM: Discover Luon Cave lagoon by bamboo boat rowed by locals OR paddle your own kayak.',
        '03:30 – 04:30 PM: Visit Titop Island (Ti Top Island) for panoramic bay views and relaxing on its sandy beach.',
        '04:45 PM: Sunset Party with lively music & Happy Hours on the open sundeck as the cruise returns to Halong International Port.',
        'Return transfer to Hanoi and relax at the hotel. Overnight stay in Hanoi [3N].'
      ],
      sections: [
        {
          title: 'Ha Long Bay Cruise Highlights:',
          items: [
            'Aurora Halong Cruises modern luxury day cruise',
            'Indian Set Menu Lunch onboard included',
            'Sung Sot Cave, Luon Cave (Bamboo Boat or Kayak) & Titop Island',
            'Sunset Party with Music & Happy Hours on sundeck'
          ]
        }
      ],
      stayLocation: 'Hanoi (Moon View Hotel / Similar)',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast & Boat Lunch'
    },
    {
      day: 4,
      date: 'Mon, 21 Dec',
      title: 'Day 4 | Hanoi to Da Nang Arrival',
      route: 'Hanoi Hotel → Hanoi Airport ✈ Da Nang Airport (DAD) → Da Nang Hotel',
      durationNote: 'Private Driver Airport Transfers',
      intro: 'After breakfast, transfer to Hanoi Airport for your flight to Da Nang. Upon arrival at Da Nang Airport, meet your driver and transfer to your hotel for check-in.',
      timeline: [
        'Morning breakfast at your hotel.',
        'Private transfer to Hanoi Airport for your domestic flight to Da Nang (flight excluded).',
        'Upon arrival at Da Nang International Airport, meet your driver and proceed to Sepon Blue Hotel / Similar for check-in (early check-in not included).',
        'Evening at leisure in Da Nang. Overnight stay in Da Nang [1N].'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast'
    },
    {
      day: 5,
      date: 'Tue, 22 Dec',
      title: 'Day 5 | Ba Na Hills Full-Day Excursion — Golden Bridge & French Village (SIC)',
      route: 'Da Nang Hotel → Ba Na Hills Cable Car → Golden Bridge → French Village → Da Nang',
      durationNote: 'Full Day SIC Standard Tour (No Lunch)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride offering breathtaking mountain views. Explore the iconic Golden Bridge held by giant hands, stroll through the French Village, and enjoy Fantasy Park.',
      timeline: [
        'Following breakfast, depart for Ba Na Hills on SIC basis.',
        'Enjoy a scenic cable car ride offering breathtaking mountain views.',
        'Explore the iconic Golden Bridge held by giant stone hands.',
        'Stroll through the charming French Village and experience fun attractions at Fantasy Park.',
        'Return to Da Nang hotel and enjoy your evening at leisure. Overnight stay in Da Nang [2N].'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast'
    },
    {
      day: 6,
      date: 'Thu, 24 Dec',
      title: 'Day 6 | Da Nang — Linh Ung Pagoda, Coconut Forest & Hoi An Ancient Town (SIC)',
      route: 'Da Nang → Linh Ung Pagoda → Coconut Forest → Hoi An Ancient Town → Da Nang',
      durationNote: 'Afternoon & Evening SIC Tour with Local Dinner',
      intro: 'Enjoy morning leisure after breakfast, then visit Linh Ung Pagoda (Lady Buddha statue), take a bamboo basket boat ride at Coconut Forest, walk through lantern-lit Hoi An Ancient Town, and enjoy a local dinner.',
      timeline: [
        'After breakfast, enjoy your morning at leisure.',
        'Begin the tour with a visit to Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea.',
        'Continue to Cam Thanh Coconut Forest for a fun bamboo basket boat ride.',
        'Head to Hoi An Ancient Town for a walking tour through lantern-lit streets.',
        'Enjoy a local dinner at a restaurant included on the SIC tour.',
        'In the evening, return to Da Nang and enjoy the rest of the night at leisure. Overnight stay in Da Nang [3N].'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast & Local Dinner'
    },
    {
      day: 7,
      date: 'Fri, 25 Dec',
      title: 'Day 7 | Da Nang — Free Day at Leisure',
      route: 'Da Nang (Free Day — No Guide or Driver)',
      durationNote: 'Full Day at Leisure',
      intro: 'Enjoy a completely relaxed free day in Da Nang to unwind at My Khe Beach, shop for souvenirs, or explore local cafés at your own pace.',
      timeline: [
        'Morning breakfast at your hotel.',
        'Free day at leisure in Da Nang (no guide and driver service on this day).',
        'Overnight stay in Da Nang [4N].'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast'
    },
    {
      day: 8,
      date: 'Sat, 26 Dec',
      title: 'Day 8 | Departure from Da Nang',
      route: 'Da Nang Hotel → Da Nang International Airport (DAD)',
      durationNote: 'Airport Transfer (Private Driver)',
      intro: 'After breakfast, check out from your hotel and transfer to Da Nang Airport for your departure flight home.',
      timeline: [
        'Morning breakfast at your hotel.',
        'Check-out from hotel (late check-out not included).',
        'Private transfer to Da Nang International Airport for your departure flight.',
        'Tour concludes with wonderful memories of Vietnam!'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast',
      signOff: 'Wishing Mrs. Amrita & group an unforgettable Vietnam holiday with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    '3-Star Hotel Accommodation: 3N Moon View Hotel (Superior) in Hanoi + 4N Sepon Blue Hotel (Deluxe) in Da Nang',
    'Airport transfers by 7-Seater Private Car',
    'Daily breakfast at the hotel (except Day 1)',
    'SIC Hanoi Half-Day City Tour with Vietnamese Coffee',
    'SIC Ha Long Bay Day Cruise (Aurora Halong Cruises) with Indian Set Menu Lunch',
    'SIC Ba Na Hills Standard Tour with Cable Car & Golden Bridge (no lunch)',
    'SIC Linh Ung Pagoda, Coconut Forest Basket Boat & Hoi An Ancient Town Tour with Local Dinner',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax & service charge'
  ],
  exclusions: [
    'All International & Domestic Flight Tickets',
    'Meals NOT mentioned (Lunches on non-cruise days & Dinners except Hoi An SIC tour)',
    'Optional Dinner with Transfer supplement: +17 USD / pax / dinner (available on request)',
    'Tipping for driver and guide',
    'Vietnam E-Visa fees & Travel Insurance',
    'Early check-in or late check-out charges',
    'Personal expenses & other items not mentioned in inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam E-Visa copy',
    'Printout of flight tickets & hotel vouchers',
    'Comfortable walking shoes for Hanoi, Ba Na Hills & Hoi An walking tours',
    'Light cotton clothes & light jacket/hoodie for Ba Na Hills & evening cruise deck',
    'Modest attire covering shoulders & knees for pagodas and temples',
    'Sunscreen, sunglasses, sun hat & power bank',
    'Universal travel adapter (Type A, C, G) & Vietnamese Dong (VND) / Forex card'
  ],
  showWithoutTaxesInProposal: true,
  adults: 3,
  kids: 0,
  perAdultPrice: 37500,
  baseAmount: 112500,
  gstPercentage: 5,
  gstAmount: 5625,
  tcsPercentage: 2,
  tcsAmount: 2250,
  finalQuotationAmount: 120375,
  childPricingNote: '₹37,500/- per person × 3 Adults = ₹1,12,500/- (+ 5% GST & 2% TCS applicable extra). Includes 3-Star Hotels (Moon View Hotel Hanoi + Sepon Blue Hotel Da Nang), Daily Breakfast, Ha Long Bay Day Cruise with Indian Lunch, Hanoi City Tour, Ba Na Hills, Hoi An with Local Dinner & 7-Seater Transfers. Note: Optional Dinner with Transfer available at +17 USD / pax / dinner.',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const vietnamPratikManualItinerary: ManualItinerary = {
  id: 'vietnam-pratik',
  slug: 'vietnam-pratik',
  title: '8 Days Curated Vietnam Explorer Specially Curated for Mr. Pratik',
  subtitle: '8D7N Hanoi, Da Nang, Ba Na Hills, Hoi An, Phu Quoc & Ho Chi Minh City',
  duration: '7 Nights / 8 Days | 23 Dec – 30 Dec 2026',
  numNights: 7,
  numDays: 8,
  dates: '23 Dec – 30 Dec 2026',
  route: 'Hanoi → Da Nang → Ba Na Hills → Hoi An → Phu Quoc → Ho Chi Minh City',
  routeSummary: '1N Hanoi | 2N Da Nang | 2N Phu Quoc | 2N Ho Chi Minh City',
  destination: 'Vietnam (Hanoi, Da Nang, Phu Quoc & Ho Chi Minh City)',
  travelStyle: 'Curated Private & Luxury Explorer',
  tripType: 'Customised Private Tour (2 Adults)',
  leadName: 'Mr. Pratik',
  vehicleType: 'Private 7-Seater Car + English-Speaking Guide (as mentioned)',
  mealPlan: 'Daily Breakfast at Hotel (except Day 1)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-best.png',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/da-nang-coast.jpg',
  ],
  adults: 2,
  perAdultPrice: 91459,
  baseAmount: 182918,
  gstPercentage: 5,
  gstAmount: 9146,
  tcsPercentage: 2,
  tcsAmount: 3658,
  finalQuotationAmount: 195722,
  showWithoutTaxesInProposal: true,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true,
  highlights: [
    'Hanoi City Tour: French Quarter, Hoan Kiem Lake, Train Street, Old Quarter & Hanoi Night Market',
    'Da Nang & Hoi An: My Khe Beach, Coconut Village basket boat, Hoi An lantern boat ride & Dragon Bridge Show',
    'Ba Na Hills excursion: Scenic cable car, Golden Bridge, French Village, Lunar Castle & Fantasy Park',
    'Phu Quoc Island: Sunset Town, Kissing Bridge, Symphony of the Sea & Kiss of the Sea shows, Grand World & Starfish Beach',
    'Ho Chi Minh City Tour: Notre Dame Cathedral, Central Post Office, Book Street, Café Apartments & Saigon Skydeck (Bitexco)',
  ],
  accommodations: [
    {
      city: 'Hanoi',
      nights: 1,
      hotelName: 'Silk Path Hotel / Similar (4-Star)',
      roomCategory: 'Premium Executive',
    },
    {
      city: 'Da Nang',
      nights: 2,
      hotelName: 'Sala Danang Beach Hotel / Similar (4-Star)',
      roomCategory: 'Superior City View',
    },
    {
      city: 'Phu Quoc',
      nights: 2,
      hotelName: 'Tahiti Beach Hotel / Similar (4-Star)',
      roomCategory: 'Deluxe Twin Joining Bed Garden View',
    },
    {
      city: 'Ho Chi Minh City',
      nights: 2,
      hotelName: 'Ramana Saigon Hotel / Similar (4-Star)',
      roomCategory: 'Deluxe Room',
    },
  ],
  options: [
    {
      id: 'option-1-4star',
      title: 'Option 1: 4-Star Luxury Package',
      subtitle: 'Silk Path • Sala Danang • Tahiti Beach • Ramana Saigon',
      badge: 'Recommended',
      isDefault: true,
      adults: 2,
      perAdultPrice: 91459,
      baseAmount: 182918,
      gstPercentage: 5,
      gstAmount: 9146,
      tcsPercentage: 2,
      tcsAmount: 3658,
      finalQuotationAmount: 195722,
      accommodations: [
        {
          city: 'Hanoi',
          nights: 1,
          hotelName: 'Silk Path Hotel / Similar (4-Star)',
          roomCategory: 'Premium Executive',
        },
        {
          city: 'Da Nang',
          nights: 2,
          hotelName: 'Sala Danang Beach Hotel / Similar (4-Star)',
          roomCategory: 'Superior City View',
        },
        {
          city: 'Phu Quoc',
          nights: 2,
          hotelName: 'Tahiti Beach Hotel / Similar (4-Star)',
          roomCategory: 'Deluxe Twin Joining Bed Garden View',
        },
        {
          city: 'Ho Chi Minh City',
          nights: 2,
          hotelName: 'Ramana Saigon Hotel / Similar (4-Star)',
          roomCategory: 'Deluxe Room',
        },
      ],
    },
    {
      id: 'option-2-5star',
      title: 'Option 2: 5-Star Ultra-Luxury Package',
      subtitle: 'Apricot Hotel • Radisson Danang • Wyndham Grand • Hotel Nikko Saigon',
      badge: '5-Star Luxury',
      isDefault: false,
      adults: 2,
      perAdultPrice: 154249,
      baseAmount: 308498,
      gstPercentage: 5,
      gstAmount: 15425,
      tcsPercentage: 2,
      tcsAmount: 6170,
      finalQuotationAmount: 330093,
      accommodations: [
        {
          city: 'Hanoi',
          nights: 1,
          hotelName: 'Apricot Hotel / Similar (5-Star)',
          roomCategory: 'Canvas Lake View',
        },
        {
          city: 'Da Nang',
          nights: 2,
          hotelName: 'Radisson Hotel Danang / Similar (5-Star)',
          roomCategory: 'Executive Ocean View',
        },
        {
          city: 'Phu Quoc',
          nights: 2,
          hotelName: 'Wyndham Grand Phu Quoc / Similar (5-Star)',
          roomCategory: 'Superior King',
        },
        {
          city: 'Ho Chi Minh City',
          nights: 2,
          hotelName: 'Hotel Nikko Saigon / Similar (5-Star)',
          roomCategory: 'Nikko Junior Suite Queen',
        },
      ],
    },
  ],
  dayPlans: [
    {
      day: 1,
      date: '23 Dec 2026',
      title: 'Day 1 | 23 Dec — Hanoi Arrival, French Quarter, Train Street & Night Market',
      route: 'Hanoi Airport → Hanoi City Tour → Hotel',
      intro:
        'Arrive in Hanoi and transfer to your hotel. Explore the charming French Quarter, Hoan Kiem Lake, and the famous Train Street (access subject to local authority; drinks at own expense). Later, wander through the Old Quarter, sample local street food, and visit Hanoi Night Market before returning for an overnight stay in Hanoi.',
      timeline: [
        'Arrive in Hanoi & transfer to hotel',
        'Visit French Quarter & Hoan Kiem Lake',
        'Visit famous Train Street (access subject to local authority; drinks at own expense)',
        'Explore Old Quarter, local street food & Hanoi Night Market (food & drinks at guests’ own expense)',
        'Overnight stay in Hanoi',
      ],
      stayLocation: 'Hanoi',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'No Meals',
    },
    {
      day: 2,
      date: '24 Dec 2026',
      title: 'Day 2 | 24 Dec — Fly to Da Nang, Coconut Village Basket Boat, Hoi An Lanterns & Dragon Bridge',
      route: 'Hanoi → Da Nang → Hoi An → Da Nang',
      intro:
        'After breakfast, transfer to Hanoi Airport for your morning flight to Da Nang (flight not included). Upon arrival at Da Nang Airport, transfer to the hotel for check-in (early check-in not included). Visit My Khe Beach, enjoy a basket boat ride at Coconut Village, explore the lantern-lit streets of Hoi An Ancient Town with a lantern boat ride on the Thu Bon River, and return to Da Nang to enjoy the Dragon Bridge Fire & Water Show (subject to schedule).',
      timeline: [
        'Breakfast at hotel & transfer to Hanoi Airport for morning flight to Da Nang',
        'Arrive Da Nang Airport & hotel check-in (early check-in not included)',
        'Visit My Khe Beach & enjoy a basket boat ride at Coconut Village',
        'Explore Hoi An Ancient Town lantern-lit streets & Thu Bon River lantern boat ride',
        'Return to Da Nang for Dragon Bridge Fire & Water Show (subject to schedule)',
        'Overnight stay in Da Nang',
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast',
    },
    {
      day: 3,
      date: '25 Dec 2026',
      title: 'Day 3 | 25 Dec — Ba Na Hills Cable Car, Golden Bridge, French Village & Fantasy Park',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      intro:
        'Enjoy breakfast at the hotel and transfer to Ba Na Hills. Take a scenic cable car ride up to the French Village, explore French Village, Lunar Castle, and Fantasy Park, and walk across the iconic Golden Bridge and Le Jardin D’Amour before returning for an overnight stay in Da Nang.',
      timeline: [
        'Breakfast at the hotel & transfer to Ba Na Hills',
        'Scenic cable car ride to the French Village',
        'Explore French Village, Lunar Castle & Fantasy Park',
        'Visit the iconic Golden Bridge & Le Jardin D’Amour',
        'Overnight stay in Da Nang',
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast',
    },
    {
      day: 4,
      date: '26 Dec 2026',
      title: 'Day 4 | 26 Dec — Fly to Phu Quoc, Sunset Town, Kissing Bridge & Symphony of the Sea',
      route: 'Da Nang → Phu Quoc',
      intro:
        'After breakfast, transfer to Da Nang Airport for your flight to Phu Quoc (flight not included). Upon arrival, transfer to your hotel for check-in (early check-in not included). In the evening, explore Sunset Town, visit the Kissing Bridge, and enjoy the spectacular Symphony of the Sea and Kiss of the Sea shows.',
      timeline: [
        'Breakfast at the hotel & transfer to Da Nang Airport for flight to Phu Quoc',
        'Arrive Phu Quoc & transfer to hotel for check-in (early check-in not included)',
        'Explore Sunset Town & visit the Kissing Bridge',
        'Enjoy the Symphony of the Sea & Kiss of the Sea shows',
        'Overnight stay in Phu Quoc',
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast',
    },
    {
      day: 5,
      date: '27 Dec 2026',
      title: 'Day 5 | 27 Dec — Grand World Phu Quoc & Hotel Pool Time',
      route: 'Phu Quoc (Grand World)',
      intro:
        'After breakfast, discover Grand World — Phu Quoc’s vibrant entertainment and cultural complex (Tinh Hoa Show, Venice boat ride, and Teddy Bear Museum are excluded). Return to your hotel in the afternoon for relaxation and pool time.',
      timeline: [
        'Breakfast at the hotel',
        'Discover Grand World entertainment & cultural complex (Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
        'Return to the hotel for relaxation & pool time',
        'Overnight stay in Phu Quoc',
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
    },
    {
      day: 6,
      date: '28 Dec 2026',
      title: 'Day 6 | 28 Dec — Starfish Beach Boat Trip (Rach Vem) & Fly to Ho Chi Minh City',
      route: 'Phu Quoc → Rach Vem → Ho Chi Minh City',
      intro:
        'After breakfast, transfer to Rach Vem (Starfish Beach) and join a shared boat trip to see starfish (other water activities excluded). Afterwards, transfer to Phu Quoc Airport for your flight to Ho Chi Minh City. Upon arrival, proceed to the hotel for check-in (early check-in not included).',
      timeline: [
        'Breakfast at the hotel',
        'Transfer to Rach Vem (Starfish Beach) & shared boat trip to see starfish (other water activities excluded)',
        'Transfer to Phu Quoc Airport for flight to Ho Chi Minh City',
        'Arrive Ho Chi Minh City & hotel check-in (early check-in not included)',
        'Overnight stay in Ho Chi Minh City',
      ],
      stayLocation: 'Ho Chi Minh City',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast',
    },
    {
      day: 7,
      date: '29 Dec 2026',
      title: 'Day 7 | 29 Dec — Ho Chi Minh City Tour, Bitexco Saigon Skydeck & Nguyen Hue Walk',
      route: 'Ho Chi Minh City Tour',
      intro:
        'After breakfast, set out for a guided city tour of Ho Chi Minh City covering Notre Dame Cathedral, Central Post Office, Book Street, Café Apartments, Saigon Skydeck at Bitexco Financial Tower (Standard Ticket), and Nguyen Hue Walking Street. Have dinner (at own expense) and return to the hotel before 21:30 PM.',
      timeline: [
        'Breakfast at the hotel',
        'Visit Notre Dame Cathedral, Central Post Office & Book Street',
        'Explore Café Apartments & Saigon Skydeck at Bitexco Financial Tower (Standard Ticket)',
        'Stroll Nguyen Hue Walking Street',
        'Dinner at guests’ own expense; return to hotel before 21:30 PM',
        'Overnight stay in Ho Chi Minh City',
      ],
      stayLocation: 'Ho Chi Minh City',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast',
    },
    {
      day: 8,
      date: '30 Dec 2026',
      title: 'Day 8 | 30 Dec — Ben Thanh Market Shopping, Café Apartments & Departure to Mumbai',
      route: 'Ho Chi Minh City → Tan Son Nhat Airport → Mumbai',
      intro:
        'After breakfast and check-out, visit Ben Thanh Market for final shopping and enjoy lunch plus a leisure walk around Café Apartments and Nguyen Hue Walking Street (meals at own expense). Return to the hotel to collect luggage, then transfer to Tan Son Nhat Airport for your international flight back to Mumbai.',
      timeline: [
        'Breakfast at the hotel & check-out',
        'Visit Ben Thanh Market for final shopping',
        'Leisure walk & lunch around Café Apartments and Nguyen Hue Walking Street (at guests’ own expense)',
        'Collect luggage from hotel & transfer to Tan Son Nhat Airport',
        'International flight from Ho Chi Minh City to Mumbai',
      ],
      stayLocation: 'Departure',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast',
    },
  ],
  inclusions: [
    '7 Nights hotel accommodation (choice of 4-Star or 5-Star hotels as per selected option; rooms/services subject to availability at confirmation)',
    'Transfers on private 07-seater car',
    'Daily breakfast at the hotel (except Day 1)',
    'Hanoi City Tour, Da Nang City Tour & Ho Chi Minh City Tour',
    'Basket boat ride at Coconut Village, Hoi An Ancient Town & lantern boat ride on the Thu Bon River',
    'Ba Na Hills excursion (cable car, Golden Bridge, French Village, Lunar Castle & Fantasy Park; no lunch)',
    'Sunset Town, Kissing Bridge, Symphony of the Sea & Kiss of the Sea shows',
    'Grand World entrance (Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
    'Rach Vem (Starfish Beach shared boat trip)',
    'Saigon Skydeck at Bitexco Financial Tower (Standard Ticket)',
    'English-speaking guide as mentioned in the itinerary',
    'Drinking water on tour (2 bottles/pax/day)',
    'Government tax and service charge',
  ],
  exclusions: [
    'All international and domestic flight tickets',
    'Meals not mentioned (Lunch & Dinner with transfer)',
    'Compulsory tipping for driver and guide: 5 USD per pax per day (on days with tour guide)',
    'Vietnam E-Visa fees',
    'Early check-in and late check-out at hotels',
    'Tinh Hoa Show, Venice boat ride & Teddy Bear Museum at Grand World; extra water activities at Starfish Beach',
    'Food & drinks at Train Street, Hanoi Night Market, and personal expenses',
    'Other items not specifically mentioned in inclusions',
  ],
};

export const vietnamAmritaOption2ManualItinerary: ManualItinerary = {
  id: 'vietnam-amrita-option-2',
  slug: 'vietnam-amrita-option-2',
  title: '8 Days Curated Da Nang & Phu Quoc Escape Specially Curated for Mrs. Amrita',
  subtitle: '8D7N Da Nang, Ba Na Hills, Hoi An & Phu Quoc Island',
  duration: '7 Nights / 8 Days | 18 Dec – 26 Dec 2026',
  numNights: 7,
  numDays: 8,
  dates: '18 Dec – 26 Dec 2026',
  route: 'Da Nang → Ba Na Hills → Hoi An → Phu Quoc',
  routeSummary: '4N Da Nang | 3N Phu Quoc',
  destination: 'Vietnam (Da Nang & Phu Quoc)',
  travelStyle: 'Curated Private & SIC Escape',
  tripType: 'Customised Family Tour (3 Adults)',
  leadName: 'Mrs. Amrita',
  vehicleType: '7-Seater Private Car (Transfers) + SIC Day Tours',
  mealPlan: 'Daily Breakfast (except Day 1) + 1 Lunch (Hon Thom) + 1 Dinner (Hoi An)',
  heroImage: '/images/vietnam-highlights.png',
  galleryImages: [
    '/images/vietnam-highlights.png',
    '/images/vietnam-beauty.png',
    '/images/vietnam-wonders.png',
    '/images/vietnam-best.png',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/da-nang-coast.jpg',
  ],
  adults: 3,
  perAdultPrice: 49500,
  baseAmount: 148500,
  gstPercentage: 5,
  gstAmount: 7425,
  tcsPercentage: 2,
  tcsAmount: 2970,
  finalQuotationAmount: 158895,
  showWithoutTaxesInProposal: true,
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true,
  highlights: [
    '4 Nights in Da Nang at Sepon Blue Hotel / Similar (3-Star, Deluxe Room)',
    '3 Nights in Phu Quoc at Nam Chau Stellar Hotel / Similar (3-Star, Deluxe Family Room)',
    'Ba Na Hills full-day SIC tour: scenic cable car, Golden Bridge, French Village & Fantasy Park',
    'Linh Ung Pagoda (Lady Buddha), Coconut Forest basket boat ride & Hoi An Ancient Town with local dinner',
    'Vinpearl Safari, VinWonders Phu Quoc & Grand World entrance',
    'Southern Islands Tour (Gam Ghi, Xuong & May Rut Islands) + Hon Thom Cable Car & Aquatopia Water Park with buffet lunch',
  ],
  accommodations: [
    {
      city: 'Da Nang',
      nights: 4,
      hotelName: 'Sepon Blue Hotel / Similar (3-Star)',
      roomCategory: 'Deluxe Room',
    },
    {
      city: 'Phu Quoc',
      nights: 3,
      hotelName: 'Nam Chau Stellar Hotel / Similar (3-Star)',
      roomCategory: 'Deluxe Family Room',
    },
  ],
  dayPlans: [
    {
      day: 1,
      date: '18 Dec 2026',
      title: 'Day 1 | 18 Dec — Da Nang Arrival',
      route: 'Da Nang Airport → Da Nang Hotel',
      intro:
        'Arrive at Da Nang International Airport, meet your private driver, and transfer to your hotel in Da Nang for check-in (early check-in is not included). Overnight stay in Da Nang.',
      timeline: [
        'Arrive at Da Nang International Airport',
        'Meet private driver at the airport',
        'Transfer to Sepon Blue Hotel / Similar & check in (standard check-in time)',
        'Evening free at leisure to unwind',
        'Overnight stay in Da Nang',
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'No Meals',
    },
    {
      day: 2,
      date: '19 Dec 2026',
      title: 'Day 2 | 19 Dec — Ba Na Hills Excursion (SIC)',
      route: 'Da Nang → Ba Na Hills → Da Nang',
      intro:
        'After breakfast at the hotel, join your SIC tour to Ba Na Hills. Ride the scenic cable car up the mountain to explore the iconic Golden Bridge, stroll through the French Village, and enjoy Fantasy Park before returning to Da Nang.',
      timeline: [
        'Breakfast at the hotel',
        'SIC pickup and transfer to Ba Na Hills',
        'Scenic cable car ride to the summit',
        'Visit the iconic Golden Bridge, French Village & Fantasy Park',
        'Return to Da Nang hotel; evening at leisure',
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-highlights.png',
      meals: 'Breakfast',
    },
    {
      day: 3,
      date: '20 Dec 2026',
      title: 'Day 3 | 20 Dec — Da Nang – Linh Ung Pagoda, Coconut Forest & Hoi An (SIC)',
      route: 'Da Nang → Hoi An → Da Nang',
      intro:
        'Enjoy a relaxed morning at leisure. Later, join the afternoon SIC tour to Linh Ung Pagoda (Lady Buddha), experience a traditional basket boat ride in the Coconut Forest, and explore Hoi An Ancient Town on a lantern-lit walking tour with local dinner included.',
      timeline: [
        'Breakfast at the hotel & morning at leisure',
        'Visit Linh Ung Pagoda (Lady Buddha)',
        'Enjoy a traditional basket boat ride in the Coconut Forest',
        'Lantern-lit walking tour of Hoi An Ancient Town',
        'Local dinner at restaurant included on the SIC tour',
        'Return transfer to Da Nang hotel',
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam-beauty.png',
      meals: 'Breakfast & Dinner',
    },
    {
      day: 4,
      date: '21 Dec 2026',
      title: 'Day 4 | 21 Dec — Da Nang Free Day (No Service)',
      route: 'Da Nang (Leisure)',
      intro:
        'Have breakfast at the hotel and enjoy a full free day in Da Nang at your own pace (no guide or driver service included today).',
      timeline: [
        'Breakfast at the hotel',
        'Full day free at leisure (no guide or driver service)',
        'Optional self-exploration of My Khe Beach, local cafes, or Han Market',
        'Overnight stay in Da Nang',
      ],
      stayLocation: 'Da Nang',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast',
    },
    {
      day: 5,
      date: '22 Dec 2026',
      title: 'Day 5 | 22 Dec — Da Nang to Phu Quoc Arrival',
      route: 'Da Nang → Phu Quoc',
      intro:
        'After breakfast, transfer to Da Nang Airport with your private driver for your flight to Phu Quoc (flight not included). Upon arrival at Phu Quoc Airport, meet your driver and transfer to your hotel for check-in (early check-in not included).',
      timeline: [
        'Breakfast at the hotel & check-out',
        'Private transfer to Da Nang Airport for flight to Phu Quoc',
        'Arrive at Phu Quoc Airport & meet private driver',
        'Transfer to Nam Chau Stellar Hotel / Similar & check in',
        'Evening free to relax on Phu Quoc Island',
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast',
    },
    {
      day: 6,
      date: '24 Dec 2026',
      title: 'Day 6 | 24 Dec — Vinpearl Safari, VinWonders & Grand World',
      route: 'Phu Quoc → North Phu Quoc → Phu Quoc',
      intro:
        'After breakfast, set out with your driver to explore North Phu Quoc: Vinpearl Safari (open zoo & shared safari bus ride), VinWonders Phu Quoc (themed zones, rides, water park & Sea Shell Aquarium), and Grand World (entrance tickets only; internal buggy, coin-operated games, Fast Pass, Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded).',
      timeline: [
        'Breakfast at the hotel',
        'Private transfer to North Phu Quoc',
        'Visit Vinpearl Safari (open zoo & shared safari bus ride)',
        'Explore VinWonders Phu Quoc (themed zones, rides, water park & Sea Shell Aquarium)',
        'Visit Grand World (entrance included; Tinh Hoa Show, Venice boat ride & Teddy Bear Museum excluded)',
        'Return transfer to hotel',
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-best.png',
      meals: 'Breakfast',
    },
    {
      day: 7,
      date: '25 Dec 2026',
      title: 'Day 7 | 25 Dec — Southern Islands Tour, Hon Thom Cable Car & Aquatopia (SIC)',
      route: 'Phu Quoc → Southern Islands → Hon Thom → Phu Quoc',
      intro:
        'Depart around 08:00 AM on a joining speedboat for the Southern Islands Tour covering Gam Ghi Island (coral reef views), Xuong Island (scenic seascapes), and May Rut Island (swimming & relaxation). Enjoy a buffet lunch on Hon Thom Island, ride the world’s longest over-sea Hon Thom Cable Car, and enjoy slides & attractions at Aquatopia Water Park.',
      timeline: [
        'Breakfast at the hotel',
        '08:00 AM SIC pickup & joining speedboat departure',
        'Gam Ghi Island (coral reef views), Xuong Island & May Rut Island (swimming & relaxation)',
        'Buffet lunch on Hon Thom Island',
        'Experience Aquatopia Water Park slides & attractions',
        'Ride the Hon Thom Cable Car & return to hotel',
      ],
      stayLocation: 'Phu Quoc',
      image: '/images/vietnam-wonders.png',
      meals: 'Breakfast & Lunch',
    },
    {
      day: 8,
      date: '26 Dec 2026',
      title: 'Day 8 | 26 Dec — Phu Quoc Departure',
      route: 'Phu Quoc Hotel → Phu Quoc Airport',
      intro:
        'Enjoy breakfast at the hotel and check out (late check-out is not included). Meet your private driver for your transfer to Phu Quoc Airport for your departure flight.',
      timeline: [
        'Breakfast at the hotel',
        'Check-out (standard check-out time)',
        'Private transfer to Phu Quoc Airport for departure flight',
      ],
      stayLocation: 'Departure',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast',
    },
  ],
  inclusions: [
    '7 Nights accommodation in 3-star hotels: 4 Nights at Sepon Blue Hotel / Similar (Da Nang — Deluxe Room) & 3 Nights at Nam Chau Stellar Hotel / Similar (Phu Quoc — Deluxe Family Room)',
    'Private 7-seater car transfers for airport pickups, drop-offs, and North Phu Quoc sightseeing as per itinerary',
    'Daily breakfast at hotels (except Day 1)',
    'SIC Ba Na Hills standard tour (cable car, Golden Bridge, French Village & Fantasy Park; lunch not included)',
    'SIC Linh Ung Pagoda, Coconut Forest basket boat ride & Hoi An Ancient Town walking tour with local dinner',
    'VinWonders Phu Quoc & Vinpearl Safari entrance tickets',
    'Grand World entrance (excluding Tinh Hoa Show, Venice boat ride & Teddy Bear Museum)',
    'SIC Southern Islands Speedboat Tour + Hon Thom Cable Car + Aquatopia Water Park with buffet lunch',
    '2 bottles of mineral water per person per day',
    'Government tax and service charge',
  ],
  exclusions: [
    'All international and domestic flight tickets',
    'Meals not mentioned in the itinerary (lunch on non-island days, dinner except Hoi An SIC tour; optional dinner + transfer supplement available at +17 USD per pax per dinner)',
    'Tipping for driver and tour guide',
    'Vietnam E-Visa fees',
    'Early check-in and late check-out at hotels',
    'Internal buggy, coin-operated games, Fast Pass, and optional services at VinWonders / VinSafari / Grand World',
    'Personal expenses, travel insurance, and anything not specifically mentioned in inclusions',
  ],
};

export const vietnamSunilVermaManualItinerary: ManualItinerary = {
  id: 'vietnam-sunil-verma',
  slug: 'vietnam-sunil-verma',
  title: '7 Days Curated Vietnam Splendors for Mr. Sunil Verma & Group',
  subtitle: 'Senior-Friendly Handpicked Tour • Hanoi, Ninh Binh, Ha Long Bay 5★ Cruise, Da Nang, Ba Na Hills & Hoi An',
  duration: '6 Nights / 7 Days | 09 Jan – 15 Jan 2027',
  numNights: 6,
  numDays: 7,
  dates: '09 Jan – 15 Jan 2027',
  route: 'Hanoi (2N) → Ninh Binh → Ha Long Bay (1N 5★ Cruise) → Da Nang (3N) → Ba Na Hills → Hoi An → Da Nang',
  routeSummary: '2N Hanoi | 1N Ha Long Bay Cruise | 3N Da Nang',
  destination: 'Vietnam',
  travelStyle: 'Senior-Friendly Handpicked Tour',
  tripType: 'Customised Private Group Tour (10 Senior Citizens / 5 Couples)',
  leadName: 'Mr. Sunil Verma',
  vehicleType: 'Private Mini Bus for all airport, inter-city and sightseeing transfers',
  mealPlan: 'Daily Breakfast at hotel (except Day 1) + Full Board on Cruise (Lunch, Dinner & Day 4 Brunch)',
  heroImage: '/images/banner-vietnam-cruise.png',
  galleryImages: [
    '/images/banner-vietnam-cruise.png',
    '/images/vietnam/hanoi-heritage.jpg',
    '/images/vietnam/ninh-binh-tam-coc.jpg',
    '/images/vietnam/bana-hills-bridge.jpg',
    '/images/vietnam/hoi-an-lanterns.jpg',
    '/images/vietnam/da-nang-coast.jpg',
    '/images/vietnam-beauty.png',
    '/images/vietnam-wonders.png'
  ],
  accommodations: [
    { city: 'Hanoi', nights: 2, hotelName: 'Babylon Grand Hotel / Similar (3-Star Standard)', roomCategory: 'ROH (Run of House) Room' },
    { city: 'Ha Long Bay', nights: 1, hotelName: 'Golden 5-Star Cruise', roomCategory: 'Deluxe Cabin (Full Board B/L/D)' },
    { city: 'Da Nang', nights: 3, hotelName: 'Sepon Blue Hotel / Similar (3-Star Standard)', roomCategory: 'Deluxe Room' }
  ],
  dayPlans: [
    {
      day: 1,
      date: '09 Jan',
      title: 'Day 1 | 09 Jan Welcome to Hanoi — City Highlights, Temple of Literature & Train Street',
      route: 'Hanoi Airport (HAN) → Hanoi City Tour → Hotel Check-in',
      durationNote: 'Arrival & Half-Day Guided Tour (Driver + Guide)',
      intro: 'Xin Chào! Welcome to Vietnam. Upon arrival at Noi Bai International Airport in Hanoi, you will be warmly received by your dedicated English-speaking tour guide and chauffeur with a comfortable private mini bus. Embark on a relaxed, leisurely half-day city tour exploring the historic 1000-year-old capital.',
      timeline: [
        '00:40 AM - Board Air India AI-2390 from New Delhi (DEL)',
        '06:45 AM - Land at Hanoi Noi Bai International Airport (HAN)',
        'Warm meet-and-greet by our representative, English-speaking guide & chauffeur with private mini bus',
        'Visit the historic Temple of Literature (Van Mieu), Vietnam’s first national university dating back to 1070',
        'Scenic stroll around serene Hoan Kiem Lake (Lake of the Returned Sword) and visit Ngoc Son Temple',
        'Explore the vibrant Hanoi Old Quarter and witness the famous Hanoi Train Street café scene',
        'In the afternoon, transfer to hotel and check-in (early check-in not included)',
        'Evening at leisure to rest, stroll around French quarter streets, or try authentic Vietnamese cuisine',
        'Overnight stay at Babylon Grand Hotel, Hanoi [1N]'
      ],
      stayLocation: 'Hanoi (Babylon Grand Hotel / Similar)',
      image: '/images/vietnam/hanoi-heritage.jpg',
      meals: 'On own / In-flight'
    },
    {
      day: 2,
      date: '10 Jan',
      title: 'Day 2 | 10 Jan Hanoi to Ninh Binh Day Excursion — Tam Coc Bamboo Boat Ride, Bich Dong & Hoa Lu',
      route: 'Hanoi → Ninh Binh → Tam Coc (Ngo Dong River) → Bich Dong Pagoda → Hoa Lu → Hanoi',
      durationNote: 'Full Day Guided Excursion (Driver + Guide)',
      intro: 'After breakfast at your hotel, set out on a scenic journey through the Red River Delta to Ninh Binh, often called the "Ha Long Bay on Land" for its majestic limestone karsts emerging from emerald rice paddies.',
      timeline: [
        'Breakfast at hotel in Hanoi',
        'Morning departure by private mini bus towards picturesque Ninh Binh province',
        'Board traditional sampan bamboo boats rowed along the tranquil Ngo Dong River through the 3 karst caves of Tam Coc',
        'Glide gently past stunning limestone cliffs, tranquil water lily ponds, and emerald rice fields',
        'Visit Bich Dong Pagoda, a serene 15th-century Buddhist pagoda built right into the limestone mountain with scenic views',
        'Conclude with a visit to the ancient capital Hoa Lu before returning to Hanoi in the afternoon',
        'Comfortable return drive by private mini bus back to Hanoi',
        'Evening free at leisure in Hanoi for shopping, local coffee, and relaxation',
        'Overnight stay at Babylon Grand Hotel, Hanoi [2N]'
      ],
      sections: [
        {
          title: 'Senior Citizen Friendly Note:',
          items: [
            'Tam Coc boat ride is completely seated and peaceful with no strenuous walking required',
            'Bich Dong Pagoda and Hoa Lu offer easy walking paths suitable for senior travelers',
            'Dedicated private mini bus with AC ensures a comfortable, relaxed journey'
          ]
        }
      ],
      stayLocation: 'Hanoi (Babylon Grand Hotel / Similar)',
      image: '/images/vietnam/ninh-binh-tam-coc.jpg',
      meals: 'Breakfast (B)'
    },
    {
      day: 3,
      date: '11 Jan',
      title: 'Day 3 | 11 Jan Hanoi to Ha Long Bay — 5★ Overnight Cruise & Sunset over Emerald Waters',
      route: 'Hanoi → Ha Long Bay Marina → 5★ Cruise Embarkation',
      durationNote: 'Scenic Transfer & Overnight Cruise Experience (Driver + Guide)',
      intro: 'Enjoy breakfast at hotel before departing for Ha Long Bay, a UNESCO World Heritage Site renowned for thousands of towering limestone islands and emerald waters. Board your 5-star cruise for an unforgettable overnight voyage.',
      timeline: [
        '08:00 AM: Journey to Ha Long Bay, a UNESCO World Heritage Site, by private mini bus',
        '11:30 AM: Embark on an overnight cruise to discover the emerald waters and majestic limestone karsts of Ha Long Bay',
        'Welcome drink and check-in to your deluxe ocean-view cabin on Golden 5-Star Cruise',
        'Savor a delicious multi-course lunch while cruising among thousands of limestone karsts and islets',
        'Enjoy onboard activities, cave sightseeing, or simply unwind on the sun deck',
        'Witness the magnificent sunset over Ha Long Bay',
        'Lavish dinner served on board featuring fresh seafood and Vietnamese delicacies',
        'Overnight stay on board Golden 5-Star Cruise in Ha Long Bay [1N]'
      ],
      sections: [
        {
          title: '5★ Cruise Highlights Included:',
          items: [
            'Overnight accommodation in Deluxe Cabin on Golden 5-Star Cruise',
            'Full board meals: Buffet/Set Lunch, Dinner, and Day 4 Brunch',
            'Onboard activities, cave sightseeing & sunset viewing on sundeck'
          ]
        }
      ],
      stayLocation: 'Ha Long Bay (Golden 5-Star Cruise — Deluxe Cabin)',
      image: '/images/banner-vietnam-cruise.png',
      meals: 'Breakfast at hotel, Lunch & Dinner on cruise (B/L/D)'
    },
    {
      day: 4,
      date: '12 Jan',
      title: 'Day 4 | 12 Jan Ha Long Bay Morning Cruise → Disembarkation → Flight to Da Nang',
      route: 'Ha Long Bay Cruise → Hanoi Airport (HAN) ✈ Da Nang Airport (DAD) → Da Nang Hotel',
      durationNote: 'Cruise Brunch, Airport Transfer & Domestic Flight (Driver + Guide)',
      intro: 'Wake up to the peaceful morning mist over the bay. Enjoy breakfast or morning tea followed by a sumptuous brunch on board before cruising back to the harbor and flying south to coastal Da Nang.',
      timeline: [
        'Morning Tai Chi session on the sun deck or watch sunrise over the limestone seascape',
        'Enjoy a leisurely morning cruise past iconic karst formations',
        '11:30 AM: Disembark the cruise after brunch',
        'Driver will pick up and transfer by private mini bus back to Hanoi Noi Bai Airport (HAN)',
        '05:40 PM - 06:55 PM: Domestic flight Hanoi (HAN) to Hue/Da Nang (HUI) via VietJet Air VJ-565',
        'Upon arrival: Warm welcome by driver & guide with private mini bus',
        'Transfer to Sepon Blue Hotel in Da Nang and check in',
        'Evening at leisure to explore Da Nang beachfront, illuminated Dragon Bridge, or seaside cafes',
        'Overnight stay at Sepon Blue Hotel, Da Nang [1N]'
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam-wonders.png',
      meals: 'Brunch on Cruise'
    },
    {
      day: 5,
      date: '13 Jan',
      title: 'Day 5 | 13 Jan Ba Na Hills Mountain Excursion — Iconic Golden Bridge & French Village',
      route: 'Da Nang Hotel → Ba Na Hills Cable Car → Golden Bridge → French Village → Da Nang',
      durationNote: 'Full Day Guided Mountain Tour (Driver + Guide)',
      intro: 'Following breakfast, depart for Ba Na Hills and enjoy a scenic cable car ride offering breathtaking mountain views. Explore the iconic Golden Bridge held by giant stone hands, stroll through the charming French Village, and experience the fun attractions at Fantasy Park.',
      timeline: [
        'Following breakfast, depart for Ba Na Hills in your private mini bus',
        'Enjoy a scenic cable car ride offering breathtaking mountain views',
        'Explore the iconic Golden Bridge held by giant hands overlooking the misty peaks',
        'Stroll through the charming French Village with European architecture and cobbled squares',
        'Experience the fun attractions, arcade games, and rides at Fantasy Park',
        'In the afternoon, return by cable car and private mini bus transfer back to hotel Da Nang',
        'Evening free to relax or explore Da Nang night markets',
        'Overnight stay at Sepon Blue Hotel, Da Nang [2N]'
      ],
      sections: [
        {
          title: 'Included Ba Na Hills Highlights:',
          items: [
            'Roundtrip Ba Na Hills cable car tickets for all 10 travelers',
            'Golden Bridge (Giant Stone Hands) access and viewpoints',
            'French Village, Le Jardin D’Amour gardens & Fantasy Park entry',
            'English-speaking guide assistance and private mini bus transfers'
          ]
        }
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam/bana-hills-bridge.jpg',
      meals: 'Breakfast (B)'
    },
    {
      day: 6,
      date: '14 Jan',
      title: 'Day 6 | 14 Jan Linh Ung Pagoda, Coconut Forest Basket Boat & Hoi An Ancient Town',
      route: 'Da Nang → Son Tra Peninsula (Lady Buddha) → Coconut Forest → Hoi An Ancient Town → Da Nang',
      durationNote: 'Full Day Guided Cultural Tour (Driver + Guide)',
      intro: 'After breakfast, begin the day with a visit to Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea. The journey then leads to Coconut Forest to take a basket boat ride before heading to Hoi An Ancient Town for a walking tour through lantern-lit streets.',
      timeline: [
        'After breakfast, begin the day with a visit to Linh Ung Pagoda, home to the impressive Lady Buddha statue overlooking the sea',
        'Enjoy panoramic ocean views across the Da Nang coastline from Son Tra Peninsula',
        'The journey then leads to Coconut Forest to take a fun bamboo basket boat ride through water coconut waterways',
        'Watch local boatmen demonstrate boat spinning tricks and traditional cast net fishing',
        'Head to Hoi An Ancient Town for a guided walking tour through lantern-lit streets',
        'Discover centuries-old architecture, the Japanese Covered Bridge, and assembly halls',
        'In the evening, return to Da Nang and enjoy the rest of the day at leisure',
        'Overnight stay at Sepon Blue Hotel, Da Nang [3N]'
      ],
      sections: [
        {
          title: 'Included Highlights Today:',
          items: [
            'Linh Ung Pagoda & 67m Lady Buddha statue visit',
            'Coconut Forest round basket boat ride with local boatmen',
            'Hoi An UNESCO Ancient Town guided walking tour & lantern atmosphere',
            'Private mini bus transportation and English-speaking guide'
          ]
        }
      ],
      stayLocation: 'Da Nang (Sepon Blue Hotel / Similar)',
      image: '/images/vietnam/hoi-an-lanterns.jpg',
      meals: 'Breakfast (B)'
    },
    {
      day: 7,
      date: '15 Jan',
      title: 'Day 7 | 15 Jan Departure from Da Nang — Airport Transfer for Onward Flight',
      route: 'Da Nang Hotel → Da Nang International Airport (DAD)',
      durationNote: 'Airport Transfer (Driver)',
      intro: 'After breakfast and check-out, meet your driver for a private mini bus transfer to Da Nang International Airport for your departure flight back home.',
      timeline: [
        'After breakfast, check out from Sepon Blue Hotel',
        'Private mini bus airport transfer to Da Nang International Airport (DAD)',
        '02:30 PM - Depart Da Nang (DAD) via VietJet Air VJ-631 / VJ-895 (1 Stop)',
        '10:50 PM - Land at New Delhi Indira Gandhi International Airport (DEL)',
        'Tour concludes with heartwarming memories curated by Wanderphilia'
      ],
      stayLocation: 'Onward Flight — Tour Concludes',
      image: '/images/vietnam/da-nang-coast.jpg',
      meals: 'Breakfast (B)',
      signOff: 'Wishing Mr. Sunil Verma and the entire senior group a wonderful, safe and memorable journey with Wanderphilia! 🇻🇳✈️'
    }
  ],
  inclusions: [
    'All transfers and sightseeing by dedicated PRIVATE MINI BUS throughout the itinerary',
    '02 Nights accommodation in Hanoi at Babylon Grand Hotel / Similar (ROH Room)',
    '01 Night accommodation in Ha Long Bay on Golden 5-Star Cruise (Deluxe Cabin)',
    '03 Nights accommodation in Da Nang at Sepon Blue Hotel / Similar (Deluxe Room)',
    'Daily breakfast at hotel (except Day 1) + all meals on the cruise (Lunch, Dinner & Day 4 Brunch)',
    'Hanoi Half-Day City Tour: Temple of Literature, Hoan Kiem Lake, Ngoc Son Temple, Old Quarter & Train Street',
    'Full-day Ninh Binh tour with Tam Coc bamboo boat ride, Bich Dong Pagoda & Hoa Lu ancient capital',
    '2D1N Ha Long Bay overnight cruise with onboard activities, cave sightseeing, and sunset over the bay',
    'Ba Na Hills roundtrip cable car tickets for all 10 passengers',
    'Ba Na Hills tour: iconic Golden Bridge (held by giant hands), French Village & Fantasy Park',
    'Coconut Forest round bamboo basket boat ride with local boatmen',
    'Hoi An Ancient Town guided walking tour through lantern-lit streets',
    'Visit to Son Tra Peninsula, Linh Ung Pagoda and the 67m tall Lady Buddha statue',
    'Dedicated English-speaking tour guide as mentioned (Day 1, 2, 3, 4 Da Nang, 5, 6)',
    'Complimentary drinking water on tour (2 bottles per person per day)',
    'All driver allowances, fuel, tolls, parking charges, and government taxes & service charges'
  ],
  exclusions: [
    'Flight tickets: International & domestic flights quoted separately (Available at ₹52,100 per adult on Air India & VietJet Air as detailed in Flight Schedule below)',
    'Compulsory tipping for both guide & driver: 3 USD / pax / day tour with guide',
    'Early check-in at Hanoi hotel or late check-out at Da Nang hotel',
    'Meals and drinks not mentioned under package inclusions',
    'Vietnam visa fees and travel insurance (can be arranged on request)',
    'Personal expenses (laundry, telephone calls, room service, souvenirs, etc.)',
    'Any other items or activities not specifically mentioned in inclusions'
  ],
  thingsToCarry: [
    'Original Passport with minimum 6 months validity & printed Vietnam e-Visa copies',
    'Printed copies of return flight tickets and hotel vouchers',
    'Comfortable walking shoes with good support and slip-on sandals',
    'Lightweight cotton clothes and a light jacket / cardigan for cool evenings or AC buses',
    'Modest attire covering shoulders and knees when visiting pagodas and temples',
    'High SPF sunscreen, UV sunglasses, and sun hat',
    'Personal daily medications and first-aid supplies',
    'Universal travel adapter (Vietnam uses Type A, C, and G plugs)',
    'Vietnamese Dong (VND) or international debit/credit cards for local expenses and tipping'
  ],
  flightQuotations: [
    {
      optionId: 'vietnam-sunil-verma-flights',
      optionTitle: 'Confirmed Flight Schedule (Air India + VietJet Air)',
      totalPrice: 521000,
      perPersonPrice: 52100,
      paxDetails: '10 Adults (New Delhi - Hanoi - Da Nang/Hue - New Delhi)',
      isExcludedFromPackage: true,
      note: 'Airline ticket pricing is dynamic. Fares are indicative as of now (₹52,100 per adult inclusive of all taxes) and subject to change at the time of issuance/booking. Airfare is separate from the ground package.',
      sectors: [
        {
          fromCity: 'New Delhi (DEL)',
          toCity: 'Hanoi (HAN)',
          fromAirport: 'Indira Gandhi International Airport (DEL)',
          toAirport: 'Noi Bai International Airport (HAN)',
          fromCode: 'DEL',
          toCode: 'HAN',
          airline: 'Air India',
          flightNumber: 'AI - 2390',
          journeyType: 'Onward International Flight',
          departureDate: 'Sat, 09 Jan 2027',
          departureTime: '00:40',
          arrivalDate: 'Sat, 09 Jan 2027',
          arrivalTime: '06:45',
          duration: '4 h 35 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG | Check-in 25 KG',
          price: 21000
        },
        {
          fromCity: 'Hanoi (HAN)',
          toCity: 'Hue / Da Nang (HUI)',
          fromAirport: 'Noi Bai International Airport (HAN)',
          toAirport: 'Phu Bai International Airport (HUI)',
          fromCode: 'HAN',
          toCode: 'HUI',
          airline: 'VietJet Air',
          flightNumber: 'VJ - 565',
          journeyType: 'Domestic Sector',
          departureDate: 'Tue, 12 Jan 2027',
          departureTime: '17:40',
          arrivalDate: 'Tue, 12 Jan 2027',
          arrivalTime: '18:55',
          duration: '1 h 15 m',
          stops: 'Non Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG (1 PCS) | Check-in 20 KG',
          price: 6000
        },
        {
          fromCity: 'Da Nang (DAD)',
          toCity: 'New Delhi (DEL)',
          fromAirport: 'Da Nang International Airport (DAD)',
          toAirport: 'Indira Gandhi International Airport (DEL)',
          fromCode: 'DAD',
          toCode: 'DEL',
          airline: 'VietJet Air',
          flightNumber: 'VJ - 631 / VJ - 895',
          journeyType: 'Return International Flight',
          departureDate: 'Fri, 15 Jan 2027',
          departureTime: '14:30',
          arrivalDate: 'Fri, 15 Jan 2027',
          arrivalTime: '22:50',
          duration: '9 h 50 m',
          stops: '1 Stop',
          cabinClass: 'Economy',
          baggage: 'Cabin 7 KG (1 PCS) | Check-in 20 KG',
          price: 25100
        }
      ]
    }
  ],
  showWithoutTaxesInProposal: true,
  adults: 10,
  kids: 0,
  perAdultPrice: 45495,
  perKidPrice: 0,
  baseAmount: 454950,
  gstPercentage: 5,
  gstAmount: 22748,
  tcsPercentage: 2,
  tcsAmount: 9099,
  finalQuotationAmount: 486797,
  childPricingNote: '₹45,495/- per person for 10 Pax Senior Citizens on Double / Twin sharing basis (Total Ground Package: ₹4,54,950/- for 10 Adults across 5 Double/Twin Rooms; 5% GST & 2% TCS applicable extra). Round-trip Return Flights on Air India & VietJet Air quoted separately at ₹52,100/- per adult (Total ₹5,21,000/- for 10 Adults).',
  enableOnlineBooking: true,
  enableTokenPayment: true,
  enableAdvancePayment: true,
  enableFullPayment: true
};

export const manualItinerariesRegistry: Record<string, ManualItinerary> = {
  // Meghalaya with Kaziranga (Mrs. Shravya)
  'meghalaya-with-kaziranga-mrs-shravya': meghalayaShravyaManualItinerary,
  'meghalaya-kaziranga-shravya': meghalayaShravyaManualItinerary,
  'meghalaya-shravya': meghalayaShravyaManualItinerary,
  'shravya-meghalaya': meghalayaShravyaManualItinerary,
  'mrs-shravya-meghalaya': meghalayaShravyaManualItinerary,
  'shravya-meghalaya-kaziranga': meghalayaShravyaManualItinerary,
  'meghalaya-kaziranga-7n8d': meghalayaShravyaManualItinerary,
  'meghalaya-kaziranga': meghalayaShravyaManualItinerary,
  'meghalaya': meghalayaShravyaManualItinerary,
  'kaziranga': meghalayaShravyaManualItinerary,
  'wp-meghalaya-shravya': meghalayaShravyaManualItinerary,
  'wp-shravya-meghalaya': meghalayaShravyaManualItinerary,

  'vietnam-shravya': vietnamShravyaManualItinerary,
  'vietnam-shravya-family': vietnamShravyaManualItinerary,
  'mrs-shravya-vietnam': vietnamShravyaManualItinerary,
  'shravya-vietnam': vietnamShravyaManualItinerary,
  'vietnam-shravya-7d': vietnamShravyaManualItinerary,

  'srilanka-shravya': srilankaShravyaManualItinerary,
  'best-of-sri-lanka': srilankaShravyaManualItinerary,
  'sri-lanka-7n8d': srilankaShravyaManualItinerary,
  'srilanka-shravya-30nov': srilankaShravyaManualItinerary,
  'shravya-srilanka': srilankaShravyaManualItinerary,
  'shravya': srilankaShravyaManualItinerary,
  'best-of-srilanka-shravya': srilankaShravyaManualItinerary,

  'lakshadweep-parekh-with-flights': lakshadweepParekhWithFlightsManualItinerary,
  'parekh-with-flights': lakshadweepParekhWithFlightsManualItinerary,
  'lakshadweep-parekh': lakshadweepParekhManualItinerary,
  'lakshadweep-parekh-family': lakshadweepParekhManualItinerary,
  'parekh-lakshadweep': lakshadweepParekhManualItinerary,
  'parekh-family-lakshadweep': lakshadweepParekhManualItinerary,
  'parekh': lakshadweepParekhManualItinerary,
  'parekh-family': lakshadweepParekhManualItinerary,
  'lakshadweep-coral-luxe-xl-parekh-family': lakshadweepParekhManualItinerary,
  'lakshadweep-coral-luxe': lakshadweepParekhManualItinerary,
  'lakshadweep': lakshadweepParekhManualItinerary,
  'wp-lakshadweep-parekh': lakshadweepParekhManualItinerary,

  'wp-041c1bdc': rajasthanSachinManualItinerary,
  '041c1bdc': rajasthanSachinManualItinerary,
  'rajasthan-sachin': rajasthanSachinManualItinerary,
  'rajasthan-sachin-yadav': rajasthanSachinManualItinerary,
  'sachin-rajasthan': rajasthanSachinManualItinerary,
  'sachin': rajasthanSachinManualItinerary,
  'mr-sachin': rajasthanSachinManualItinerary,
  'mr-sachin-sir': rajasthanSachinManualItinerary,
  'sachin-yadav': rajasthanSachinManualItinerary,
  'sachin-sir': rajasthanSachinManualItinerary,
  'wp-rajasthan-sachin': rajasthanSachinManualItinerary,

  'rajasthan-jigna-new': rajasthanJignaNewManualItinerary,
  'royal-rajasthan-jigna-new': rajasthanJignaNewManualItinerary,
  'jigna-new': rajasthanJignaNewManualItinerary,
  'jigna-rajasthan': rajasthanJignaNewManualItinerary,
  'wp-rajasthan-jigna-new': rajasthanJignaNewManualItinerary,
  'wp-jigna-new': rajasthanJignaNewManualItinerary,
  'royal-rajasthan-jigna-11d': rajasthanJignaNewManualItinerary,
  'rajasthan-jigna-11d': rajasthanJignaNewManualItinerary,
  'jigna-3adults': rajasthanJignaNewManualItinerary,
  'jigna-latest': rajasthanJignaNewManualItinerary,

  'rajasthan-jigna-updated': rajasthanJignaUpdatedManualItinerary,
  'royal-rajasthan-jigna-updated': rajasthanJignaUpdatedManualItinerary,
  'jigna-updated': rajasthanJignaUpdatedManualItinerary,

  'rajasthan-jigna': rajasthanJignaManualItinerary,
  'royal-rajasthan-jigna': rajasthanJignaManualItinerary,
  'jigna': rajasthanJignaManualItinerary,
  'mrs-jigna': rajasthanJignaManualItinerary,
  'mrs-jigna-mam': rajasthanJignaManualItinerary,
  'jigna-mam': rajasthanJignaManualItinerary,
  'rajasthan-jigna-mam': rajasthanJignaManualItinerary,
  'wp-rajasthan-jigna': rajasthanJignaManualItinerary,
  'royal-rajasthan-escape-jigna': rajasthanJignaManualItinerary,

  'spiti-yatin': winterSpitiYatinManualItinerary,
  'winter-spiti-kinnaur-yatin': winterSpitiYatinManualItinerary,
  'winter-spiti-yatin': winterSpitiYatinManualItinerary,
  'yatin': winterSpitiYatinManualItinerary,
  'mr-yatin': winterSpitiYatinManualItinerary,
  'mr-yatin-sir': winterSpitiYatinManualItinerary,
  'mr-yatin-sir-family': winterSpitiYatinManualItinerary,
  'wanderphilia-signature-winter-spiti-yatin': winterSpitiYatinManualItinerary,
  'wp-winter-spiti-yatin': winterSpitiYatinManualItinerary,
  'wp-spiti-yatin': winterSpitiYatinManualItinerary,
  'himachal-explorer': himachalExplorerManualItinerary,
  'wanderphilia-signature-himachal-explorer': himachalExplorerManualItinerary,
  'wp-himachal-explorer': himachalExplorerManualItinerary,
  'vietnam-aneesh': vietnamAneeshManualItinerary,
  'vietnam-signature-luxury-expedition': vietnamAneeshManualItinerary,
  'mr-aneesh-vietnam': vietnamAneeshManualItinerary,
  'mr-aneesh-vietnam-trip': vietnamAneeshManualItinerary,
  'mr-aneesh-x4-vietnam-trip': vietnamAneeshManualItinerary,
  'mr-aneesh-x5-vietnam-trip': vietnamAneeshManualItinerary,
  'vietnam-aneesh-x4': vietnamAneeshManualItinerary,
  'vietnam-aneesh-x5': vietnamAneeshManualItinerary,
  'wp-vietnam-aneesh': vietnamAneeshManualItinerary,
  'vietnam-yash': vietnamYashManualItinerary,
  'vietnam-honeymoon': vietnamYashManualItinerary,
  'vietnam-luxury-honeymoon': vietnamYashManualItinerary,
  'vietnam-luxury-honeymoon-expedition': vietnamYashManualItinerary,
  'vietnam-honeymoon-yash': vietnamYashManualItinerary,
  'mr-yash-vietnam': vietnamYashManualItinerary,
  'mr-yash-x2-vietnam-trip': vietnamYashManualItinerary,
  'mr-yash-x2-vietnam-honeymoon-trip': vietnamYashManualItinerary,
  'mr-yash-x2-vietnam-honeymoon-trip-8-days': vietnamYashManualItinerary,
  'vietnam-yash-honeymoon': vietnamYashManualItinerary,
  'wp-vietnam-yash': vietnamYashManualItinerary,
  'vietnam-naushad': vietnamNaushadManualItinerary,
  'vietnam-danang-phuquoc-luxury-family-holiday': vietnamNaushadManualItinerary,
  'vietnam-family-naushad': vietnamNaushadManualItinerary,
  'mr-naushad-chaudhary-vietnam': vietnamNaushadManualItinerary,
  'mr-naushad-chaudhary-x4-vietnam-trip': vietnamNaushadManualItinerary,
  'mr-naushad-vietnam': vietnamNaushadManualItinerary,
  'naushad-vietnam': vietnamNaushadManualItinerary,
  'naushad': vietnamNaushadManualItinerary,
  'mr-naushad': vietnamNaushadManualItinerary,
  'naushad-chaudhary': vietnamNaushadManualItinerary,
  'naushad-family': vietnamNaushadManualItinerary,
  'mr-naushad-family': vietnamNaushadManualItinerary,
  'wp-naushad': vietnamNaushadManualItinerary,
  'vietnam-family-tour': vietnamNaushadManualItinerary,
  'wp-vietnam-naushad': vietnamNaushadManualItinerary,

  'vietnam-naushad-updated': vietnamNaushadUpdatedManualItinerary,
  'wp-vietnam-naushad-updated': vietnamNaushadUpdatedManualItinerary,
  'naushad-updated': vietnamNaushadUpdatedManualItinerary,
  'mr-naushad-updated': vietnamNaushadUpdatedManualItinerary,
  'mr-naushad-chaudhary-vietnam-updated': vietnamNaushadUpdatedManualItinerary,
  'vietnam-naushad-new': vietnamNaushadUpdatedManualItinerary,
  'vietnam-danang-phuquoc-luxury-family-holiday-updated': vietnamNaushadUpdatedManualItinerary,
  'wp-4002b3f4': rajasthanRoyalEscapeManualItinerary,
  'royal-rajasthan-experience': rajasthanRoyalEscapeManualItinerary,
  'royal-rajasthan-experience-9n-10d': rajasthanRoyalEscapeManualItinerary,
  'royal-rajasthan': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-royal-experience': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-royal-experience-9n-10d': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-royal-family-tour': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-family-tour': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-royal-escape': rajasthanRoyalEscapeManualItinerary,
  'wp-rajasthan-royal-escape': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-10-days': rajasthanRoyalEscapeManualItinerary,
  'rajasthan-10d9n': rajasthanRoyalEscapeManualItinerary,

  'alibaug-corporate-escape': alibaugCorporateEscapeManualItinerary,
  'the-coastal-unplug-corporate-camping-escape': alibaugCorporateEscapeManualItinerary,
  'the-coastal-unplug': alibaugCorporateEscapeManualItinerary,
  'coastal-unplug': alibaugCorporateEscapeManualItinerary,
  'coastal-unplug-alibaug': alibaugCorporateEscapeManualItinerary,
  'alibaug-corporate-camping-escape': alibaugCorporateEscapeManualItinerary,
  'alibaug-corporate': alibaugCorporateEscapeManualItinerary,
  'alibaug-camping': alibaugCorporateEscapeManualItinerary,
  'private-revdanda-beach': alibaugCorporateEscapeManualItinerary,
  'revdanda-beach-camping': alibaugCorporateEscapeManualItinerary,
  'alibaug': alibaugCorporateEscapeManualItinerary,
  'wp-alibaug': alibaugCorporateEscapeManualItinerary,
  'wp-alibaug-corporate': alibaugCorporateEscapeManualItinerary,
  'alibaug-escape': alibaugCorporateEscapeManualItinerary,

  'kpmg': kpmgAlibaugManualItinerary,
  'kpmg-alibaug': kpmgAlibaugManualItinerary,
  'kpmg-alibaug-beach-camping-event': kpmgAlibaugManualItinerary,
  'kpmg-alibaug-camping': kpmgAlibaugManualItinerary,
  'alibaug-kpmg': kpmgAlibaugManualItinerary,

  // KPMG Pawna Lake Pool Camping Event
  'kpmg-pawna-lake-camping-event': kpmgPawnaManualItinerary,
  'kpmg-pawna': kpmgPawnaManualItinerary,
  'pawna-kpmg': kpmgPawnaManualItinerary,
  'kpmg-pawna-camping': kpmgPawnaManualItinerary,
  'pawna-camping-kpmg': kpmgPawnaManualItinerary,
  'wp-kpmg-pawna': kpmgPawnaManualItinerary,
  'kpmg-pool-camp': kpmgPawnaManualItinerary,
  'kpmg-pawna-lake': kpmgPawnaManualItinerary,
  'pawna-pool-camp-kpmg': kpmgPawnaManualItinerary,

  // KPMG Pawna Lake Corporate Camping Retreat (200 Pax, 14 AC Rooms, Host Games, 1550 pp)
  'kpmg-pawna-lake-corporate-camp': kpmgPawna200ManualItinerary,
  'kpmg-pawna-200': kpmgPawna200ManualItinerary,
  'kpmg-pawna-new': kpmgPawna200ManualItinerary,
  'kpmg-pawna-v2': kpmgPawna200ManualItinerary,
  'kpmg-pawna-1550': kpmgPawna200ManualItinerary,
  'kpmg-pawna-corporate': kpmgPawna200ManualItinerary,

  // Alibaug Beach Camping Specially Curated for Ms. Pooja
  'alibaug-pooja-beach-camping': poojaAlibaugManualItinerary,
  'alibaug-pooja': poojaAlibaugManualItinerary,
  'pooja-alibaug': poojaAlibaugManualItinerary,
  'pooja-camping': poojaAlibaugManualItinerary,
  'alibaug-camping-pooja': poojaAlibaugManualItinerary,
  'wp-alibaug-pooja': poojaAlibaugManualItinerary,
  'pooja-beach-camping': poojaAlibaugManualItinerary,
  'pooja': poojaAlibaugManualItinerary,

  'singapore-deepak': singaporeDeepakManualItinerary,
  'singapore-deepak-family': singaporeDeepakManualItinerary,
  'mr-deepak-singapore': singaporeDeepakManualItinerary,
  'deepak-singapore': singaporeDeepakManualItinerary,
  'deepak-family': singaporeDeepakManualItinerary,
  'deepak': singaporeDeepakManualItinerary,
  'wp-singapore-deepak': singaporeDeepakManualItinerary,

  // Singapore Deepak Revised (4N / 5D, 06 Dec - 10 Dec 2026)
  'singapore-deepak-revised': singaporeDeepakRevisedManualItinerary,
  'singapore-deepak-revised-family': singaporeDeepakRevisedManualItinerary,
  'singapore-deepak-revised-itinerary': singaporeDeepakRevisedManualItinerary,
  'deepak-revised': singaporeDeepakRevisedManualItinerary,
  'deepak-singapore-revised': singaporeDeepakRevisedManualItinerary,
  'mr-deepak-singapore-revised': singaporeDeepakRevisedManualItinerary,
  'wp-singapore-deepak-revised': singaporeDeepakRevisedManualItinerary,

  // Singapore Deepak Revised 2 (5N / 6D, 06 Dec - 11 Dec 2026, Shangri-La Rasa Sentosa)
  'singapore-deepak-revised-2': singaporeDeepakRevised2ManualItinerary,
  'singapore-deepak-revised-2-family': singaporeDeepakRevised2ManualItinerary,
  'singapore-deepak-revised-2-itinerary': singaporeDeepakRevised2ManualItinerary,
  'deepak-revised-2': singaporeDeepakRevised2ManualItinerary,
  'deepak-singapore-revised-2': singaporeDeepakRevised2ManualItinerary,
  'mr-deepak-singapore-revised-2': singaporeDeepakRevised2ManualItinerary,
  'wp-singapore-deepak-revised-2': singaporeDeepakRevised2ManualItinerary,

  // Thailand Dimple (6N / 7D, 06 Dec - 12 Dec 2026)
  'thailand-dimple': thailandDimpleManualItinerary,
  'thailand-dimple-4adults': thailandDimpleManualItinerary,
  'thailand-dimple-trip': thailandDimpleManualItinerary,
  'thailand-ms-dimple': thailandDimpleManualItinerary,
  'ms-dimple': thailandDimpleManualItinerary,
  'ms-dimple-thailand': thailandDimpleManualItinerary,
  'dimple-thailand': thailandDimpleManualItinerary,
  'dimple': thailandDimpleManualItinerary,
  'wp-thailand-dimple': thailandDimpleManualItinerary,

  // Heer Spiti Valley (7N / 8D, 21 Dec - 28 Dec 2026, 3 Adults, Trans-Himalayan Road Trip)
  'heer-spiti': winterSpitiHeerManualItinerary,
  'spiti-heer': winterSpitiHeerManualItinerary,
  'winter-spiti-heer': winterSpitiHeerManualItinerary,
  'heer-winter-spiti': winterSpitiHeerManualItinerary,
  'heer-spiti-winter': winterSpitiHeerManualItinerary,
  'spiti-winter-heer': winterSpitiHeerManualItinerary,
  'heer-spiti-7d': winterSpitiHeerManualItinerary,
  'heer-spiti-8d': winterSpitiHeerManualItinerary,
  'heer-spiti-7n8d': winterSpitiHeerManualItinerary,
  'spiti-road-trip-heer': winterSpitiHeerManualItinerary,

  // Bhutan Heer (6N / 7D, 22 Dec - 28 Dec 2026, 5 Adults + 2 Kids Girls Trip)
  'bhutan-heer': bhutanHeerManualItinerary,
  'bhutan-heer-girls-trip': bhutanHeerManualItinerary,
  'bhutan-heer-6n7d': bhutanHeerManualItinerary,
  'wonderful-bhutan-heer': bhutanHeerManualItinerary,
  'ms-heer-bhutan': bhutanHeerManualItinerary,
  'heer-bhutan': bhutanHeerManualItinerary,
  'bhutan-ms-heer': bhutanHeerManualItinerary,
  'wp-bhutan-heer': bhutanHeerManualItinerary,

  // Bhutan Vanishree (6N/7D Phuentsholing, Thimphu, Paro & Siliguri, 2 Adults, 2 Hotel Options)
  'bhutan-vanishree': bhutanVanishreeManualItinerary,
  'vanishree-bhutan': bhutanVanishreeManualItinerary,
  'bhutan-vanishree-6n7d': bhutanVanishreeManualItinerary,

  // Bhutan Mr. Kunal (7N/8D Super Deluxe, 15 Mar, 4 Adults + 2 Kids)
  'bhutan-kunal': bhutanKunalManualItinerary,
  'kunal-bhutan': bhutanKunalManualItinerary,
  'wonderful-bhutan-kunal': bhutanKunalManualItinerary,
  'bhutan-kunal-7n8d': bhutanKunalManualItinerary,
  'wp-bhutan-kunal': bhutanKunalManualItinerary,
  'mr-kunal-bhutan': bhutanKunalManualItinerary,

  // Thailand Dimple (Revised Itinerary: Grand Palace, Wat Arun, Krabi 4-Island, Phi Phi Island)
  'thailand-dimple-revised': thailandDimpleRevisedManualItinerary,
  'thailand-dimple-new': thailandDimpleRevisedManualItinerary,
  'thailand-dimple-v2': thailandDimpleRevisedManualItinerary,
  'dimple-revised': thailandDimpleRevisedManualItinerary,
  'dimple-thailand-revised': thailandDimpleRevisedManualItinerary,
  'wp-thailand-dimple-revised': thailandDimpleRevisedManualItinerary,

  // Thailand Dimple (Revised 2 Itinerary: Golden Buddha, Gems Gallery, Krabi 4-Island, Enroute Phuket City Tour, Phi Phi Island)
  'thailand-dimple-revised-2': thailandDimpleRevised2ManualItinerary,
  'thailand-dimple-v3': thailandDimpleRevised2ManualItinerary,
  'dimple-revised-2': thailandDimpleRevised2ManualItinerary,
  'dimple-thailand-revised-2': thailandDimpleRevised2ManualItinerary,
  'wp-thailand-dimple-revised-2': thailandDimpleRevised2ManualItinerary,
  'thailand-dimple-new-2': thailandDimpleRevised2ManualItinerary,

  // Thailand Dimple (Revised 3 Itinerary: Grand Palace, Wat Arun, Wat Pho, Yona Beach Club, Krabi 4-Island, Phi Phi Island)
  'thailand-dimple-revised-3': thailandDimpleRevised3ManualItinerary,
  'thailand-dimple-v4': thailandDimpleRevised3ManualItinerary,
  'dimple-revised-3': thailandDimpleRevised3ManualItinerary,
  'dimple-thailand-revised-3': thailandDimpleRevised3ManualItinerary,
  'wp-thailand-dimple-revised-3': thailandDimpleRevised3ManualItinerary,
  'thailand-dimple-new-3': thailandDimpleRevised3ManualItinerary,
  'dimple-yona': thailandDimpleRevised3ManualItinerary,
  'thailand-dimple-yona': thailandDimpleRevised3ManualItinerary,

  // Thailand Dimple (Revised 4 Itinerary: Grand Palace, Wat Arun, Wat Pho, Krabi 4-Island, Phi Phi Island — No Yona Beach Club)
  'thailand-dimple-revised-4': thailandDimpleRevised4ManualItinerary,
  'thailand-dimple-v5': thailandDimpleRevised4ManualItinerary,
  'dimple-revised-4': thailandDimpleRevised4ManualItinerary,
  'dimple-thailand-revised-4': thailandDimpleRevised4ManualItinerary,
  'wp-thailand-dimple-revised-4': thailandDimpleRevised4ManualItinerary,
  'thailand-dimple-new-4': thailandDimpleRevised4ManualItinerary,

  // Thailand Dimple (Revised 5 Itinerary: No Bangkok City Tour & No Yona Beach Club)
  'thailand-dimple-revised-5': thailandDimpleRevised5ManualItinerary,
  'thailand-dimple-v6': thailandDimpleRevised5ManualItinerary,
  'dimple-revised-5': thailandDimpleRevised5ManualItinerary,
  'dimple-thailand-revised-5': thailandDimpleRevised5ManualItinerary,
  'wp-thailand-dimple-revised-5': thailandDimpleRevised5ManualItinerary,
  'thailand-dimple-new-5': thailandDimpleRevised5ManualItinerary,
  // Vietnam Sunil Verma (6N / 7D, 09 Jan - 15 Jan 2027, 10 Senior Citizens)
  'vietnam-sunil-verma': vietnamSunilVermaManualItinerary,
  'sunil-verma-vietnam': vietnamSunilVermaManualItinerary,
  'sunil-verma': vietnamSunilVermaManualItinerary,
  'mr-sunil-verma': vietnamSunilVermaManualItinerary,
  'mr-sunil-verma-vietnam': vietnamSunilVermaManualItinerary,
  'vietnam-sunil': vietnamSunilVermaManualItinerary,
  'wp-vietnam-sunil-verma': vietnamSunilVermaManualItinerary,
  'vietnam-10pax-senior-citizen': vietnamSunilVermaManualItinerary,
  'vietnam-senior-citizen': vietnamSunilVermaManualItinerary,

  // Vietnam Mr. Shashwat (7D6N Da Nang & Phu Quoc, 09 Jan - 15 Jan, 4 Adults + 2 Kids: 5 yrs & 1 yr, 3-Star & 4-Star Options)
  'vietnam-shashwat': vietnamShashwatManualItinerary,
  'shashwat-vietnam': vietnamShashwatManualItinerary,
  'vietnam-shashwat-6n7d': vietnamShashwatManualItinerary,

  // Vietnam Ms. Sanjhna (8D7N Hanoi, Ninh Binh, Ha Long Cruise, Sapa Train, Fansipan, Hoi An & Da Nang, 28 Apr - 05 May, 2 Adults, 4-Star)
  'vietnam-sanjhna': vietnamSanjhnaManualItinerary,
  'sanjhna-vietnam': vietnamSanjhnaManualItinerary,
  'mrs-sanjhna-vietnam': vietnamSanjhnaManualItinerary,

  // Vietnam Ms. Sanjhna 9D8N (24 Apr - 02 May 2027, Hanoi, Da Nang & Ho Chi Minh City, 2 Adults, 3-Star & 4-Star Options + Internal Flights & Visa)
  'vietnam-sanjhna-2': vietnamSanjhna9dManualItinerary,
  'sanjhna-vietnam-2': vietnamSanjhna9dManualItinerary,
  'ms-sanjhna-vietnam-9d': vietnamSanjhna9dManualItinerary,

  // Vietnam Ms. Sanjana New (24 Apr - 02 May 2027, Cu Chi Tunnels, Client Booked Emirates Flights, Internal Flights, Visa & Spa)
  'vietnam-sanjana-3': vietnamSanjana3ManualItinerary,
  'sanjana-vietnam-3': vietnamSanjana3ManualItinerary,
  'ms-sanjana-vietnam-3': vietnamSanjana3ManualItinerary,

  // Kashmir Aditi (4N/5D Srinagar, Gulmarg, Pahalgam & Houseboat, 11-15 Feb, 4 Adults, 1 Room Quad Sharing)
  'kashmir-aditi': kashmirAditiManualItinerary,
  'aditi-kashmir': kashmirAditiManualItinerary,
  'kashmir-aditi-4n5d': kashmirAditiManualItinerary,

  // Kashmir Aditi Option 2 (4N/5D Srinagar 2N, Gulmarg Excursion, Pahalgam 1N & Houseboat 1N, 11-15 Feb, 4 Adults)
  'kashmir-aditi-option-2': kashmirAditiOption2ManualItinerary,
  'aditi-kashmir-option-2': kashmirAditiOption2ManualItinerary,

  // Uttarakhand Triyuginarayan Wedding Darshan (2N/3D, 10-12 Mar 2027, 20 Adults, 2 Hotel Options)
  'uttarakhand-darshan-wedding': uttarakhandDarshanWeddingManualItinerary,
  'darshan-triyuginarayan-wedding': uttarakhandDarshanWeddingManualItinerary,
  'triyuginarayan-darshan': uttarakhandDarshanWeddingManualItinerary,

  // Rajasthan Deepmala Shah (4N/5D Jaipur + Ganges Yoga + Delhi Drop, 12 Feb - 17 Feb, 2 Adults)
  'rajasthan-deepmala-shah': rajasthanDeepmalaShahManualItinerary,
  'deepmala-shah-rajasthan': rajasthanDeepmalaShahManualItinerary,
  'deepmala-shah': rajasthanDeepmalaShahManualItinerary,

  // Himachal Jainik (6N/7D Manali, Kasol & Bir Billing, 16 Jan - 22 Jan, 4 Adults, Ambala Cantt Pickup)
  'himachal-jainik': himachalJainikManualItinerary,
  'jainik-himachal': himachalJainikManualItinerary,

  // Himachal Jainik Option 2 (5N/6D Manali 2N & Kasol 3N, 16 Jan - 22 Jan 2027, 4 Adults, Ambala Cantt Pickup)
  'himachal-jainik-option-2': himachalJainikOption2ManualItinerary,
  'jainik-himachal-option-2': himachalJainikOption2ManualItinerary,

  // Vietnam Mr. Shashwat REVISED (8D7N Phu Quoc, Da Nang & Hanoi, 06 Jan - 13 Jan, 2 Adults + 1 Child + 1 Infant, 4-Star)
  'vietnam-shashwat-revised': vietnamShashwatRevisedManualItinerary,
  'shashwat-vietnam-revised': vietnamShashwatRevisedManualItinerary,
  'vietnam-shashwat-7n8d': vietnamShashwatRevisedManualItinerary,

  // Vietnam Mr. Shashwat REVISED 2 (7D6N Phu Quoc & Da Nang, 06 Jan - 12 Jan, 4 Adults + 2 Kids: 5 yrs & 1 yr, 4-Star)
  'vietnam-shashwat-revised-2': vietnamShashwatRevised2ManualItinerary,
  'shashwat-vietnam-revised-2': vietnamShashwatRevised2ManualItinerary,

  // Vietnam Mrs. Vaishnavi (7D6N Da Nang & Phu Quoc, 10 June - 16 June, 4 Adults + 1 Child + 1 Infant, 3-Star)
  'vietnam-vaishnavi': vietnamVaishnaviManualItinerary,
  'vaishnavi-vietnam': vietnamVaishnaviManualItinerary,
  'vietnam-vaishnavi-6n7d': vietnamVaishnaviManualItinerary,

  // Vietnam Mr. Abhijeet (8D7N Sapa, Da Nang & Phu Quoc, 06 Jan - 13 Jan, 2 Adults, 3-Star)
  'vietnam-abhijeet': vietnamAbhijeetManualItinerary,
  'abhijeet-vietnam': vietnamAbhijeetManualItinerary,
  'vietnam-abhijeet-7n8d': vietnamAbhijeetManualItinerary,

  // Vietnam Mrs. Amrita (8D7N, 18 Dec - 26 Dec 2026, 3 Adults)
  'vietnam-amrita': vietnamAmritaManualItinerary,
  'mrs-amrita-vietnam': vietnamAmritaManualItinerary,
  'amrita-vietnam': vietnamAmritaManualItinerary,
  'vietnam-amrita-8d7n': vietnamAmritaManualItinerary,
  'wp-vietnam-amrita': vietnamAmritaManualItinerary,
  'vietnam-mrs-amrita': vietnamAmritaManualItinerary,

  // Vietnam Mrs. Amrita REVISED (9D8N Da Nang & Phu Quoc, 16 Dec - 24 Dec 2026, 3 Adults, 3-Star & 4-Star Options)
  'vietnam-amrita-revised': vietnamAmritaRevisedManualItinerary,
  'amrita-vietnam-revised': vietnamAmritaRevisedManualItinerary,
  'vietnam-amrita-da-nang-phu-quoc': vietnamAmritaRevisedManualItinerary,

  // Kashmir Netra (7N8D, 21 Dec - 28 Dec, 2 Adults)
  'kashmir-netra': kashmirNetraManualItinerary,
  'netra-kashmir': kashmirNetraManualItinerary,
  'kashmir-netra-7n8d': kashmirNetraManualItinerary,
  'wp-kashmir-netra': kashmirNetraManualItinerary,
  'vietnam-amrita-option-2': vietnamAmritaOption2ManualItinerary,
  'vietnam-pratik': vietnamPratikManualItinerary,
};

export function getManualItinerary(idOrSlug: string): ManualItinerary | null {
  if (!idOrSlug) return null;
  const key = idOrSlug.toLowerCase().trim();
  return manualItinerariesRegistry[key] || Object.values(manualItinerariesRegistry).find(
    it => it.id.toLowerCase() === key || it.slug.toLowerCase() === key
  ) || null;
}

export function getAllManualItineraries(): ManualItinerary[] {
  return [
    bhutanVanishreeManualItinerary,
    vietnamSanjana3ManualItinerary,
    vietnamSanjhna9dManualItinerary,
    vietnamSanjhnaManualItinerary,
    kashmirAditiOption2ManualItinerary,
    kashmirAditiManualItinerary,
    uttarakhandDarshanWeddingManualItinerary,
    rajasthanDeepmalaShahManualItinerary,
    himachalJainikOption2ManualItinerary,
    himachalJainikManualItinerary,
    vietnamShashwatRevised2ManualItinerary,
    vietnamShashwatRevisedManualItinerary,
    vietnamShashwatManualItinerary,
    vietnamVaishnaviManualItinerary,
    vietnamAbhijeetManualItinerary,
    vietnamAmritaRevisedManualItinerary,
    kashmirNetraManualItinerary,
    vietnamPratikManualItinerary,
    vietnamAmritaOption2ManualItinerary,
    vietnamAmritaManualItinerary,
    bhutanKunalManualItinerary,
    kpmgPawna200ManualItinerary,
    thailandDimpleRevised5ManualItinerary,
    thailandDimpleRevised4ManualItinerary,
    poojaAlibaugManualItinerary,
    kpmgPawnaManualItinerary,
    thailandDimpleRevised3ManualItinerary,
    thailandDimpleRevised2ManualItinerary,
    singaporeDeepakRevised2ManualItinerary,
    singaporeDeepakRevisedManualItinerary,
    singaporeDeepakManualItinerary,
    vietnamSunilVermaManualItinerary,
    thailandDimpleRevisedManualItinerary,
    bhutanHeerManualItinerary,
    thailandDimpleManualItinerary,
    meghalayaShravyaManualItinerary,
    vietnamShravyaManualItinerary,
    srilankaShravyaManualItinerary,
    lakshadweepParekhWithFlightsManualItinerary,
    lakshadweepParekhManualItinerary,
    himachalExplorerManualItinerary,
    winterSpitiYatinManualItinerary,
    vietnamAneeshManualItinerary,
    vietnamYashManualItinerary,
    vietnamNaushadManualItinerary,
    vietnamNaushadUpdatedManualItinerary,
    rajasthanRoyalEscapeManualItinerary,
    rajasthanJignaManualItinerary,
    rajasthanJignaNewManualItinerary,
    rajasthanJignaUpdatedManualItinerary,
    rajasthanSachinManualItinerary,
    alibaugCorporateEscapeManualItinerary,
    kpmgAlibaugManualItinerary
  ];
}

/**
 * Helper to convert a ManualItinerary into an ItineraryDocument format
 */
export function manualItineraryToDocument(manual: ManualItinerary): ItineraryDocument {
  const isThailand = manual.destination.toLowerCase().includes('thailand') || manual.id.includes('thailand');
  const isVietnam = manual.destination.toLowerCase().includes('vietnam');
  const isSriLanka = manual.destination.toLowerCase().includes('sri lanka') || manual.destination.toLowerCase().includes('srilanka');
  const isRajasthan = manual.destination.toLowerCase().includes('rajasthan') || manual.id.includes('4002b3f4');
  const isSpiti = manual.destination.toLowerCase().includes('spiti') || manual.id.includes('spiti') || manual.destination.toLowerCase().includes('kinnaur');
  const isAlibaug = manual.destination.toLowerCase().includes('alibaug') || manual.id.includes('alibaug');
  const isMeghalaya = manual.destination.toLowerCase().includes('meghalaya') || manual.destination.toLowerCase().includes('kaziranga') || manual.destination.toLowerCase().includes('assam');
  const defaultHighlights = isThailand ? [
    'Evening Chao Phraya Princess Dinner Cruise with Live Music & Indian Buffet',
    'Bangkok Iconic Temples: Golden Buddha (Wat Traimit) & Mini Reclining Buddha',
    'King Power Mahanakhon SkyWalk 360° Glass Floor Sunset Experience',
    'Scenic Domestic Flight to Krabi Tropical Paradise',
    'Full Day Krabi Hong Island Tour by Long Tail Boat & Emerald Lagoon Snorkeling',
    'Scenic Private Overland Transfer through Krabi & Phang Nga Karsts to Phuket',
    'Exclusive Yona Floating Beach Club Afternoon VIP Experience in Patong',
    'Phuket Island City Heritage Tour & 30-Min All-Terrain Vehicle (ATV) Jungle Safari'
  ] : (isVietnam ? [
    'Ho Chi Minh City Highlights & Cu Chi Underground Tunnels',
    'Phu Quoc Island: 3 Islands Speedboat, VinWonders & Vinpearl Safari',
    'Hon Thom World’s Longest Over-Sea Cable Car & Sunset Town Kiss Bridge',
    'Ba Na Hills French Village & Iconic Giant Hands Golden Bridge',
    'Cam Thanh Coconut Forest Basket Boat & Hoi An Lantern River Cruise',
    'Hanoi 1000-Year Heritage & Ninh Binh Tam Coc Karst Caves',
    'Sapa Valley H’mong Cat Cat Village & Fansipan Legend Peak (3,143m)',
    '2D1N Ha Long Bay 5-Star Luxury Overnight Cruise (Ambassador Cruise)'
  ] : (isRajasthan ? [
    'Pink City Heritage: Amber Fort, Hawa Mahal & City Palace',
    'Thar Desert Camping, Camel Safari & Rajasthani Folk Dance in Jaisalmer',
    'Colossal Mehrangarh Fort & White Marble Jaswant Thada in Jodhpur',
    'Exciting 4x4 Wildlife & Leopard Safari in Jawai Granite Hills',
    'Dilwara Marble Temples & Nakki Lake Sunset Boat Ride in Mount Abu',
    'UNESCO Kumbhalgarh Fort Wall & Lake Pichola Sunset Boating in Udaipur',
    'Grand Udaipur City Palace, Saheliyon Ki Bari & Sajjangarh Monsoon Palace'
  ] : (isSpiti ? [
    'Forest mornings in Narkanda surrounded by cedar valleys',
    'A slow afternoon in Chitkul – The Last Inhabited Village of Kinnaur',
    'Ancient 1000-year-old UNESCO Tabo & Cliffside Dhankar Monasteries',
    'High-altitude villages of Kibber, Chicham, Langza & Komic',
    'World’s Highest Post Office at Hikkim & Highest Suspension Bridge at Chicham',
    'Golden sunsets in Kalpa overlooking sacred Kinner Kailash range',
    'Warm local Kinnauri & Spitian traditional food experiences',
    'Cosy bonfires under the mountains & Himalayan Stargazing in Spiti'
  ] : (isAlibaug ? [
    'Beachfront Camping Tents under coastal coconut palms at Revdanda Beach',
    'Golden Hour Sundowner Social with curated music & chilled coastal vibes',
    'Energetic Corporate Team Challenges, Icebreakers & Group Games',
    'Lively Coastal DJ Night Session & Open Dance Floor',
    'Hearty Dinner Buffet Under the Stars with Barbecue & Local Flavours',
    'Intimate Beach Bonfire & Acoustic Live Music Sing-Alongs',
    'Cinema Beneath the Stars: Open-air movie screening with cozy setup',
    'Optional Morning Surfing: 90-Min Guided Surfing with Certified Instructors (₹1,500/person)',
    'Relaxed Morning Breakfast with Ocean Breeze & Team Memories'
  ] : [
    'Scenic drive through Kangra Valley & McLeod Ganj',
    'Dalai Lama Temple & Bhagsu Waterfall',
    'Colonial Charm & Cafés of Dalhousie',
    'Khajjiar - The Mini Switzerland of Himachal',
    'Bir Tibetan Colony & Sunset Paragliding',
    'Snow Activities in Solang Valley & New Year Party in Manali',
    'River Rafting Experience in Manali',
    'Kasol & Parvati Valley Exploration'
  ]))));

  return {
    id: manual.id,
    slug: manual.slug,
    title: manual.title,
    subTitle: manual.subtitle || `${manual.numNights} Nights / ${manual.numDays} Days Signature Experience`,
    description: `Custom ${manual.duration} expedition exploring ${manual.route}`,
    destination: manual.destination,
    stateOrCountry: isThailand ? 'Thailand' : (isSriLanka ? 'Sri Lanka' : (isVietnam ? 'Vietnam' : (isRajasthan ? 'Rajasthan, India' : (isSpiti ? 'Himachal Pradesh (Spiti & Kinnaur), India' : (isAlibaug ? 'Maharashtra, India' : (isMeghalaya ? 'Meghalaya & Assam, India' : 'Himachal Pradesh, India')))))),
    travelStyle: manual.travelStyle || 'Signature Tour',
    tripType: manual.tripType || 'Customised Trip',
    vehicleType: manual.vehicleType || 'Private AC Van with Dedicated Driver',
    noOfDays: manual.numDays,
    noOfNights: manual.numNights,
    leadDetails: {
      name: manual.leadName || 'Valued Traveler',
      firstName: (manual.leadName || 'Valued Traveler').split(' ')[0],
      duration: manual.duration,
      startDate: manual.dates ? manual.dates.split('–')[0]?.trim() : '25 Oct 2026',
      endDate: manual.dates ? manual.dates.split('–')[1]?.trim() : '08 Nov 2026',
      guests: (manual.adults || 4) + (manual.kids || 0),
      noOfDays: manual.numDays,
      noOfNights: manual.numNights,
      travelStyle: manual.travelStyle,
      tripType: manual.tripType,
      vehicleType: manual.vehicleType,
      mealPlan: manual.mealPlan
    },
    stay: {
      hotelName: manual.accommodations?.[0]?.hotelName || '5-Star Deluxe Property',
      roomCategory: manual.accommodations?.[0]?.roomCategory || 'Deluxe Room',
      mealPlan: manual.mealPlan
    },
    hotelName: manual.accommodations?.[0]?.hotelName || '5-Star Deluxe Property',
    roomCategory: manual.accommodations?.[0]?.roomCategory || 'Deluxe Room',
    mealPlan: manual.mealPlan,
    finalQuotationAmount: manual.finalQuotationAmount,
    perAdultPrice: manual.perAdultPrice,
    perKidPrice: manual.perKidPrice,
    adults: manual.adults || 4,
    kids: manual.kids || 0,
    baseAmount: manual.baseAmount,
    gstPercentage: manual.gstPercentage,
    gstAmount: manual.gstAmount,
    tcsPercentage: manual.tcsPercentage,
    tcsAmount: manual.tcsAmount,
    hotelCostDetails: manual.hotelCostDetails,
    hotelQuotations: manual.hotelQuotations,
    flightQuotations: manual.flightQuotations,
    dayPlans: manual.dayPlans.map(dp => {
      // Flatten all bullet points for backward compatibility while preserving details
      const allBullets: string[] = [...(dp.timeline || [])];
      if (dp.sections) {
        dp.sections.forEach(sec => {
          if (sec.title) {
            allBullets.push(`**${sec.title.replace(/:$/, '')}**`);
          }
          if (sec.note) {
            allBullets.push(sec.note);
          }
          if (sec.items) {
            allBullets.push(...sec.items);
          }
        });
      }
      return {
        day: dp.day,
        title: dp.title,
        description: dp.intro || dp.title,
        stayLocation: dp.stayLocation,
        activities: allBullets,
        timeline: allBullets,
        image: dp.image,
        meals: dp.meals
      };
    }),
    highlights: defaultHighlights,
    inclusions: manual.inclusions,
    exclusions: manual.exclusions,
    packingTips: manual.thingsToCarry,
    heroImage: manual.heroImage,
    galleryImages: manual.galleryImages,
    hideMealPlan: manual.hideMealPlan,
    status: 'active',
    enableOnlineBooking: Boolean(manual.enableOnlineBooking),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function parseAnyDate(str: any): Date | null {
  if (!str) return null;
  const s = String(str).trim();
  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  if (/^\d{1,2}[-\/]\d{1,2}[-\/]\d{4}$/.test(s)) {
    const [d, m, y] = s.split(/[-\/]/).map(Number);
    return new Date(y, m - 1, d);
  }
  const parsed = new Date(s);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function getOrdinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDateRange(rawStart: any, rawEnd: any, numDays: number = 5): string {
  const startDate = parseAnyDate(rawStart);
  if (!startDate) return rawStart ? String(rawStart) : '';

  let endDate = parseAnyDate(rawEnd);
  if (!endDate && numDays > 0) {
    endDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + (numDays - 1));
  }

  const startStr = `${getOrdinal(startDate.getDate())} ${MONTH_NAMES[startDate.getMonth()]}`;
  if (!endDate) return `${startStr} ${startDate.getFullYear()}`;

  const endStr = `${getOrdinal(endDate.getDate())} ${MONTH_NAMES[endDate.getMonth()]}`;
  const endYear = endDate.getFullYear();

  if (startDate.getFullYear() !== endDate.getFullYear()) {
    return `${startStr} ${startDate.getFullYear()} to ${endStr} ${endYear}`;
  }
  return `${startStr} to ${endStr} ${endYear}`;
}

export function formatDayDate(rawStart: any, dayIndex: number): string | undefined {
  const startDate = parseAnyDate(rawStart);
  if (!startDate) return undefined;
  const current = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + (dayIndex - 1));
  return `${getOrdinal(current.getDate())} ${MONTH_NAMES[current.getMonth()]}`;
}

export function extractDayOptionalNotes(
  timeline: string[],
  existingOptionalNote?: string
): { cleanedTimeline: string[]; optionalNote?: string } {
  let optionalNote = existingOptionalNote ? existingOptionalNote.trim().replace(/\s*\(on your own\)/gi, '').replace(/\s*on your own/gi, '') : '';
  const optionalItems: string[] = [];

  const cleanedTimeline = timeline.map(item => {
    let cur = item.replace(/\*\*([^*()]+)\s*\([^)]*\)\*\*/g, '**$1**');

    if (/\((?:optional|recommended on your own|on your own)\)/i.test(cur) || /\[(?:optional|on your own)\]/i.test(cur)) {
      const clauseMatch = cur.match(/(?:&|and|also|\+)\s*(?:enjoy|experience|explore|visit|try)?\s*([^.&,;()]+(?:\s*(?:&|and|\+)\s*[^.&,;()]+)*)\s*\((?:optional|on your own)\)/i);

      if (clauseMatch) {
        let rawOptClause = clauseMatch[1].trim()
          .replace(/^(?:enjoy|experience|explore|visit|try|the|also)\s+/i, '')
          .replace(/\s+(?:also\s+)?(?:enjoy|visit|explore|try|experience)\s+(?:the\s+)?/gi, ' ')
          .replace(/\s{2,}/g, ' ')
          .trim();

        rawOptClause = rawOptClause.replace(/^(?:also|the)\s+/i, '').trim();

        if (rawOptClause && rawOptClause.length > 2) {
          optionalItems.push(rawOptClause);
        }

        let cleanedSentence = cur.replace(clauseMatch[0], '').replace(/\s{2,}/g, ' ').trim();
        cleanedSentence = cleanedSentence.replace(/[,;&]\s*([.!?]?)$/, '$1').trim();
        if (cleanedSentence && !/[.!?]$/.test(cleanedSentence)) {
          cleanedSentence += '.';
        }
        return cleanedSentence;
      } else {
        const optClean = cur
          .replace(/^\*\*(.*?)\*\*:\s*/, '$1 — ')
          .replace(/\((?:optional|on your own)\)/gi, '')
          .replace(/\[(?:optional|on your own)\]/gi, '')
          .replace(/\s{2,}/g, ' ')
          .trim()
          .replace(/[.,;]$/, '');

        if (optClean && optClean.length > 3) {
          optionalItems.push(optClean);
        }

        let cleaned = cur.replace(/\((?:optional|on your own)\)/gi, '').replace(/\[(?:optional|on your own)\]/gi, '').replace(/\s{2,}/g, ' ').trim();
        if (cleaned && !/[.!?]$/.test(cleaned)) {
          cleaned += '.';
        }
        return cleaned;
      }
    }
    return cur;
  });

  if (!optionalNote && optionalItems.length > 0) {
    const combined = optionalItems.join(' & ');
    optionalNote = `NOTE: ${combined} is optional.`;
  }

  return { cleanedTimeline, optionalNote: optionalNote || undefined };
}

function toSafeString(val: any, fallback = ''): string {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') return val.trim();
  if (typeof val === 'object') {
    if (Array.isArray(val)) {
      return val.map(v => toSafeString(v)).filter(Boolean).join(', ') || fallback;
    }
    const extracted = val.name || val.value || val.label || val.display_value || val.title;
    if (extracted) return String(extracted).trim();
  }
  return String(val).trim() || fallback;
}

export function itineraryDocumentToManualItinerary(itinerary: ItineraryDocument): ManualItinerary {
  const leadName = toSafeString(
    itinerary.leadDetails?.name || itinerary.rawZohoData?.Full_Name || (itinerary.rawZohoData?.First_Name ? `${itinerary.rawZohoData.First_Name} ${itinerary.rawZohoData.Last_Name || ''}`.trim() : ''),
    'Valued Traveler'
  );
  const destination = toSafeString(
    itinerary.destination || itinerary.rawZohoData?.Destinations || itinerary.rawZohoData?.Destination,
    'Rajasthan'
  );
  const numDays = itinerary.noOfDays || (itinerary.rawZohoData?.No_of_Days ? Number(itinerary.rawZohoData.No_of_Days) : (itinerary.dayPlans?.length || 5));
  const numNights = itinerary.noOfNights || (itinerary.rawZohoData?.No_of_Nights ? Number(itinerary.rawZohoData.No_of_Nights) : (numDays > 1 ? numDays - 1 : 1));
  const travelStyle = toSafeString(
    itinerary.travelStyle || itinerary.leadDetails?.travelStyle || itinerary.rawZohoData?.Travel_Style,
    'Family Trip'
  );
  const tripType = toSafeString(
    itinerary.tripType || itinerary.leadDetails?.tripType || itinerary.rawZohoData?.Trip_Type,
    'Customised Trip'
  );
  const guests = itinerary.leadDetails?.guests || itinerary.rawZohoData?.Number_Of_Guest || itinerary.rawZohoData?.Number_Of_Guests || 2;
  const isTadobaDest = destination.toLowerCase().includes('tadoba') || (itinerary.id && itinerary.id.toLowerCase().includes('tadoba'));
  const heroImage = itinerary.heroImage || itinerary.rawZohoData?.heroImage || (isTadobaDest ? '/images/tadoba/tadoba_hero.jpg' : '/images/about_hero4.jpg');

  const rawStartDate = toSafeString(itinerary.leadDetails?.startDate || itinerary.rawZohoData?.Preferred_Start_date || itinerary.startDate, '');
  const rawEndDate = toSafeString(itinerary.leadDetails?.endDate || itinerary.rawZohoData?.Travel_End_Date || itinerary.endDate, '');
  const dates = formatDateRange(rawStartDate, rawEndDate, numDays);
  const duration = dates ? `${numNights} Nights / ${numDays} Days | ${dates}` : `${numNights} Nights / ${numDays} Days`;

  const rawVehicle = itinerary.vehicleType || itinerary.leadDetails?.vehicleType || itinerary.rawZohoData?.Vehicle_Type || itinerary.rawZohoData?.rawLeadData?.Vehicle_Type;
  const rawVehicleStr = toSafeString(rawVehicle, 'AC Vehicle');
  const cleanVehicle = rawVehicleStr.replace(/^Private\s+/i, '').trim() || 'AC Vehicle';
  const vehicleType = cleanVehicle;

  const roomCategory = toSafeString(
    itinerary.roomCategory || itinerary.leadDetails?.preferredRoomCategory || itinerary.rawZohoData?.Preferred_Room_Category,
    'Luxury'
  );
  const mealPlan = toSafeString(
    itinerary.mealPlan || itinerary.leadDetails?.mealPlan || itinerary.rawZohoData?.Meal_Plan,
    'Breakfast & Dinner'
  );

  // 6 Collage images
  const isRajasthanDest = destination.toLowerCase().includes('rajasthan') || (itinerary.id && itinerary.id.toLowerCase().includes('rajasthan')) || (itinerary.id && itinerary.id.toLowerCase().includes('4002b3f4'));
  const isVietnamDest = destination.toLowerCase().includes('vietnam') || (itinerary.id && itinerary.id.toLowerCase().includes('vietnam'));
  const isAlibaugDest = destination.toLowerCase().includes('alibaug') || (itinerary.id && itinerary.id.toLowerCase().includes('alibaug'));

  const defaultCollagePool = isTadobaDest ? [
    '/images/tadoba/tadoba_safari.jpg',
    '/images/tadoba/tadoba_lake.jpg',
    '/images/tadoba/tadoba_resort.jpg',
    '/images/tadoba/tadoba_deer.jpg',
    '/images/tadoba/tadoba_leopard.jpg',
    '/images/tadoba/tadoba_sunset.jpg'
  ] : (isRajasthanDest ? [
    '/images/Rajasthan/rajasthan1.jpeg',
    '/images/Rajasthan/rajasthan2.jpeg',
    '/images/Rajasthan/rajasthan3.jpeg',
    '/images/Rajasthan/rajasthan4.jpeg',
    '/images/Rajasthan/rajasthan5.jpg',
    '/images/Rajasthan/rajasthan6.jpg'
  ] : (isVietnamDest ? [
    '/images/vietnam-beauty.png',
    '/images/vietnam-best.png',
    '/images/vietnam-couple.png',
    '/images/vietnam-dreamy.png',
    '/images/vietnam-exotic.png',
    '/images/vietnam-highlights.png'
  ] : (isAlibaugDest ? [
    '/images/alibaug/hero.jpg',
    '/images/alibaug/beach-tents.jpg',
    '/images/alibaug/beach-camping-sunset.jpg',
    '/images/alibaug/beach-cinema-night.jpg',
    '/images/alibaug/dj-night.jpg',
    '/images/alibaug/surfing-lesson.jpg'
  ] : [
    heroImage,
    '/images/himachal.jpg',
    '/images/himachal2.jpg',
    '/images/himachal3.jpg',
    '/images/himachal4.jpg',
    '/images/himachal5.jpg'
  ])));

  const collageImages = (itinerary.galleryImages && itinerary.galleryImages.length >= 6)
    ? itinerary.galleryImages.slice(0, 6)
    : (itinerary.rawZohoData?.galleryImages && itinerary.rawZohoData.galleryImages.length >= 6)
      ? itinerary.rawZohoData.galleryImages.slice(0, 6)
      : defaultCollagePool;

  // Route & Route Summary
  const routeCities: string[] = [];
  const cityStaysMap: { [city: string]: number } = {};

  const cleanCityName = (c: string): string => {
    if (!c || typeof c !== 'string') return '';
    let clean = c.trim();
    clean = clean.replace(/^(?:Arrival\s+(?:in|at)\s+|Departure\s+(?:from\s+)?|Trip\s+Ends\s*:\s*|Stay\s*:\s*)/i, '');
    clean = clean.replace(/\s+(?:Airport|Railway Station|Station|Hotel|Resort|Heritage)$/i, '');
    clean = clean.replace(/\s*\([^)]*\)/g, '');
    clean = clean.replace(/\b\d+\s*(?:N|Nights?|D|Days?)\b/gi, '');
    clean = clean.replace(/\s+(?:City|District|Town)$/i, '');
    clean = clean.replace(/\s*\/\s*Similar$/i, '');
    clean = clean.replace(/\s{2,}/g, ' ').trim();
    return clean;
  };

  const addRouteCity = (city: string) => {
    const clean = cleanCityName(city);
    if (!clean || clean.length < 2) return;
    if (routeCities.length === 0 || routeCities[routeCities.length - 1].toLowerCase() !== clean.toLowerCase()) {
      routeCities.push(clean);
    }
  };

  // A. Check Zoho Subform rows (Activities_and_Experiences_1)
  const rawSubform = itinerary.rawZohoData?.rawLeadData?.Activities_and_Experiences_1 || itinerary.rawZohoData?.Activities_and_Experiences_1;
  if (Array.isArray(rawSubform) && rawSubform.length > 0) {
    rawSubform.forEach(row => {
      const rawC1 = typeof row.City === 'object' && row.City !== null ? row.City.name : String(row.City || '');
      const rawC2 = row.City_2 ?? row.City2 ?? row.Transit_City ?? row.Transit_city ?? '';
      const c2 = typeof rawC2 === 'object' && rawC2 !== null ? rawC2.name : String(rawC2 || '');
      const c1 = String(rawC1 || '').trim();

      if (c1) addRouteCity(c1);
      if (c2 && c2.toLowerCase() !== c1.toLowerCase()) addRouteCity(c2);
    });
  }

  // B. Check dayActivities from rawZohoData
  if (routeCities.length <= 1 && Array.isArray(itinerary.rawZohoData?.dayActivities) && itinerary.rawZohoData.dayActivities.length > 0) {
    itinerary.rawZohoData.dayActivities.forEach((da: any) => {
      const c1 = String(da.city || '').trim();
      const c2 = String(da.city2 || '').trim();
      if (c1) addRouteCity(c1);
      if (c2 && c2.toLowerCase() !== c1.toLowerCase()) addRouteCity(c2);
    });
  }

  // C. Check dayPlans activities and titles
  if (routeCities.length <= 1 && Array.isArray(itinerary.dayPlans) && itinerary.dayPlans.length > 0) {
    itinerary.dayPlans.forEach((dp) => {
      (dp.activities || []).forEach(act => {
        const transferMatch = act.match(/Transfer\s+from\s+([A-Za-z\s]+?)\s+to\s+([A-Za-z\s]+?)(?:\s*\(|$)/i);
        if (transferMatch) {
          addRouteCity(transferMatch[1]);
          addRouteCity(transferMatch[2]);
        }
        const arrivalMatch = act.match(/Arrival\s+(?:in|at)\s+([A-Za-z\s]+?)(?:\s*&|$)/i);
        if (arrivalMatch) {
          addRouteCity(arrivalMatch[1]);
        }
      });
      if (dp.title) {
        const arrowMatch = dp.title.match(/(?:Journey|Drive|Transfer)\s+from\s+([A-Za-z\s]+?)\s+to\s+([A-Za-z\s]+?)(?:\s+with|\s*[|—–-]|$)/i);
        if (arrowMatch) {
          addRouteCity(arrowMatch[1]);
          addRouteCity(arrowMatch[2]);
        }
      }
      if (dp.stayLocation) {
        const parts = dp.stayLocation.split(',');
        const cityCandidate = cleanCityName(parts[parts.length - 1]);
        if (cityCandidate) addRouteCity(cityCandidate);
      }
    });
  }

  // D. Check rawHotels for night stays (supports up to 10 hotels from Zoho CRM)
  let rawHotels = itinerary.rawZohoData?.hotels || (Array.isArray(itinerary.stay) ? itinerary.stay : []);
  if (!Array.isArray(rawHotels)) rawHotels = [];

  // If rawZohoData or rawLeadData contains additional hotels (e.g. Hotel_5, th_Hotel, th_Hotel1, etc.), extract all up to 10
  const rawLeadSource = itinerary.rawZohoData?.rawLeadData || itinerary.rawZohoData;
  if (rawLeadSource && typeof rawLeadSource === 'object') {
    const extractedFromFields: any[] = [];
    for (let i = 1; i <= 10; i++) {
      const altKey = i === 5 ? 'th_Hotel' : (i > 5 ? `th_Hotel${i - 5}` : '');
      const hObj = rawLeadSource[`Hotel_${i}`] || (altKey ? rawLeadSource[altKey] : undefined) || rawLeadSource[`${i}th_Hotel`] || rawLeadSource[`X${i}th_Hotel`];
      const hCity = rawLeadSource[`Hotel_${i}_City`] || rawLeadSource[`${i}th_Hotel_City`] || (altKey ? rawLeadSource[`${altKey}_City`] : undefined) || '';
      const hNights = rawLeadSource[`Hotel_${i}_Nights`] || rawLeadSource[`${i}th_Hotel_Nights`] || (altKey ? rawLeadSource[`${altKey}_Nights`] : undefined);
      const hStayDates = rawLeadSource[`Hotel_${i}_Stay_Dates`] || rawLeadSource[`${i}th_Hotel_Stay_Dates`] || (altKey ? rawLeadSource[`${altKey}_Stay_Dates`] : undefined) || '';

      const rawHName = typeof hObj === 'object' && hObj !== null ? hObj.name : (typeof hObj === 'string' ? hObj : '');
      let cleanHName = (rawHName || '').trim();
      if (/^(?:Standard|Deluxe|Selected|3[- ]?Star|4[- ]?Star|5[- ]?Star|Luxury|Budget|Premium)\s*(?:Hotel|Property|Resort)?$/i.test(cleanHName) || cleanHName.toLowerCase() === 'standard' || cleanHName.toLowerCase() === 'deluxe') {
        cleanHName = 'Hotel';
      }
      if (cleanHName || hCity) {
        extractedFromFields.push({
          index: i,
          hotelName: cleanHName || 'Hotel',
          city: hCity,
          nights: Number(hNights) || 1,
          stayDates: hStayDates
        });
      }
    }
    if (extractedFromFields.length > rawHotels.length) {
      rawHotels = extractedFromFields;
    }
  }
  if (Array.isArray(rawHotels) && rawHotels.length > 0) {
    rawHotels.forEach((h: any) => {
      const c = cleanCityName(h.city || destination);
      const n = Number(h.nights) || 1;
      if (c) {
        if (routeCities.length <= 1) addRouteCity(c);
        cityStaysMap[c] = (cityStaysMap[c] || 0) + n;
      }
    });
  }

  if (routeCities.length === 0) {
    routeCities.push(destination);
  }

  const routeDisplay = routeCities.join(' → ');
  const routeSummary = Object.keys(cityStaysMap).length > 0
    ? Object.entries(cityStaysMap).map(([city, nights]) => `${nights}N ${city}`).join(' | ')
    : `${numNights}N ${destination}`;

  // Accommodations Table
  let accommodations: ManualAccommodation[] = [];
  if (Array.isArray(rawHotels) && rawHotels.length > 0) {
    accommodations = rawHotels.map((h: any) => {
      const hName = (h.hotelName || '').toLowerCase();
      let hRoomCat = (h.roomCategory || h.room || '').trim();

      if (!hRoomCat || hRoomCat === roomCategory || hRoomCat.includes('/')) {
        if (hName.includes('camp') || hName.includes('tent') || hName.includes('desert') || hName.includes('lakhmana')) {
          hRoomCat = 'Luxury Tent';
        } else if (roomCategory && !roomCategory.includes('/') && !roomCategory.includes('+')) {
          hRoomCat = roomCategory;
        } else {
          hRoomCat = 'Deluxe Room';
        }
      } else if (hRoomCat.toLowerCase().includes('luxury swiss tent') || hRoomCat.toLowerCase().includes('swiss tent')) {
        hRoomCat = 'Luxury Tent';
      }

      let cleanHName = (h.hotelName || '').trim();
      if (!cleanHName || /^(?:Standard|Deluxe|Selected|3[- ]?Star|4[- ]?Star|5[- ]?Star|Luxury|Budget|Premium)\s*(?:Hotel|Property|Resort)?$/i.test(cleanHName) || cleanHName.toLowerCase() === 'standard' || cleanHName.toLowerCase() === 'deluxe') {
        cleanHName = 'Hotel';
      }

      return {
        city: h.city || destination,
        nights: Number(h.nights) || 1,
        hotelName: cleanHName,
        roomCategory: hRoomCat || 'Deluxe Room'
      };
    });
  } else if (itinerary.hotelName || itinerary.stay?.hotelName) {
    const rawHName = itinerary.hotelName || itinerary.stay?.hotelName || '';
    const hName = rawHName.toLowerCase();
    const defaultCat = (hName.includes('camp') || hName.includes('tent') || hName.includes('desert')) ? 'Luxury Tent' : (roomCategory && !roomCategory.includes('/') ? roomCategory : 'Deluxe Room');
    let cleanHName = rawHName.trim();
    if (!cleanHName || /^(?:Standard|Deluxe|Selected|3[- ]?Star|4[- ]?Star|5[- ]?Star|Luxury|Budget|Premium)\s*(?:Hotel|Property|Resort)?$/i.test(cleanHName) || cleanHName.toLowerCase() === 'standard' || cleanHName.toLowerCase() === 'deluxe') {
      cleanHName = 'Hotel';
    }
    accommodations = [{
      city: destination,
      nights: numNights,
      hotelName: cleanHName,
      roomCategory: defaultCat
    }];
  } else {
    accommodations = [{
      city: destination,
      nights: numNights,
      hotelName: 'Hotel',
      roomCategory: roomCategory || 'Deluxe Room'
    }];
  }

  // Dynamic experiences for inclusions
  const dynamicExperiences: string[] = [];
  const seenExp = new Set<string>();

  if (Array.isArray(rawSubform)) {
    rawSubform.forEach(row => {
      const isDayGuided = row.Guided_Tour === true || String(row.Guided_Tour).toLowerCase() === 'true' || row.guided_tour === true;

      const rawEnRoute = row.En_route_Experiences ?? row.En_route_experiences ?? row.En_Route_Experiences ?? row.En_route ?? row.Enroute ?? row.en_route_experiences;
      const enRouteName = (typeof rawEnRoute === 'object' && rawEnRoute !== null ? rawEnRoute.name : (typeof rawEnRoute === 'string' ? rawEnRoute : '')).trim();
      if (enRouteName && !seenExp.has(enRouteName.toLowerCase())) {
        seenExp.add(enRouteName.toLowerCase());
        const hasGuidedTag = /\(\s*guided\s*tour\s*\)/i.test(enRouteName);
        const prefix = enRouteName.toLowerCase().startsWith('en-route') ? enRouteName : `En-route Experience: ${enRouteName}`;
        dynamicExperiences.push(isDayGuided && !hasGuidedTag ? `${prefix} (Guided Tour)` : prefix);
      }

      for (let e = 1; e <= 10; e++) {
        const expKey = e === 1 ? (row.Experiences_and_activities || row.Experiences_1) : row[`Experiences_${e}`];
        if (!expKey) continue;
        const expName = (typeof expKey === 'object' && expKey !== null ? expKey.name : (typeof expKey === 'string' ? expKey : '')).trim();
        if (expName && !seenExp.has(expName.toLowerCase())) {
          seenExp.add(expName.toLowerCase());
          const hasGuidedTag = /\(\s*guided\s*tour\s*\)/i.test(expName);
          dynamicExperiences.push(isDayGuided && !hasGuidedTag ? `${expName} (Guided Tour)` : expName);
        }
      }
    });
  }

  if (dynamicExperiences.length === 0 && itinerary.rawZohoData?.dayActivities && Array.isArray(itinerary.rawZohoData.dayActivities)) {
    itinerary.rawZohoData.dayActivities.forEach((da: any) => {
      const isDayGuided = Boolean(da.guidedTour);

      if (da.enRouteExperiences) {
        const er = String(da.enRouteExperiences).trim();
        if (er && !seenExp.has(er.toLowerCase())) {
          seenExp.add(er.toLowerCase());
          const hasGuidedTag = /\(\s*guided\s*tour\s*\)/i.test(er);
          const prefix = er.toLowerCase().startsWith('en-route') ? er : `En-route Experience: ${er}`;
          dynamicExperiences.push(isDayGuided && !hasGuidedTag ? `${prefix} (Guided Tour)` : prefix);
        }
      }
      (da.experiences || []).forEach((exp: any) => {
        const name = (exp.name || '').trim();
        if (name && !seenExp.has(name.toLowerCase())) {
          seenExp.add(name.toLowerCase());
          const isGuided = isDayGuided || Boolean(exp.guidedTour);
          const hasGuidedTag = /\(\s*guided\s*tour\s*\)/i.test(name);
          dynamicExperiences.push(isGuided && !hasGuidedTag ? `${name} (Guided Tour)` : name);
        }
      });
    });
  }

  if (dynamicExperiences.length === 0 && Array.isArray(itinerary.dayPlans)) {
    const isLogistical = (text: string) => {
      const lower = text.toLowerCase();
      return (
        lower.includes('arrive in') || lower.includes('arrival') ||
        lower.includes('check into') || lower.includes('check in') || lower.includes('check out') || lower.includes('checkout') ||
        lower.includes('relax and enjoy') || lower.includes('have lunch') || lower.includes('have dinner') ||
        lower.includes('breakfast at') || lower.includes('dinner at') || lower.includes('lunch at') ||
        lower.includes('overnight in') || lower.includes('overnight at') ||
        lower.includes('drive to') || lower.includes('drive towards') || lower.includes('transfer to') ||
        lower.includes('head towards') || lower.includes('continue towards') ||
        lower.includes('keep this day') || lower.includes('return journey to')
      );
    };

    itinerary.dayPlans.forEach((dp) => {
      (dp.activities || []).forEach(act => {
        let clean = act.replace(/^Transfer from.*$/i, '').replace(/^Arrival.*$/i, '').trim();
        if (clean && clean.length > 5 && !isLogistical(clean) && !seenExp.has(clean.toLowerCase())) {
          seenExp.add(clean.toLowerCase());
          dynamicExperiences.push(clean);
        }
      });
    });
  }

  const rawLead = itinerary.rawZohoData?.rawLeadData || {};
  const hotelCategory = toSafeString(
    rawLead.Hotel_Category || rawLead.Preferred_Room_Category || itinerary.rawZohoData?.Hotel_Category || itinerary.rawZohoData?.Preferred_Room_Category || roomCategory,
    'Deluxe'
  );

  const displayInclusions: string[] = (Array.isArray(itinerary.inclusions) && itinerary.inclusions.length > 0)
    ? itinerary.inclusions.map((s: any) => String(s).trim()).filter(Boolean)
    : (Array.isArray(itinerary.rawZohoData?.inclusions) && itinerary.rawZohoData.inclusions.length > 0)
      ? itinerary.rawZohoData.inclusions.map((s: any) => String(s).trim()).filter(Boolean)
      : [
        `Private ${cleanVehicle} for the complete ${destination} itinerary and Airport Transfers.`,
        `Accomodation in ${hotelCategory} Properties For ${numNights} Nights.`,
        `Meals ${mealPlan} ( Breakfast Except 1st Day , Dinner Last Day )`,
        `Driver allowance, fuel, toll taxes, parking charges and applicable road taxes.`,
        `All transfers and sightseeing as per the day-wise itinerary. Entry fees are excluded unless specifically mentioned.`,
        ...dynamicExperiences,
        `Assistance during hotel check-in and check-out.`,
        `Applicable taxes included in the quoted package, wherever applicable.`
      ];

  const displayExclusions: string[] = (Array.isArray(itinerary.exclusions) && itinerary.exclusions.length > 0)
    ? itinerary.exclusions.map((s: any) => String(s).trim()).filter(Boolean)
    : (Array.isArray(itinerary.rawZohoData?.exclusions) && itinerary.rawZohoData.exclusions.length > 0)
      ? itinerary.rawZohoData.exclusions.map((s: any) => String(s).trim()).filter(Boolean)
      : [
        `5% GST.`,
        `Early check-in (Before 1:00 PM) & Late Check-out (After 11:00 AM) at the hotel.`,
        `Any additional expenses of personal nature.`,
        `Additional accommodation/food costs incurred due to any delayed travel.`,
        `Any lunch and other meals not mentioned in Package Inclusions.`,
        `Any Airfare / Rail fare other than what is mentioned in "Inclusions" or any type of transportation.`,
        `Monument entry fees during Sightseeing.`
      ];

  const thingsToCarry = (itinerary.packingTips && itinerary.packingTips.length > 0)
    ? itinerary.packingTips
    : [
      'Original Government ID Proof (Aadhaar / Passport / Voter ID)',
      'Comfortable walking shoes & sunscreen / sunglasses',
      'Personal medications and first-aid essentials',
      'Camera / Mobile charger & Power Bank',
      'Warm layer / light jacket for travel & air-conditioning',
      'Rain jacket / Umbrella (as per season & terrain)'
    ];

  // Pricing
  const finalQuotationAmount = itinerary.finalQuotationAmount ?? itinerary.rawZohoData?.finalQuotationAmount ?? (itinerary.rawZohoData?.Final_Quotation_Amount ? Number(itinerary.rawZohoData.Final_Quotation_Amount) : (itinerary.rawZohoData?.Total_Package_Cost ? Number(itinerary.rawZohoData.Total_Package_Cost) : (itinerary.rawZohoData?.Quotation_Amount ? Number(itinerary.rawZohoData.Quotation_Amount) : (itinerary.rawZohoData?.Expected_Revenue ? Number(itinerary.rawZohoData.Expected_Revenue) : undefined))));

  const adults = Number(itinerary.adults ?? itinerary.rawZohoData?.adults ?? itinerary.rawZohoData?.Adults ?? guests) || 2;
  const kids = Number(
    itinerary.kids !== undefined && itinerary.kids !== null
      ? itinerary.kids
      : (itinerary.rawZohoData?.kids !== undefined && itinerary.rawZohoData?.kids !== null
        ? itinerary.rawZohoData.kids
        : (itinerary.rawZohoData?.Kids ?? itinerary.rawZohoData?.Children ?? (itinerary.rawZohoData?.Kids_Age && !isNaN(Number(itinerary.rawZohoData.Kids_Age)) ? Number(itinerary.rawZohoData.Kids_Age) : 0)))
  );

  const perAdultPrice = itinerary.perAdultPrice ?? itinerary.rawZohoData?.perAdultPrice ?? (itinerary.rawZohoData?.Per_Adult_Cost ? Number(itinerary.rawZohoData.Per_Adult_Cost) : (itinerary.rawZohoData?.Per_Adult_Price ? Number(itinerary.rawZohoData.Per_Adult_Price) : (finalQuotationAmount && adults > 0 && (!kids || kids === 0) ? Math.round(finalQuotationAmount / adults) : undefined)));
  const perKidPrice = itinerary.perKidPrice ?? itinerary.rawZohoData?.perKidPrice ?? (itinerary.rawZohoData?.Per_Child_Cost ? Number(itinerary.rawZohoData.Per_Child_Cost) : (itinerary.rawZohoData?.Per_Child_Price ? Number(itinerary.rawZohoData.Per_Child_Price) : (itinerary.rawZohoData?.Per_Kid_Price ? Number(itinerary.rawZohoData.Per_Kid_Price) : undefined)));

  const advanceAmountPaid = Number(
    itinerary.advanceAmountPaid ??
    itinerary.leadDetails?.advanceAmountPaid ??
    itinerary.rawZohoData?.Advance_Amount_Paid ??
    itinerary.rawZohoData?.advanceAmountPaid ??
    0
  );

  const balancePendingAmount = Number(
    itinerary.balancePendingAmount ??
    itinerary.leadDetails?.balancePendingAmount ??
    itinerary.rawZohoData?.Balance_Pending_Amount ??
    (finalQuotationAmount ? Math.max(0, finalQuotationAmount - advanceAmountPaid) : undefined)
  );

  const isIntl = isInternationalTrip(destination, itinerary.destinationType || itinerary.rawZohoData?.Destination_Type || '');
  const gstPercentage = itinerary.gstPercentage !== undefined ? itinerary.gstPercentage : 5;
  const tcsPercentage = isIntl ? (itinerary.tcsPercentage !== undefined ? itinerary.tcsPercentage : 2) : 0;

  const taxMultiplier = 1 + (gstPercentage + tcsPercentage) / 100;
  let baseAmount = itinerary.baseAmount ?? itinerary.rawZohoData?.Base_Amount ?? itinerary.rawZohoData?.baseAmount;
  let gstAmount = itinerary.gstAmount ?? itinerary.rawZohoData?.GST_Amount ?? itinerary.rawZohoData?.gstAmount;
  let tcsAmount = itinerary.tcsAmount ?? itinerary.rawZohoData?.TCS_Amount;

  // Guard against B2B base cost (pre-margin) mistakenly saved as client baseAmount
  if (finalQuotationAmount && finalQuotationAmount > 0) {
    const expectedBase = Math.round(finalQuotationAmount / taxMultiplier);
    if (baseAmount === undefined || Math.abs(baseAmount - expectedBase) > 50) {
      const leadBase = Number((itinerary.leadDetails as any)?.baseAmount);
      if (leadBase > 0 && Math.abs(leadBase - expectedBase) <= 50) {
        baseAmount = leadBase;
        gstAmount = Number((itinerary.leadDetails as any)?.gstAmount) || Math.round(baseAmount * (gstPercentage / 100));
        tcsAmount = tcsPercentage > 0
          ? (Number((itinerary.leadDetails as any)?.tcsAmount) || Math.round(baseAmount * (tcsPercentage / 100)))
          : 0;
      } else {
        baseAmount = expectedBase;
        gstAmount = Math.round(baseAmount * (gstPercentage / 100));
        tcsAmount = tcsPercentage > 0 ? Math.round(baseAmount * (tcsPercentage / 100)) : 0;
      }
    }
  }

  if (baseAmount === undefined && finalQuotationAmount) {
    baseAmount = Math.round(finalQuotationAmount / taxMultiplier);
  }
  if (gstAmount === undefined && baseAmount) {
    gstAmount = Math.round(baseAmount * (gstPercentage / 100));
  }
  if (tcsAmount === undefined && baseAmount && tcsPercentage > 0) {
    tcsAmount = Math.round(baseAmount * (tcsPercentage / 100));
  } else if (tcsPercentage === 0) {
    tcsAmount = 0;
  }

  // Guard against tax-inclusive perAdultPrice (from sales generator) causing double GST
  let normalizedPerAdultPrice = perAdultPrice;
  if (
    normalizedPerAdultPrice &&
    normalizedPerAdultPrice > 0 &&
    adults > 0 &&
    baseAmount &&
    baseAmount > 0 &&
    finalQuotationAmount &&
    finalQuotationAmount > baseAmount &&
    (!perKidPrice || perKidPrice <= 0)
  ) {
    const adultSum = normalizedPerAdultPrice * adults;
    if (
      Math.abs(adultSum - finalQuotationAmount) <= 50 &&
      Math.abs(adultSum - baseAmount) > 50
    ) {
      normalizedPerAdultPrice = Math.round(baseAmount / adults);
    }
  }

  const manualDayPlans: ManualDayPlan[] = (itinerary.dayPlans || []).map((dp, idx) => {
    let cleanTitle = dp.title || '';
    cleanTitle = cleanTitle.replace(/^Day\s*\d+\s*[|:–-]\s*/i, '');
    let prev = '';
    while (cleanTitle !== prev) {
      prev = cleanTitle;
      cleanTitle = cleanTitle.replace(/\([^()]*\)/g, '').replace(/\[[^[\]]*\]/g, '').trim();
    }
    cleanTitle = cleanTitle.replace(/\s{2,}/g, ' ').replace(/[.,:;–—\s]+$/g, '').trim();

    let dayRoute = '';
    let durationNote: string | undefined = dp.durationNote || undefined;

    // 1. Try from rawSubform
    const subRow = Array.isArray(rawSubform) ? rawSubform[idx] : null;
    if (subRow) {
      const rawC1 = typeof subRow.City === 'object' && subRow.City !== null ? subRow.City.name : String(subRow.City || '');
      const rawC2 = subRow.City_2 ?? subRow.City2 ?? subRow.Transit_City ?? subRow.Transit_city ?? '';
      const c1 = cleanCityName(String(rawC1 || ''));
      const c2 = cleanCityName(typeof rawC2 === 'object' && rawC2 !== null ? rawC2.name : String(rawC2 || ''));

      if (c2 && c1 && c2.toLowerCase() !== c1.toLowerCase()) {
        dayRoute = `${c1} → ${c2}`;
        const tInfo = getRouteTransitInfo(c1, c2);
        if (tInfo) {
          durationNote = `Approx. ${tInfo.distanceKm} KM | ${tInfo.duration} ${tInfo.mode}`;
        }
      } else if (c1) {
        dayRoute = c1;
      }
    }

    // 2. Try from rawZohoData.dayActivities
    if (!dayRoute && Array.isArray(itinerary.rawZohoData?.dayActivities) && itinerary.rawZohoData.dayActivities[idx]) {
      const da = itinerary.rawZohoData.dayActivities[idx];
      const c1 = cleanCityName(da.city || '');
      const c2 = cleanCityName(da.city2 || '');
      if (c2 && c1 && c2.toLowerCase() !== c1.toLowerCase()) {
        dayRoute = `${c1} → ${c2}`;
        const tInfo = getRouteTransitInfo(c1, c2);
        if (tInfo) {
          durationNote = `Approx. ${tInfo.distanceKm} KM | ${tInfo.duration} ${tInfo.mode}`;
        }
      } else if (c1) {
        dayRoute = c1;
      }
    }

    // 3. Try from activities / title
    if (!dayRoute) {
      for (const act of dp.activities || []) {
        const transferMatch = act.match(/Transfer\s+from\s+([A-Za-z\s]+?)\s+to\s+([A-Za-z\s]+?)(?:\s*\(|$)/i);
        if (transferMatch) {
          const from = cleanCityName(transferMatch[1]);
          const to = cleanCityName(transferMatch[2]);
          dayRoute = `${from} → ${to}`;
          const tInfo = getRouteTransitInfo(from, to);
          if (tInfo) {
            durationNote = `Approx. ${tInfo.distanceKm} KM | ${tInfo.duration} ${tInfo.mode}`;
          }
          break;
        }
      }
    }

    if (!dayRoute && dp.title) {
      const titleMatch = dp.title.match(/(?:Journey|Drive|Transfer)\s+from\s+([A-Za-z\s]+?)\s+to\s+([A-Za-z\s]+?)(?:\s+with|\s*[|—–-]|$)/i);
      if (titleMatch) {
        const from = cleanCityName(titleMatch[1]);
        const to = cleanCityName(titleMatch[2]);
        dayRoute = `${from} → ${to}`;
        const tInfo = getRouteTransitInfo(from, to);
        if (tInfo) {
          durationNote = `Approx. ${tInfo.distanceKm} KM | ${tInfo.duration} ${tInfo.mode}`;
        }
      }
    }

    // 4. Fallback for non-transit day: extract city from stayLocation or destination
    if (!dayRoute) {
      if (dp.stayLocation) {
        const parts = dp.stayLocation.split(',');
        dayRoute = cleanCityName(parts[parts.length - 1]);
      } else {
        dayRoute = destination;
      }
    }

    // Ensure durationNote is only present if there is inter-city travel (contains → or ->)
    if (!dayRoute.includes('→') && !dayRoute.includes('->')) {
      durationNote = undefined;
    }

    const rawTimeline = (dp.timeline && dp.timeline.length > 0) ? dp.timeline : (dp.activities && dp.activities.length > 0 ? dp.activities : []);

    // 1. Deduplicate check-ins (if smooth check-in exists, remove redundant 'Arrive in ... and complete check-in')
    const hasSmoothCheckIn = rawTimeline.some(item => /complete smooth (?:hotel )?check-in/i.test(item));
    let dedupedTimeline = rawTimeline;
    if (hasSmoothCheckIn) {
      dedupedTimeline = rawTimeline.filter(item => !/arrive in .*? and complete check-in/i.test(item));
    }

    // 2. Clean 'Standard Hotel', 'Deluxe Hotel', etc. to just 'Hotel'
    dedupedTimeline = dedupedTimeline.map(item =>
      item
        .replace(/\bStandard Hotel\b/g, 'Hotel')
        .replace(/\bstandard hotel\b/g, 'hotel')
        .replace(/\bDeluxe Hotel\b/g, 'Hotel')
        .replace(/\bdeluxe hotel\b/g, 'hotel')
        .replace(/\bSelected Hotel\b/g, 'Hotel')
        .replace(/\bselected hotel\b/g, 'hotel')
        .replace(/\b3[- ]?Star Hotel\b/gi, 'Hotel')
        .replace(/\b4[- ]?Star Hotel\b/gi, 'Hotel')
        .replace(/\b5[- ]?Star Hotel\b/gi, 'Hotel')
        .replace(/\bLuxury Hotel\b/gi, 'Hotel')
    );

    const { cleanedTimeline, optionalNote } = extractDayOptionalNotes(dedupedTimeline, dp.optionalNote);

    let cleanStayLocation = dp.stayLocation;
    if (cleanStayLocation) {
      cleanStayLocation = cleanStayLocation
        .replace(/\bStandard Hotel\b/g, 'Hotel')
        .replace(/\bstandard hotel\b/g, 'hotel')
        .replace(/\bDeluxe Hotel\b/g, 'Hotel')
        .replace(/\bdeluxe hotel\b/g, 'hotel')
        .replace(/\bSelected Hotel\b/g, 'Hotel')
        .replace(/\bselected hotel\b/g, 'hotel')
        .replace(/\b3[- ]?Star Hotel\b/gi, 'Hotel')
        .replace(/\b4[- ]?Star Hotel\b/gi, 'Hotel')
        .replace(/\b5[- ]?Star Hotel\b/gi, 'Hotel')
        .replace(/\bLuxury Hotel\b/gi, 'Hotel');
    }

    return {
      day: dp.day || idx + 1,
      date: dp.date || formatDayDate(rawStartDate, dp.day || idx + 1),
      title: cleanTitle || `Day ${dp.day || idx + 1} Highlights`,
      route: dayRoute || destination,
      durationNote,
      intro: undefined,
      timeline: cleanedTimeline,
      optionalNote,
      stayLocation: cleanStayLocation,
      image: dp.image || collageImages[idx % collageImages.length],
      meals: (dp.meals !== undefined && dp.meals !== null)
        ? dp.meals
        : (/lunch|all\s*meals|apai/i.test(mealPlan)
          ? (idx === 0 ? 'Lunch & Dinner' : (idx === numDays - 1 ? 'Breakfast & Lunch' : 'Breakfast, Lunch & Dinner'))
          : (/breakfast\s*only|cp\b/i.test(mealPlan)
            ? (idx === 0 ? 'No Meals Included' : 'Breakfast Only')
            : (idx === 0 ? 'Dinner' : (idx === numDays - 1 ? 'Breakfast' : 'Breakfast & Dinner'))))
    };
  });

  const rawTitle = itinerary.title || `${numNights} Nights / ${numDays} Days ${destination} Tour Itinerary`;
  const cleanTitle = rawTitle
    .replace(/\b5[- ]?Star\b/gi, '')
    .replace(/\bLuxury\b/gi, '')
    .replace(/\bRoyal\s+/gi, '')
    .replace(/\bEscape\b/gi, 'Tour')
    .replace(/\bExclusive\b/gi, '')
    .replace(/\bCurated\b/gi, '')
    .replace(/\bPrivate Tour Quotation\b/gi, 'Tour Quotation')
    .replace(/\bPrivate Expedition\b/gi, 'Tour')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const finalTitle = cleanTitle && cleanTitle.toLowerCase() !== 'tour' && cleanTitle.toLowerCase() !== 'tour itinerary'
    ? cleanTitle
    : `${numNights} Nights / ${numDays} Days ${destination} Tour Itinerary`;

  const rawSubtitle = itinerary.subTitle || itinerary.travelStyle || `${destination.toUpperCase()} TOUR ITINERARY`;
  const cleanSub = rawSubtitle
    .replace(/—\s*EXCLUSIVE CURATED PRIVATE EXPEDITION/gi, 'TOUR ITINERARY')
    .replace(/EXCLUSIVE CURATED PRIVATE EXPEDITION/gi, 'TOUR ITINERARY')
    .replace(/\b5[- ]?Star\b/gi, '')
    .replace(/\bLuxury\b/gi, '')
    .replace(/\bRoyal\b/gi, '')
    .replace(/\bExclusive\b/gi, '')
    .replace(/\bCurated\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const finalSubtitle = cleanSub && cleanSub.length > 0 ? cleanSub : `${destination.toUpperCase()} TOUR ITINERARY`;

  const rawTravelStyle = toSafeString(itinerary.travelStyle || rawLead.Travel_Style, 'Customised Trip');
  const cleanTravelStyle = rawTravelStyle
    .replace(/\b5[- ]?Star\b/gi, '')
    .replace(/\bLuxury\b/gi, '')
    .replace(/\bExclusive\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim() || 'Customised Trip';

  const rawTripType = toSafeString(itinerary.tripType || rawLead.Trip_Type, 'Customised Tour');
  const cleanTripType = rawTripType
    .replace(/\b5[- ]?Star\b/gi, '')
    .replace(/\bLuxury\b/gi, '')
    .replace(/\bExclusive\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim() || 'Customised Tour';

  const DEFAULT_PLACEHOLDER_MOMENTS = new Set([
    'Tandem Paragliding Flight from World-Renowned Takeoff Site',
    'Exploring Majestic High-Altitude Himalayan Landscapes & Sacred Shrines',
    'Scenic Forest Walk Along the Roaring River to Quiet Mountain Villages',
    'Experiencing Local Monasteries, Spiritual Culture & Vibrant Mountain Cafés'
  ]);
  const isHimalayanDest = /himachal|bir|manali|shimla|spiti|kaza|ladakh|leh|kashmir|sikkim|uttarakhand|bhutan|nepal/i.test(destination);
  const validStoredMoments = (itinerary.moments || []).filter(
    m => m && (isHimalayanDest || !DEFAULT_PLACEHOLDER_MOMENTS.has(m.trim()))
  );

  const rawMoments = validStoredMoments.length > 0
    ? validStoredMoments
    : (dynamicExperiences.length > 0
      ? dynamicExperiences.map(e => e.replace(/^En-route Experience:\s*/i, ''))
      : (itinerary.highlights || []));

  return {
    id: itinerary.id,
    slug: itinerary.slug || itinerary.id,
    title: finalTitle,
    subtitle: finalSubtitle,
    duration,
    numNights,
    numDays,
    dates,
    route: routeDisplay,
    routeSummary,
    destination,
    travelStyle: cleanTravelStyle,
    tripType: cleanTripType,
    leadName,
    vehicleType,
    mealPlan,
    heroImage,
    galleryImages: collageImages,
    moments: rawMoments,
    highlights: itinerary.highlights || rawMoments,
    dayPlans: manualDayPlans,
    accommodations,
    flightQuotations: itinerary.flightQuotations || (itinerary as any).rawZohoData?.flightQuotations,
    hotelCostDetails: (itinerary as any).hotelCostDetails || (itinerary as any).rawZohoData?.hotelCostDetails,
    hotelQuotations: (itinerary as any).hotelQuotations || (itinerary as any).rawZohoData?.hotelQuotations,
    inclusions: displayInclusions,
    exclusions: displayExclusions,
    thingsToCarry,
    finalQuotationAmount,
    baseQuotationAmount: itinerary.baseQuotationAmount ?? itinerary.rawZohoData?.baseQuotationAmount,
    marginPercentage: itinerary.marginPercentage ?? itinerary.rawZohoData?.marginPercentage,
    perAdultPrice: normalizedPerAdultPrice,
    perKidPrice,
    adults,
    kids,
    baseAmount,
    gstPercentage,
    tcsPercentage,
    gstAmount,
    tcsAmount,
    advanceAmountPaid,
    balancePendingAmount,
    paymentStage: itinerary.paymentStage || (advanceAmountPaid >= (finalQuotationAmount || 1) ? 'fully_paid' : (advanceAmountPaid > 0 ? 'token_paid' : 'unpaid')),
    payments: itinerary.payments || [],
    email: itinerary.leadDetails?.email || rawLead.Email || undefined,
    mobile: itinerary.leadDetails?.mobile || rawLead.Mobile || rawLead.Phone || undefined,
    zohoLeadId: rawLead.id ? String(rawLead.id) : (itinerary.rawZohoData?.id ? String(itinerary.rawZohoData.id) : undefined),
    inquiryId: itinerary.inquiryId || rawLead.Inquiry_ID || undefined,
    enableOnlineBooking: (() => {
      // Existing itineraries created before this feature rollout were already sent to clients without online booking.
      // Therefore, existing/legacy itineraries must NOT have Book Now or online payment.
      // All existing 40 itineraries in DB were created on or before 2026-10-11T12:40:32Z.
      const FEATURE_ROLLOUT_TIMESTAMP = new Date('2026-10-11T21:00:00.000Z').getTime();
      const docCreatedAt = itinerary.createdAt ? new Date(itinerary.createdAt).getTime() : 0;
      const isCreatedBeforeRollout = docCreatedAt > 0 && docCreatedAt < FEATURE_ROLLOUT_TIMESTAMP;

      if (typeof itinerary.enableOnlineBooking === 'boolean') {
        return itinerary.enableOnlineBooking;
      }
      if (rawLead.Enable_Online_Booking !== undefined || itinerary.rawZohoData?.Enable_Online_Booking !== undefined) {
        const val = String(rawLead.Enable_Online_Booking ?? itinerary.rawZohoData?.Enable_Online_Booking).toLowerCase().trim();
        return val === 'true' || val === 'yes' || val === '1';
      }
      if (rawLead.Online_Booking !== undefined || itinerary.rawZohoData?.Online_Booking !== undefined) {
        const val = String(rawLead.Online_Booking ?? itinerary.rawZohoData?.Online_Booking).toLowerCase().trim();
        return val === 'true' || val === 'yes' || val === '1';
      }
      // If not explicitly set:
      // If created before cutoff (legacy/already sent to clients), strictly false.
      // If created on or after cutoff (fresh itinerary), true.
      return !isCreatedBeforeRollout && docCreatedAt >= FEATURE_ROLLOUT_TIMESTAMP;
    })(),
    enableTokenPayment: itinerary.enableTokenPayment !== undefined ? Boolean(itinerary.enableTokenPayment) : undefined,
    enableAdvancePayment: itinerary.enableAdvancePayment !== undefined ? Boolean(itinerary.enableAdvancePayment) : undefined,
    enableFullPayment: itinerary.enableFullPayment !== undefined ? Boolean(itinerary.enableFullPayment) : undefined
  };
}
