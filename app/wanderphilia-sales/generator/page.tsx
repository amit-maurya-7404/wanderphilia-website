'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  FileSpreadsheet,
  Sparkles,
  CheckCircle2,
  Copy,
  ExternalLink,
  Calendar,
  MapPin,
  Users,
  Hotel,
  ShieldCheck,
  AlertTriangle,
  Plus,
  Trash2,
  Check,
  RefreshCw,
  Search,
  IndianRupee,
  Car,
  Utensils,
  HelpCircle,
  FileText,
  Compass,
  ChevronDown,
  X,
  Layers,
  Calculator,
  Database,
  Baby,
  RotateCcw,
  Clock,
  Info,
  Lock,
  Unlock,
  ListChecks,
  XCircle,
  ArrowUp,
  ArrowDown,
  Camera,
  UploadCloud,
  Image as ImageIcon,
  PenTool,
  Plane,
  CreditCard,
  FileUp,
  File,
  Building2,
  Percent,
  Upload,
  Eye,
  Receipt,
  LayoutDashboard
} from 'lucide-react';
import { FlightQuotationOption, HotelQuotationDetails } from '@/types/manual-itinerary';
import { getLuxuryImagesForDestination } from '@/lib/itinerary-images';
import { ItineraryHistorySection } from '@/components/itinerary/itinerary-history-section';
import { ConfirmBookingModal } from '@/components/itinerary/confirm-booking-modal';
import {
  calculateRoomsAndBeds,
  calculateLeadPricingOffline,
  isExtraBed,
  isWithoutBed
} from '@/lib/zoho-pricing';

// --- BASELINE CATALOGS ---
const DEFAULT_CITIES_BY_DESTINATION: Record<string, string[]> = {
  // --- NORTH INDIA & HIMALAYAS ---
  spiti: [
    'Shimla',
    'Narkanda',
    'Rampur',
    'Sarahan',
    'Sangla',
    'Chitkul',
    'Kalpa',
    'Pooh',
    'Nako',
    'Gue (Mummy Village)',
    'Tabo',
    'Dhankar',
    'Pin Valley (Mudh)',
    'Kaza',
    'Ki / Key Monastery',
    'Kibber',
    'Chicham Bridge',
    'Hikkim (Highest Post Office)',
    'Komic (Highest Village)',
    'Langza (Fossil Village)',
    'Losar',
    'Kunzum Pass',
    'Chandratal Lake',
    'Batal',
    'Sissu / Atal Tunnel',
    'Manali'
  ],
  spitivalley: [
    'Shimla',
    'Narkanda',
    'Rampur',
    'Sarahan',
    'Sangla',
    'Chitkul',
    'Kalpa',
    'Pooh',
    'Nako',
    'Gue (Mummy Village)',
    'Tabo',
    'Dhankar',
    'Pin Valley (Mudh)',
    'Kaza',
    'Ki / Key Monastery',
    'Kibber',
    'Chicham Bridge',
    'Hikkim (Highest Post Office)',
    'Komic (Highest Village)',
    'Langza (Fossil Village)',
    'Losar',
    'Kunzum Pass',
    'Chandratal Lake',
    'Batal',
    'Sissu / Atal Tunnel',
    'Manali'
  ],
  ladakh: [
    'Leh',
    'Shey Palace',
    'Thiksey Monastery',
    'Hemis Monastery',
    'Sham Valley',
    'Sangam (Indus-Zanskar)',
    'Magnetic Hill',
    'Gurudwara Pathar Sahib',
    'Alchi',
    'Likir',
    'Lamayuru (Moonland)',
    'Khardung La Pass',
    'Nubra Valley',
    'Diskit',
    'Hunder (Sand Dunes)',
    'Turtuk (Balti Village)',
    'Thang (Zero Point)',
    'Pangong Tso',
    'Spangmik',
    'Tangtse',
    'Chang La Pass',
    'Tso Moriri',
    'Tso Kar',
    'Kargil',
    'Dras',
    'Zanskar (Padum)'
  ],
  lehladakh: [
    'Leh',
    'Shey Palace',
    'Thiksey Monastery',
    'Hemis Monastery',
    'Sham Valley',
    'Sangam (Indus-Zanskar)',
    'Magnetic Hill',
    'Gurudwara Pathar Sahib',
    'Alchi',
    'Likir',
    'Lamayuru (Moonland)',
    'Khardung La Pass',
    'Nubra Valley',
    'Diskit',
    'Hunder (Sand Dunes)',
    'Turtuk (Balti Village)',
    'Thang (Zero Point)',
    'Pangong Tso',
    'Spangmik',
    'Tangtse',
    'Chang La Pass',
    'Tso Moriri',
    'Tso Kar',
    'Kargil',
    'Dras',
    'Zanskar (Padum)'
  ],
  kashmir: [
    'Srinagar',
    'Dal Lake',
    'Gulmarg',
    'Pahalgam',
    'Aru Valley',
    'Betaab Valley',
    'Chandanwari',
    'Baisaran Valley (Mini Switzerland)',
    'Sonamarg',
    'Thajiwas Glacier',
    'Zero Point (Sonamarg)',
    'Doodhpathri',
    'Yusmarg',
    'Gurez Valley',
    'Sinthan Top',
    'Anantnag',
    'Verinag'
  ],
  himachal: [
    'Shimla',
    'Kufri',
    'Chail',
    'Narkanda',
    'Mashobra',
    'Kullu',
    'Manali',
    'Solang Valley',
    'Rohtang Pass',
    'Atal Tunnel',
    'Sissu',
    'Kasol',
    'Manikaran',
    'Tosh',
    'Chalal',
    'Malana',
    'Jibhi',
    'Tirthan Valley',
    'Shoja / Jalori Pass',
    'Dharamshala',
    'McLeodGanj',
    'Dharamkot',
    'Triund',
    'Palampur',
    'Bir Billing',
    'Dalhousie',
    'Khajjiar',
    'Chamba'
  ],
  himachalpradesh: [
    'Shimla',
    'Kufri',
    'Chail',
    'Narkanda',
    'Mashobra',
    'Kullu',
    'Manali',
    'Solang Valley',
    'Rohtang Pass',
    'Atal Tunnel',
    'Sissu',
    'Kasol',
    'Manikaran',
    'Tosh',
    'Chalal',
    'Malana',
    'Jibhi',
    'Tirthan Valley',
    'Shoja / Jalori Pass',
    'Dharamshala',
    'McLeodGanj',
    'Dharamkot',
    'Triund',
    'Palampur',
    'Bir Billing',
    'Dalhousie',
    'Khajjiar',
    'Chamba'
  ],
  uttarakhand: [
    'Rishikesh',
    'Haridwar',
    'Dehradun',
    'Mussoorie',
    'Dhanaulti',
    'Kanatal',
    'Nainital',
    'Bhimtal',
    'Naukuchiatal',
    'Sattal',
    'Mukteshwar',
    'Ranikhet',
    'Almora',
    'Kausani',
    'Binsar',
    'Jim Corbett',
    'Auli',
    'Joshimath',
    'Badrinath',
    'Kedarnath',
    'Gangotri',
    'Yamunotri',
    'Chopta',
    'Tungnath',
    'Valley of Flowers',
    'Chakrata',
    'Lansdowne'
  ],

  // --- RAJASTHAN & DESERT ---
  rajasthan: [
    'Jaipur',
    'Udaipur',
    'Jodhpur',
    'Jaisalmer',
    'Sam Sand Dunes',
    'Pushkar',
    'Ajmer',
    'Mount Abu',
    'Bikaner',
    'Ranthambore',
    'Kumbhalgarh',
    'Chittorgarh',
    'Jawai',
    'Mandawa',
    'Bharatpur',
    'Sariska / Alwar',
    'Bundi',
    'Neemrana'
  ],

  // --- GOLDEN TRIANGLE ---
  goldentriangle: [
    'Delhi',
    'Agra',
    'Jaipur',
    'Fatehpur Sikri',
    'Mathura',
    'Vrindavan'
  ],

  // --- BEACHES & WEST ---
  goa: [
    'North Goa',
    'South Goa',
    'Panaji (Fontainhas)',
    'Calangute',
    'Baga',
    'Anjuna',
    'Candolim',
    'Vagator',
    'Morjim',
    'Arambol',
    'Colva',
    'Benaulim',
    'Palolem',
    'Agonda',
    'Old Goa',
    'Dudhsagar Waterfalls'
  ],
  maharashtra: [
    'Mumbai',
    'Pune',
    'Lonavala & Khandala',
    'Mahabaleshwar',
    'Panchgani',
    'Alibaug',
    'Matheran',
    'Lavasa',
    'Shirdi',
    'Nashik (Sula Vineyards)',
    'Igatpuri',
    'Aurangabad (Ajanta & Ellora)',
    'Tarkarli (Malvan)',
    'Tadoba',
    'Tadoba National Park',
    'Nagpur'
  ],
  tadoba: [
    'Tadoba',
    'Tadoba National Park',
    'Nagpur',
    'Chandrapur',
    'Moharli',
    'Kolara'
  ],
  tadobanationalpark: [
    'Tadoba',
    'Tadoba National Park',
    'Nagpur',
    'Chandrapur',
    'Moharli',
    'Kolara'
  ],
  gujarat: [
    'Ahmedabad',
    'Rann of Kutch (Dhordo / White Desert)',
    'Bhuj',
    'Gir National Park',
    'Somnath',
    'Dwarka',
    'Statue of Unity (Kevadia)',
    'Diu Island',
    'Saputara'
  ],

  // --- SOUTH INDIA ---
  kerala: [
    'Kochi (Fort Kochi)',
    'Munnar',
    'Thekkady (Periyar)',
    'Alleppey (Houseboats)',
    'Kumarakom',
    'Kovalam',
    'Varkala (Cliff Beach)',
    'Wayanad',
    'Poovar Island',
    'Athirappilly Waterfalls',
    'Bekal',
    'Marari Beach',
    'Vagamon',
    'Kanyakumari'
  ],
  karnataka: [
    'Bangalore',
    'Mysore',
    'Coorg (Madikeri)',
    'Chikmagalur',
    'Kabini / Nagarhole',
    'Bandipur',
    'Hampi',
    'Gokarna (Om Beach)',
    'Murudeshwar',
    'Dandeli',
    'Udupi & Mangalore',
    'Badami',
    'Sakleshpur'
  ],
  tamilnadu: [
    'Chennai',
    'Mahabalipuram',
    'Pondicherry (Auroville)',
    'Madurai (Meenakshi Temple)',
    'Rameswaram (Dhanushkodi)',
    'Kanyakumari',
    'Ooty (Nilgiris)',
    'Coonoor',
    'Kodaikanal',
    'Thanjavur',
    'Chettinad',
    'Coimbatore',
    'Yercaud'
  ],
  pondicherry: [
    'Pondicherry (White Town)',
    'Auroville',
    'Paradise Beach',
    'Promenade Beach',
    'Mahabalipuram',
    'Chennai'
  ],

  // --- CENTRAL INDIA ---
  madhyapradesh: [
    'Bhopal',
    'Indore',
    'Ujjain (Mahakaleshwar)',
    'Omkareshwar',
    'Mandu',
    'Maheshwar',
    'Gwalior',
    'Orchha',
    'Khajuraho',
    'Bandhavgarh',
    'Kanha',
    'Pench',
    'Pachmarhi',
    'Jabalpur (Bhedaghat)'
  ],

  // --- EAST & NORTHEAST ---
  meghalaya: [
    'Guwahati',
    'Shillong',
    'Umiam Lake',
    'Cherrapunji (Sohra)',
    'Mawlynnong (Cleanest Village)',
    'Dawki (Umngot River)',
    'Shnongpdeng',
    'Jowai (Krang Suri)',
    'Nongriat (Double Decker Living Root Bridge)'
  ],
  northeast: [
    'Guwahati',
    'Shillong',
    'Cherrapunji',
    'Dawki',
    'Kaziranga',
    'Tawang',
    'Dirang',
    'Bomdila',
    'Majuli Island',
    'Ziro Valley'
  ],
  sikkim: [
    'Gangtok',
    'Tsomgo Lake & Nathula',
    'Lachen',
    'Gurudongmar Lake',
    'Lachung',
    'Yumthang Valley (Zero Point)',
    'Pelling (Skywalk)',
    'Ravangla (Buddha Park)',
    'Namchi (Char Dham)',
    'Darjeeling (Tiger Hill)',
    'Kalimpong',
    'Mirik'
  ],
  sikkimanddarjeeling: [
    'Gangtok',
    'Tsomgo Lake & Nathula',
    'Lachen',
    'Gurudongmar Lake',
    'Lachung',
    'Yumthang Valley (Zero Point)',
    'Pelling (Skywalk)',
    'Ravangla (Buddha Park)',
    'Namchi (Char Dham)',
    'Darjeeling (Tiger Hill)',
    'Kalimpong',
    'Mirik'
  ],
  darjeeling: [
    'Darjeeling',
    'Tiger Hill',
    'Batasia Loop',
    'Ghoom',
    'Mirik',
    'Kalimpong',
    'Kurseong',
    'Gangtok'
  ],
  arunachal: [
    'Guwahati',
    'Bhalukpong',
    'Dirang',
    'Sela Pass',
    'Tawang',
    'Bum La Pass',
    'Madhuri Lake',
    'Bomdila',
    'Ziro'
  ],
  arunachalpradesh: [
    'Guwahati',
    'Bhalukpong',
    'Dirang',
    'Sela Pass',
    'Tawang',
    'Bum La Pass',
    'Madhuri Lake',
    'Bomdila',
    'Ziro'
  ],
  assam: [
    'Guwahati',
    'Kaziranga National Park',
    'Majuli Island',
    'Manas National Park',
    'Tezpur',
    'Jorhat',
    'Sivasagar'
  ],
  andaman: [
    'Port Blair',
    'Havelock Island (Radhanagar Beach)',
    'Elephant Beach (Havelock)',
    'Neil Island (Bharatpur & Laxmanpur)',
    'Natural Bridge (Neil Island)',
    'Ross Island',
    'North Bay Island',
    'Baratang Island',
    'Diglipur'
  ],
  andamanandnicobar: [
    'Port Blair',
    'Havelock Island (Radhanagar Beach)',
    'Elephant Beach (Havelock)',
    'Neil Island (Bharatpur & Laxmanpur)',
    'Natural Bridge (Neil Island)',
    'Ross Island',
    'North Bay Island',
    'Baratang Island',
    'Diglipur'
  ],

  // --- INTERNATIONAL DESTINATIONS ---
  bali: [
    'Kuta',
    'Seminyak',
    'Canggu',
    'Ubud (Monkey Forest & Rice Terraces)',
    'Tegalalang',
    'Nusa Dua',
    'Jimbaran (Sunset Seafood)',
    'Uluwatu (Cliff Temple & Kecak Dance)',
    'Nusa Penida (Kelingking & Diamond Beach)',
    'Sanur',
    'Tanah Lot',
    'Kintamani (Mount Batur)',
    'Bedugul (Ulun Danu)',
    'Lovina',
    'Gili Trawangan',
    'Lombok'
  ],
  indonesia: [
    'Bali (Kuta & Seminyak)',
    'Canggu',
    'Ubud',
    'Nusa Dua',
    'Uluwatu',
    'Nusa Penida',
    'Gili Islands',
    'Lombok',
    'Jakarta',
    'Komodo Island',
    'Yogyakarta'
  ],
  dubai: [
    'Dubai Downtown (Burj Khalifa & Mall)',
    'Dubai Marina & JBR Walk',
    'Palm Jumeirah (Atlantis)',
    'Deira & Bur Dubai (Gold Souk)',
    'Dubai Desert Safari Dunes (BBQ Camp)',
    'Abu Dhabi (Sheikh Zayed Grand Mosque)',
    'Yas Island (Ferrari World)',
    'Sharjah',
    'Ras Al Khaimah',
    'Hatta'
  ],
  uae: [
    'Dubai Downtown (Burj Khalifa & Mall)',
    'Dubai Marina & JBR Walk',
    'Palm Jumeirah (Atlantis)',
    'Deira & Bur Dubai (Gold Souk)',
    'Dubai Desert Safari Dunes (BBQ Camp)',
    'Abu Dhabi (Sheikh Zayed Grand Mosque)',
    'Yas Island (Ferrari World)',
    'Sharjah',
    'Ras Al Khaimah',
    'Hatta'
  ],
  abudhabi: [
    'Abu Dhabi City',
    'Sheikh Zayed Grand Mosque',
    'Yas Island (Ferrari World & Warner Bros)',
    'Saadiyat Island (Louvre Abu Dhabi)',
    'Corniche',
    'Dubai'
  ],
  thailand: [
    'Bangkok (Grand Palace & Wat Arun)',
    'Pattaya (Walking Street)',
    'Coral Island (Koh Larn)',
    'Phuket (Patong & Kata Beach)',
    'Big Buddha & Old Phuket Town',
    'Krabi (Ao Nang)',
    'Railay Beach',
    'Phi Phi Islands (Maya Bay)',
    'James Bond Island',
    '4 Islands Tour (Krabi)',
    'Koh Samui',
    'Koh Phangan',
    'Chiang Mai (Doi Suthep)',
    'Chiang Rai (White Temple)',
    'Hua Hin'
  ],
  phuket: [
    'Phuket (Patong Beach)',
    'Kata & Karon Beach',
    'Phuket Old Town',
    'Big Buddha Phuket',
    'Phi Phi Islands (Maya Bay)',
    'James Bond Island',
    'Krabi',
    'Similan Islands'
  ],
  krabi: [
    'Krabi (Ao Nang)',
    'Railay Beach',
    'Phi Phi Islands',
    '4 Islands Tour',
    'Hong Island',
    'Emerald Pool & Hot Springs',
    'Phuket'
  ],
  vietnam: [
    'Hanoi (Old Quarter & Hoan Kiem Lake)',
    'Halong Bay (Overnight Cruise)',
    'Lan Ha Bay',
    'Ninh Binh (Trang An & Hang Mua)',
    'Da Nang (My Khe Beach & Dragon Bridge)',
    'Ba Na Hills (Golden Bridge Hands)',
    'Hoi An (Ancient Lantern Town)',
    'Hue (Imperial Citadel)',
    'Ho Chi Minh City (Saigon)',
    'Cu Chi Tunnels',
    'Mekong Delta',
    'Phu Quoc Island',
    'Sapa (Fansipan Peak & Rice Terraces)'
  ],
  singapore: [
    'Singapore City Downtown',
    'Marina Bay Sands & SkyPark',
    'Gardens by the Bay (Supertree & Cloud Forest)',
    'Sentosa Island (Universal Studios)',
    'S.E.A. Aquarium (Sentosa)',
    'Chinatown & Buddha Tooth Relic',
    'Little India',
    'Clarke Quay (Nightlife & Cruise)',
    'Orchard Road',
    'Jewel Changi (Rain Vortex)'
  ],
  malaysia: [
    'Kuala Lumpur (Petronas Twin Towers)',
    'Batu Caves',
    'Bukit Bintang (KL Downtown)',
    'Genting Highlands (SkyWay & Theme Park)',
    'Langkawi (Sky Bridge & Cable Car)',
    'Pantai Cenang (Langkawi)',
    'Penang / George Town',
    'Malacca / Melaka (Dutch Square)',
    'Cameron Highlands (Tea Gardens)',
    'Sunway Lagoon'
  ],
  maldives: [
    'Male City',
    'Hulhumale',
    'Maafushi Island (Local Island)',
    'Private Resort Water Villa Island',
    'South Ari Atoll (Whale Shark Safari)',
    'North Male Atoll',
    'Baa Atoll (Hanifaru Bay Manta Rays)',
    'Sandbank Picnic & Snorkeling Island',
    'Rasdhoo Island'
  ],
  switzerland: [
    'Zurich (Old Town & Lake Zurich)',
    'Lucerne (Chapel Bridge & Lake)',
    'Mount Titlis (Rotair & Ice Cliff)',
    'Interlaken (Between Lakes)',
    'Jungfraujoch (Top of Europe)',
    'Grindelwald (First Cliff Walk)',
    'Lauterbrunnen (Valley of Waterfalls)',
    'Zermatt (Matterhorn View)',
    'Geneva (Jet d’Eau)',
    'Montreux & Vevey (Chillon Castle)',
    'Bern',
    'Engelberg'
  ],
  europe: [
    'Paris (Eiffel Tower & Louvre)',
    'Amsterdam (Canal Cruise & Zaanse Schans)',
    'Brussels & Bruges (Belgium)',
    'Zurich & Lucerne (Switzerland)',
    'Interlaken & Jungfraujoch (Switzerland)',
    'Rome (Colosseum & Vatican City)',
    'Florence (Duomo & Uffizi)',
    'Venice (Gondola Ride & St. Mark’s)',
    'Milan (Duomo di Milano)',
    'Prague (Charles Bridge & Old Town)',
    'Vienna (Schonbrunn Palace)',
    'Budapest (Parliament & Danube)',
    'Munich & Neuschwanstein Castle',
    'Barcelona (Sagrada Familia)',
    'Madrid (Royal Palace)'
  ],
  srilanka: [
    'Colombo',
    'Kandy (Temple of the Tooth)',
    'Nuwara Eliya (Tea Estates)',
    'Ella (Nine Arch Bridge)',
    'Scenic Blue Train (Kandy to Ella)',
    'Bentota (Water Sports & Beach)',
    'Galle (UNESCO Dutch Fort)',
    'Mirissa (Whale Watching & Beach)',
    'Yala National Park (Leopard Safari)',
    'Sigiriya (Lion Rock Fortress)',
    'Dambulla (Cave Temple)'
  ],
  nepal: [
    'Kathmandu (Pashupatinath & Boudhanath)',
    'Swayambhunath (Monkey Temple)',
    'Pokhara (Phewa Lake & Sarangkot)',
    'World Peace Pagoda (Pokhara)',
    'Nagarkot (Himalayan Sunrise)',
    'Chitwan National Park (Safari)',
    'Lumbini (Birthplace of Buddha)',
    'Bhaktapur Durbar Square',
    'Chandragiri Cable Car'
  ],
  bhutan: [
    'Paro (Tiger’s Nest Monastery)',
    'Thimphu (Buddha Point & Dzong)',
    'Punakha (Punakha Dzong & Bridge)',
    'Dochula Pass (108 Chortens)',
    'Phobjikha Valley (Gangtey)',
    'Wangdue Phodrang',
    'Haa Valley'
  ],
  mauritius: [
    'Port Louis (Caudan Waterfront)',
    'Grand Baie (North Coast)',
    'Flic-en-Flac (West Coast)',
    'Chamarel (Seven Coloured Earth)',
    'Belle Mare (East Coast Watersports)',
    'Ile aux Cerfs Island (Catamaran)',
    'Le Morne (Underwater Waterfall Viewpoint)',
    'Casela Nature Parks (Safari)'
  ],
  turkey: [
    'Istanbul (Hagia Sophia, Blue Mosque & Bosphorus)',
    'Grand Bazaar & Spice Market',
    'Cappadocia (Hot Air Balloon & Goreme)',
    'Underground City (Derinkuyu)',
    'Antalya (Kaleici Old Town & Duden Falls)',
    'Pamukkale (Thermal Travertines & Hierapolis)',
    'Bodrum',
    'Kusadasi / Ephesus (Ancient Ruins)',
    'Fethiye (Oludeniz Blue Lagoon)'
  ],
  georgia: [
    'Tbilisi (Old Town & Sulphur Baths)',
    'Kazbegi / Stepantsminda (Gergeti Trinity)',
    'Gudauri (Ski Resort & Monument)',
    'Ananuri Fortress',
    'Batumi (Black Sea Coast & Boulevard)',
    'Sighnaghi (Wine Region)',
    'Borjomi (Mineral Springs)',
    'Mtskheta (Ancient Capital)'
  ],
  azerbaijan: [
    'Baku (Flame Towers & Old City)',
    'Icherisheher (Maiden Tower)',
    'Heydar Aliyev Center',
    'Gobustan (Mud Volcanoes & Petroglyphs)',
    'Ateshgah (Fire Temple) & Yanar Dag',
    'Gabala (Tufandag & Nohur Lake)',
    'Shahdag (Mountain & Ski Resort)',
    'Sheki (Khans Palace)'
  ],
  baku: [
    'Baku (Flame Towers & Old City)',
    'Icherisheher (Maiden Tower)',
    'Heydar Aliyev Center',
    'Gobustan (Mud Volcanoes & Petroglyphs)',
    'Ateshgah (Fire Temple) & Yanar Dag',
    'Gabala (Tufandag & Nohur Lake)',
    'Shahdag (Mountain & Ski Resort)',
    'Sheki'
  ],
  kazakhstan: [
    'Almaty City (Panfilov & Zenkov)',
    'Kok Tobe Hill & Cable Car',
    'Shymbulak Mountain Resort & Medeu',
    'Kolsai Lakes (Pearls of Tien Shan)',
    'Kaindy Lake (Submerged Forest)',
    'Charyn Canyon (Valley of Castles)',
    'Big Almaty Lake',
    'Astana / Nur-Sultan (Baiterek)'
  ],
  almaty: [
    'Almaty City (Panfilov & Zenkov)',
    'Kok Tobe Hill & Cable Car',
    'Shymbulak Mountain Resort & Medeu',
    'Kolsai Lakes (Pearls of Tien Shan)',
    'Kaindy Lake (Submerged Forest)',
    'Charyn Canyon (Valley of Castles)',
    'Big Almaty Lake'
  ],
  uzbekistan: [
    'Tashkent (Chorsu Bazaar & Metro)',
    'Samarkand (Registan Square)',
    'Shah-i-Zinda & Gur-e-Amir',
    'Bukhara (Po-i-Kalyan & Ark)',
    'Khiva (Itchan Kala Fortress)'
  ],
  japan: [
    'Tokyo (Shinjuku, Shibuya & Ginza)',
    'Asakusa Senso-ji & Akihabara',
    'Mount Fuji & Lake Kawaguchiko',
    'Hakone (Hot Springs & Lake Ashi)',
    'Kyoto (Fushimi Inari & Arashiyama)',
    'Kinkaku-ji (Golden Pavilion)',
    'Nara (Deer Park & Todai-ji)',
    'Osaka (Dotonbori & Castle)',
    'Hiroshima & Miyajima Island'
  ],
  egypt: [
    'Cairo (Giza Pyramids & Sphinx)',
    'Grand Egyptian Museum & Khan el-Khalili',
    'Alexandria (Citadel & Library)',
    'Luxor (Valley of the Kings & Karnak)',
    'Luxor Hot Air Balloon',
    'Aswan (Philae Temple & High Dam)',
    'Nile River Felucca',
    'Abu Simbel (Temples of Ramses II)',
    'Hurghada (Red Sea Scuba)',
    'Sharm El Sheikh (Ras Mohammed)'
  ],
  kenya: [
    'Nairobi (Giraffe Centre)',
    'Masai Mara (Safari & Great Migration)',
    'Lake Nakuru (Flamingos)',
    'Amboseli (Mt. Kilimanjaro View)',
    'Lake Naivasha',
    'Zanzibar (Tanzania Extension)'
  ],
  tanzania: [
    'Serengeti National Park',
    'Ngorongoro Crater',
    'Tarangire National Park',
    'Lake Manyara',
    'Mount Kilimanjaro',
    'Zanzibar (Stone Town & Beaches)'
  ]
};

const DEFAULT_EXPERIENCES_BY_CITY: Record<string, { name: string; guidedTour?: boolean; description?: string }[]> = {
  jaipur: [
    { name: 'City Palace', guidedTour: false, description: 'Explore the magnificent City Palace and discover Jaipur’s royal heritage through its grand courtyards, museums, and traditional architecture.' },
    { name: 'Hawa Mahal', guidedTour: false, description: 'Marvel at the iconic Palace of Winds with its 953 honeycombed windows built for royal women to observe city life.' },
    { name: 'Amber Fort', guidedTour: false, description: 'Explore the majestic hilltop Amber Fort featuring the dazzling Sheesh Mahal (Mirror Palace) and Rajput architecture.' },
    { name: 'Jantar Mantar', guidedTour: false, description: 'Discover the UNESCO World Heritage astronomical observatory and its fascinating geometric stone instruments.' },
    { name: 'Nahargarh Sunset Point', guidedTour: false, description: 'Enjoy panoramic sunset views overlooking the Pink City from the high ramparts of Nahargarh Fort.' },
    { name: 'Jal Mahal Photo Stop', guidedTour: false, description: 'Scenic photo stop at the serene Water Palace set amidst the waters of Man Sagar Lake.' },
    { name: 'Pink City Heritage Bazaar Walk', guidedTour: false, description: 'Walk through historic bazaars of Jaipur famous for block prints, gems, spices, and Rajasthani handicrafts.' },
    { name: 'Johari Bazaar', guidedTour: false, description: 'Explore Jaipur’s vibrant Johari Bazaar, known for traditional jewellery, gemstones, and festive shopping.' },
    { name: 'Patrika Gate', guidedTour: false, description: 'Admire the vibrant hand-painted murals and arches showcasing Rajasthan’s culture and heritage at Jawahar Circle.' },
    { name: 'Chokhi Dhani Cultural Village', guidedTour: false, description: 'Experience authentic Rajasthani village culture, traditional folk performances, and royal dining.' }
  ],
  jodhpur: [
    { name: 'Mehrangarh Fort', guidedTour: false, description: 'Visit one of India’s largest forts rising 400 feet above the city with palatial courtyards and royal exhibits.' },
    { name: 'Jaswant Thada', guidedTour: false, description: 'Peaceful white-marble royal cenotaph with carved gazebos, peaceful gardens, and panoramic city views.' },
    { name: 'Umaid Bhawan Palace & Museum', guidedTour: false, description: 'Explore the grand art-deco royal palace, museum exhibits, vintage automobiles, and royal family history.' },
    { name: 'Clock Tower & Sardar Market', guidedTour: false, description: 'Stroll around the historic Ghanta Ghar clock tower and bustling bazaar filled with spices, tea, and textiles.' },
    { name: 'Panchatiya Hills', guidedTour: false, description: 'Enjoy peaceful panoramic sunset views overlooking the Blue City from the heights of Panchatiya Hills.' },
    { name: 'Mandore Garden Light Show', guidedTour: false, description: 'Witness the captivating light and sound spectacle bringing the royal history of Mandore to life.' }
  ],
  udaipur: [
    { name: 'City Palace Udaipur', guidedTour: false, description: 'Explore Rajasthan’s largest palace complex overlooking Lake Pichola with ornate courtyards and mirror work.' },
    { name: 'Lake Pichola Scenic Boat Ride', guidedTour: false, description: 'Delightful boat cruise on Lake Pichola past historic ghats, Jag Mandir, and the floating Lake Palace.' },
    { name: 'Jag Mandir Island', guidedTour: false, description: 'Picturesque island palace on Lake Pichola with marble pavilions and scenic lakeside gardens.' },
    { name: 'Saheliyon Ki Bari', guidedTour: false, description: 'Stroll through the historic Garden of the Maidens featuring marble fountains, lotus pools, and kiosks.' },
    { name: 'Vintage Car Collection', guidedTour: false, description: 'View the private classic and vintage car collection belonging to the royal family of Mewar.' }
  ],
  jaisalmer: [
    { name: 'Jaisalmer Golden Fort', guidedTour: false, description: 'Explore the living golden sandstone fort housing ancient Jain temples, shops, and royal palaces.' },
    { name: 'Sam Sand Dunes Camel Safari', guidedTour: false, description: 'Thrilling camel safari across golden undulating dunes in the heart of the Thar Desert.' },
    { name: 'Desert Sunset & Folk Dance Night', guidedTour: false, description: 'Evening cultural program with traditional Kalbelia dance, folk singing, bonfire, and Rajasthani buffet.' },
    { name: 'Patwon Ki Haveli', guidedTour: false, description: 'Marvel at the intricate jali stone carving and antique artefacts across five historic merchant havelis.' },
    { name: 'Bada Bagh', guidedTour: false, description: 'Historic royal cenotaphs of the Maharajas of Jaisalmer set against rolling desert hills and windmills.' },
    { name: 'Thar Desert Experience', guidedTour: false, description: 'Experience the Thar Desert with sunset views, camel safaris, dunes, and traditional camping.' }
  ]
};

const MONTH_MAP: Record<string, string> = {
  jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12'
};

const parseMonthStr = (m: string): string => {
  const clean = String(m || '').toLowerCase().slice(0, 3);
  return MONTH_MAP[clean] || String(m).padStart(2, '0');
};

// Safe date parser to YYYY-MM-DD for HTML date inputs
const toDateInputValue = (val: any): string => {
  if (!val) return '';
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const parts = s.split(/[-/\s]/).filter(Boolean);
  if (parts.length >= 3) {
    if (parts[0].length === 4) {
      return `${parts[0]}-${parseMonthStr(parts[1])}-${parts[2].padStart(2, '0')}`;
    }
    if (parts[2].length === 4) {
      return `${parts[2]}-${parseMonthStr(parts[1])}-${parts[0].padStart(2, '0')}`;
    }
  }
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  return '';
};

// Add days to YYYY-MM-DD string cleanly
const addDaysToDateStr = (dateStr: string, days: number): string => {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Calculate Days and Nights between two YYYY-MM-DD strings
const calcDaysBetween = (startStr: string, endStr: string): { days: number; nights: number } | null => {
  if (!startStr || !endStr || !/^\d{4}-\d{2}-\d{2}$/.test(startStr) || !/^\d{4}-\d{2}-\d{2}$/.test(endStr)) {
    return null;
  }
  const [sy, sm, sd] = startStr.split('-').map(Number);
  const [ey, em, ed] = endStr.split('-').map(Number);
  const diffMs = new Date(ey, em - 1, ed).getTime() - new Date(sy, sm - 1, sd).getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return null;
  const nights = diffDays === 0 ? 1 : diffDays;
  const days = diffDays === 0 ? 1 : diffDays + 1;
  return { days, nights };
};

// Format YYYY-MM-DD to "20 Oct (Tue)"
const formatToReadableDate = (dateStr: string): string => {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr || '';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return `${d} ${months[m - 1]} (${days[dt.getDay()]})`;
};

// Format Hotel Stay Dates range
const formatStayDateRange = (startStr: string, endStr: string, nights?: number): string => {
  if (!startStr || !endStr || !/^\d{4}-\d{2}-\d{2}$/.test(startStr) || !/^\d{4}-\d{2}-\d{2}$/.test(endStr)) {
    return '';
  }
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const [sy, sm, sd] = startStr.split('-').map(Number);
  const [ey, em, ed] = endStr.split('-').map(Number);
  return `${sd} ${months[sm - 1]} - ${ed} ${months[em - 1]}${nights ? ` (${nights} Nts)` : ''}`;
};

// Draft Storage Key
const DRAFT_STORAGE_KEY = 'wanderphilia_sheet_itinerary_draft_v2';

// Fixed Hotel Categories
const HOTEL_CATEGORIES = [
  'Standard',
  'Deluxe',
  'Super Deluxe',
  'Premium',
  'Super Premium',
  'Luxury',
  'Super Luxury'
];

// Helper to extract Base Price & Extra Bed Rate directly from hotel data
// STRICT RULE: No hardcoded fallback rates. If hotel not selected or rate missing, returns 0.
export const getHotelRates = (h: any, _fallbackCategory?: string, selectedRoomCategory?: string) => {
  let baseRate = 0;
  let pricePerNight = 0;
  let extraBedRate = 0;
  let childWithoutBedRate = 0;
  let roomCategory = '';

  if (h && Array.isArray(h.rooms) && h.rooms.length > 0) {
    let matchedRoom: any = null;
    if (selectedRoomCategory) {
      const target = selectedRoomCategory.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      // 1. Exact match
      matchedRoom = h.rooms.find((r: any) => {
        const rc = String(r.roomCategory || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
        return rc === target;
      });
      // 2. Fuzzy / contains match (e.g. "deluxe" matches "deluxe room" or "deluxe tent", "super deluxe" matches "super deluxe room")
      if (!matchedRoom) {
        matchedRoom = h.rooms.find((r: any) => {
          const rc = String(r.roomCategory || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
          if (target === 'deluxe') return rc.includes('deluxe') && !rc.includes('super');
          if (target === 'superdeluxe') return rc.includes('super') && rc.includes('deluxe');
          if (target === 'premium') return rc.includes('premium') && !rc.includes('super');
          if (target === 'superpremium') return rc.includes('super') && rc.includes('premium');
          if (target === 'luxury') return rc.includes('luxury') && !rc.includes('super');
          if (target === 'superluxury') return rc.includes('super') && rc.includes('luxury');
          if (target === 'standard') return rc.includes('standard');
          return rc.includes(target) || target.includes(rc);
        });
      }
    }
    if (!matchedRoom) {
      // Pick lowest price room where Base Price > 0
      const withPrice = h.rooms.filter((r: any) => Number(r.basePrice || r.Base_Price || r.Base_Price_INR || r.Price_Per_Night || r.Rate || r.Price || 0) > 0);
      const pool = withPrice.length > 0 ? withPrice : h.rooms;
      matchedRoom = [...pool].sort((a: any, b: any) =>
        (Number(a.basePrice || a.Base_Price || a.Base_Price_INR || a.Price_Per_Night || a.Rate || a.Price) || 0) - (Number(b.basePrice || b.Base_Price || b.Base_Price_INR || b.Price_Per_Night || b.Rate || b.Price) || 0)
      )[0];
    }
    if (matchedRoom) {
      roomCategory = matchedRoom.roomCategory || '';
      // Base Price column for client sales quote
      baseRate = Number(matchedRoom.basePrice || matchedRoom.Base_Price || matchedRoom.Base_Price_INR || matchedRoom.Rate || matchedRoom.Price) || 0;
      // Per Night Price column from Zoho for B2B operations
      pricePerNight = Number(matchedRoom.pricePerNight || matchedRoom.Price_Per_Night || matchedRoom.Price_per_night || matchedRoom.Price_per_Night || matchedRoom.Per_Night_Price || matchedRoom.Per_Night_Cost) || 0;
      extraBedRate = Number(matchedRoom.extraBedPrice || matchedRoom.Extra_Bed || matchedRoom.Extra_Bed_INR || matchedRoom.Extra_Bed_Price) || 0;
      childWithoutBedRate = Number(matchedRoom.childWithoutBed || matchedRoom.Child_without_bed || 0);
    }
  } else if (h) {
    baseRate = Number(h.basePrice || h.Base_Price || h.Base_Price_INR || h.Price || h.Rate || 0);
    pricePerNight = Number(h.pricePerNight || h.Price_Per_Night || h.Price_per_night || h.Price_per_Night || h.Per_Night_Price || h.Per_Night_Cost) || 0;
    extraBedRate = Number(h.extraBedPrice || h.Extra_Bed || h.Extra_Bed_INR || h.Extra_Bed_Price) || 0;
    childWithoutBedRate = Number(h.childWithoutBedPrice || h.childWithoutBed || h.Child_without_bed || 0);
    roomCategory = h.roomCategory || '';
  }

  return { baseRate, pricePerNight, extraBedRate, childWithoutBedRate, roomCategory };
};

// --- REUSABLE LOOKUP FIELD COMPONENT ---
export interface LookupOptionItem {
  label?: string;
  value?: string;
  badge?: string;
  meta?: any;
  disabled?: boolean;
}

interface LookupFieldProps {
  value?: string | null;
  onChange: (val: string, meta?: any) => void;
  options: (string | LookupOptionItem)[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

function LookupField({ value = '', onChange, options = [], placeholder, className, disabled }: LookupFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const safeValue = typeof value === 'string' ? value : (value !== null && value !== undefined ? String(value) : '');

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalizedOptions = useMemo(() => {
    if (!Array.isArray(options)) return [];
    return options.map(opt => {
      if (typeof opt === 'string' || typeof opt === 'number') {
        const str = String(opt);
        return { label: str, value: str, badge: undefined, meta: undefined, disabled: false };
      }
      if (opt && typeof opt === 'object') {
        const valStr = opt.value !== undefined && opt.value !== null ? String(opt.value) : (opt.label ? String(opt.label) : '');
        const lblStr = opt.label !== undefined && opt.label !== null ? String(opt.label) : valStr;
        return {
          ...opt,
          label: lblStr,
          value: valStr,
          disabled: Boolean(opt.disabled)
        };
      }
      return { label: '', value: '', badge: undefined, meta: undefined, disabled: false };
    });
  }, [options]);

  const filteredOptions = useMemo(() => {
    const q = (search || '').trim().toLowerCase();
    if (!q) return normalizedOptions;
    const hasOnlyDisabled = normalizedOptions.length > 0 && normalizedOptions.every(o => o.disabled);
    if (hasOnlyDisabled) return normalizedOptions;
    return normalizedOptions.filter(o =>
      (o.label || '').toLowerCase().includes(q) ||
      (o.value || '').toLowerCase().includes(q) ||
      (o.badge || '').toLowerCase().includes(q)
    );
  }, [normalizedOptions, search]);

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Input
          type="text"
          value={isOpen ? search : safeValue}
          disabled={disabled}
          placeholder={placeholder || 'Select or type...'}
          onFocus={() => {
            setSearch(safeValue);
            setIsOpen(true);
          }}
          onChange={e => {
            const v = e.target.value;
            setSearch(v);
            onChange(v);
            setIsOpen(true);
          }}
          className={`pr-7 text-xs h-9 bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 rounded-xl font-medium shadow-none focus-visible:ring-1 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-colors ${className || ''}`}
        />

        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
          {safeValue && !disabled && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                onChange('');
                setSearch('');
              }}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              if (!isOpen) setSearch(safeValue);
              setIsOpen(!isOpen);
            }}
            className="text-slate-400 hover:text-white p-0.5"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {isOpen && !disabled && (
        <div className="absolute z-50 left-0 w-full min-w-[320px] max-w-[460px] mt-1 max-h-60 overflow-y-auto overflow-x-hidden bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 text-xs divide-y divide-slate-800">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt, i) => {
              const isSelected = !opt.disabled && safeValue.toLowerCase() === (opt.value || '').toLowerCase();
              return (
                <button
                  key={i}
                  type="button"
                  disabled={opt.disabled}
                  onClick={() => {
                    if (opt.disabled) return;
                    onChange(opt.value, opt.meta);
                    setSearch(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 transition-colors ${opt.disabled
                    ? 'bg-slate-950/60 text-slate-500 italic cursor-not-allowed select-none'
                    : isSelected
                      ? 'bg-orange-950/80 text-orange-300 font-bold border-l-2 border-orange-500'
                      : 'text-slate-200 hover:bg-slate-800 hover:text-white'
                    }`}
                >
                  <span className="truncate font-semibold flex-1 min-w-0">{opt.label}</span>
                  {opt.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border shrink-0 whitespace-nowrap font-medium ${opt.disabled
                      ? 'bg-slate-950 border-slate-800 text-slate-500 font-normal'
                      : isSelected
                        ? 'bg-orange-900/60 border-orange-600/60 text-orange-200 font-bold'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}>
                      {opt.badge}
                    </span>
                  )}
                </button>
              );
            })
          ) : (
            <div className="px-3 py-2 text-slate-400 text-[11px] italic">
              No matching lookup item. Keep &quot;{search}&quot; as custom.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- INTERFACES ---
export interface ChildDetail {
  childNumber: number;
  age: string;
  bedPreference: 'With Bed' | 'Without Bed' | 'Crib';
}

// --- ACTIVITY HOVER DETAILS TOOLTIP COMPONENT ---
function ActivityHoverTooltip({
  item,
  adults = 2,
  kidsDetails = [],
  children
}: {
  item: any;
  adults?: number;
  kidsDetails?: ChildDetail[];
  children: React.ReactNode;
}) {
  const [show, setShow] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  if (!item) return <>{children}</>;

  const sicAdult = Number(item.sicAdult ?? item.Cost_Per_Person ?? item.ppCost) || 0;
  const sicChild = Number(item.sicChild ?? item.Cost_per_child) || 0;
  const privateCost = Number(item.privateCost ?? item.Private_Cost) || 0;

  const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
  const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);
  const privateShare = privateCost > 0 ? Math.round(privateCost / eligiblePax) : 0;

  const desc = item.description || item.templateDescription || item.Inclusions_Description || '';
  const category = item.category || item.Sighseeing_and_Experiences_Category || '';
  const timing = item.timing || item.Duration_Timing || item.Timing || '';
  const distance = item.distance || item.Distance_From_Main_City || '';
  const city = item.city || item.City_Destination || '';

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setShow(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setShow(false), 150);
  };

  return (
    <div
      className="relative w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      {show && (
        <div className="absolute z-[100] bottom-full left-0 mb-2 w-80 bg-white/98 backdrop-blur-md rounded-xl shadow-2xl border border-orange-200 p-3 text-xs pointer-events-none transform -translate-y-1 transition-all duration-200 animate-in fade-in zoom-in-95">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm leading-tight">
                {item.name || item.Name || 'Activity Details'}
              </h4>
              {city && (
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5 font-medium">
                  <MapPin className="w-3 h-3 text-orange-500 shrink-0" />
                  <span>{city}</span>
                </div>
              )}
            </div>
            {category && (
              <span className="shrink-0 px-2 py-0.5 rounded-full bg-orange-100 border border-orange-200 text-orange-800 text-[10px] font-bold">
                {category}
              </span>
            )}
          </div>

          {/* Pricing Box */}
          <div className="my-2 p-2 rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/80">
            {privateCost > 0 && sicAdult === 0 && sicChild === 0 ? (
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-purple-900 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-purple-600 inline-block" />
                    Private Activity Cost:
                  </span>
                  <span className="font-mono font-black text-purple-950 text-sm">
                    ₹{privateCost.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="mt-1 pt-1 border-t border-purple-200/60 text-[11px] text-purple-900 leading-tight">
                  Divided equally among <strong>{eligiblePax} pax</strong> (Adults + Kids &gt;3 yrs):
                  <div className="font-bold text-orange-800 font-mono mt-0.5 text-xs">
                    ₹{privateShare.toLocaleString('en-IN')} / person
                  </div>
                </div>
              </div>
            ) : (sicAdult > 0 || sicChild > 0) ? (
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-extrabold text-emerald-900 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
                    SIC Sharing Pricing:
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold">
                  <span className="px-1.5 py-0.5 bg-white rounded border border-emerald-300 text-emerald-800">
                    Adult: ₹{sicAdult.toLocaleString('en-IN')}
                  </span>
                  {sicChild > 0 && (
                    <span className="px-1.5 py-0.5 bg-white rounded border border-emerald-300 text-emerald-800">
                      Child: ₹{sicChild.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Included / Standard Sightseeing (₹0 extra)
              </div>
            )}
          </div>

          {/* Quick info row */}
          {(timing || distance) && (
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 py-1 border-b border-slate-100">
              {timing && (
                <div className="flex items-center gap-1 truncate">
                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{timing}</span>
                </div>
              )}
              {distance && (
                <div className="flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{distance}</span>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          {desc ? (
            <p className="mt-2 text-[11px] text-slate-600 leading-relaxed italic line-clamp-3">
              &quot;{desc}&quot;
            </p>
          ) : (
            <p className="mt-1 text-[10px] text-slate-400 italic">No description provided in Zoho CRM.</p>
          )}

          {/* Bottom Tooltip Arrow */}
          <div className="absolute top-full left-6 -mt-1 border-4 border-transparent border-t-white" />
        </div>
      )}
    </div>
  );
}

// Small inline badge displayed under an experience input in the itinerary table
function ActivityCostBadge({
  item,
  adults,
  kidsDetails,
  fallbackCost,
  fallbackPrivateCost
}: {
  item: any;
  adults: number;
  kidsDetails: ChildDetail[];
  fallbackCost?: number;
  fallbackPrivateCost?: number;
}) {
  if (!item && !fallbackCost && !fallbackPrivateCost) return null;
  const sicA = Number(item?.sicAdult ?? item?.Cost_Per_Person) || 0;
  const priv = Number(item?.privateCost ?? item?.Private_Cost) || Number(fallbackPrivateCost) || 0;
  const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
  const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);
  const cost = sicA > 0 ? sicA : (priv > 0 ? Math.round(priv / eligiblePax) : (fallbackCost || 0));

  if (cost <= 0 && priv <= 0) return null;

  return (
    <div className="mt-1 flex items-center justify-between text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-300 text-emerald-900 leading-tight shadow-2xs">
      <span className="font-bold truncate text-[9px] text-emerald-800">
        {sicA > 0 ? 'SIC' : (priv > 0 ? `Private (₹${priv.toLocaleString('en-IN')})` : 'Activity')}
      </span>
      <span className="font-mono font-extrabold text-emerald-950 ml-1 shrink-0">
        +₹{cost.toLocaleString('en-IN')}/pax
      </span>
    </div>
  );
}

// Calculate recommended room count strictly based on Zoho Deluge automation (Max 3 per room capacity)
export function calculateRecommendedRooms(
  adultsCount: number,
  kidsCount: number,
  sharingTypeVal: string,
  kidsDetailsList: ChildDetail[] = []
): number {
  const k = Math.max(0, Number(kidsCount) || 0);
  const extraBedKids = kidsDetailsList.slice(0, k).filter(c => isExtraBed(c.bedPreference)).length;
  const res = calculateRoomsAndBeds({
    adults: adultsCount,
    sharingType: sharingTypeVal,
    totalKidsCount: k,
    initialExtraBedCount: extraBedKids
  });
  return res.totalRooms;
}

interface HotelItem {
  index: number;
  hotelName: string;
  city: string;
  nights: number;
  roomCategory: string;
  category: string;
  stayDates?: string;
  basePrice?: number;
  pricePerNight?: number;
  extraBedPrice?: number;
  childWithoutBedPrice?: number;
}

// Helper to determine default meals included for a specific day based on the trip's overall meal plan
export function getDefaultMealsForDay(
  dayNum: number,
  totalDays: number,
  currentMealPlan: string
): { breakfast: boolean; lunch: boolean; dinner: boolean } {
  const plan = (currentMealPlan || '').toLowerCase().trim();
  const tot = Math.max(1, totalDays);
  const isFirstDay = dayNum === 1;
  const isLastDay = dayNum === tot && tot > 1;

  // 1. Room Only / EP (No Meals)
  if (
    plan.includes('room only') ||
    plan === 'ep' ||
    plan.includes('(ep)') ||
    plan.includes('no meals') ||
    plan.includes('without food')
  ) {
    return { breakfast: false, lunch: false, dinner: false };
  }

  // 2. All Meals / APAI / Breakfast, Lunch & Dinner
  const isAllMeals =
    plan.includes('all meals') ||
    plan.includes('all meal') ||
    plan.includes('apai') ||
    plan.includes('(ap)') ||
    plan.includes('ap ') ||
    plan === 'ap' ||
    (plan.includes('breakfast') && plan.includes('lunch') && plan.includes('dinner')) ||
    (plan.includes('lunch') && plan.includes('dinner'));

  if (isAllMeals) {
    if (tot === 1) {
      return { breakfast: true, lunch: true, dinner: true };
    }
    return {
      breakfast: !isFirstDay,
      lunch: !isLastDay,
      dinner: !isLastDay
    };
  }

  // 3. Breakfast & Lunch
  if (plan.includes('breakfast') && plan.includes('lunch')) {
    if (tot === 1) {
      return { breakfast: true, lunch: true, dinner: false };
    }
    return {
      breakfast: !isFirstDay,
      lunch: true,
      dinner: false
    };
  }

  // 4. Breakfast Only / CP
  const isBreakfastOnly =
    plan.includes('breakfast only') ||
    plan.includes('cp') ||
    plan.includes('(cp)') ||
    plan.includes('only breakfast') ||
    (plan.includes('breakfast') && !plan.includes('dinner') && !plan.includes('lunch'));

  if (isBreakfastOnly) {
    if (tot === 1) {
      return { breakfast: true, lunch: false, dinner: false };
    }
    return {
      breakfast: !isFirstDay,
      lunch: false,
      dinner: false
    };
  }

  // 5. Default: MAP / Breakfast & Dinner (standard domestic itinerary)
  if (tot === 1) {
    return { breakfast: true, lunch: false, dinner: true };
  }
  return {
    breakfast: !isFirstDay,
    lunch: false,
    dinner: !isLastDay
  };
}

// Helper to format string summary from day meal flags
export function formatDayMeals(breakfast?: boolean, lunch?: boolean, dinner?: boolean): string {
  const items: string[] = [];
  if (breakfast) items.push('Breakfast');
  if (lunch) items.push('Lunch');
  if (dinner) items.push('Dinner');

  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} & ${items[1]}`;
  return 'Breakfast, Lunch & Dinner';
}

// Table Grid Row Interface matching user's requested columns
interface TableDayRow {
  dayNumber: number;
  dayText: string;
  guidedTour: boolean;
  city: string;
  enRouteExperiences: string[];
  city2: string;
  experiences: string[]; // Experience 1, 2, 3, 4 ...
  descriptions: string[]; // Description 1, 2, 3, 4 ...
  experienceCosts: number[]; // Per person costs
  experiencePrivateCosts?: number[]; // Flat private costs if applicable
  optionalExperiences: string[]; // Optional Experience 1, 2
  optionalDescriptions: string[]; // Optional Description 1, 2
  optionalExperienceCosts: number[]; // Optional costs
  optionalExperiencePrivateCosts?: number[]; // Optional private costs
  breakfast?: boolean;
  lunch?: boolean;
  dinner?: boolean;
}

// --- DYNAMIC INCLUSIONS & EXCLUSIONS BUILDERS ---
import {
  POPULAR_INCLUSIONS_PRESETS,
  POPULAR_EXCLUSIONS_PRESETS,
  buildDynamicDefaultInclusions,
  buildDynamicDefaultExclusions,
  cleanInclusionItem,
  extractCleanExperienceTitle
} from '@/lib/itinerary-inclusions';

export {
  POPULAR_INCLUSIONS_PRESETS,
  POPULAR_EXCLUSIONS_PRESETS,
  buildDynamicDefaultInclusions,
  buildDynamicDefaultExclusions,
  cleanInclusionItem,
  extractCleanExperienceTitle
};

export default function SheetItineraryPage() {
  // Sales Portal PIN Authentication
  const [isSalesAuthenticated, setIsSalesAuthenticated] = useState<boolean>(false);
  const [salesPinInput, setSalesPinInput] = useState<string>('');
  const [salesPinError, setSalesPinError] = useState<string | null>(null);
  const [isVerifyingSalesPin, setIsVerifyingSalesPin] = useState<boolean>(false);
  const [autoLoadedInquiryParam, setAutoLoadedInquiryParam] = useState<string | null>(null);
  const [previewProposalUrl, setPreviewProposalUrl] = useState<string | null>(null);

  useEffect(() => {
    const savedToken =
      localStorage.getItem('wanderphilia_sales_token') ||
      sessionStorage.getItem('wanderphilia_sales_token') ||
      localStorage.getItem('wanderphilia_ops_token');
    if (savedToken) {
      setIsSalesAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (!isSalesAuthenticated || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const inq = (params.get('inquiry') || '').trim();
    if (inq && autoLoadedInquiryParam !== inq) {
      setAutoLoadedInquiryParam(inq);
      setZohoInquiryInput(inq);
      setTimeout(() => {
        handleFetchFromZoho(inq);
      }, 150);
    }
  }, [isSalesAuthenticated, autoLoadedInquiryParam]);

  const handleVerifySalesPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!salesPinInput.trim()) return;
    setIsVerifyingSalesPin(true);
    setSalesPinError(null);
    try {
      const res = await fetch('/api/operations/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: salesPinInput.trim(), portal: 'sales' })
      });
      const data = await res.json();
      if (data.success && data.token) {
        localStorage.setItem('wanderphilia_sales_token', data.token);
        setIsSalesAuthenticated(true);
        setSalesPinInput('');
      } else {
        setSalesPinError(data.error || 'Invalid Sales Passcode. Access denied.');
      }
    } catch {
      setSalesPinError('Network connection error. Try again.');
    } finally {
      setIsVerifyingSalesPin(false);
    }
  };

  const handleSalesLogout = () => {
    localStorage.removeItem('wanderphilia_sales_token');
    sessionStorage.removeItem('wanderphilia_sales_token');
    setIsSalesAuthenticated(false);
  };

  const [selectedOption, setSelectedOption] = useState<number>(1);

  // Client Payment Options (Default: all 3 enabled)
  const [enableTokenPayment, setEnableTokenPayment] = useState<boolean>(true);
  const [enableAdvancePayment, setEnableAdvancePayment] = useState<boolean>(true);
  const [enableFullPayment, setEnableFullPayment] = useState<boolean>(true);

  // Traveler Details (Independent of sheet)
  const [inquiryId, setInquiryId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [departureCity, setDepartureCity] = useState('');
  const [destination, setDestination] = useState('Rajasthan');
  const [destinationType, setDestinationType] = useState('India');

  // Dates & Pax
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [noOfDays, setNoOfDays] = useState(5);
  const [noOfNights, setNoOfNights] = useState(4);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [kidsDetails, setKidsDetails] = useState<ChildDetail[]>([]);
  const [isKidsModalOpen, setIsKidsModalOpen] = useState(false);
  const [roomsCount, setRoomsCount] = useState<number>(1);
  const [isRoomsManuallySet, setIsRoomsManuallySet] = useState(false);
  const [sharingType, setSharingType] = useState('Double Sharing');
  const [travelStyle, setTravelStyle] = useState('Family Trip');

  // Optional Zoho Sync (Inquiry / Lead)
  // Optional Zoho Sync (Inquiry / Lead) & Existing Itinerary Reload
  const [zohoInquiryInput, setZohoInquiryInput] = useState('');
  const [zohoLeadId, setZohoLeadId] = useState<string>('');
  const [fetchingZoho, setFetchingZoho] = useState(false);
  const [zohoSyncMsg, setZohoSyncMsg] = useState<string | null>(null);
  const [loadedItineraryId, setLoadedItineraryId] = useState<string | null>(null);

  // Existing Generated Options for this Inquiry / Lead
  const [existingOptions, setExistingOptions] = useState<Record<number, any>>({});
  const [unlockedOptions, setUnlockedOptions] = useState<Record<number, boolean>>({});
  const [optionLockAlert, setOptionLockAlert] = useState<string | null>(null);
  const [checkingOptions, setCheckingOptions] = useState(false);
  const [isConfirmBookingModalOpen, setIsConfirmBookingModalOpen] = useState(false);
  const [isCostingBreakdownModalOpen, setIsCostingBreakdownModalOpen] = useState(false);
  const [handoverTargetOption, setHandoverTargetOption] = useState<number | undefined>(undefined);
  const [isLeadHandedOver, setIsLeadHandedOver] = useState<boolean>(false);
  const [leadHandoverDetails, setLeadHandoverDetails] = useState<any>(null);

  const handleOpenHandoverForOption = (optNum: number) => {
    if (isLeadHandedOver) {
      alert(`This lead has already been handed over to Operations (Option ${leadHandoverDetails?.optionNumber || optNum}). Duplicate handover is not permitted.`);
      return;
    }
    setHandoverTargetOption(optNum);
    setSelectedOption(optNum);
    loadOptionIntoForm(optNum);
    setIsConfirmBookingModalOpen(true);
  };

  // Zoho Fixed Itineraries Template Module
  const [zohoFixedItineraries, setZohoFixedItineraries] = useState<any[]>([]);
  const [selectedFixedItineraryId, setSelectedFixedItineraryId] = useState('');
  const [loadingZohoFixed, setLoadingZohoFixed] = useState(false);
  const [isRefreshingFixedItineraries, setIsRefreshingFixedItineraries] = useState(false);
  const [zohoFixedMsg, setZohoFixedMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Master Data Source: 'zoho' (default) or 'sheet'
  const [dataSource, setDataSource] = useState<'zoho' | 'sheet'>('zoho');
  const [loadingZohoMaster, setLoadingZohoMaster] = useState(false);
  const [zohoMasterError, setZohoMasterError] = useState<string | null>(null);
  const [zohoMasterStats, setZohoMasterStats] = useState<{ activitiesCount: number; hotelsCount: number; vehiclesCount: number } | null>(null);
  const [zohoVehicles, setZohoVehicles] = useState<any[]>([]);

  // LocalStorage Draft Persistence State
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [isDraftRestored, setIsDraftRestored] = useState(false);

  // Multimodal AI Itinerary Builder State (PDF + Screenshots + Prompt)
  const [multimodalPrompt, setMultimodalPrompt] = useState('');
  const [multimodalFiles, setMultimodalFiles] = useState<File[]>([]);
  const [multimodalLoading, setMultimodalLoading] = useState(false);
  const [multimodalProgress, setMultimodalProgress] = useState<string | null>(null);
  const [multimodalSummary, setMultimodalSummary] = useState<string | null>(null);
  const [multimodalErrors, setMultimodalErrors] = useState<string[]>([]);
  const [showMultimodalBuilder, setShowMultimodalBuilder] = useState(true);

  // Dedicated Flight Quotations & Separate Hotel Cost State
  const [flightQuotations, setFlightQuotations] = useState<FlightQuotationOption[]>([]);
  const [hotelCostDetails, setHotelCostDetails] = useState<HotelQuotationDetails | null>(null);
  const [gstPercentage, setGstPercentage] = useState<number>(5);
  const [tcsPercentage, setTcsPercentage] = useState<number>(0);
  const [childPricingNote, setChildPricingNote] = useState<string>('');

  // Groq AI Raw Write-up Auto-Fill State
  const [pastedWriteup, setPastedWriteup] = useState('');
  const [parsingWriteup, setParsingWriteup] = useState(false);
  const [showPasteParser, setShowPasteParser] = useState(false);
  const [aiParseSuccessMsg, setAiParseSuccessMsg] = useState<string | null>(null);
  const [aiParseError, setAiParseError] = useState<string | null>(null);

  // Google Sheet Connection State (Fallback option)
  const [sheetUrl, setSheetUrl] = useState('https://docs.google.com/spreadsheets/d/1e5wSIGjKwpyujB12YjoFlu3SXc6XLnI7tOLj5zD97XY/edit?usp=sharing');
  const [connectingSheet, setConnectingSheet] = useState(false);
  const [sheetError, setSheetError] = useState<string | null>(null);
  const [sheetSuccessMsg, setSheetSuccessMsg] = useState<string | null>(null);

  // Dynamic Lookup Catalogs (Fed directly from Zoho CRM or Sheet)
  const [sheetDestinations, setSheetDestinations] = useState<string[]>([]);
  const [sheetCitiesByDest, setSheetCitiesByDest] = useState<Record<string, string[]>>({});
  const [sheetExpByCity, setSheetExpByCity] = useState<Record<string, any[]>>({});
  const [sheetHotelsByCity, setSheetHotelsByCity] = useState<Record<string, any[]>>({});

  // Packages found in Sheet
  const [sheetPackages, setSheetPackages] = useState<any[]>([]);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

  // Itinerary Data
  const [vehicleType, setVehicleType] = useState('AC Innova Crysta');
  const [mealPlan, setMealPlan] = useState('Breakfast & Dinner');

  // Master Hotel Category (Package Category: Deluxe, Super Deluxe, Premium, Luxury, All)
  const [masterHotelCategory, setMasterHotelCategory] = useState<string>('Deluxe');

  // Hotels (Up to 6)
  const [hotels, setHotels] = useState<HotelItem[]>([
    { index: 1, hotelName: '', city: 'Jaipur', nights: 2, roomCategory: '', category: 'Deluxe', stayDates: '', basePrice: 0, extraBedPrice: 0, childWithoutBedPrice: 0 },
    { index: 2, hotelName: '', city: 'Jodhpur', nights: 2, roomCategory: '', category: 'Deluxe', stayDates: '', basePrice: 0, extraBedPrice: 0, childWithoutBedPrice: 0 }
  ]);
  const [isHotelsManuallyCustomized, setIsHotelsManuallyCustomized] = useState<boolean>(false);

  // Helper to create an initial Table Row
  const createInitialDayRow = (
    dayNum: number,
    city?: string,
    totalDays = 5,
    currentMealPlan = 'Breakfast & Dinner'
  ): TableDayRow => {
    const dMeals = getDefaultMealsForDay(dayNum, totalDays, currentMealPlan);
    return {
      dayNumber: dayNum,
      dayText: `Day ${dayNum}`,
      guidedTour: false,
      city: city || 'Jaipur',
      enRouteExperiences: [''],
      city2: '',
      experiences: ['', '', '', ''],
      descriptions: ['', '', '', ''],
      experienceCosts: [0, 0, 0, 0],
      experiencePrivateCosts: [0, 0, 0, 0],
      optionalExperiences: ['', ''],
      optionalDescriptions: ['', ''],
      optionalExperienceCosts: [0, 0],
      optionalExperiencePrivateCosts: [0, 0],
      breakfast: dMeals.breakfast,
      lunch: dMeals.lunch,
      dinner: dMeals.dinner
    };
  };

  // Table Day Rows State (Spreadsheet Column Grid)
  const [dayRows, setDayRows] = useState<TableDayRow[]>([
    createInitialDayRow(1, 'Jaipur', 5, 'Breakfast & Dinner'),
    createInitialDayRow(2, 'Jaipur', 5, 'Breakfast & Dinner'),
    createInitialDayRow(3, 'Jodhpur', 5, 'Breakfast & Dinner'),
    createInitialDayRow(4, 'Jaisalmer', 5, 'Breakfast & Dinner'),
    createInitialDayRow(5, 'Udaipur', 5, 'Breakfast & Dinner')
  ]);

  // Mode Switch State: 'sheet' (Spreadsheet Subform Mode) vs 'manual' (Manual Itinerary Creation Mode)
  const [creationMode, setCreationMode] = useState<'sheet' | 'manual'>('sheet');

  // Manual Itinerary Day-wise State (Point-by-point Highlights Mode)
  const [manualDays, setManualDays] = useState<Array<{
    dayNumber: number;
    title: string;
    fromCity: string;
    enRouteStops: string[];
    toCity: string;
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
    guidedTour: boolean;
    sightseeingPoints: string[];
  }>>([
    {
      dayNumber: 1,
      title: 'Arrival in Sri Lanka → Negombo',
      fromCity: 'Colombo',
      enRouteStops: [],
      toCity: 'Negombo',
      breakfast: false,
      lunch: false,
      dinner: true,
      guidedTour: true,
      sightseeingPoints: [
        'Arrive at Bandaranaike International Airport, where our representative meets and welcomes you.',
        'Transfer to Negombo, located approximately 20 mins drive from the airport.',
        'Check in to your hotel, freshen up and relax after your journey.',
        'Spend the rest of the day at leisure and enjoy your evening along the beach.',
        'Overnight stay: Negombo / Colombo.'
      ]
    },
    {
      dayNumber: 2,
      title: 'Negombo → Kandy | Elephants & Scenic Drive',
      fromCity: 'Negombo',
      enRouteStops: [],
      toCity: 'Kandy',
      breakfast: true,
      lunch: false,
      dinner: true,
      guidedTour: true,
      sightseeingPoints: [
        'Enjoy breakfast and check out from the hotel before commencing your journey towards Kandy.',
        'En route, visit the Pinnawala Elephant Orphanage and witness the feeding of orphaned elephants.',
        'Continue towards Kandy and visit the Gem Museum and Royal Botanical Gardens at Peradeniya.',
        'Explore the Temple of the Sacred Tooth Relic, one of Buddhism’s most sacred places of worship.',
        'In the evening, experience the vibrant Kandy Cultural Dance show.',
        'Check in to the hotel, enjoy dinner and relax for the evening in Kandy.'
      ]
    }
  ]);

  // Curated Wanderphilia Moments State (Pure Experiences Only)
  const [customMoments, setCustomMoments] = useState<string[]>([
    'Tandem Paragliding Flight from World-Renowned Takeoff Site',
    'Exploring Majestic High-Altitude Himalayan Landscapes & Sacred Shrines',
    'Scenic Forest Walk Along the Roaring River to Quiet Mountain Villages',
    'Experiencing Local Monasteries, Spiritual Culture & Vibrant Mountain Cafés'
  ]);

  const addCustomMoment = () => {
    setCustomMoments(prev => [...prev, '']);
  };

  const updateCustomMoment = (index: number, val: string) => {
    setCustomMoments(prev => {
      const updated = [...prev];
      updated[index] = val;
      return updated;
    });
  };

  const deleteCustomMoment = (index: number) => {
    setCustomMoments(prev => prev.filter((_, i) => i !== index));
  };

  // Manual Mode Actions & Handlers
  const addManualDay = () => {
    setManualDays(prev => {
      const nextNum = prev.length + 1;
      const last = prev[prev.length - 1];
      const newDay = {
        dayNumber: nextNum,
        title: `Day ${nextNum}: Exploration & Sightseeing`,
        fromCity: last?.toCity || '',
        enRouteStops: [],
        toCity: last?.toCity || '',
        breakfast: true,
        lunch: false,
        dinner: true,
        guidedTour: false,
        sightseeingPoints: [
          'Enjoy breakfast at hotel before proceeding for local sightseeing.',
          'Explore prime attractions, cultural highlights and picturesque spots.',
          'Return to the hotel for leisure and overnight stay.'
        ]
      };
      const updated = [...prev, newDay];
      setNoOfDays(updated.length);
      setNoOfNights(Math.max(1, updated.length - 1));
      return updated;
    });
  };

  const deleteManualDay = (index: number) => {
    setManualDays(prev => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter((_, i) => i !== index);
      const renumbered = filtered.map((d, i) => ({ ...d, dayNumber: i + 1 }));
      setNoOfDays(renumbered.length);
      setNoOfNights(Math.max(1, renumbered.length - 1));
      return renumbered;
    });
  };

  const moveManualDay = (index: number, direction: -1 | 1) => {
    setManualDays(prev => {
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[targetIdx];
      updated[targetIdx] = temp;
      return updated.map((d, i) => ({ ...d, dayNumber: i + 1 }));
    });
  };

  const updateManualDay = (index: number, field: string, value: any) => {
    setManualDays(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const toggleManualMeal = (dayIdx: number, mealType: 'breakfast' | 'lunch' | 'dinner') => {
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      day[mealType] = !day[mealType];
      updated[dayIdx] = day;
      return updated;
    });
  };

  const toggleManualGuide = (dayIdx: number) => {
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      day.guidedTour = !day.guidedTour;
      updated[dayIdx] = day;
      return updated;
    });
  };

  const addManualSightseeingPoint = (dayIdx: number) => {
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      day.sightseeingPoints = [...day.sightseeingPoints, ''];
      updated[dayIdx] = day;
      return updated;
    });
  };

  const updateManualSightseeingPoint = (dayIdx: number, pointIdx: number, val: string) => {
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      const points = [...day.sightseeingPoints];
      points[pointIdx] = val;
      day.sightseeingPoints = points;
      updated[dayIdx] = day;
      return updated;
    });
  };

  const deleteManualSightseeingPoint = (dayIdx: number, pointIdx: number) => {
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      day.sightseeingPoints = day.sightseeingPoints.filter((_, i) => i !== pointIdx);
      updated[dayIdx] = day;
      return updated;
    });
  };

  const addManualEnRouteStop = (dayIdx: number, stopVal: string) => {
    if (!stopVal.trim()) return;
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      day.enRouteStops = [...day.enRouteStops, stopVal.trim()];
      updated[dayIdx] = day;
      return updated;
    });
  };

  const removeManualEnRouteStop = (dayIdx: number, stopIdx: number) => {
    setManualDays(prev => {
      const updated = [...prev];
      const day = { ...updated[dayIdx] };
      day.enRouteStops = day.enRouteStops.filter((_, i) => i !== stopIdx);
      updated[dayIdx] = day;
      return updated;
    });
  };

  // Helper to generate a catchy narrative heading for a manual day
  const generateCatchyHeadingForDay = (day: any, idx: number, total: number): string => {
    const dayNum = day.dayNumber || idx + 1;
    const from = String(day.fromCity || '').trim();
    const to = String(day.toCity || '').trim();
    const isCityTransfer = from && to && from.toLowerCase() !== to.toLowerCase();

    // Extract notable landmarks or experiences from sightseeing points
    const pts = (Array.isArray(day.sightseeingPoints) ? day.sightseeingPoints : []).map((p: any) =>
      String(p).replace(/^\d+[\.\)]\s*/, '').replace(/^[-*•]\s*/, '').trim()
    );
    const notable: string[] = [];

    pts.forEach((p: string) => {
      const m = p.match(/(?:visit|explore|discover|trek to|walk across|reach|marvel at|witness|admire|experience)\s+([^,\.\|;]{4,35})/i) ||
        p.match(/([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}(?:\s+(?:Monastery|Temple|Bridge|Lake|Valley|Village|Fort|Palace|Pass|Market|River|Gompa|Sanctuary|Camp|Ridge))?)/);
      if (m && m[1]) {
        const candidate = m[1].replace(/^(the|a|an)\s+/i, '').trim();
        if (candidate.length > 3 && !notable.some(n => n.toLowerCase() === candidate.toLowerCase())) {
          notable.push(candidate);
        }
      }
    });

    const stops = (Array.isArray(day.enRouteStops) ? day.enRouteStops : []).map((s: any) => String(s).trim()).filter(Boolean);
    const highlights = [...notable, ...stops].slice(0, 2);

    let baseRoute = '';
    if (idx === 0) {
      baseRoute = isCityTransfer ? `Arrive in ${to}` : `Arrival & Welcome in ${to || destination || 'Himalayas'}`;
    } else if (idx === total - 1 && total > 1) {
      baseRoute = isCityTransfer ? `${from} → ${to} Departure` : `${to || 'Departure'} | Journey Concludes`;
    } else if (isCityTransfer) {
      baseRoute = `${from} → ${to}`;
    } else {
      baseRoute = `${to || 'Local Exploration'}`;
    }

    if (highlights.length > 0) {
      return `Day ${dayNum} — ${baseRoute} | ${highlights.join(' & ')}`;
    }
    return `Day ${dayNum} — ${baseRoute}`;
  };

  const handleRegenerateAllDayTitles = () => {
    setManualDays(prev => {
      const tot = prev.length;
      return prev.map((day, idx) => ({
        ...day,
        title: generateCatchyHeadingForDay(day, idx, tot)
      }));
    });
  };

  const handleRegenerateSingleDayTitle = (dIdx: number) => {
    setManualDays(prev => {
      const tot = prev.length;
      return prev.map((day, idx) => {
        if (idx !== dIdx) return day;
        return {
          ...day,
          title: generateCatchyHeadingForDay(day, idx, tot)
        };
      });
    });
  };

  // Pricing & Margins
  const [baseQuotation, setBaseQuotation] = useState<string>('');
  const [marginPercent, setMarginPercent] = useState<string>('');
  const [finalQuotation, setFinalQuotation] = useState<string>('');
  const [perAdultPrice, setPerAdultPrice] = useState<string>('');
  const [perKidPrice, setPerKidPrice] = useState<string>('');
  const [advanceAmount, setAdvanceAmount] = useState<string>('');
  const [balanceAmount, setBalanceAmount] = useState<string>('');
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [isQuoteManuallyEdited, setIsQuoteManuallyEdited] = useState<boolean>(false);

  // Inclusions & Exclusions State
  const [inclusions, setInclusions] = useState<string[]>(() =>
    buildDynamicDefaultInclusions({
      destination: 'Rajasthan',
      vehicleType: 'AC Innova Crysta',
      mealPlan: 'Breakfast & Dinner',
      noOfNights: 4,
      masterHotelCategory: 'Deluxe'
    })
  );
  const [exclusions, setExclusions] = useState<string[]>(() => buildDynamicDefaultExclusions());
  const [isCustomInclusionsEdited, setIsCustomInclusionsEdited] = useState<boolean>(false);
  const [newInclusionText, setNewInclusionText] = useState<string>('');
  const [newExclusionText, setNewExclusionText] = useState<string>('');

  // Load full details of an existing generated option into the sales form
  const loadOptionIntoForm = (optNum: number, overrideOptions?: Record<number, any>) => {
    const exist = (overrideOptions && overrideOptions[optNum]) || existingOptions[optNum];
    if (!exist) return;

    // 1. Costing, Profit Margin & Quotation
    setIsQuoteManuallyEdited(true);
    if (exist.baseQuotationAmount !== undefined && exist.baseQuotationAmount !== null) {
      setBaseQuotation(String(exist.baseQuotationAmount));
    }
    if (exist.marginPercentage !== undefined && exist.marginPercentage !== null) {
      setMarginPercent(String(exist.marginPercentage));
    }
    if (exist.finalQuotationAmount !== undefined && exist.finalQuotationAmount !== null) {
      setFinalQuotation(String(exist.finalQuotationAmount));
    } else if (exist.quote !== undefined && exist.quote !== null) {
      setFinalQuotation(String(exist.quote));
    }
    if (exist.perAdultPrice !== undefined && exist.perAdultPrice !== null) {
      setPerAdultPrice(String(exist.perAdultPrice));
    }
    if (exist.perKidPrice !== undefined && exist.perKidPrice !== null) {
      setPerKidPrice(String(exist.perKidPrice));
    }
    if (exist.advancePaid !== undefined && exist.advancePaid !== null) {
      setAdvanceAmount(String(exist.advancePaid));
    }
    if (exist.balanceDue !== undefined && exist.balanceDue !== null) {
      setBalanceAmount(String(exist.balanceDue));
    }

    // 2. Hotels
    if (Array.isArray(exist.hotels) && exist.hotels.length > 0) {
      setHotels(exist.hotels.map((h: any, idx: number) => ({
        index: h.index || idx + 1,
        hotelName: h.hotelName || '',
        city: h.city || '',
        nights: Number(h.nights) || 1,
        roomCategory: h.roomCategory || '',
        category: h.category || 'Deluxe',
        stayDates: h.stayDates || '',
        basePrice: Number(h.basePrice) || 0,
        extraBedPrice: Number(h.extraBedPrice) || 0,
        childWithoutBedPrice: Number(h.childWithoutBedPrice) || 0
      })));
      setIsHotelsManuallyCustomized(true);
      if (exist.hotels[0]?.category) {
        setMasterHotelCategory(exist.hotels[0].category);
      }
    }

    // 3. Vehicle & Meal Plan
    if (exist.vehicleType) {
      setVehicleType(exist.vehicleType);
    }
    if (exist.mealPlan) {
      setMealPlan(exist.mealPlan);
    }

    // 4. Day-by-Day Activities
    if (exist.isManualItinerary || exist.creationMode === 'manual') {
      setCreationMode('manual');
      if (Array.isArray(exist.manualDayPlans) && exist.manualDayPlans.length > 0) {
        const normalized = exist.manualDayPlans.map((md: any, idx: number) => ({
          dayNumber: md.dayNumber || idx + 1,
          title: md.title || `Day ${idx + 1}`,
          fromCity: md.fromCity || '',
          enRouteStops: Array.isArray(md.enRouteStops) ? md.enRouteStops : [],
          toCity: md.toCity || md.stayCity || md.city || '',
          breakfast: Boolean(md.breakfast),
          lunch: Boolean(md.lunch),
          dinner: Boolean(md.dinner),
          guidedTour: Boolean(md.guidedTour),
          sightseeingPoints: (Array.isArray(md.sightseeingPoints) && md.sightseeingPoints.length > 0)
            ? md.sightseeingPoints
            : (Array.isArray(md.points) ? md.points : [])
        }));
        setManualDays(normalized);
      }
      if (Array.isArray(exist.moments) && exist.moments.length > 0) {
        setCustomMoments(exist.moments);
      } else if (Array.isArray(exist.highlights) && exist.highlights.length > 0) {
        setCustomMoments(exist.highlights);
      }
    } else {
      setCreationMode('sheet');
      const sourceDays = (Array.isArray(exist.dayActivities) && exist.dayActivities.length > 0)
        ? exist.dayActivities
        : (Array.isArray(exist.dayPlans) && exist.dayPlans.length > 0 ? exist.dayPlans : []);

      if (Array.isArray(sourceDays) && sourceDays.length > 0) {
        const loadedRows: TableDayRow[] = sourceDays.map((d: any, dIdx: number) => {
          const exps: string[] = ['', '', '', ''];
          const descs: string[] = ['', '', '', ''];
          const expCosts: number[] = [0, 0, 0, 0];
          const expPrivCosts: number[] = [0, 0, 0, 0];

          if (Array.isArray(d.experiences)) {
            d.experiences.forEach((exp: any, i: number) => {
              if (i < 4) {
                exps[i] = typeof exp === 'string' ? exp : (exp.name || '');
                descs[i] = typeof exp === 'string' ? '' : (exp.description || '');
                expCosts[i] = typeof exp === 'string' ? 0 : (Number(exp.ppCost) || 0);
              }
            });
          } else if (Array.isArray(d.activities)) {
            d.activities.forEach((act: string, i: number) => {
              if (i < 4) {
                exps[i] = act || '';
              }
            });
          }

          const optExps: string[] = ['', ''];
          const optDescs: string[] = ['', ''];
          const optCosts: number[] = [0, 0];
          const optPrivCosts: number[] = [0, 0];
          if (Array.isArray(d.optionalExperiences)) {
            d.optionalExperiences.forEach((opt: any, i: number) => {
              if (i < 2) {
                optExps[i] = typeof opt === 'string' ? opt : (opt.name || '');
                optDescs[i] = typeof opt === 'string' ? '' : (opt.description || '');
                optCosts[i] = typeof opt === 'string' ? 0 : (Number(opt.ppCost) || 0);
              }
            });
          }

          let enRouteList: string[] = [''];
          if (Array.isArray(d.enRouteExperiences)) {
            enRouteList = d.enRouteExperiences.length > 0 ? d.enRouteExperiences : [''];
          } else if (typeof d.enRouteExperiences === 'string' && d.enRouteExperiences.trim()) {
            enRouteList = d.enRouteExperiences.split(',').map((s: string) => s.trim()).filter(Boolean);
            if (enRouteList.length === 0) enRouteList = [''];
          }

          const isLastDay = dIdx === sourceDays.length - 1;
          const bVal = d.breakfast !== undefined ? Boolean(d.breakfast) : (dIdx > 0);
          const lVal = d.lunch !== undefined ? Boolean(d.lunch) : false;
          const dVal = d.dinner !== undefined ? Boolean(d.dinner) : (!isLastDay);

          return {
            dayNumber: d.dayNumber || d.day || dIdx + 1,
            dayText: d.dayText || `Day ${d.dayNumber || d.day || dIdx + 1}`,
            guidedTour: Boolean(d.guidedTour),
            city: d.city || destination,
            enRouteExperiences: enRouteList,
            city2: d.city2 || (d.stayLocation ? d.stayLocation.split(',')[1]?.trim() : '') || '',
            experiences: exps,
            descriptions: descs,
            experienceCosts: expCosts,
            experiencePrivateCosts: expPrivCosts,
            optionalExperiences: optExps,
            optionalDescriptions: optDescs,
            optionalExperienceCosts: optCosts,
            optionalExperiencePrivateCosts: optPrivCosts,
            breakfast: bVal,
            lunch: lVal,
            dinner: dVal
          };
        });

        if (loadedRows.length > 0) {
          setDayRows(loadedRows);
        }
      }
    }

    // 5. Inclusions / Exclusions / Details
    if (Array.isArray(exist.inclusions) && exist.inclusions.length > 0) {
      setInclusions(exist.inclusions);
      setIsCustomInclusionsEdited(true);
    }
    if (Array.isArray(exist.exclusions) && exist.exclusions.length > 0) {
      setExclusions(exist.exclusions);
    }
    if (Array.isArray(exist.flightQuotations)) {
      setFlightQuotations(exist.flightQuotations);
    }
    if (exist.hotelCostDetails) {
      setHotelCostDetails(exist.hotelCostDetails);
    }
    if (exist.heroImage) {
      setHeroImage(exist.heroImage);
      setIsCustomImagesEdited(true);
    }
    if (Array.isArray(exist.galleryImages) && exist.galleryImages.length > 0) {
      setGalleryImages(exist.galleryImages);
      setIsCustomImagesEdited(true);
    }
  };

  // Auto-sync inclusions with current trip parameters if user hasn't manually customized them
  useEffect(() => {
    if (isCustomInclusionsEdited) return;
    const primaryRoom = hotels[0]?.roomCategory || masterHotelCategory || 'Deluxe';
    const dynamicDefaults = buildDynamicDefaultInclusions({
      destination,
      vehicleType,
      mealPlan,
      noOfNights,
      roomCategory: primaryRoom,
      masterHotelCategory,
      dayRows
    });
    setInclusions(dynamicDefaults);
  }, [destination, vehicleType, mealPlan, noOfNights, hotels, masterHotelCategory, dayRows, isCustomInclusionsEdited]);

  // Inclusions & Exclusions Action Handlers
  const handleAddInclusion = (textToAdd?: string) => {
    const text = (textToAdd !== undefined ? textToAdd : newInclusionText).trim();
    if (!text) return;
    setInclusions(prev => (prev.includes(text) ? prev : [...prev, text]));
    if (textToAdd === undefined) setNewInclusionText('');
    setIsCustomInclusionsEdited(true);
  };

  const handleUpdateInclusion = (index: number, newText: string) => {
    setInclusions(prev => {
      const copy = [...prev];
      copy[index] = newText;
      return copy;
    });
    setIsCustomInclusionsEdited(true);
  };

  const handleRemoveInclusion = (index: number) => {
    setInclusions(prev => prev.filter((_, i) => i !== index));
    setIsCustomInclusionsEdited(true);
  };

  const handleMoveInclusion = (index: number, direction: 'up' | 'down') => {
    setInclusions(prev => {
      if ((direction === 'up' && index === 0) || (direction === 'down' && index === prev.length - 1)) {
        return prev;
      }
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
    setIsCustomInclusionsEdited(true);
  };

  const handleAddExclusion = (textToAdd?: string) => {
    const text = (textToAdd !== undefined ? textToAdd : newExclusionText).trim();
    if (!text) return;
    setExclusions(prev => (prev.includes(text) ? prev : [...prev, text]));
    if (textToAdd === undefined) setNewExclusionText('');
    setIsCustomInclusionsEdited(true);
  };

  const handleUpdateExclusion = (index: number, newText: string) => {
    setExclusions(prev => {
      const copy = [...prev];
      copy[index] = newText;
      return copy;
    });
    setIsCustomInclusionsEdited(true);
  };

  const handleRemoveExclusion = (index: number) => {
    setExclusions(prev => prev.filter((_, i) => i !== index));
    setIsCustomInclusionsEdited(true);
  };

  const handleMoveExclusion = (index: number, direction: 'up' | 'down') => {
    setExclusions(prev => {
      if ((direction === 'up' && index === 0) || (direction === 'down' && index === prev.length - 1)) {
        return prev;
      }
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
    setIsCustomInclusionsEdited(true);
  };

  const handleRegenerateDefaults = () => {
    const primaryRoom = hotels[0]?.roomCategory || masterHotelCategory || 'Deluxe';
    const dynInc = buildDynamicDefaultInclusions({
      destination,
      vehicleType,
      mealPlan,
      noOfNights,
      roomCategory: primaryRoom,
      masterHotelCategory,
      dayRows
    });
    const dynExc = buildDynamicDefaultExclusions();
    setInclusions(dynInc);
    setExclusions(dynExc);
    setIsCustomInclusionsEdited(false);
  };

  const handleClearAllInclusions = () => {
    setInclusions([]);
    setIsCustomInclusionsEdited(true);
  };

  const handleClearAllExclusions = () => {
    setExclusions([]);
    setIsCustomInclusionsEdited(true);
  };

  const handleMealPlanChange = (newMeal: string) => {
    setMealPlan(newMeal);

    // Sync manualDays (Manual mode) to match newly selected meal plan
    setManualDays(prev => {
      const tot = prev.length;
      return prev.map(day => {
        const dMeals = getDefaultMealsForDay(day.dayNumber, tot, newMeal);
        return {
          ...day,
          breakfast: dMeals.breakfast,
          lunch: dMeals.lunch,
          dinner: dMeals.dinner
        };
      });
    });

    // Sync day-wise meal checkboxes (Sheet mode) to match newly selected meal plan
    setDayRows(prev => {
      const tot = prev.length;
      return prev.map(row => {
        const dMeals = getDefaultMealsForDay(row.dayNumber, tot, newMeal);
        return {
          ...row,
          breakfast: dMeals.breakfast,
          lunch: dMeals.lunch,
          dinner: dMeals.dinner
        };
      });
    });

    const hasLunch = /lunch|all\s*meals|apai/i.test(newMeal);
    const newMealLine = hasLunch
      ? `Meals ${newMeal} (Breakfast, Lunch & Dinner as per itinerary schedule).`
      : `Meals ${newMeal} (Breakfast except 1st Day, Dinner on last day).`;

    setInclusions(prev => {
      const idx = prev.findIndex(item => /^meals\b/i.test(item.trim()) || /breakfast/i.test(item));
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = newMealLine;
        return copy;
      }
      return [...prev, newMealLine];
    });

    setExclusions(prev => {
      return prev.map(exc => {
        if (/lunch/i.test(exc)) {
          return hasLunch
            ? `Any additional meals, snacks, or alcoholic drinks not mentioned in the Package Inclusions.`
            : `Any lunch or additional meals not mentioned in the Package Inclusions.`;
        }
        return exc;
      });
    });
  };

  // Toggle meal checkbox (breakfast, lunch, dinner) for a specific day
  const updateDayMeal = (dayIdx: number, mealType: 'breakfast' | 'lunch' | 'dinner', checked: boolean) => {
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx], [mealType]: checked };
      updated[dayIdx] = row;
      return updated;
    });
  };

  // Reset all days to default meal schedule according to current mealPlan
  const handleResetAllDayMealsToPlan = () => {
    setDayRows(prev => {
      const tot = prev.length;
      return prev.map(row => {
        const dMeals = getDefaultMealsForDay(row.dayNumber, tot, mealPlan);
        return {
          ...row,
          breakfast: dMeals.breakfast,
          lunch: dMeals.lunch,
          dinner: dMeals.dinner
        };
      });
    });
  };

  // Media & Gallery Configuration (Hero Cover & Page 2 6-Collage Grid)
  const [heroImage, setHeroImage] = useState<string>('/images/tadoba/tadoba_hero.jpg');
  const [galleryImages, setGalleryImages] = useState<string[]>([
    '/images/tadoba/tadoba_safari.jpg',
    '/images/tadoba/tadoba_lake.jpg',
    '/images/tadoba/tadoba_resort.jpg',
    '/images/tadoba/tadoba_deer.jpg',
    '/images/tadoba/tadoba_leopard.jpg',
    '/images/tadoba/tadoba_sunset.jpg'
  ]);
  const [isCustomImagesEdited, setIsCustomImagesEdited] = useState<boolean>(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);

  // Auto-sync images with destination if user hasn't manually customized them
  useEffect(() => {
    if (isCustomImagesEdited) return;
    const destImgs = getLuxuryImagesForDestination(destination);
    setHeroImage(destImgs.hero);
    setGalleryImages(destImgs.gallery.slice(0, 6));
  }, [destination, isCustomImagesEdited]);

  const handleUploadSlot = async (file: File, slot: 'hero' | number) => {
    if (!file) return;
    setUploadingSlot(String(slot));
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || 'Failed to upload image');
      if (slot === 'hero') {
        setHeroImage(data.url);
      } else {
        setGalleryImages(prev => {
          const next = [...prev];
          next[slot] = data.url;
          return next;
        });
      }
      setIsCustomImagesEdited(true);
    } catch (err: any) {
      alert(err.message || 'Error uploading image');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleBatchUploadImages = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setUploadingSlot('batch');
    try {
      const uploadedUrls: string[] = [];
      for (let i = 0; i < Math.min(files.length, 7); i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await res.json();
        if (res.ok && data.url) {
          uploadedUrls.push(data.url);
        }
      }
      if (uploadedUrls.length > 0) {
        setHeroImage(uploadedUrls[0]);
        if (uploadedUrls.length > 1) {
          setGalleryImages(prev => {
            const next = [...prev];
            for (let j = 1; j < uploadedUrls.length; j++) {
              next[j - 1] = uploadedUrls[j];
            }
            return next;
          });
        }
        setIsCustomImagesEdited(true);
      }
    } catch (err: any) {
      alert(err.message || 'Batch upload failed');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleResetImagesToDefault = () => {
    const destImgs = getLuxuryImagesForDestination(destination);
    setHeroImage(destImgs.hero);
    setGalleryImages(destImgs.gallery.slice(0, 6));
    setIsCustomImagesEdited(false);
  };

  // Generation State
  const [generating, setGenerating] = useState(false);
  const [genSuccess, setGenSuccess] = useState<any>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Helper to look up an experience across all loaded catalogs
  // Priority: 1. Exact match in preferred cities -> 2. Exact match across all cities -> 3. Substring match
  const findExperienceInCatalogs = useCallback((expName: string, preferredCity?: string, preferredCity2?: string) => {
    if (!expName || !expName.trim()) return null;
    const clean = expName.trim().toLowerCase();

    const checkExact = (c: any) => (c?.name || '').trim().toLowerCase() === clean;
    const checkSub = (c: any) => {
      const n = (c?.name || '').trim().toLowerCase();
      return n && (n.includes(clean) || clean.includes(n));
    };

    const getCityList = (cName?: string) => {
      if (!cName) return [];
      const key = cName.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      return sheetExpByCity[key] || [];
    };

    // 1. Exact match in preferred cities
    if (preferredCity) {
      const match = getCityList(preferredCity).find(checkExact);
      if (match) return match;
    }
    if (preferredCity2) {
      const match = getCityList(preferredCity2).find(checkExact);
      if (match) return match;
    }

    // 2. Exact match across all cities in sheetExpByCity
    for (const list of Object.values(sheetExpByCity)) {
      const match = (list || []).find(checkExact);
      if (match) return match;
    }

    // 3. Exact match in default experiences
    for (const list of Object.values(DEFAULT_EXPERIENCES_BY_CITY)) {
      const match = (list || []).find(checkExact);
      if (match) return match;
    }

    // 4. Fallback: Substring match in preferred cities (preferring priced items)
    const prefCandidates: any[] = [];
    if (preferredCity) prefCandidates.push(...getCityList(preferredCity).filter(checkSub));
    if (preferredCity2) prefCandidates.push(...getCityList(preferredCity2).filter(checkSub));
    if (prefCandidates.length > 0) {
      const withPrice = prefCandidates.find(c => (Number(c.privateCost ?? c.Private_Cost) || 0) > 0 || (Number(c.sicAdult ?? c.Cost_Per_Person) || 0) > 0);
      return withPrice || prefCandidates[0];
    }

    // 5. Fallback: Substring match anywhere in sheetExpByCity (preferring priced items)
    for (const list of Object.values(sheetExpByCity)) {
      const subs = (list || []).filter(checkSub);
      if (subs.length > 0) {
        const withPrice = subs.find(c => (Number(c.privateCost ?? c.Private_Cost) || 0) > 0 || (Number(c.sicAdult ?? c.Cost_Per_Person) || 0) > 0);
        return withPrice || subs[0];
      }
    }

    // 6. Fallback: Substring in default experiences
    for (const list of Object.values(DEFAULT_EXPERIENCES_BY_CITY)) {
      const match = (list || []).find(checkSub);
      if (match) return match;
    }

    return null;
  }, [sheetExpByCity]);

  // --- ACTIVITY PER PERSON COST CALCULATION (SIC vs Private divided by adults + kids > 3 yrs) ---
  const totalPerPersonActivityCost = useMemo(() => {
    let sum = 0;
    const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
    const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);

    dayRows.forEach(row => {
      // 1. Regular experiences
      (row.experiences || []).forEach((expName, idx) => {
        if (!expName || !expName.trim()) return;
        const catalogItem = findExperienceInCatalogs(expName, row.city, row.city2);
        const sicA = Number(catalogItem?.sicAdult ?? catalogItem?.Cost_Per_Person) || 0;
        const priv = Number(catalogItem?.privateCost ?? catalogItem?.Private_Cost) || Number(row.experiencePrivateCosts?.[idx]) || 0;
        if (sicA > 0) {
          sum += sicA;
        } else if (priv > 0) {
          sum += Math.round(priv / eligiblePax);
        } else {
          sum += Number(row.experienceCosts?.[idx]) || 0;
        }
      });

      // 2. En-route experiences
      (row.enRouteExperiences || []).forEach((spotName) => {
        if (!spotName || !spotName.trim()) return;
        const catalogItem = findExperienceInCatalogs(spotName, row.city, row.city2);
        const sicA = Number(catalogItem?.sicAdult ?? catalogItem?.Cost_Per_Person) || 0;
        const priv = Number(catalogItem?.privateCost ?? catalogItem?.Private_Cost) || 0;
        if (sicA > 0) {
          sum += sicA;
        } else if (priv > 0) {
          sum += Math.round(priv / eligiblePax);
        }
      });
    });
    return sum;
  }, [dayRows, adults, kidsDetails, sheetExpByCity, findExperienceInCatalogs]);

  // --- LIVE COMPREHENSIVE COST & QUOTATION ENGINE (EXACT ZOHO DELUGE FORMULA) ---
  const quotationCalculations = useMemo(() => {
    const adultPax = Math.max(1, Number(adults) || 1);
    const kidPax = Math.max(0, Number(kids) || 0);
    const totalDays = Math.max(1, Number(noOfDays) || dayRows.length || 1);

    // 1. Vehicle / Transport Setup
    const vStr = typeof vehicleType === 'string'
      ? vehicleType
      : (typeof vehicleType === 'object' && vehicleType !== null
        ? (vehicleType as any).name || (vehicleType as any).label || (vehicleType as any).value || ''
        : String(vehicleType || ''));
    const vLower = vStr.toLowerCase().trim();

    let vehicleDailyRate = 4500; // Default Innova Crysta
    if (zohoVehicles && zohoVehicles.length > 0) {
      const vFound = zohoVehicles.find(v => (v.name || '').toLowerCase().trim() === vLower);
      if (vFound && vFound.cost) {
        vehicleDailyRate = Number(vFound.cost) || vehicleDailyRate;
      }
    } else {
      if (vLower.includes('sedan') || vLower.includes('dzire')) vehicleDailyRate = 2800;
      else if (vLower.includes('ertiga')) vehicleDailyRate = 3500;
      else if (vLower.includes('innova')) vehicleDailyRate = 4500;
      else if (vLower.includes('12 seater') || vLower.includes('tempo 12')) vehicleDailyRate = 6500;
      else if (vLower.includes('17 seater') || vLower.includes('tempo 17')) vehicleDailyRate = 7500;
      else if (vLower.includes('urbania')) vehicleDailyRate = 9500;
      else if (vLower.includes('fortuner')) vehicleDailyRate = 9000;
    }

    // 2. Hotel Accommodations Setup
    const mappedHotels = hotels.map(h => {
      const isSelected = Boolean(h.hotelName && h.hotelName.trim() && h.hotelName.toLowerCase() !== 'hotel');
      if (!isSelected) {
        return {
          hotelName: '',
          city: h.city,
          nights: Number(h.nights) || 1,
          category: h.category || masterHotelCategory || '',
          roomCategory: '',
          roomRate: 0,
          extraBedRate: 0,
          childNoBedRate: 0
        };
      }

      const cat = h.category || masterHotelCategory || '';
      const cClean = (h.city || destination || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      const sheetHotels = sheetHotelsByCity[cClean] || [];
      const foundHotel = sheetHotels.find((sh: any) => (sh.hotelName || '').toLowerCase().trim() === (h.hotelName || '').toLowerCase().trim());

      const rates = getHotelRates(foundHotel, cat, h.roomCategory);
      let roomRate = h.basePrice !== undefined ? h.basePrice : rates.baseRate;
      let extraBedRate = h.extraBedPrice !== undefined ? h.extraBedPrice : rates.extraBedRate;
      let childNoBedRate = h.childWithoutBedPrice !== undefined ? h.childWithoutBedPrice : rates.childWithoutBedRate;

      if (foundHotel && Array.isArray(foundHotel.rooms) && foundHotel.rooms.length > 0) {
        const foundRoom = foundHotel.rooms.find((r: any) => (r.roomCategory || '').toLowerCase().trim() === (h.roomCategory || '').toLowerCase().trim());
        if (foundRoom) {
          // STRICTLY from Base Price column
          roomRate = Number(foundRoom.basePrice || foundRoom.Base_Price || foundRoom.Base_Price_INR) || 0;
          extraBedRate = Number(foundRoom.extraBedPrice || foundRoom.Extra_Bed || foundRoom.Extra_Bed_INR) || 0;
          childNoBedRate = Number(foundRoom.childWithoutBed) || 0;
        }
      }

      return {
        hotelName: h.hotelName,
        city: h.city,
        nights: Number(h.nights) || 1,
        category: cat,
        roomCategory: h.roomCategory,
        roomRate: roomRate || 0,
        extraBedRate: extraBedRate || 0,
        childNoBedRate: childNoBedRate || 0
      };
    });

    // 3. Day Rows & Activities Setup (SIC vs Private, Guided Tour ₹2000)
    const mappedDayRows = dayRows.map(row => {
      const activities: Array<{ name?: string; costPerPerson?: number; costPerChild?: number; privateCost?: number }> = [];

      // Regular Experiences
      (row.experiences || []).forEach((expName, eIdx) => {
        if (!expName || !expName.trim()) return;
        const catalogItem = findExperienceInCatalogs(expName, row.city, row.city2);
        const sicAdult = Number(catalogItem?.sicAdult ?? catalogItem?.Cost_Per_Person) || 0;
        const sicChild = Number(catalogItem?.sicChild ?? catalogItem?.Cost_per_child) || 0;
        const privateCost = Number(catalogItem?.privateCost ?? catalogItem?.Private_Cost) || Number(row.experiencePrivateCosts?.[eIdx]) || 0;
        const manualCost = Number(row.experienceCosts?.[eIdx]) || 0;

        activities.push({
          name: expName.trim(),
          costPerPerson: sicAdult > 0 ? sicAdult : (privateCost === 0 && manualCost > 0 ? manualCost : 0),
          costPerChild: sicChild,
          privateCost: privateCost
        });
      });

      // En-route Experiences
      (row.enRouteExperiences || []).forEach((spotName) => {
        if (!spotName || !spotName.trim()) return;
        const catalogItem = findExperienceInCatalogs(spotName, row.city, row.city2);
        const sicAdult = Number(catalogItem?.sicAdult ?? catalogItem?.Cost_Per_Person) || 0;
        const sicChild = Number(catalogItem?.sicChild ?? catalogItem?.Cost_per_child) || 0;
        const privateCost = Number(catalogItem?.privateCost ?? catalogItem?.Private_Cost) || 0;

        activities.push({
          name: spotName.trim(),
          costPerPerson: sicAdult,
          costPerChild: sicChild,
          privateCost: privateCost
        });
      });

      return {
        dayNumber: row.dayNumber,
        guidedTour: !!row.guidedTour,
        activities
      };
    });

    // 4. Run exact Deluge Offline Pricing Automation Engine
    const delugePricing = calculateLeadPricingOffline({
      adults: adultPax,
      kids: kidPax,
      noOfDays: totalDays,
      sharingType,
      globalTargetCat: masterHotelCategory,
      kidsDetails: kidsDetails.map(k => ({ age: Number(k.age) || 6, bedPreference: k.bedPreference })),
      hotels: mappedHotels,
      vehicle: {
        name: vStr,
        dailyCost: vehicleDailyRate
      },
      dayRows: mappedDayRows
    });

    // 5. Margin & Taxes
    const calculatedBase = delugePricing.finalQuotation;
    const marginPct = marginPercent !== '' && !isNaN(Number(marginPercent)) ? Number(marginPercent) : 0;
    const marginAmount = marginPct > 0 ? Math.round(calculatedBase * (marginPct / 100)) : 0;
    const subtotalWithMargin = calculatedBase + marginAmount;
    const gstAmount = marginPct > 0 ? Math.round(subtotalWithMargin * 0.05) : 0; // 5% GST
    const calculatedFinalQuote = Math.round(subtotalWithMargin + gstAmount);

    // Scale Per Adult and Per Child proportionally if margin or taxes exist
    const quoteRatio = calculatedBase > 0 ? calculatedFinalQuote / calculatedBase : 1;
    const calculatedPerAdult = Math.round(delugePricing.perAdultCost * quoteRatio);
    const calculatedPerKid = kidPax > 0 ? Math.round(delugePricing.perChildCost * quoteRatio) : 0;

    return {
      adultPax,
      kidPax,
      rooms: delugePricing.roomsCount,
      baseRooms: delugePricing.baseRooms,
      extraRoomsAdded: delugePricing.extraRoomsAdded,
      extraBedCount: delugePricing.extraBedCount,
      billableExtraBeds: delugePricing.billableExtraBeds,
      childWithoutBedCount: delugePricing.childWithoutBedCount,
      transportKidsCount: delugePricing.transportKidsCount,
      kidsAbove5Count: delugePricing.kidsAbove5Count,
      totalTransportPax: delugePricing.totalTransportPax,
      totalDays,
      totalActivitiesCost: delugePricing.totalActivitiesCost,
      totalAdultActivitiesCost: delugePricing.totalAdultActivitiesCost,
      totalChildActivitiesCost: delugePricing.totalChildActivitiesCost,
      totalGuideCost: delugePricing.totalGuideCost,
      perHeadGuideShare: delugePricing.perHeadGuideShare,
      totalVehicleCost: delugePricing.totalVehicleCost,
      perHeadTransportCost: delugePricing.perHeadTransportCost,
      totalHotelsCost: delugePricing.totalHotelsCost,
      currentHotelExtraBedCostTotal: delugePricing.currentHotelExtraBedCostTotal,
      currentHotelChildNoBedCostTotal: delugePricing.currentHotelChildNoBedCostTotal,
      childHotelShare: delugePricing.childHotelShare,
      calculatedBase,
      marginPct,
      marginAmount,
      gstAmount,
      calculatedFinalQuote,
      calculatedPerAdult,
      calculatedPerKid,
      delugePerAdultCost: delugePricing.perAdultCost,
      delugePerChildCost: delugePricing.perChildCost,
      vehicleDailyRate,
      hotelBreakdowns: delugePricing.hotelBreakdowns || [],
      delugePricing
    };
  }, [
    adults,
    kids,
    kidsDetails,
    roomsCount,
    noOfDays,
    dayRows,
    hotels,
    vehicleType,
    masterHotelCategory,
    sharingType,
    marginPercent,
    sheetHotelsByCity,
    sheetExpByCity,
    zohoVehicles,
    totalPerPersonActivityCost,
  ]);

  // Total Activity Cost for the whole booking (Auto-calculated from all day activities & en-route spots)
  const totalActivityCost = useMemo(() => {
    return Number(quotationCalculations.totalActivitiesCost || 0);
  }, [quotationCalculations.totalActivitiesCost]);

  // Auto-calculate rooms as per adults and kids whenever they change
  useEffect(() => {
    if (!isRoomsManuallySet) {
      const rec = calculateRecommendedRooms(adults, kids, sharingType, kidsDetails);
      setRoomsCount(rec);
    }
  }, [adults, kids, sharingType, kidsDetails, isRoomsManuallySet]);

  // Live Auto-Sync Final Quotation, Per Adult Cost & Per Child Cost
  useEffect(() => {
    if (!isQuoteManuallyEdited && quotationCalculations.calculatedFinalQuote > 0) {
      setBaseQuotation(String(quotationCalculations.calculatedBase));
      setFinalQuotation(String(quotationCalculations.calculatedFinalQuote));
      setPerAdultPrice(String(quotationCalculations.calculatedPerAdult));
      if (kids > 0) {
        setPerKidPrice(String(quotationCalculations.calculatedPerKid));
      } else {
        setPerKidPrice('');
      }
      const adv = Number(advanceAmount) || 0;
      setBalanceAmount(String(Math.max(0, quotationCalculations.calculatedFinalQuote - adv)));
    }
  }, [quotationCalculations, isQuoteManuallyEdited, kids]);

  // Destination Options (Comprehensive Domestic & International Catalog)
  const destinationOptions = useMemo(() => {
    const curatedDestinations: Array<{ label: string; value: string; badge: string }> = [
      // --- Domestic India Destinations ---
      { label: 'Spiti Valley', value: 'Spiti Valley', badge: 'India' },
      { label: 'Leh Ladakh', value: 'Leh Ladakh', badge: 'India' },
      { label: 'Kashmir', value: 'Kashmir', badge: 'India' },
      { label: 'Himachal Pradesh', value: 'Himachal Pradesh', badge: 'India' },
      { label: 'Uttarakhand', value: 'Uttarakhand', badge: 'India' },
      { label: 'Rajasthan', value: 'Rajasthan', badge: 'India' },
      { label: 'Kerala', value: 'Kerala', badge: 'India' },
      { label: 'Goa', value: 'Goa', badge: 'India' },
      { label: 'Andaman & Nicobar Islands', value: 'Andaman', badge: 'India' },
      { label: 'Meghalaya', value: 'Meghalaya', badge: 'India' },
      { label: 'Sikkim & Darjeeling', value: 'Sikkim', badge: 'India' },
      { label: 'Golden Triangle (Delhi, Agra, Jaipur)', value: 'Golden Triangle', badge: 'India' },
      { label: 'Karnataka & South India', value: 'Karnataka', badge: 'India' },
      { label: 'Tamil Nadu & Pondicherry', value: 'Tamil Nadu', badge: 'India' },
      { label: 'Madhya Pradesh', value: 'Madhya Pradesh', badge: 'India' },
      { label: 'Maharashtra', value: 'Maharashtra', badge: 'India' },
      { label: 'Tadoba (Tiger Safari)', value: 'Tadoba', badge: 'India' },
      { label: 'Tadoba National Park', value: 'Tadoba National Park', badge: 'India' },
      { label: 'Gujarat', value: 'Gujarat', badge: 'India' },
      { label: 'Arunachal Pradesh', value: 'Arunachal Pradesh', badge: 'India' },
      { label: 'Assam', value: 'Assam', badge: 'India' },

      // --- International Destinations ---
      { label: 'Bali (Indonesia)', value: 'Bali', badge: 'International' },
      { label: 'Dubai & Abu Dhabi (UAE)', value: 'Dubai', badge: 'International' },
      { label: 'Thailand (Bangkok, Phuket, Krabi)', value: 'Thailand', badge: 'International' },
      { label: 'Vietnam (Hanoi, Da Nang, Saigon)', value: 'Vietnam', badge: 'International' },
      { label: 'Singapore', value: 'Singapore', badge: 'International' },
      { label: 'Malaysia (Kuala Lumpur, Langkawi)', value: 'Malaysia', badge: 'International' },
      { label: 'Maldives', value: 'Maldives', badge: 'International' },
      { label: 'Switzerland', value: 'Switzerland', badge: 'International' },
      { label: 'Europe (Multi-Country Schengen)', value: 'Europe', badge: 'International' },
      { label: 'Sri Lanka', value: 'Sri Lanka', badge: 'International' },
      { label: 'Nepal', value: 'Nepal', badge: 'International' },
      { label: 'Bhutan', value: 'Bhutan', badge: 'International' },
      { label: 'Mauritius', value: 'Mauritius', badge: 'International' },
      { label: 'Turkey (Istanbul, Cappadocia)', value: 'Turkey', badge: 'International' },
      { label: 'Georgia (Tbilisi, Kazbegi)', value: 'Georgia', badge: 'International' },
      { label: 'Azerbaijan (Baku)', value: 'Azerbaijan', badge: 'International' },
      { label: 'Kazakhstan (Almaty)', value: 'Kazakhstan', badge: 'International' },
      { label: 'Uzbekistan (Tashkent, Samarkand)', value: 'Uzbekistan', badge: 'International' },
      { label: 'Japan (Tokyo, Kyoto, Osaka)', value: 'Japan', badge: 'International' },
      { label: 'Egypt (Cairo, Luxor, Aswan)', value: 'Egypt', badge: 'International' },
      { label: 'Kenya & Tanzania (Safari)', value: 'Kenya', badge: 'International' }
    ];

    // Merge with any destinations from Zoho CRM
    const existingKeys = new Set(curatedDestinations.map(d => d.value.toLowerCase().replace(/[^a-z0-9]/g, '')));
    sheetDestinations.forEach(sd => {
      const k = sd.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (k && !existingKeys.has(k)) {
        curatedDestinations.push({
          label: sd,
          value: sd,
          badge: 'Zoho CRM'
        });
        existingKeys.add(k);
      }
    });

    return curatedDestinations;
  }, [sheetDestinations]);

  // Available Cities for Selected Destination
  const availableCitiesForDestination = useMemo(() => {
    const destClean = (destination || '').trim().toLowerCase();
    const destAlpha = destClean.replace(/[^a-z0-9]/g, '');
    // 1. Direct or fuzzy lookup in DEFAULT_CITIES_BY_DESTINATION
    let defaultMatches: string[] = [];
    if (DEFAULT_CITIES_BY_DESTINATION[destAlpha]) {
      defaultMatches = DEFAULT_CITIES_BY_DESTINATION[destAlpha];
    } else {
      // Substring check across keys
      for (const [key, cities] of Object.entries(DEFAULT_CITIES_BY_DESTINATION)) {
        if (destAlpha.includes(key) || key.includes(destAlpha)) {
          defaultMatches = cities;
          break;
        }
      }
      // Token-level check (e.g., "Spiti Valley Road Trip" -> matches "spiti")
      if (defaultMatches.length === 0) {
        const tokens = destClean.split(/[\s,/-]+/).filter(t => t.length >= 3);
        for (const token of tokens) {
          const tAlpha = token.replace(/[^a-z0-9]/g, '');
          for (const [key, cities] of Object.entries(DEFAULT_CITIES_BY_DESTINATION)) {
            if (key === tAlpha || key.includes(tAlpha) || tAlpha.includes(key)) {
              defaultMatches = cities;
              break;
            }
          }
          if (defaultMatches.length > 0) break;
        }
      }
    }

    // STRICT: When we have an authoritative, verified list of cities for this destination,
    // ALWAYS return this clean list directly! Never let wrongly mapped Zoho cities (e.g., Da Nang in Rajasthan) pollute it!
    if (defaultMatches.length > 0) {
      return defaultMatches;
    }

    // Fallback only if the destination is custom and not in our curated dictionary
    const sheetMatches: string[] = [];
    Object.keys(sheetCitiesByDest).forEach(dKey => {
      const k = dKey.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (k && (k === destAlpha || k.includes(destAlpha) || destAlpha.includes(k))) {
        sheetMatches.push(...sheetCitiesByDest[dKey]);
      }
    });

    if (sheetMatches.length > 0) {
      return Array.from(new Set(sheetMatches));
    }

    return DEFAULT_CITIES_BY_DESTINATION['rajasthan'] || [];
  }, [destination, sheetCitiesByDest]);

  // Filter Zoho Fixed Itineraries strictly according to the selected destination
  const [showAllZohoFixedItineraries, setShowAllZohoFixedItineraries] = useState(false);

  const filteredZohoFixedItineraries = useMemo(() => {
    if (showAllZohoFixedItineraries || !destination || !destination.trim()) {
      return zohoFixedItineraries;
    }

    const destClean = destination.trim().toLowerCase();
    const destAlpha = destClean.replace(/[^a-z0-9]/g, '');
    const knownCities = (availableCitiesForDestination || [])
      .map(c => c.toLowerCase().trim().replace(/[^a-z0-9]/g, ''))
      .filter(c => c.length >= 3);

    const filtered = zohoFixedItineraries.filter(item => {
      const itemDest = String(item.destination || '').trim().toLowerCase();
      const itemDestAlpha = itemDest.replace(/[^a-z0-9]/g, '');
      const itemName = String(item.name || '').trim().toLowerCase();
      const itemNameAlpha = itemName.replace(/[^a-z0-9]/g, '');
      const itemCatAlpha = String(item.category || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');

      // 1. Direct match with item destination
      if (itemDestAlpha && (itemDestAlpha === destAlpha || itemDestAlpha.includes(destAlpha) || destAlpha.includes(itemDestAlpha))) {
        return true;
      }

      // 2. Direct match with item category
      if (itemCatAlpha && (itemCatAlpha === destAlpha || itemCatAlpha.includes(destAlpha) || destAlpha.includes(itemCatAlpha))) {
        return true;
      }

      // 3. Itinerary name contains destination
      if (itemNameAlpha.includes(destAlpha) || itemName.includes(destClean)) {
        return true;
      }

      // 4. Itinerary name contains any known city belonging to this destination
      // e.g. Jawai, Jodhpur, Jaisalmer, Jaipur, Udaipur all belong to Rajasthan!
      const hasCityMatch = knownCities.some(city => itemNameAlpha.includes(city));
      if (hasCityMatch) {
        return true;
      }

      // 5. Item destination matches any known city belonging to this destination
      // e.g. item.destination is 'Tadoba' and destination is 'Maharashtra'
      const hasDestCityMatch = knownCities.some(city => itemDestAlpha === city || itemDestAlpha.includes(city) || city.includes(itemDestAlpha));
      if (hasDestCityMatch) {
        return true;
      }

      // 6. Special cross-match for Tadoba and Maharashtra
      const isTadobaDest = destAlpha.includes('tadoba');
      const isTadobaItem = itemDestAlpha.includes('tadoba') || itemNameAlpha.includes('tadoba');
      if (isTadobaDest && (isTadobaItem || itemDestAlpha.includes('maharashtra'))) {
        return true;
      }
      if (destAlpha.includes('maharashtra') && isTadobaItem) {
        return true;
      }

      return false;
    });

    return filtered;
  }, [destination, zohoFixedItineraries, availableCitiesForDestination, showAllZohoFixedItineraries]);

  // Auto-reset selected fixed itinerary if destination changed and current selection is no longer in filtered list
  useEffect(() => {
    if (selectedFixedItineraryId && !showAllZohoFixedItineraries) {
      const exists = filteredZohoFixedItineraries.some(item => item.id === selectedFixedItineraryId);
      if (!exists) {
        setSelectedFixedItineraryId('');
      }
    }
  }, [destination, filteredZohoFixedItineraries, showAllZohoFixedItineraries, selectedFixedItineraryId]);

  // Helper to recompute stayDates for hotels list
  const computeHotelStayDates = (startStr: string, hotelList: HotelItem[]): HotelItem[] => {
    if (!startStr || !/^\d{4}-\d{2}-\d{2}$/.test(startStr) || !Array.isArray(hotelList)) return hotelList;
    let currentStart = startStr;
    return hotelList.map(h => {
      const n = Math.max(1, Number(h.nights) || 1);
      const currentEnd = addDaysToDateStr(currentStart, n);
      const stayDates = formatStayDateRange(currentStart, currentEnd, n);
      currentStart = currentEnd;
      return {
        ...h,
        stayDates
      };
    });
  };

  // Helper to derive Hotel Stays & Nights from Day Rows based on City 2 (night stay city takes precedence)
  const deriveHotelsFromDayRows = (
    rows: TableDayRow[] | any[],
    nightsCount?: number,
    currentCategory?: string,
    existingHotels?: HotelItem[]
  ): HotelItem[] => {
    if (!rows || rows.length === 0) return [];

    const effectiveNights = Number(nightsCount) > 0
      ? Number(nightsCount)
      : Math.max(1, rows.length > 1 ? rows.length - 1 : 1);

    // Overnight stays happen on days 1 to effectiveNights (0 to effectiveNights - 1)
    const nightDays = rows.slice(0, effectiveNights);

    const stays: { city: string; nights: number }[] = [];

    nightDays.forEach((r: any) => {
      // Prioritize City 2 as night stay city, fallback to City, fallback to destination
      const rawCity = (r.city2 || r.city || destination || '').trim();
      const stayCity = rawCity || availableCitiesForDestination[0] || 'Jaipur';

      if (stays.length > 0 && stays[stays.length - 1].city.toLowerCase() === stayCity.toLowerCase()) {
        // Consecutive night in same city
        stays[stays.length - 1].nights += 1;
      } else {
        // New city hotel stay
        stays.push({ city: stayCity, nights: 1 });
      }
    });

    const cat = currentCategory || masterHotelCategory || 'Deluxe';
    const pool = existingHotels || hotels;

    const derived = stays.slice(0, 6).map((stay, idx) => {
      const existing = pool.find(
        h => (h.city || '').toLowerCase().trim() === stay.city.toLowerCase().trim()
      );
      const cClean = stay.city.toLowerCase().replace(/[^a-z0-9]/g, '');
      const cityHotels = sheetHotelsByCity[cClean] || [];
      const hotelCat = existing?.category || cat;
      let hotelName = existing?.hotelName || '';
      let rates = { baseRate: 0, extraBedRate: 0, childWithoutBedRate: 0, roomCategory: '' };
      let actualRoomCategory = '';
      if (hotelName) {
        const matchingHotel = findSheetHotel(hotelName, stay.city);
        if (matchingHotel && matchesHotelCategory(matchingHotel.category, hotelCat)) {
          const exactRoomExists = Array.isArray(matchingHotel.rooms) && matchingHotel.rooms.some(
            (r: any) => String(r.roomCategory || '').toLowerCase().trim() === String(existing?.roomCategory || '').toLowerCase().trim()
          );
          rates = getHotelRates(matchingHotel, hotelCat, exactRoomExists ? existing?.roomCategory : undefined);
          actualRoomCategory = exactRoomExists ? (existing?.roomCategory || '') : (rates.roomCategory || matchingHotel.rooms?.[0]?.roomCategory || '');
        } else {
          hotelName = '';
        }
      }

      return {
        index: idx + 1,
        hotelName,
        city: stay.city,
        nights: stay.nights,
        roomCategory: actualRoomCategory,
        category: hotelCat,
        stayDates: existing?.stayDates || '',
        basePrice: rates.baseRate,
        extraBedPrice: rates.extraBedRate,
        childWithoutBedPrice: rates.childWithoutBedRate
      };
    });

    return startDate ? computeHotelStayDates(startDate, derived) : derived;
  };

  // Track sequence of night stay cities (City 2 takes precedence over City 1)
  const nightCitiesKey = useMemo(() => {
    const effNights = Number(noOfNights) > 0 ? Number(noOfNights) : Math.max(1, dayRows.length > 1 ? dayRows.length - 1 : 1);
    return dayRows
      .slice(0, effNights)
      .map(r => (r.city2 || r.city || '').trim().toLowerCase())
      .join('->');
  }, [dayRows, noOfNights]);

  // Auto-sync Hotel Cities & Nights as per City 2 whenever itinerary cities change
  useEffect(() => {
    if (!isHotelsManuallyCustomized && dayRows.length > 0 && nightCitiesKey) {
      setHotels(prev => {
        const derived = deriveHotelsFromDayRows(dayRows, noOfNights, masterHotelCategory, prev);
        return derived.length > 0 ? derived : prev;
      });
    }
  }, [nightCitiesKey, isHotelsManuallyCustomized, masterHotelCategory]);

  // Sync loaded Zoho hotel subform room rates & lowest room category into active hotels
  useEffect(() => {
    if (Object.keys(sheetHotelsByCity).length > 0 && hotels.length > 0) {
      setHotels(prev => {
        let changed = false;
        const updated = prev.map(h => {
          if (!h.hotelName) return h;
          const foundHotel = findSheetHotel(h.hotelName, h.city);
          if (!foundHotel) return h;

          const effectiveCat = h.category || masterHotelCategory || 'Deluxe';

          // Strictly verify if h.roomCategory is an actual room belonging to this hotel
          const exactRoomExists = Array.isArray(foundHotel.rooms) && foundHotel.rooms.some(
            (r: any) => String(r.roomCategory || '').toLowerCase().trim() === String(h.roomCategory || '').toLowerCase().trim()
          );

          const rates = getHotelRates(foundHotel, effectiveCat, exactRoomExists ? h.roomCategory : undefined);
          const actualRoom = exactRoomExists ? h.roomCategory : (rates.roomCategory || foundHotel.rooms?.[0]?.roomCategory || '');

          const needsUpdate =
            h.roomCategory !== actualRoom ||
            (rates.baseRate > 0 && h.basePrice !== rates.baseRate) ||
            h.extraBedPrice !== rates.extraBedRate;

          if (needsUpdate) {
            changed = true;
            return {
              ...h,
              roomCategory: actualRoom,
              basePrice: rates.baseRate,
              extraBedPrice: rates.extraBedRate,
              childWithoutBedPrice: rates.childWithoutBedRate
            };
          }
          return h;
        });
        return changed ? updated : prev;
      });
    }
  }, [sheetHotelsByCity, masterHotelCategory]);

  // Available Vehicle options from Zoho CRM Vehicles module or fallback
  const vehicleOptions = useMemo(() => {
    if (zohoVehicles && zohoVehicles.length > 0) {
      return zohoVehicles.map(v => ({
        label: v.name,
        value: v.name,
        badge: v.cost ? `₹${Number(v.cost).toLocaleString('en-IN')}/day • Up to ${v.maxCapacity} Pax` : `Up to ${v.maxCapacity} Pax`
      }));
    }
    return [
      'AC Sedan / Dzire',
      'AC Innova Crysta',
      'Tempo Traveller 12 Seater',
      'Tempo Traveller 17 Seater',
      'Luxury Urbania',
      'AC Ertiga',
      'Toyota Fortuner'
    ];
  }, [zohoVehicles]);

  const getExperiencesLookupForDay = (city1?: string, city2?: string) => {
    const map = new Map<string, { label: string; value: string; badge?: string; meta?: any }>();
    const citiesToInclude = Array.from(new Set([city1, city2].filter(Boolean) as string[]));

    // If no city provided, fallback to destination
    if (citiesToInclude.length === 0 && destination) {
      citiesToInclude.push(destination);
    }

    const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
    const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);

    citiesToInclude.forEach(cName => {
      const cClean = cName.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      const sheetExps = sheetExpByCity[cClean] || [];
      const defaultExps = DEFAULT_EXPERIENCES_BY_CITY[cClean] || [];

      sheetExps.forEach(e => {
        const key = e.name.toLowerCase().trim();
        if (!map.has(key)) {
          const sicA = Number(e.sicAdult ?? e.Cost_Per_Person) || 0;
          const sicC = Number(e.sicChild ?? e.Cost_per_child) || 0;
          const priv = Number(e.privateCost ?? e.Private_Cost) || 0;

          let priceBadge = '';
          let perHeadCost = 0;
          if (sicA > 0 || sicC > 0) {
            priceBadge = `₹${sicA.toLocaleString('en-IN')}/pax (SIC)`;
            perHeadCost = sicA;
          } else if (priv > 0) {
            const privateShare = Math.round(priv / eligiblePax);
            priceBadge = `₹${priv.toLocaleString('en-IN')} Private`;
            perHeadCost = privateShare;
          }

          const cityBadge = citiesToInclude.length > 1 ? cName : undefined;
          const locationBadge = e.locationType === 'En-route' ? 'En-route' : undefined;
          const badges = [cityBadge, locationBadge, priceBadge || e.category || 'Sightseeing'].filter(Boolean).join(' • ');

          map.set(key, {
            label: e.name,
            value: e.name,
            badge: badges || undefined,
            meta: {
              ...e,
              city: cName,
              category: e.category,
              sicAdult: sicA,
              sicChild: sicC,
              privateCost: priv,
              ppCost: perHeadCost,
              perHeadCost,
              timing: e.timing,
              distance: e.distance,
              guidedTour: e.guidedTour,
              description: e.description || e.templateDescription || ''
            }
          });
        }
      });

      defaultExps.forEach(e => {
        const key = e.name.toLowerCase().trim();
        if (!map.has(key)) {
          const cityBadge = citiesToInclude.length > 1 ? cName : undefined;
          const badges = [cityBadge, e.guidedTour ? 'Guided' : undefined].filter(Boolean).join(' • ');
          map.set(key, {
            label: e.name,
            value: e.name,
            badge: badges || undefined,
            meta: { city: cName, guidedTour: e.guidedTour, ppCost: 0, description: '' }
          });
        }
      });
    });

    return Array.from(map.values());
  };

  // Get En-route Spot Lookup for City and/or City 2 (includes transit spots + both cities' experiences + Zoho En-route items)
  const getEnRouteLookupForDay = (city1?: string, city2?: string) => {
    const map = new Map<string, { label: string; value: string; badge?: string; meta?: any }>();

    // 1. Common transit highway spots
    const defaultTransitSpots = [
      'Ajmer Sharif Dargah',
      'Pushkar Brahma Temple',
      'Ranakpur Jain Temples',
      'Kumbhalgarh Fort',
      'Fatehpur Sikri',
      'Abhaneri Chand Baori',
      'Chittorgarh Fort',
      'Bhimlat Mahadev Waterfalls',
      'Kuldhara Haunted Village',
      'Munabao Border',
      'Tanot Mata Temple',
      'Osian Sand Dunes & Temple',
      'Samode Palace',
      'Patrika Gate',
      'Kishangarh Dumping Yard'
    ];

    defaultTransitSpots.forEach(spot => {
      map.set(spot.toLowerCase().trim(), {
        label: spot,
        value: spot,
        badge: 'En-route Stop',
        meta: { description: `En-route visit to ${spot}.`, ppCost: 0 }
      });
    });

    // 2. Add experiences from City 1 & City 2
    const dayExps = getExperiencesLookupForDay(city1, city2);
    dayExps.forEach(exp => {
      const key = exp.value.toLowerCase().trim();
      if (!map.has(key)) {
        map.set(key, exp);
      }
    });

    // 3. Add any experiences from master catalog specifically flagged as 'En-route'
    Object.values(sheetExpByCity).forEach(list => {
      (list || []).forEach(e => {
        if (e.locationType === 'En-route') {
          const key = e.name.toLowerCase().trim();
          if (!map.has(key)) {
            const priceText = e.ppCost ? `₹${Number(e.ppCost).toLocaleString('en-IN')}/pax` : undefined;
            const badges = [e.city ? `${e.city}` : undefined, 'En-route', priceText].filter(Boolean).join(' • ');
            map.set(key, {
              label: e.name,
              value: e.name,
              badge: badges,
              meta: {
                city: e.city,
                guidedTour: e.guidedTour,
                ppCost: e.ppCost || 0,
                description: e.description || e.templateDescription || ''
              }
            });
          }
        }
      });
    });

    return Array.from(map.values());
  };

  // Backward compatibility alias for single city callers
  const getExperiencesLookupForCity = (cityName: string) => getExperiencesLookupForDay(cityName);

  // Helper to match STRICTLY by Hotel Category (Standard, Deluxe, Super Deluxe, Premium, Super Premium, Luxury, Super Luxury)
  const matchesHotelCategory = (hotelCat: string, targetCat: string) => {
    if (!targetCat || targetCat === 'All') return true;
    const c = (hotelCat || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    const t = targetCat.trim().toLowerCase().replace(/[^a-z0-9]/g, '');

    if (!c) return false;

    if (t === 'standard') return c === 'standard' || (c.includes('standard') && !c.includes('deluxe') && !c.includes('premium') && !c.includes('luxury'));
    if (t === 'superdeluxe') return c === 'superdeluxe' || (c.includes('super') && c.includes('deluxe'));
    if (t === 'deluxe') return c === 'deluxe' || (c.includes('deluxe') && !c.includes('super'));
    if (t === 'superpremium') return c === 'superpremium' || (c.includes('super') && c.includes('premium'));
    if (t === 'premium') return c === 'premium' || (c.includes('premium') && !c.includes('super'));
    if (t === 'superluxury') return c === 'superluxury' || (c.includes('super') && c.includes('luxury'));
    if (t === 'luxury') return c === 'luxury' || (c.includes('luxury') && !c.includes('super'));
    if (t === 'suite') return c === 'suite' || c.includes('suite');

    return c === t;
  };

  // Global Hotel Lookup helper: searches specific city and falls back across all cities in sheetHotelsByCity
  const findSheetHotel = (hotelName: string, cityName?: string) => {
    if (!hotelName || !hotelName.trim()) return null;
    const target = hotelName.trim().toLowerCase();

    // 1. Direct city check
    if (cityName) {
      const cClean = cityName.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      const list = sheetHotelsByCity[cClean] || [];
      const direct = list.find((sh: any) => (sh.hotelName || '').trim().toLowerCase() === target);
      if (direct) return direct;

      // Handle common city variations (e.g. jaisalmerdessert vs jaisalmer, tadoba vs tadobanationalpark)
      if (cClean.includes('jaisalmer')) {
        const jList = sheetHotelsByCity['jaisalmer'] || sheetHotelsByCity['jaisalmerdessert'] || [];
        const jMatch = jList.find((sh: any) => (sh.hotelName || '').trim().toLowerCase() === target);
        if (jMatch) return jMatch;
      }
    }

    // 2. Global search across all loaded cities
    for (const list of Object.values(sheetHotelsByCity)) {
      if (Array.isArray(list)) {
        const match = list.find((sh: any) => (sh.hotelName || '').trim().toLowerCase() === target);
        if (match) return match;
      }
    }
    return null;
  };

  // Get Hotels Lookup for a City filtered STRICTLY by Hotel Category with Base/ExtraBed prices
  const getHotelsLookupForCity = (cityName: string, categoryFilter?: string) => {
    const effectiveCat = categoryFilter || masterHotelCategory || 'Deluxe';
    if (!cityName || !cityName.trim()) {
      return [
        {
          label: 'Select city first',
          value: '',
          badge: 'Required',
          disabled: true
        }
      ];
    }

    const cClean = cityName.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    let sheetHotels = sheetHotelsByCity[cClean] || [];
    if (sheetHotels.length === 0 && cClean.includes('jaisalmer')) {
      sheetHotels = sheetHotelsByCity['jaisalmer'] || sheetHotelsByCity['jaisalmerdessert'] || [];
    }

    const filtered = effectiveCat === 'All'
      ? sheetHotels
      : sheetHotels.filter(h => matchesHotelCategory(h.category, effectiveCat));

    if (filtered.length === 0) {
      return [
        {
          label: `No hotel in this hotel category (${effectiveCat})`,
          value: '',
          badge: '0 available',
          disabled: true
        }
      ];
    }

    return filtered.map(h => {
      const { baseRate, extraBedRate } = getHotelRates(h, h.category || effectiveCat);
      return {
        label: `${h.hotelName} (₹${baseRate.toLocaleString('en-IN')} / ₹${extraBedRate.toLocaleString('en-IN')})`,
        value: h.hotelName,
        badge: `₹${baseRate.toLocaleString('en-IN')} / ₹${extraBedRate.toLocaleString('en-IN')}`,
        meta: {
          ...h,
          baseRate,
          extraBedRate
        }
      };
    });
  };

  // Get Room Categories for a Selected Hotel strictly from its Zoho subform
  const getRoomCategoriesForHotel = (hotelName: string, cityName: string) => {
    if (!hotelName || !hotelName.trim()) {
      return [
        {
          label: 'Select hotel first',
          value: '',
          badge: 'Required',
          disabled: true
        }
      ];
    }
    const found = findSheetHotel(hotelName, cityName);

    if (found && Array.isArray(found.rooms) && found.rooms.length > 0) {
      return found.rooms.map((r: any) => {
        // STRICTLY from Base Price column
        const bPrice = Number(r.basePrice || r.Base_Price || r.Base_Price_INR || r.Price_Per_Night || r.Rate || r.Price) || 0;
        const ebPrice = Number(r.extraBedPrice || r.Extra_Bed || r.Extra_Bed_INR || r.Extra_Bed_Price) || 0;
        const badge = bPrice > 0 ? `₹${bPrice.toLocaleString('en-IN')} / ₹${ebPrice.toLocaleString('en-IN')}` : undefined;
        return {
          label: badge ? `${r.roomCategory} (${badge})` : r.roomCategory,
          value: r.roomCategory,
          badge,
          meta: {
            ...r,
            basePrice: bPrice,
            extraBedPrice: ebPrice
          }
        };
      });
    }

    return [
      {
        label: 'No room categories found for this hotel',
        value: '',
        badge: '0 available',
        disabled: true
      }
    ];
  };

  // Check if any itinerary options already exist in MongoDB for this Inquiry ID / Lead
  const checkExistingItineraryOptions = async (targetInquiryId: string, targetLeadId?: string) => {
    if (!targetInquiryId && !targetLeadId) return;
    setCheckingOptions(true);
    setOptionLockAlert(null);
    try {
      const params = new URLSearchParams();
      if (targetInquiryId) params.set('inquiryId', targetInquiryId);
      if (targetLeadId) params.set('leadId', targetLeadId);

      const res = await fetch(`/api/itinerary/check-options?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setIsLeadHandedOver(Boolean(data.isHandedOver));
        setLeadHandoverDetails(data.handedOverDetails || null);
        if (data.existingOptions) {
          setExistingOptions(data.existingOptions);

          if (data.isHandedOver && data.handedOverDetails?.optionNumber) {
            // Auto-load and unlock the booked option so sales executive can immediately inspect its costing, hotels, vehicle, and activities!
            const bookedOpt = Number(data.handedOverDetails.optionNumber);
            setSelectedOption(bookedOpt);
            setUnlockedOptions(prev => ({ ...prev, [bookedOpt]: true }));
            loadOptionIntoForm(bookedOpt, data.existingOptions);
          } else {
            setUnlockedOptions({});
            const existingNums = Object.keys(data.existingOptions).map(Number);
            if (existingNums.length > 0) {
              // If currently selected option is already generated, auto-switch to next available
              setSelectedOption(prev => {
                if (existingNums.includes(prev)) {
                  const nextAvailable = [1, 2, 3, 4, 5, 6, 7, 8].find(n => !existingNums.includes(n));
                  return nextAvailable || prev;
                }
                return prev;
              });
            }
          }
        } else {
          setExistingOptions({});
        }
      } else {
        setExistingOptions({});
        setIsLeadHandedOver(false);
        setLeadHandoverDetails(null);
      }
    } catch (checkErr) {
      console.warn('[Check Existing Options]:', checkErr);
    } finally {
      setCheckingOptions(false);
    }
  };

  // Sync from Zoho Lead
  // Load full details of an already generated itinerary document directly into the form
  const loadExistingItineraryDocIntoForm = (doc: any) => {
    const itId = doc.id || doc.slug || '';
    setLoadedItineraryId(itId);

    // 1. Inquiry ID & Lead ID
    const resolvedInq = doc.inquiryId || doc.rawZohoData?.Inquiry_ID || doc.rawZohoData?.inquiryId || itId;
    setInquiryId(resolvedInq);
    if (doc.zohoLeadId || doc.rawZohoData?.id) {
      setZohoLeadId(String(doc.zohoLeadId || doc.rawZohoData?.id));
    }

    // 2. Client & Lead Info
    const raw = doc.rawZohoData || {};
    const lead = doc.leadDetails || {};
    const fName = lead.firstName || raw.First_Name || '';
    const lName = lead.lastName || raw.Last_Name || '';
    const cName = lead.name || raw.Full_Name || raw.leadName || doc.title || [fName, lName].filter(Boolean).join(' ') || 'Valued Guest';
    setFirstName(fName);
    setLastName(lName);
    setFullName(cName);

    setEmail(lead.email || raw.Email || '');
    setMobile(lead.mobile || lead.phone || raw.Mobile || raw.Phone || '');
    setDepartureCity(doc.departureCity || lead.departureCity || raw.Departure_City || '');

    const dest = doc.destination || raw.Destination || raw.Destinations || raw.Destination_Location || '';
    if (dest) setDestination(dest);

    if (doc.destinationType || raw.Destination_Type) {
      setDestinationType(doc.destinationType || raw.Destination_Type);
    }
    if (doc.travelStyle || raw.Travel_Style) {
      setTravelStyle(doc.travelStyle || raw.Travel_Style);
    }

    // 3. Travel Dates & Duration
    const sDate = doc.startDate || lead.startDate || raw.Preferred_Start_date || raw.Start_Date || raw.Travel_Start_Date;
    if (sDate) setStartDate(toDateInputValue(sDate));

    const eDate = doc.endDate || lead.endDate || raw.Travel_End_Date || raw.End_Date;
    if (eDate) setEndDate(toDateInputValue(eDate));

    if (doc.noOfDays || raw.No_of_Days) {
      setNoOfDays(Number(doc.noOfDays || raw.No_of_Days));
    }
    if (doc.noOfNights || raw.No_of_Nights) {
      setNoOfNights(Number(doc.noOfNights || raw.No_of_Nights));
    }

    // 4. Pax Breakdown & Kids Details
    const aCount = doc.adults ?? lead.adults ?? raw.Adults ?? 2;
    const kCount = doc.kids ?? lead.kids ?? raw.Kids ?? 0;
    setAdults(Number(aCount));
    setKids(Number(kCount));

    const kDetails = Array.isArray(doc.kidsDetails) && doc.kidsDetails.length > 0
      ? doc.kidsDetails
      : (Array.isArray(raw.kidsDetails) && raw.kidsDetails.length > 0
        ? raw.kidsDetails
        : (Array.isArray(raw.childrenDetails) ? raw.childrenDetails : []));
    if (kDetails.length > 0) {
      setKidsDetails(kDetails.map((k: any, i: number) => ({
        childIndex: i + 1,
        age: Number(k.age) || 5,
        bedType: k.bedType || 'extra_bed',
        notes: k.notes || ''
      })));
    }

    // 5. Vehicle & Meal Plan
    if (doc.vehicleType || raw.Vehicle_Type) {
      setVehicleType(doc.vehicleType || raw.Vehicle_Type);
    }
    if (doc.mealPlan || doc.stay?.mealPlan || raw.Meal_Plan) {
      setMealPlan(doc.mealPlan || doc.stay?.mealPlan || raw.Meal_Plan);
    }

    // 6. Manual vs Sheet Mode detection
    const isManual = Boolean(
      doc.creationMode === 'manual' ||
      doc.isManualItinerary ||
      raw.isManualItinerary ||
      (Array.isArray(doc.manualDayPlans) && doc.manualDayPlans.length > 0) ||
      (Array.isArray(raw.manualDayPlans) && raw.manualDayPlans.length > 0)
    );

    if (isManual) {
      setCreationMode('manual');
      const incomingManual = (Array.isArray(doc.manualDayPlans) && doc.manualDayPlans.length > 0)
        ? doc.manualDayPlans
        : (Array.isArray(raw.manualDayPlans) ? raw.manualDayPlans : (Array.isArray(doc.dayPlans) ? doc.dayPlans : []));

      if (incomingManual.length > 0) {
        const normalized = incomingManual.map((md: any, idx: number) => ({
          dayNumber: md.dayNumber || idx + 1,
          title: md.title || `Day ${idx + 1}`,
          fromCity: md.fromCity || '',
          enRouteStops: Array.isArray(md.enRouteStops) ? md.enRouteStops : [],
          toCity: md.toCity || md.stayCity || md.city || '',
          breakfast: Boolean(md.breakfast),
          lunch: Boolean(md.lunch),
          dinner: Boolean(md.dinner),
          guidedTour: md.guidedTour !== undefined ? Boolean(md.guidedTour) : true,
          sightseeingPoints: (Array.isArray(md.sightseeingPoints) && md.sightseeingPoints.length > 0)
            ? md.sightseeingPoints
            : (Array.isArray(md.points) ? md.points : (Array.isArray(md.timeline) ? md.timeline : []))
        }));
        setManualDays(normalized);
      }

      if (Array.isArray(doc.moments) && doc.moments.length > 0) {
        setCustomMoments(doc.moments);
      } else if (Array.isArray(raw.moments) && raw.moments.length > 0) {
        setCustomMoments(raw.moments);
      } else if (Array.isArray(doc.highlights) && doc.highlights.length > 0) {
        setCustomMoments(doc.highlights);
      }
    }

    // 7. Hotels
    const incomingHotels = (Array.isArray(doc.hotels) && doc.hotels.length > 0)
      ? doc.hotels
      : (Array.isArray(raw.hotels) ? raw.hotels : []);
    if (incomingHotels.length > 0) {
      setHotels(incomingHotels.map((h: any, idx: number) => ({
        index: h.index || idx + 1,
        hotelName: h.hotelName || '',
        city: h.city || '',
        nights: Number(h.nights) || 1,
        roomCategory: h.roomCategory || '',
        category: h.category || 'Deluxe',
        stayDates: h.stayDates || '',
        basePrice: Number(h.basePrice) || 0,
        extraBedPrice: Number(h.extraBedPrice) || 0,
        childWithoutBedPrice: Number(h.childWithoutBedPrice) || 0
      })));
      setIsHotelsManuallyCustomized(true);
      if (incomingHotels[0]?.category) {
        setMasterHotelCategory(incomingHotels[0].category);
      }
    }

    // 8. Inclusions & Exclusions
    if (Array.isArray(doc.inclusions) && doc.inclusions.length > 0) {
      setInclusions(doc.inclusions);
      setIsCustomInclusionsEdited(true);
    }
    if (Array.isArray(doc.exclusions) && doc.exclusions.length > 0) {
      setExclusions(doc.exclusions);
    }

    // 9. Pricing & Quotation
    setIsQuoteManuallyEdited(true);
    if (doc.baseQuotationAmount !== undefined && doc.baseQuotationAmount !== null) {
      setBaseQuotation(String(doc.baseQuotationAmount));
    }
    if (doc.marginPercentage !== undefined && doc.marginPercentage !== null) {
      setMarginPercent(String(doc.marginPercentage));
    }
    if (doc.finalQuotationAmount !== undefined && doc.finalQuotationAmount !== null) {
      setFinalQuotation(String(doc.finalQuotationAmount));
    }
    if (doc.perAdultPrice !== undefined && doc.perAdultPrice !== null) {
      setPerAdultPrice(String(doc.perAdultPrice));
    }
    if (doc.perKidPrice !== undefined && doc.perKidPrice !== null) {
      setPerKidPrice(String(doc.perKidPrice));
    }
    if (doc.advanceAmountPaid !== undefined && doc.advanceAmountPaid !== null) {
      setAdvanceAmount(String(doc.advanceAmountPaid));
    }
    if (doc.balancePendingAmount !== undefined && doc.balancePendingAmount !== null) {
      setBalanceAmount(String(doc.balancePendingAmount));
    }

    // Option Number
    if (doc.optionNumber) {
      setSelectedOption(Number(doc.optionNumber));
    }

    // Check existing options in MongoDB for this Inquiry ID
    if (resolvedInq) {
      checkExistingItineraryOptions(resolvedInq, doc.zohoLeadId || raw.id);
    }

    setZohoSyncMsg(`✅ Loaded Itinerary "${itId}" (Inquiry: ${resolvedInq}). You can make changes and click "Update Itinerary" to save.`);
  };

  // Sync from Zoho Lead OR Existing Manual Itinerary ID
  const handleFetchFromZoho = async (overrideQuery?: string | unknown) => {
    const rawInput = (typeof overrideQuery === 'string' ? overrideQuery : zohoInquiryInput).trim();
    if (!rawInput) return;
    if (typeof overrideQuery === 'string') setZohoInquiryInput(rawInput);
    if (!rawInput) return;
    setFetchingZoho(true);
    setZohoSyncMsg(null);
    setOptionLockAlert(null);

    try {
      // 1. First check if this query matches an existing generated manual or sheet itinerary in MongoDB / local
      try {
        const itRes = await fetch(`/api/itinerary/fetch-existing?query=${encodeURIComponent(rawInput)}`);
        const itData = await itRes.json();
        if (itRes.ok && itData.success && itData.found && itData.itinerary) {
          loadExistingItineraryDocIntoForm(itData.itinerary);
          return;
        }
      } catch (itErr) {
        console.warn('[Fetch existing itinerary precheck failed]:', itErr);
      }

      // 2. Otherwise proceed to Zoho CRM lead lookup
      const res = await fetch(`/api/zoho/fetch-lead?query=${encodeURIComponent(rawInput)}`);
      const data = await res.json();
      if (!res.ok || !data.success || !data.lead) throw new Error(data.error || 'Lead not found in Zoho.');
      const l = data.lead;
      const raw = l.rawLeadData || {};
      setLoadedItineraryId(null);

      // 1. Inquiry ID & Zoho Lead ID
      const resolvedInquiryId = l.inquiryId || raw.Inquiry_ID || zohoInquiryInput.trim();
      setInquiryId(resolvedInquiryId);
      const resolvedZohoLeadId = l.zohoLeadId || l.leadId || l.id || raw.id || '';
      if (resolvedZohoLeadId) {
        setZohoLeadId(String(resolvedZohoLeadId));
      }
      setIsCustomInclusionsEdited(false);

      // Check existing options in MongoDB for this Inquiry ID right away
      checkExistingItineraryOptions(resolvedInquiryId, l.zohoLeadId || l.id);
      handleRefreshZohoFixedItineraries();

      // 2. Client Name
      const fName = l.firstName || raw.First_Name || '';
      const lName = l.lastName || raw.Last_Name || '';
      const cName = l.leadName || raw.Full_Name || [fName, lName].filter(Boolean).join(' ') || 'Valued Guest';
      setFirstName(fName);
      setLastName(lName);
      setFullName(cName);

      // 3. Email & Mobile
      const cEmail = l.email || raw.Email || '';
      const cMobile = l.mobile || raw.Mobile || raw.Phone || '';
      setEmail(cEmail);
      setMobile(cMobile);

      // 4. Departure City & Destination
      const depCity = raw.Departure_City || l.city || raw.City || '';
      setDepartureCity(depCity);

      const dest = raw.Destinations || raw.Destination || raw.Destination_Location || raw.Destination_State;
      if (dest) {
        setDestination(dest);
      } else if (l.destinations && String(l.destinations).toLowerCase() !== String(l.city || '').toLowerCase()) {
        setDestination(String(l.destinations));
      }

      if (l.destinationType || raw.Destination_Type) {
        setDestinationType(l.destinationType || raw.Destination_Type);
      }

      // 5. Travel Dates
      const startD = toDateInputValue(l.travelStartDate || raw.Preferred_Start_date || raw.Start_Date);
      if (startD) setStartDate(startD);

      const endD = toDateInputValue(l.travelEndDate || raw.Travel_End_Date || raw.End_Date);
      if (endD) setEndDate(endD);

      // 6. Days & Nights Count & Travel End Date
      let daysCount = Number(l.noOfDays || raw.No_of_Days);
      let nightsCount = Number(l.noOfNights || raw.No_of_Nights);

      if (startD) {
        if (daysCount > 0 || nightsCount > 0) {
          const effNts = nightsCount || (daysCount > 1 ? daysCount - 1 : 1);
          const effDays = daysCount || (effNts + 1);
          daysCount = effDays;
          nightsCount = effNts;
          const computedEnd = addDaysToDateStr(startD, effNts);
          setEndDate(computedEnd);
        } else if (endD) {
          const dateDiff = calcDaysBetween(startD, endD);
          if (dateDiff) {
            daysCount = dateDiff.days;
            nightsCount = dateDiff.nights;
            setEndDate(endD);
          }
        }
      } else if (endD) {
        setEndDate(endD);
      }

      if (daysCount > 0) {
        handleDaysCountChange(daysCount, false);
        const effectiveNights = nightsCount || (daysCount > 1 ? daysCount - 1 : 1);
        setNoOfNights(effectiveNights);
      }

      // 7. Adults & Kids
      const adultCount = Number(l.adults ?? raw.Adults ?? raw.Number_Of_Guest ?? raw.Number_Of_Guests);
      if (!isNaN(adultCount) && adultCount > 0) {
        setAdults(adultCount);
      }

      const kidCount = Number(l.kids ?? raw.Kids ?? raw.Children ?? raw.Number_Of_Kids);
      if (!isNaN(kidCount) && kidCount >= 0) {
        setKids(kidCount);
      }

      // Extract child details if stored in Zoho CRM
      const fetchedKidsDetails: ChildDetail[] = [];
      const effectiveKids = kidCount > 0 ? kidCount : 0;
      for (let c = 1; c <= Math.max(effectiveKids, 10); c++) {
        const rawAge = raw[`Child_${c}_Age`];
        const rawBed = raw[`Child_${c}_Bed_Preference`] || raw[`Child_${c}_Bed_Preferences`];
        if ((rawAge !== undefined && rawAge !== null && rawAge !== '') || rawBed) {
          let bedPref: 'With Bed' | 'Without Bed' | 'Crib' = 'Without Bed';
          const bedStr = String(rawBed || '').toLowerCase();
          if (bedStr.includes('with') || bedStr.includes('extra')) {
            bedPref = 'With Bed';
          } else if (bedStr.includes('crib') || bedStr.includes('cot')) {
            bedPref = 'Crib';
          } else {
            bedPref = 'Without Bed';
          }
          fetchedKidsDetails.push({
            childNumber: c,
            age: rawAge !== undefined && rawAge !== null ? String(rawAge) : '',
            bedPreference: bedPref
          });
        }
      }
      if (fetchedKidsDetails.length > 0) {
        setKidsDetails(fetchedKidsDetails);
        if (kidCount === 0) setKids(fetchedKidsDetails.length);
      } else if (effectiveKids > 0) {
        setKidsDetails(Array.from({ length: effectiveKids }, (_, i) => ({
          childNumber: i + 1,
          age: '',
          bedPreference: 'Without Bed'
        })));
      } else {
        setKidsDetails([]);
      }

      // Helper to safely extract string from Zoho lookup object or string
      const toSafeStr = (val: any, fallback = ''): string => {
        if (val === null || val === undefined) return fallback;
        if (typeof val === 'object') return val.name || val.label || val.value || fallback;
        return String(val);
      };

      // 8. Rooms & Sharing & Style
      if (raw.Rooms_Count) {
        const rc = Number(raw.Rooms_Count);
        if (!isNaN(rc) && rc > 0) setRoomsCount(rc);
      }
      const rawSharing = toSafeStr(raw.Sharing_Type || l.sharingType);
      if (rawSharing) {
        setSharingType(rawSharing);
      }
      const rawStyle = toSafeStr(raw.Travel_Style || l.travelStyle);
      if (rawStyle) {
        setTravelStyle(rawStyle);
      }

      // 9. Vehicle & Meal Plan
      const rawVeh = toSafeStr(raw.Vehicle_Type || raw.Vehicle || (l.vehicleType && l.vehicleType !== 'AC Vehicle' ? l.vehicleType : ''));
      if (rawVeh) {
        setVehicleType(rawVeh);
      }
      const rawMeal = toSafeStr(raw.Meal_Plan || l.mealPlan);
      if (rawMeal) {
        setMealPlan(rawMeal);
      }

      // 10. Hotel Category (Package Category)
      const hotelCat = toSafeStr(raw.Hotel_Category || raw.Hotel_1_Category || (l.preferredRoomCategory && l.preferredRoomCategory !== 'Standard' ? l.preferredRoomCategory : ''));
      if (hotelCat) {
        handleMasterHotelCategoryChange(hotelCat);
      }

      // 11. Costing & Quotation
      const finalQuote = raw.Final_Quotation_Amount ?? l.finalQuotationAmount;
      if (finalQuote !== undefined && finalQuote !== null && Number(finalQuote) > 0) {
        setFinalQuotation(String(finalQuote));
      } else if (l.calculatedPricing?.finalQuotation) {
        setFinalQuotation(String(l.calculatedPricing.finalQuotation));
      }
      const adultPrice = raw.Per_Adult_Cost ?? l.perAdultPrice;
      if (adultPrice !== undefined && adultPrice !== null && Number(adultPrice) > 0) {
        setPerAdultPrice(String(adultPrice));
      } else if (l.calculatedPricing?.perAdultCost) {
        setPerAdultPrice(String(l.calculatedPricing.perAdultCost));
      }
      const kidPrice = raw.Per_Child_Cost ?? l.perKidPrice;
      if (kidPrice !== undefined && kidPrice !== null && Number(kidPrice) > 0) {
        setPerKidPrice(String(kidPrice));
      } else if (l.calculatedPricing?.perChildCost && effectiveKids > 0) {
        setPerKidPrice(String(l.calculatedPricing.perChildCost));
      }
      if (l.calculatedPricing?.finalQuotation) {
        setBaseQuotation(String(l.calculatedPricing.finalQuotation));
      }
      if (raw.Advance_Amount_Paid !== undefined && raw.Advance_Amount_Paid !== null && Number(raw.Advance_Amount_Paid) > 0) {
        setAdvanceAmount(String(raw.Advance_Amount_Paid));
      }
      if (raw.Balance_Pending_Amount !== undefined && raw.Balance_Pending_Amount !== null && Number(raw.Balance_Pending_Amount) > 0) {
        setBalanceAmount(String(raw.Balance_Pending_Amount));
      }

      // 12. Special Requirements
      if (raw.Specific_Requirements || raw.Description) {
        setSpecialRequirements(raw.Specific_Requirements || raw.Description || '');
      }

      // 12.1 Inclusions & Exclusions from Zoho Lead
      if (raw.Inclusions || raw.Package_Inclusions || l.inclusions) {
        const rawInc = raw.Inclusions || raw.Package_Inclusions || l.inclusions;
        const parsedList = Array.isArray(rawInc)
          ? rawInc.map((s: any) => String(s).trim()).filter(Boolean)
          : String(rawInc).split(/\r?\n|•|-|\*/).map(s => s.trim()).filter(s => s.length > 2);
        if (parsedList.length > 0) {
          setInclusions(parsedList);
          setIsCustomInclusionsEdited(true);
        }
      }
      if (raw.Exclusions || raw.Package_Exclusions || l.exclusions) {
        const rawExc = raw.Exclusions || raw.Package_Exclusions || l.exclusions;
        const parsedList = Array.isArray(rawExc)
          ? rawExc.map((s: any) => String(s).trim()).filter(Boolean)
          : String(rawExc).split(/\r?\n|•|-|\*/).map(s => s.trim()).filter(s => s.length > 2);
        if (parsedList.length > 0) {
          setExclusions(parsedList);
          setIsCustomInclusionsEdited(true);
        }
      }

      // 13. Hotels if populated in Zoho Lead
      if (Array.isArray(l.hotels) && l.hotels.length > 0) {
        const mappedHotels = l.hotels.map((h: any, idx: number) => {
          const rawName = (h.hotelName || '').trim();
          const isGeneric = !rawName || rawName.toLowerCase() === 'hotel' || rawName.toLowerCase().endsWith(' hotel');
          const finalName = isGeneric ? '' : rawName;
          const effCat = h.category || hotelCat || masterHotelCategory || 'Deluxe';

          // Immediately look up hotel and rates from Zoho Master data
          const foundHotel = finalName ? findSheetHotel(finalName, h.city) : null;

          // Check if h.roomCategory actually exists in this hotel's rooms
          const exactRoomExists = Boolean(foundHotel && Array.isArray(foundHotel.rooms) && foundHotel.rooms.some(
            (r: any) => String(r.roomCategory || '').toLowerCase().trim() === String(h.roomCategory || '').toLowerCase().trim()
          ));

          const rates = foundHotel ? getHotelRates(foundHotel, effCat, exactRoomExists ? h.roomCategory : undefined) : { baseRate: 0, extraBedRate: 0, childWithoutBedRate: 0, roomCategory: '' };
          const actualRoomCategory = exactRoomExists ? h.roomCategory : (rates.roomCategory || foundHotel?.rooms?.[0]?.roomCategory || foundHotel?.roomCategory || '');

          return {
            index: idx + 1,
            hotelName: finalName,
            city: h.city || (foundHotel?.city || ''),
            nights: Number(h.nights) || 1,
            roomCategory: actualRoomCategory,
            category: effCat,
            stayDates: h.stayDates || '',
            basePrice: rates.baseRate,
            extraBedPrice: rates.extraBedRate,
            childWithoutBedPrice: rates.childWithoutBedRate
          };
        });
        const withStayDates = startD ? computeHotelStayDates(startD, mappedHotels) : mappedHotels;
        setHotels(withStayDates);
      }

      // 14. Day Activities (Subform: Activities_and_Experiences_1)
      if (Array.isArray(l.dayActivities) && l.dayActivities.length > 0) {
        const mappedRows: TableDayRow[] = l.dayActivities.map((act: any, idx: number) => {
          const exps: string[] = ['', '', '', ''];
          const descs: string[] = ['', '', '', ''];
          const costs: number[] = [0, 0, 0, 0];
          (act.experiences || []).forEach((e: any, eIdx: number) => {
            if (eIdx < 4) {
              const expName = (e.name || '').trim();
              exps[eIdx] = expName;
              let d = String(e.description || e.subTitle || '').trim();
              let cost = Number(e.ppCost) || 0;
              if (expName) {
                const found = findExperienceInCatalogs(expName, act.city, act.city2);
                if (!d) {
                  d = found?.description || found?.templateDescription || '';
                }
                if (!cost) {
                  cost = Number(found?.ppCost) || 0;
                }
              }
              descs[eIdx] = d;
              costs[eIdx] = cost;
            }
          });
          return {
            dayNumber: act.dayNumber || idx + 1,
            dayText: act.dayText || `Day ${idx + 1}`,
            guidedTour: !!act.guidedTour,
            city: act.city || '',
            city2: act.city2 || '',
            enRouteExperiences: act.enRouteExperiences ? [act.enRouteExperiences] : [''],
            experiences: exps,
            descriptions: descs,
            experienceCosts: costs,
            optionalExperiences: ['', ''],
            optionalDescriptions: ['', ''],
            optionalExperienceCosts: [0, 0],
            breakfast: act.breakfast !== undefined ? Boolean(act.breakfast) : getDefaultMealsForDay(act.dayNumber || idx + 1, (raw.dayActivities || []).length || 5, rawMeal || mealPlan).breakfast,
            lunch: act.lunch !== undefined ? Boolean(act.lunch) : getDefaultMealsForDay(act.dayNumber || idx + 1, (raw.dayActivities || []).length || 5, rawMeal || mealPlan).lunch,
            dinner: act.dinner !== undefined ? Boolean(act.dinner) : getDefaultMealsForDay(act.dayNumber || idx + 1, (raw.dayActivities || []).length || 5, rawMeal || mealPlan).dinner,
          };
        });
        setDayRows(mappedRows);
        setNoOfDays(mappedRows.length);
        const effNts = mappedRows.length > 1 ? mappedRows.length - 1 : 1;
        setNoOfNights(effNts);
        if (startD) {
          setEndDate(addDaysToDateStr(startD, effNts));
        }

        // If specific hotels were not populated in lead, auto-derive from City 2 of day activities
        const hasSpecificHotels = Array.isArray(l.hotels) && l.hotels.length > 0 && l.hotels.some((h: any) => (h.hotelName && h.hotelName !== 'Hotel') || h.city);
        if (!hasSpecificHotels) {
          setIsHotelsManuallyCustomized(false);
          const derivedHotels = deriveHotelsFromDayRows(mappedRows, effNts, hotelCat || masterHotelCategory);
          if (derivedHotels.length > 0) {
            setHotels(startD ? computeHotelStayDates(startD, derivedHotels) : derivedHotels);
          }
        }
      }

      const syncSummary = [
        cName !== 'Valued Guest' ? cName : null,
        resolvedInquiryId,
        cMobile || null,
        cEmail || null
      ].filter(Boolean).join(' • ');

      setZohoSyncMsg(`✓ Synced: ${syncSummary}`);
    } catch (e: any) {
      setZohoSyncMsg(`⚠ ${e.message}`);
    } finally {
      setFetchingZoho(false);
    }
  };

  // Fetch Master Data directly from Zoho CRM Custom Modules (Activities_and_Experiences, Hotel, Vehicles)
  const handleFetchZohoMasterData = async (forceRefresh = false) => {
    setLoadingZohoMaster(true);
    setZohoMasterError(null);
    try {
      const res = await fetch(`/api/zoho/master-data?_t=${Date.now()}${forceRefresh === true ? '&refresh=1' : ''}`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Failed to fetch Zoho master data');

      if (Array.isArray(data.destinations) && data.destinations.length > 0) {
        setSheetDestinations(data.destinations);
      }
      if (data.citiesByDestination) {
        setSheetCitiesByDest(data.citiesByDestination);
      }
      if (data.experiencesByCity) {
        const eByCity = { ...data.experiencesByCity };
        if (eByCity.tadobanationalpark && !eByCity.tadoba) {
          eByCity.tadoba = eByCity.tadobanationalpark;
        } else if (eByCity.tadoba && !eByCity.tadobanationalpark) {
          eByCity.tadobanationalpark = eByCity.tadoba;
        }
        setSheetExpByCity(eByCity);
        // Automatically sync dayRows experience costs with the newly loaded master activities data!
        setDayRows(prev => prev.map(row => {
          const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
          const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);
          const updatedCosts = [...(row.experienceCosts || [0, 0, 0, 0])];
          (row.experiences || []).forEach((expName, idx) => {
            if (!expName || !expName.trim()) return;
            const clean = expName.trim().toLowerCase();
            let match: any = null;
            if (row.city || row.city2) {
              const pClean = (row.city || row.city2).trim().toLowerCase().replace(/[^a-z0-9]/g, '');
              match = (data.experiencesByCity[pClean] || []).find((c: any) =>
                (c.name || '').trim().toLowerCase() === clean ||
                (c.name || '').toLowerCase().includes(clean) ||
                clean.includes((c.name || '').toLowerCase())
              );
            }
            if (!match) {
              for (const list of Object.values(data.experiencesByCity)) {
                match = (list as any[] || []).find((c: any) =>
                  (c.name || '').trim().toLowerCase() === clean ||
                  (c.name || '').toLowerCase().includes(clean) ||
                  clean.includes((c.name || '').toLowerCase())
                );
                if (match) break;
              }
            }
            if (match) {
              const sicA = Number(match.sicAdult ?? match.Cost_Per_Person) || 0;
              const priv = Number(match.privateCost ?? match.Private_Cost) || 0;
              if (sicA > 0) {
                updatedCosts[idx] = sicA;
              } else if (priv > 0) {
                updatedCosts[idx] = Math.round(priv / eligiblePax);
              }
            }
          });
          return { ...row, experienceCosts: updatedCosts };
        }));
      }
      if (data.hotelsByCity) {
        const hByCity = { ...data.hotelsByCity };
        if (hByCity.tadobanationalpark && !hByCity.tadoba) {
          hByCity.tadoba = hByCity.tadobanationalpark;
        } else if (hByCity.tadoba && !hByCity.tadobanationalpark) {
          hByCity.tadobanationalpark = hByCity.tadoba;
        }
        setSheetHotelsByCity(hByCity);
      }
      if (Array.isArray(data.vehicles)) {
        setZohoVehicles(data.vehicles);
        if (data.vehicles.length > 0 && (!vehicleType || vehicleType === 'AC Innova Crysta')) {
          setVehicleType(data.vehicles[0].name);
        }
      }
      if (data.stats) {
        setZohoMasterStats(data.stats);
      }
      setDataSource('zoho');
    } catch (err: any) {
      console.error('Zoho master data fetch error:', err);
      setZohoMasterError(err.message || 'Error fetching Zoho CRM modules data');
    } finally {
      setLoadingZohoMaster(false);
    }
  };

  // Fetch Sheet Data (Fallback / Alternate mode)
  const handleFetchSheetData = async (overrideUrl?: string) => {
    const urlToUse = (overrideUrl || sheetUrl).trim();
    if (!urlToUse) {
      setSheetError('Please enter a valid Google Sheet URL.');
      return;
    }
    setConnectingSheet(true);
    setSheetError(null);
    setSheetSuccessMsg(null);

    try {
      const res = await fetch(`/api/sheet/fetch?sheetUrl=${encodeURIComponent(urlToUse)}&_t=${Date.now()}`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Failed to fetch sheet.');

      if (data.allDestinations) setSheetDestinations(data.allDestinations);
      if (data.citiesByDestination) setSheetCitiesByDest(data.citiesByDestination);
      if (data.experiencesByCity) setSheetExpByCity(data.experiencesByCity);
      if (data.hotelsByCity) setSheetHotelsByCity(data.hotelsByCity);
      if (data.packages) setSheetPackages(data.packages);

      const totalExp = Object.values(data.experiencesByCity || {}).reduce((acc: number, arr: any) => acc + (arr?.length || 0), 0);
      const citiesCount = Object.keys(data.experiencesByCity || {}).length;

      setSheetSuccessMsg(`✓ Connected to Activity Sheet! Loaded ${totalExp} Experiences across ${citiesCount} Cities.`);
      setDataSource('sheet');
    } catch (err: any) {
      setSheetError(err.message || 'Error importing sheet data.');
    } finally {
      setConnectingSheet(false);
    }
  };

  // Load Zoho fixed itineraries list directly from Zoho CRM Products (with real-time cache-busting)
  const handleRefreshZohoFixedItineraries = useCallback(async (isManual = false) => {
    setIsRefreshingFixedItineraries(true);
    try {
      const res = await fetch(`/api/zoho/fixed-itineraries?_t=${Date.now()}`, {
        cache: 'no-store'
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.itineraries)) {
        setZohoFixedItineraries(data.itineraries);
        if (isManual) {
          setZohoFixedMsg({
            type: 'success',
            text: `Synced ${data.itineraries.length} itineraries from Zoho CRM Products!`
          });
          setTimeout(() => setZohoFixedMsg(null), 4000);
        }
      }
    } catch (err) {
      console.warn('Failed to load Zoho fixed itineraries list:', err);
      if (isManual) {
        setZohoFixedMsg({
          type: 'error',
          text: 'Failed to sync with Zoho CRM. Please try again.'
        });
      }
    } finally {
      setIsRefreshingFixedItineraries(false);
    }
  }, []);

  // Auto connect to Zoho CRM Master Modules on mount & auto-sync fixed itineraries list
  useEffect(() => {
    handleFetchZohoMasterData();
    handleRefreshZohoFixedItineraries();

    // Auto-fetch fresh itineraries from Zoho CRM whenever user switches back to this browser tab!
    const handleWindowFocus = () => {
      handleRefreshZohoFixedItineraries();
    };
    window.addEventListener('focus', handleWindowFocus);

    // Auto-sync every 60 seconds
    const intervalId = setInterval(() => {
      handleRefreshZohoFixedItineraries();
    }, 60000);

    return () => {
      window.removeEventListener('focus', handleWindowFocus);
      clearInterval(intervalId);
    };
  }, [handleRefreshZohoFixedItineraries]);

  // Apply Zoho Fixed Itinerary Template into Grid
  const handleApplyZohoFixedItinerary = async (idToUse?: string) => {
    const id = idToUse || selectedFixedItineraryId;
    if (!id) return;
    setLoadingZohoFixed(true);
    setZohoFixedMsg(null);
    try {
      const res = await fetch(`/api/zoho/fixed-itineraries?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!res.ok || !data.success || !data.itinerary) {
        throw new Error(data.error || 'Failed to fetch itinerary from Zoho CRM');
      }
      const itin = data.itinerary;
      if (itin.destination) {
        setDestination(itin.destination);
      }
      if (itin.destinationType) {
        setDestinationType(itin.destinationType);
      }
      if (itin.noOfDays) {
        setNoOfDays(itin.noOfDays);
      }
      if (itin.noOfNights) {
        setNoOfNights(itin.noOfNights);
      }
      const effNts = itin.noOfNights || (itin.noOfDays > 1 ? itin.noOfDays - 1 : 1);
      if (startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
        setEndDate(addDaysToDateStr(startDate, effNts));
        setHotels(prev => computeHotelStayDates(startDate, prev));
      }

      if (Array.isArray(itin.dayRows) && itin.dayRows.length > 0) {
        // Auto-match activity per-person cost and auto-fill descriptions from catalog if available
        const updatedRows = itin.dayRows.map((r: any) => {
          const cClean = (r.city || itin.destination || destination).trim().toLowerCase().replace(/[^a-z0-9]/g, '');
          const cityLookup = sheetExpByCity[cClean] || [];
          const exps = Array.isArray(r.experiences) && r.experiences.length >= 4
            ? r.experiences
            : [...(Array.isArray(r.experiences) ? r.experiences : []), '', '', '', ''].slice(0, 4);
          const descs = Array.isArray(r.descriptions) && r.descriptions.length >= 4
            ? r.descriptions
            : [...(Array.isArray(r.descriptions) ? r.descriptions : []), '', '', '', ''].slice(0, 4);
          const optExps = Array.isArray(r.optionalExperiences) && r.optionalExperiences.length >= 2
            ? r.optionalExperiences
            : [...(Array.isArray(r.optionalExperiences) ? r.optionalExperiences : []), '', ''].slice(0, 2);
          const optDescs = Array.isArray(r.optionalDescriptions) && r.optionalDescriptions.length >= 2
            ? r.optionalDescriptions
            : [...(Array.isArray(r.optionalDescriptions) ? r.optionalDescriptions : []), '', ''].slice(0, 2);

          const rawEnRoute = r.enRouteExperiences || r.enRouteSpots;
          const enRouteExperiences = Array.isArray(rawEnRoute) && rawEnRoute.length > 0 ? rawEnRoute : [''];

          // Auto-resolve costs (SIC vs Private divided among adults + kids > 3 yrs)
          const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
          const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);
          const privCosts: number[] = [];
          const costs = exps.map((expName: string) => {
            if (!expName) {
              privCosts.push(0);
              return 0;
            }
            const found = findExperienceInCatalogs(expName, r.city, r.city2);
            const sicA = Number(found?.sicAdult ?? found?.Cost_Per_Person) || 0;
            const priv = Number(found?.privateCost ?? found?.Private_Cost) || 0;
            if (sicA > 0) {
              privCosts.push(0);
              return sicA;
            }
            if (priv > 0) {
              privCosts.push(priv);
              return Math.round(priv / eligiblePax);
            }
            privCosts.push(0);
            return Number(found?.ppCost) || 0;
          });

          // Auto-resolve descriptions from catalog if missing
          const resolvedDescs = exps.map((expName: string, i: number) => {
            if (!expName) return '';
            if (descs[i] && descs[i].trim()) return descs[i].trim();
            const found = findExperienceInCatalogs(expName, r.city, r.city2);
            return found?.description || found?.templateDescription || '';
          });

          const resolvedOptDescs = optExps.map((optName: string, i: number) => {
            if (!optName) return '';
            if (optDescs[i] && optDescs[i].trim()) return optDescs[i].trim();
            const found = findExperienceInCatalogs(optName, r.city, r.city2);
            return found?.description || found?.templateDescription || '';
          });

          return {
            dayNumber: r.dayNumber || 1,
            dayText: r.dayText || `Day ${r.dayNumber || 1}`,
            guidedTour: Boolean(r.guidedTour),
            city: r.city || '',
            city2: r.city2 || '',
            enRouteExperiences,
            experiences: exps,
            descriptions: resolvedDescs,
            optionalExperiences: optExps,
            optionalDescriptions: resolvedOptDescs,
            experienceCosts: costs,
            experiencePrivateCosts: privCosts,
            optionalExperienceCosts: [0, 0],
            optionalExperiencePrivateCosts: [0, 0],
            breakfast: r.breakfast !== undefined ? Boolean(r.breakfast) : getDefaultMealsForDay(r.dayNumber || 1, itin.dayRows.length, itin.mealPlan || mealPlan).breakfast,
            lunch: r.lunch !== undefined ? Boolean(r.lunch) : getDefaultMealsForDay(r.dayNumber || 1, itin.dayRows.length, itin.mealPlan || mealPlan).lunch,
            dinner: r.dinner !== undefined ? Boolean(r.dinner) : getDefaultMealsForDay(r.dayNumber || 1, itin.dayRows.length, itin.mealPlan || mealPlan).dinner
          };
        });
        setDayRows(updatedRows);
        setIsQuoteManuallyEdited(false);

        // Also suggest hotel stays according to City 2 in the itinerary
        setIsHotelsManuallyCustomized(false);
        const derivedHotels = deriveHotelsFromDayRows(updatedRows, itin.noOfNights || noOfNights, masterHotelCategory);
        if (derivedHotels.length > 0) {
          setHotels(derivedHotels);
        }
      }

      setZohoFixedMsg({
        type: 'success',
        text: `✓ Loaded "${itin.name}" (${itin.dayRows?.length || itin.noOfDays} Days) directly into the grid!`
      });
    } catch (err: any) {
      setZohoFixedMsg({
        type: 'error',
        text: `⚠ ${err.message || 'Error loading fixed itinerary'}`
      });
    } finally {
      setLoadingZohoFixed(false);
    }
  };

  // Sync dayRows count when noOfDays changes (with optional auto-update of End Date)
  const handleDaysCountChange = (newCount: number, autoUpdateEndDate = true) => {
    const count = Math.max(1, newCount);
    setNoOfDays(count);
    const nights = count > 1 ? count - 1 : 1;
    setNoOfNights(nights);

    if (autoUpdateEndDate && startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      const newEnd = addDaysToDateStr(startDate, nights);
      setEndDate(newEnd);
      setHotels(prev => computeHotelStayDates(startDate, prev));
    }

    setDayRows(prev => {
      if (prev.length === count) return prev;
      if (prev.length < count) {
        const added: TableDayRow[] = [];
        const defaultCity = availableCitiesForDestination[0] || destination;
        for (let i = prev.length + 1; i <= count; i++) {
          added.push(createInitialDayRow(i, defaultCity, count, mealPlan));
        }
        return [...prev, ...added];
      }
      return prev.slice(0, count);
    });

    setManualDays(prev => {
      if (prev.length === count) return prev;
      if (prev.length < count) {
        const last = prev[prev.length - 1];
        const added: typeof prev = [];
        for (let i = prev.length + 1; i <= count; i++) {
          added.push({
            dayNumber: i,
            title: `Day ${i}: Sightseeing & Exploration`,
            fromCity: last?.toCity || '',
            enRouteStops: [],
            toCity: last?.toCity || '',
            breakfast: true,
            lunch: false,
            dinner: true,
            guidedTour: false,
            sightseeingPoints: [
              'Morning breakfast before departing for sightseeing.',
              'Explore prominent local attractions, cultural landmarks and scenic spots.',
              'Evening at leisure and overnight stay.'
            ]
          });
        }
        return [...prev, ...added];
      }
      return prev.slice(0, count);
    });
  };

  // Handle Start Date Change: keeps days/nights in sync and shifts end date & hotel stay dates
  const handleStartDateChange = (newStart: string) => {
    setStartDate(newStart);
    if (newStart && /^\d{4}-\d{2}-\d{2}$/.test(newStart)) {
      const nights = Number(noOfNights) > 0 ? Number(noOfNights) : (Number(noOfDays) > 1 ? Number(noOfDays) - 1 : 1);
      const computedEnd = addDaysToDateStr(newStart, nights);
      setEndDate(computedEnd);
      setHotels(prev => computeHotelStayDates(newStart, prev));
    }
  };

  // Handle End Date Change: calculates new duration, updates days, nights, dayRows, and hotel stay dates
  const handleEndDateChange = (newEnd: string) => {
    setEndDate(newEnd);
    if (newEnd && startDate && /^\d{4}-\d{2}-\d{2}$/.test(newEnd) && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      const res = calcDaysBetween(startDate, newEnd);
      if (res && res.days > 0) {
        setNoOfDays(res.days);
        setNoOfNights(res.nights);
        handleDaysCountChange(res.days, false);
        setHotels(prev => computeHotelStayDates(startDate, prev));
      }
    }
  };

  // Handle Nights Count Change: updates nights, days, dayRows, and adjusts End Date
  const handleNightsCountChange = (newNights: number) => {
    const nights = Math.max(1, newNights);
    setNoOfNights(nights);
    const days = nights + 1;
    setNoOfDays(days);

    if (startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      const newEnd = addDaysToDateStr(startDate, nights);
      setEndDate(newEnd);
      setHotels(prev => computeHotelStayDates(startDate, prev));
    }

    handleDaysCountChange(days, false);
  };

  // Handle Kids count change & automatically open child details modal when kids > 0
  const handleKidsCountChange = (newCount: number) => {
    const count = Math.max(0, newCount);
    setKids(count);

    let updatedKids: ChildDetail[] = [];
    if (count > 0) {
      setKidsDetails(prev => {
        const updated: ChildDetail[] = [];
        for (let i = 1; i <= count; i++) {
          const existing = prev.find(k => k.childNumber === i);
          if (existing) {
            updated.push(existing);
          } else {
            updated.push({
              childNumber: i,
              age: '',
              bedPreference: 'Without Bed'
            });
          }
        }
        updatedKids = updated;
        return updated;
      });
      setIsKidsModalOpen(true);
    } else {
      setKidsDetails([]);
      setIsKidsModalOpen(false);
    }

    if (!isRoomsManuallySet) {
      setRoomsCount(calculateRecommendedRooms(adults, count, sharingType, updatedKids));
    }
  };

  const updateChildDetail = (childNumber: number, field: 'age' | 'bedPreference', value: any) => {
    setKidsDetails(prev => {
      const updated = prev.map(c => (c.childNumber === childNumber ? { ...c, [field]: value } : c));
      if (!isRoomsManuallySet && field === 'bedPreference') {
        setRoomsCount(calculateRecommendedRooms(adults, kids, sharingType, updated));
      }
      return updated;
    });
  };

  const setAllBedPreferences = (pref: 'With Bed' | 'Without Bed' | 'Crib') => {
    setKidsDetails(prev => {
      const updated = prev.map(c => ({ ...c, bedPreference: pref }));
      if (!isRoomsManuallySet) {
        setRoomsCount(calculateRecommendedRooms(adults, kids, sharingType, updated));
      }
      return updated;
    });
  };

  // One-click Auto-fill descriptions for any experiences in the grid that are missing descriptions
  const handleAutoFillAllDescriptions = () => {
    setDayRows(prev =>
      prev.map(row => {
        const updatedDescs = [...row.descriptions];
        row.experiences.forEach((expName, idx) => {
          if (expName && (!updatedDescs[idx] || !updatedDescs[idx].trim())) {
            const found = findExperienceInCatalogs(expName, row.city, row.city2);
            if (found?.description || found?.templateDescription) {
              updatedDescs[idx] = found.description || found.templateDescription;
            }
          }
        });

        const updatedOptDescs = [...row.optionalDescriptions];
        row.optionalExperiences.forEach((optName, idx) => {
          if (optName && (!updatedOptDescs[idx] || !updatedOptDescs[idx].trim())) {
            const found = findExperienceInCatalogs(optName, row.city, row.city2);
            if (found?.description || found?.templateDescription) {
              updatedOptDescs[idx] = found.description || found.templateDescription;
            }
          }
        });

        return {
          ...row,
          descriptions: updatedDescs,
          optionalDescriptions: updatedOptDescs
        };
      })
    );
  };

  // Apply live calculated quote into form inputs
  const handleApplyCalculatedQuote = () => {
    setIsQuoteManuallyEdited(false);
    setBaseQuotation(String(quotationCalculations.calculatedBase));
    setFinalQuotation(String(quotationCalculations.calculatedFinalQuote));
    setPerAdultPrice(String(quotationCalculations.calculatedPerAdult));
    if (kids > 0) {
      setPerKidPrice(String(quotationCalculations.calculatedPerKid));
    } else {
      setPerKidPrice('');
    }
    const adv = Number(advanceAmount) || 0;
    setBalanceAmount(String(Math.max(0, quotationCalculations.calculatedFinalQuote - adv)));
  };

  // Select Experience (Auto-fills Description and records ppCost from sheet)
  const handleSelectExperience = (dayIdx: number, expIdx: number, expName: string, meta?: any) => {
    setIsQuoteManuallyEdited(false);
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      const exps = [...row.experiences];
      const descs = [...row.descriptions];
      const costs = [...row.experienceCosts];
      const privCosts = [...(row.experiencePrivateCosts || [0, 0, 0, 0])];

      exps[expIdx] = expName;
      const found = (meta && (meta.description !== undefined || meta.privateCost !== undefined || meta.sicAdult !== undefined))
        ? meta
        : findExperienceInCatalogs(expName, row.city, row.city2);

      if (found?.description || found?.templateDescription) {
        descs[expIdx] = found.description || found.templateDescription;
      }

      // Cost calculation: SIC vs Private (divided among adults + kids > 3 yrs)
      const sicA = Number(found?.sicAdult ?? found?.Cost_Per_Person) || 0;
      const sicC = Number(found?.sicChild ?? found?.Cost_per_child) || 0;
      const priv = Number(found?.privateCost ?? found?.Private_Cost) || 0;

      if (sicA > 0 || sicC > 0) {
        costs[expIdx] = sicA;
        privCosts[expIdx] = 0;
      } else if (priv > 0) {
        const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
        const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);
        costs[expIdx] = Math.round(priv / eligiblePax);
        privCosts[expIdx] = priv;
      } else {
        costs[expIdx] = Number(meta?.ppCost) || 0;
        privCosts[expIdx] = 0;
      }

      row.experiences = exps;
      row.descriptions = descs;
      row.experienceCosts = costs;
      row.experiencePrivateCosts = privCosts;
      updated[dayIdx] = row;
      return updated;
    });
  };

  // Select Optional Experience
  const handleSelectOptionalExperience = (dayIdx: number, optIdx: number, optName: string, meta?: any) => {
    setIsQuoteManuallyEdited(false);
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      const opts = [...row.optionalExperiences];
      const descs = [...row.optionalDescriptions];
      const costs = [...row.optionalExperienceCosts];
      const privCosts = [...(row.optionalExperiencePrivateCosts || [0, 0])];

      opts[optIdx] = optName;
      const found = (meta && (meta.description !== undefined || meta.privateCost !== undefined || meta.sicAdult !== undefined))
        ? meta
        : findExperienceInCatalogs(optName, row.city, row.city2);

      if (found?.description || found?.templateDescription) {
        descs[optIdx] = found.description || found.templateDescription;
      }

      const sicA = Number(found?.sicAdult ?? found?.Cost_Per_Person) || 0;
      const sicC = Number(found?.sicChild ?? found?.Cost_per_child) || 0;
      const priv = Number(found?.privateCost ?? found?.Private_Cost) || 0;

      if (sicA > 0 || sicC > 0) {
        costs[optIdx] = sicA;
        privCosts[optIdx] = 0;
      } else if (priv > 0) {
        const kidsAbove3 = (kidsDetails || []).filter(k => (Number(k.age) || 0) > 3).length;
        const eligiblePax = Math.max(1, (Number(adults) || 2) + kidsAbove3);
        costs[optIdx] = Math.round(priv / eligiblePax);
        privCosts[optIdx] = priv;
      } else {
        costs[optIdx] = Number(meta?.ppCost) || 0;
        privCosts[optIdx] = 0;
      }

      row.optionalExperiences = opts;
      row.optionalDescriptions = descs;
      row.optionalExperienceCosts = costs;
      row.optionalExperiencePrivateCosts = privCosts;
      updated[dayIdx] = row;
      return updated;
    });
  };

  // Update a single field on a day row
  const updateDayField = (dayIdx: number, field: keyof TableDayRow, value: any) => {
    setDayRows(prev => {
      const updated = [...prev];
      updated[dayIdx] = { ...updated[dayIdx], [field]: value };
      return updated;
    });
  };

  // Add a new day row to the itinerary
  const addDay = () => {
    const nextDayNum = dayRows.length + 1;
    const defaultCity = availableCitiesForDestination[0] || destination;
    setDayRows(prev => [...prev, createInitialDayRow(nextDayNum, defaultCity, nextDayNum, mealPlan)]);
    setNoOfDays(nextDayNum);
    const nights = nextDayNum > 1 ? nextDayNum - 1 : 1;
    setNoOfNights(nights);

    if (startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      const newEnd = addDaysToDateStr(startDate, nights);
      setEndDate(newEnd);
      setHotels(prev => computeHotelStayDates(startDate, prev));
    }
  };

  // Remove a day row from the itinerary
  const removeDay = (dayIdx: number) => {
    if (dayRows.length <= 1) return;
    const newCount = dayRows.length - 1;
    setDayRows(prev => {
      const filtered = prev.filter((_, idx) => idx !== dayIdx);
      return filtered.map((row, idx) => ({
        ...row,
        dayNumber: idx + 1,
        dayText: `Day ${idx + 1}`
      }));
    });
    setNoOfDays(newCount);
    const nights = newCount > 1 ? newCount - 1 : 1;
    setNoOfNights(nights);

    if (startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
      const newEnd = addDaysToDateStr(startDate, nights);
      setEndDate(newEnd);
      setHotels(prev => computeHotelStayDates(startDate, prev));
    }
  };

  // Add multiple en-route spots for a day
  const addEnRouteSpot = (dayIdx: number) => {
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      row.enRouteExperiences = [...row.enRouteExperiences, ''];
      updated[dayIdx] = row;
      return updated;
    });
  };

  const updateEnRouteSpot = (dayIdx: number, spotIdx: number, val: string) => {
    setIsQuoteManuallyEdited(false);
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      const spots = [...row.enRouteExperiences];
      spots[spotIdx] = val;
      row.enRouteExperiences = spots;
      updated[dayIdx] = row;
      return updated;
    });
  };

  // Add extra experience spot beyond 4
  const addExtraExperienceSpot = (dayIdx: number) => {
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      row.experiences = [...row.experiences, ''];
      row.descriptions = [...row.descriptions, ''];
      row.experienceCosts = [...row.experienceCosts, 0];
      updated[dayIdx] = row;
      return updated;
    });
  };

  const updateDescriptionText = (dayIdx: number, descIdx: number, val: string) => {
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      const descs = [...row.descriptions];
      descs[descIdx] = val;
      row.descriptions = descs;
      updated[dayIdx] = row;
      return updated;
    });
  };

  const updateOptionalDescriptionText = (dayIdx: number, descIdx: number, val: string) => {
    setDayRows(prev => {
      const updated = [...prev];
      const row = { ...updated[dayIdx] };
      const descs = [...row.optionalDescriptions];
      descs[descIdx] = val;
      row.optionalDescriptions = descs;
      updated[dayIdx] = row;
      return updated;
    });
  };

  // Handle Master Hotel Category Change (updates all hotel rows)
  const handleMasterHotelCategoryChange = (cat: string) => {
    setMasterHotelCategory(cat);
    setHotels(prev =>
      prev.map(h => {
        const foundHotel = findSheetHotel(h.hotelName, h.city);
        const isMatch = foundHotel ? matchesHotelCategory(foundHotel.category, cat) : true;
        const rates = isMatch && foundHotel ? getHotelRates(foundHotel, cat, h.roomCategory) : { baseRate: 0, extraBedRate: 0, childWithoutBedRate: 0, roomCategory: '' };
        return {
          ...h,
          category: cat,
          hotelName: isMatch ? h.hotelName : '',
          roomCategory: isMatch ? (h.roomCategory || rates.roomCategory) : '',
          basePrice: isMatch ? rates.baseRate : 0,
          extraBedPrice: isMatch ? rates.extraBedRate : 0,
          childWithoutBedPrice: isMatch ? rates.childWithoutBedRate : 0
        };
      })
    );
  };

  // Hotels helpers
  const addHotel = () => {
    if (hotels.length >= 6) return;
    setIsHotelsManuallyCustomized(true);
    const defaultCity = availableCitiesForDestination[0] || destination;
    setHotels([
      ...hotels,
      {
        index: hotels.length + 1,
        hotelName: '',
        city: defaultCity,
        nights: 1,
        roomCategory: '',
        category: masterHotelCategory || 'Deluxe',
        stayDates: '',
        basePrice: 0,
        extraBedPrice: 0,
        childWithoutBedPrice: 0
      }
    ]);
  };

  const removeHotel = (index: number) => {
    setIsHotelsManuallyCustomized(true);
    const filtered = hotels.filter((_, i) => i !== index);
    setHotels(filtered.map((h, i) => ({ ...h, index: i + 1 })));
  };

  const updateHotel = (index: number, field: keyof HotelItem, value: any, meta?: any) => {
    if (field === 'nights' || field === 'city') {
      setIsHotelsManuallyCustomized(true);
    }
    setHotels(prev => {
      const updated = [...prev];
      const h = { ...updated[index], [field]: value };

      if (field === 'city') {
        // If city changes, clear previously selected hotel from former city
        h.hotelName = '';
        h.roomCategory = '';
        h.basePrice = 0;
        h.extraBedPrice = 0;
        h.childWithoutBedPrice = 0;
      }

      if (field === 'hotelName') {
        if (!value || !String(value).trim()) {
          h.hotelName = '';
          h.roomCategory = '';
          h.basePrice = 0;
          h.extraBedPrice = 0;
          h.childWithoutBedPrice = 0;
        } else {
          const foundHotel = meta?.hotelName
            ? meta
            : findSheetHotel(String(value || ''), h.city);

          if (foundHotel) {
            const effCat = h.category || masterHotelCategory || 'Deluxe';
            const exactRoomExists = Boolean(foundHotel && Array.isArray(foundHotel.rooms) && foundHotel.rooms.some(
              (r: any) => String(r.roomCategory || '').toLowerCase().trim() === String(h.roomCategory || '').toLowerCase().trim()
            ));
            const rates = getHotelRates(foundHotel, effCat, exactRoomExists ? h.roomCategory : undefined);
            h.hotelName = foundHotel.hotelName || String(value);
            h.roomCategory = exactRoomExists ? h.roomCategory : (rates.roomCategory || foundHotel.rooms?.[0]?.roomCategory || '');
            h.basePrice = rates.baseRate;
            h.extraBedPrice = rates.extraBedRate;
            h.childWithoutBedPrice = rates.childWithoutBedRate;
          } else {
            h.roomCategory = '';
            h.basePrice = 0;
            h.extraBedPrice = 0;
            h.childWithoutBedPrice = 0;
          }
        }
      }

      if (field === 'roomCategory') {
        const foundHotel = findSheetHotel(h.hotelName, h.city);
        const selectedRoom = (meta && (meta.basePrice !== undefined || meta.Base_Price !== undefined))
          ? meta
          : (foundHotel?.rooms || []).find((r: any) => String(r.roomCategory || '').toLowerCase().trim() === String(value || '').toLowerCase().trim());

        if (selectedRoom) {
          h.roomCategory = selectedRoom.roomCategory || value;
          h.basePrice = Number(selectedRoom.basePrice || selectedRoom.Base_Price || selectedRoom.Base_Price_INR || selectedRoom.Price_Per_Night || selectedRoom.Rate || selectedRoom.Price) || 0;
          h.extraBedPrice = Number(selectedRoom.extraBedPrice || selectedRoom.Extra_Bed || selectedRoom.Extra_Bed_INR || selectedRoom.Extra_Bed_Price) || 0;
          h.childWithoutBedPrice = Number(selectedRoom.childWithoutBed || selectedRoom.Child_without_bed) || 0;
        } else if (foundHotel) {
          const rates = getHotelRates(foundHotel, h.category || masterHotelCategory || 'Deluxe', value);
          h.roomCategory = value || rates.roomCategory;
          h.basePrice = rates.baseRate;
          h.extraBedPrice = rates.extraBedRate;
          h.childWithoutBedPrice = rates.childWithoutBedRate;
        } else {
          h.roomCategory = value;
          h.basePrice = 0;
          h.extraBedPrice = 0;
          h.childWithoutBedPrice = 0;
        }
      }

      if (field === 'category') {
        const foundHotel = findSheetHotel(h.hotelName, h.city);

        if (foundHotel && !matchesHotelCategory(foundHotel.category, value)) {
          // If selected hotel does not belong to the new category, clear it completely
          h.hotelName = '';
          h.roomCategory = '';
          h.basePrice = 0;
          h.extraBedPrice = 0;
          h.childWithoutBedPrice = 0;
        } else if (foundHotel) {
          const exactRoomExists = Boolean(foundHotel && Array.isArray(foundHotel.rooms) && foundHotel.rooms.some(
            (r: any) => String(r.roomCategory || '').toLowerCase().trim() === String(h.roomCategory || '').toLowerCase().trim()
          ));
          const rates = getHotelRates(foundHotel, value, exactRoomExists ? h.roomCategory : undefined);
          h.roomCategory = exactRoomExists ? h.roomCategory : (rates.roomCategory || foundHotel.rooms?.[0]?.roomCategory || '');
          h.basePrice = rates.baseRate;
          h.extraBedPrice = rates.extraBedRate;
          h.childWithoutBedPrice = rates.childWithoutBedRate;
        } else {
          h.hotelName = '';
          h.roomCategory = '';
          h.basePrice = 0;
          h.extraBedPrice = 0;
          h.childWithoutBedPrice = 0;
        }
      }

      updated[index] = h;
      if (startDate && field === 'nights') {
        return computeHotelStayDates(startDate, updated);
      }
      return updated;
    });
  };

  // Restore draft from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const d = JSON.parse(saved);
        if (d && typeof d === 'object') {
          if (d.zohoInquiryInput) setZohoInquiryInput(d.zohoInquiryInput);
          if (d.inquiryId) setInquiryId(d.inquiryId);
          if (d.firstName) setFirstName(d.firstName);
          if (d.lastName) setLastName(d.lastName);
          if (d.fullName) setFullName(d.fullName);
          if (d.email) setEmail(d.email);
          if (d.mobile) setMobile(d.mobile);
          if (d.departureCity) setDepartureCity(d.departureCity);
          if (d.destination) setDestination(d.destination);
          if (d.destinationType) setDestinationType(d.destinationType);
          if (d.startDate) setStartDate(d.startDate);
          if (d.endDate) setEndDate(d.endDate);
          if (d.noOfDays) setNoOfDays(d.noOfDays);
          if (d.noOfNights) setNoOfNights(d.noOfNights);
          if (d.adults) setAdults(d.adults);
          if (d.kids !== undefined) setKids(d.kids);
          if (Array.isArray(d.kidsDetails)) setKidsDetails(d.kidsDetails);
          if (d.roomsCount) setRoomsCount(d.roomsCount);
          if (d.isRoomsManuallySet !== undefined) setIsRoomsManuallySet(d.isRoomsManuallySet);
          if (d.sharingType) setSharingType(d.sharingType);
          if (d.travelStyle) setTravelStyle(d.travelStyle);
          if (d.vehicleType) setVehicleType(d.vehicleType);
          if (d.mealPlan) setMealPlan(d.mealPlan);
          if (d.masterHotelCategory) setMasterHotelCategory(d.masterHotelCategory);
          if (Array.isArray(d.hotels) && d.hotels.length > 0) {
            const sanitizedHotels = d.hotels.map((h: any) => {
              const hasHotel = Boolean(h.hotelName && h.hotelName.trim() && h.hotelName.toLowerCase() !== 'hotel');
              return {
                ...h,
                hotelName: hasHotel ? h.hotelName : '',
                roomCategory: hasHotel ? h.roomCategory : '',
                basePrice: hasHotel ? (Number(h.basePrice) || 0) : 0,
                extraBedPrice: hasHotel ? (Number(h.extraBedPrice) || 0) : 0,
                childWithoutBedPrice: hasHotel ? (Number(h.childWithoutBedPrice) || 0) : 0
              };
            });
            setHotels(sanitizedHotels);
          }
          if (Array.isArray(d.dayRows) && d.dayRows.length > 0) {
            const sanitizedDayRows = d.dayRows.map((row: any, idx: number) => {
              const dNum = row.dayNumber || idx + 1;
              const dTot = d.dayRows.length;
              const isLast = dNum === dTot && dTot > 1;
              const dMeals = getDefaultMealsForDay(dNum, dTot, d.mealPlan || mealPlan);
              return {
                ...row,
                breakfast: row.breakfast !== undefined ? Boolean(row.breakfast) : dMeals.breakfast,
                lunch: row.lunch !== undefined ? Boolean(row.lunch) : dMeals.lunch,
                dinner: isLast ? false : (dMeals.dinner ? true : (row.dinner !== undefined ? Boolean(row.dinner) : false))
              };
            });
            setDayRows(sanitizedDayRows);
          }
          if (d.baseQuotation) setBaseQuotation(d.baseQuotation);
          if (d.marginPercent) setMarginPercent(d.marginPercent);
          if (d.finalQuotation) setFinalQuotation(d.finalQuotation);
          if (d.perAdultPrice) setPerAdultPrice(d.perAdultPrice);
          if (d.perKidPrice) setPerKidPrice(d.perKidPrice);
          if (d.advanceAmount) setAdvanceAmount(d.advanceAmount);
          if (d.balanceAmount) setBalanceAmount(d.balanceAmount);
          if (d.specialRequirements) setSpecialRequirements(d.specialRequirements);
          if (Array.isArray(d.inclusions) && d.inclusions.length > 0) setInclusions(d.inclusions);
          if (Array.isArray(d.exclusions) && d.exclusions.length > 0) setExclusions(d.exclusions);
          if (d.isCustomInclusionsEdited !== undefined) setIsCustomInclusionsEdited(d.isCustomInclusionsEdited);
          if (d.heroImage) setHeroImage(d.heroImage);
          if (Array.isArray(d.galleryImages) && d.galleryImages.length > 0) setGalleryImages(d.galleryImages);
          if (d.isCustomImagesEdited !== undefined) setIsCustomImagesEdited(d.isCustomImagesEdited);
          if (d.isQuoteManuallyEdited !== undefined) setIsQuoteManuallyEdited(d.isQuoteManuallyEdited);
          if (d.zohoSyncMsg) setZohoSyncMsg(d.zohoSyncMsg);
          setHasSavedDraft(true);
        }
      }
    } catch (e) {
      console.warn('Draft restore failed', e);
    } finally {
      setIsDraftRestored(true);
    }
  }, []);

  // Auto-save draft to localStorage whenever form data changes
  useEffect(() => {
    if (!isDraftRestored) return;
    const timeout = setTimeout(() => {
      try {
        const draft = {
          zohoInquiryInput,
          inquiryId,
          firstName,
          lastName,
          fullName,
          email,
          mobile,
          departureCity,
          destination,
          destinationType,
          startDate,
          endDate,
          noOfDays,
          noOfNights,
          adults,
          kids,
          kidsDetails,
          roomsCount,
          isRoomsManuallySet,
          sharingType,
          travelStyle,
          vehicleType,
          mealPlan,
          masterHotelCategory,
          hotels,
          isHotelsManuallyCustomized,
          dayRows,
          baseQuotation,
          marginPercent,
          finalQuotation,
          perAdultPrice,
          perKidPrice,
          advanceAmount,
          balanceAmount,
          specialRequirements,
          inclusions,
          exclusions,
          isCustomInclusionsEdited,
          heroImage,
          galleryImages,
          isCustomImagesEdited,
          isQuoteManuallyEdited,
          zohoSyncMsg,
          savedAt: new Date().toISOString()
        };
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
        setHasSavedDraft(true);
      } catch (e) {
        console.warn('Auto-save failed', e);
      }
    }, 600);

    return () => clearTimeout(timeout);
  }, [
    isDraftRestored,
    zohoInquiryInput,
    inquiryId,
    firstName,
    lastName,
    fullName,
    email,
    mobile,
    departureCity,
    destination,
    destinationType,
    startDate,
    endDate,
    noOfDays,
    noOfNights,
    adults,
    kids,
    kidsDetails,
    roomsCount,
    isRoomsManuallySet,
    sharingType,
    travelStyle,
    vehicleType,
    mealPlan,
    masterHotelCategory,
    hotels,
    isHotelsManuallyCustomized,
    dayRows,
    baseQuotation,
    marginPercent,
    finalQuotation,
    perAdultPrice,
    perKidPrice,
    advanceAmount,
    balanceAmount,
    specialRequirements,
    inclusions,
    exclusions,
    isCustomInclusionsEdited,
    heroImage,
    galleryImages,
    isCustomImagesEdited,
    isQuoteManuallyEdited,
    zohoSyncMsg
  ]);

  // Handle Reset / Fresh Form button click
  const handleResetForm = () => {
    if (window.confirm('Reset this itinerary to fresh blank state? Unsaved changes will be cleared.')) {
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch (e) { }

      // Reset client & inquiry details
      setInquiryId('');
      setZohoInquiryInput('');
      setZohoLeadId('');
      setFirstName('');
      setLastName('');
      setFullName('');
      setEmail('');
      setMobile('');
      setDepartureCity('');
      setDestination('');
      setStartDate('');
      setEndDate('');
      setNoOfDays(1);
      setNoOfNights(1);
      setAdults(2);
      setKids(0);
      setKidsDetails([]);
      setRoomsCount(1);
      setIsRoomsManuallySet(false);
      setSharingType('Double Sharing');
      setTravelStyle('Family Trip');
      setVehicleType('');
      setMealPlan('Breakfast & Dinner');
      setMasterHotelCategory('Deluxe');

      // Reset hotels to 1 clean blank row
      setHotels([
        { index: 1, hotelName: '', city: '', nights: 1, roomCategory: '', category: 'Deluxe', stayDates: '', basePrice: 0, extraBedPrice: 0, childWithoutBedPrice: 0 }
      ]);
      setIsHotelsManuallyCustomized(true);

      // Reset day rows to 1 clean blank day
      setDayRows([
        {
          dayNumber: 1,
          dayText: 'Day 1',
          guidedTour: false,
          city: '',
          enRouteExperiences: [''],
          city2: '',
          experiences: ['', '', '', ''],
          descriptions: ['', '', '', ''],
          experienceCosts: [0, 0, 0, 0],
          experiencePrivateCosts: [0, 0, 0, 0],
          optionalExperiences: ['', ''],
          optionalDescriptions: ['', ''],
          optionalExperienceCosts: [0, 0],
          optionalExperiencePrivateCosts: [0, 0],
          breakfast: false,
          lunch: false,
          dinner: true
        }
      ]);

      // Reset inclusions & exclusions to clean empty
      setInclusions([]);
      setExclusions([]);
      setIsCustomInclusionsEdited(true);

      // Reset pricing & margins
      setBaseQuotation('');
      setMarginPercent('');
      setFinalQuotation('');
      setPerAdultPrice('');
      setPerKidPrice('');
      setAdvanceAmount('');
      setBalanceAmount('');
      setSpecialRequirements('');
      setIsQuoteManuallyEdited(true);

      // Clear sync messages & alerts
      setZohoSyncMsg(null);
      setGenError(null);
      setGenSuccess(null);
      setHasSavedDraft(false);
    }
  };

  // AI Raw Itinerary Write-up Parser Handler for Sheet Itinerary (Groq AI)
  const handleParseWriteupWithAI = async () => {
    if (!pastedWriteup.trim() || pastedWriteup.trim().length < 15) {
      alert('Please paste an itinerary write-up first (minimum 15 characters).');
      return;
    }

    setParsingWriteup(true);
    setAiParseError(null);
    setAiParseSuccessMsg(null);

    try {
      const res = await fetch('/api/ai/parse-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: pastedWriteup, target: 'sheet' })
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to parse itinerary write-up.');
      }

      const data = json.data;

      // 1. Destination & Types
      if (data.destination) {
        setDestination(data.destination);
      }
      if (data.tripType) {
        setDestinationType(data.tripType);
      }

      // 2. Duration
      if (data.durationDays) {
        setNoOfDays(data.durationDays);
      }
      if (data.durationNights) {
        setNoOfNights(data.durationNights);
      }

      // 3. Vehicle & Meal Plan
      if (data.vehicleType) {
        setVehicleType(data.vehicleType);
      }
      if (data.mealPlan) {
        setMealPlan(data.mealPlan);
      }

      // 4. Hotels
      if (Array.isArray(data.hotelStays) && data.hotelStays.length > 0) {
        const mappedHotels: HotelItem[] = data.hotelStays.map((hs: any, idx: number) => ({
          index: idx + 1,
          hotelName: hs.hotelName || `Hotel in ${hs.city}`,
          city: hs.city || data.destination || destination || 'City',
          nights: hs.nights || 1,
          roomCategory: hs.roomCategory || 'Deluxe Room',
          category: hs.category || masterHotelCategory || 'Deluxe',
          stayDates: '',
          basePrice: 0,
          extraBedPrice: 0,
          childWithoutBedPrice: 0
        }));
        setHotels(mappedHotels);
        setIsHotelsManuallyCustomized(true);
      }

      // 5. Day Rows (Spreadsheet Grid)
      if (Array.isArray(data.dayPlans) && data.dayPlans.length > 0) {
        const mappedRows: TableDayRow[] = data.dayPlans.map((dp: any, idx: number) => {
          const timelineList = Array.isArray(dp.timeline) && dp.timeline.length > 0
            ? dp.timeline
            : [dp.title || `Day ${idx + 1} Sightseeing`];

          return {
            dayNumber: dp.day || idx + 1,
            dayText: `Day ${dp.day || idx + 1}`,
            guidedTour: false,
            city: dp.city || data.destination || destination || 'City',
            enRouteExperiences: [],
            city2: '',
            experiences: timelineList,
            descriptions: timelineList.map(() => ''),
            experienceCosts: timelineList.map(() => 0),
            experiencePrivateCosts: timelineList.map(() => 0),
            optionalExperiences: [],
            optionalDescriptions: [],
            optionalExperienceCosts: [],
            optionalExperiencePrivateCosts: [],
            breakfast: Boolean(dp.meals?.breakfast),
            lunch: Boolean(dp.meals?.lunch),
            dinner: Boolean(dp.meals?.dinner)
          };
        });
        setDayRows(mappedRows);

        // 5.b Manual Days (for Manual Itinerary Creation mode)
        const mappedManual = data.dayPlans.map((dp: any, idx: number) => {
          const rawPoints = Array.isArray(dp.timeline) && dp.timeline.length > 0
            ? dp.timeline
            : (typeof dp.description === 'string' && dp.description.trim() ? dp.description.split(/\n|\.\s+/).filter(Boolean) : []);
          const cleanPoints = rawPoints.map((p: any) => String(p).trim()).filter(Boolean);

          return {
            dayNumber: dp.day || idx + 1,
            title: dp.title || `Day ${idx + 1}: Sightseeing`,
            fromCity: dp.fromCity || (idx === 0 ? (departureCity || dp.city || '') : (data.dayPlans[idx - 1]?.city || dp.city || '')),
            enRouteStops: Array.isArray(dp.enRouteStops) ? dp.enRouteStops : [],
            toCity: dp.city || dp.stayHotel || destination || 'City',
            breakfast: Boolean(dp.meals?.breakfast),
            lunch: Boolean(dp.meals?.lunch),
            dinner: Boolean(dp.meals?.dinner),
            guidedTour: Boolean(dp.guidedTour),
            sightseeingPoints: cleanPoints.length > 0 ? cleanPoints : [`Sightseeing and exploration.`]
          };
        });
        setManualDays(mappedManual);
      }

      // 6. Inclusions & Exclusions
      if (Array.isArray(data.inclusions) && data.inclusions.length > 0) {
        setInclusions(data.inclusions);
        setIsCustomInclusionsEdited(true);
      }
      if (Array.isArray(data.exclusions) && data.exclusions.length > 0) {
        setExclusions(data.exclusions);
      }

      setAiParseSuccessMsg(`✓ Groq AI parsed successfully: Extracted ${data.dayPlans?.length || 0} days, ${data.hotelStays?.length || 0} hotel stays, destination (${data.destination || 'Custom'}) & inclusions!`);
      setTimeout(() => setAiParseSuccessMsg(null), 6000);
      setShowPasteParser(false);
    } catch (err: any) {
      setAiParseError('AI Extraction Error: ' + err.message);
    } finally {
      setParsingWriteup(false);
    }
  };

  // Multimodal AI Itinerary Builder Handler (PDFs + Screenshots + Instructions Prompt)
  const handleMultimodalAIGenerate = async () => {
    if (!multimodalPrompt.trim() && multimodalFiles.length === 0) {
      alert('Please enter instructions or attach at least one PDF/Image file.');
      return;
    }

    setMultimodalLoading(true);
    setMultimodalProgress('Extracting PDF text and reading images with OCR...');
    setMultimodalSummary(null);
    setMultimodalErrors([]);

    try {
      const formData = new FormData();
      formData.append('prompt', multimodalPrompt);
      multimodalFiles.forEach((f) => {
        formData.append('files', f);
      });

      setMultimodalProgress('Groq AI analyzing flights, hotels, costing & daily plan...');

      const res = await fetch('/api/ai/parse-multimodal-itinerary', {
        method: 'POST',
        body: formData
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to process files with AI.');
      }

      const data = json.data;

      // 1. Destination & Types
      if (data.destination) setDestination(data.destination);
      if (data.destinationType) setDestinationType(data.destinationType);
      if (data.travelStyle) setTravelStyle(data.travelStyle);

      // 2. Duration & Dates
      if (data.noOfDays) setNoOfDays(Number(data.noOfDays));
      if (data.noOfNights) setNoOfNights(Number(data.noOfNights));
      if (data.startDate) setStartDate(data.startDate);
      if (data.endDate) setEndDate(data.endDate);

      // 3. Lead Traveler
      if (data.leadTraveler) {
        if (data.leadTraveler.name) {
          setFullName(data.leadTraveler.name);
          const parts = String(data.leadTraveler.name).trim().split(' ');
          setFirstName(parts[0] || '');
          setLastName(parts.slice(1).join(' ') || '');
        }
        if (data.leadTraveler.phone) setMobile(data.leadTraveler.phone);
        if (data.leadTraveler.email) setEmail(data.leadTraveler.email);
        if (data.leadTraveler.departureCity) setDepartureCity(data.leadTraveler.departureCity);
      }

      // 4. Pax Breakdown & Kids Details
      if (data.adults !== undefined) setAdults(Number(data.adults));
      if (data.kids !== undefined) setKids(Number(data.kids));
      if (Array.isArray(data.kidsDetails) && data.kidsDetails.length > 0) {
        setKidsDetails(
          data.kidsDetails.map((k: any, i: number) => ({
            childIndex: i + 1,
            age: Number(k.age) || 5,
            bedType: k.isComplimentary ? 'without_bed' : (k.bedType || 'extra_bed'),
            notes: k.notes || (k.isComplimentary ? 'Complimentary Free' : '')
          }))
        );
      }

      // 5. Vehicle & Meal Plan
      if (data.vehicleType) setVehicleType(data.vehicleType);
      if (data.mealPlan) setMealPlan(data.mealPlan);

      // 6. Switch to Manual Itinerary Mode automatically
      setCreationMode('manual');

      // 7. Day-wise Itinerary (Manual Days Table)
      const incomingDays = (Array.isArray(data.dayPlans) && data.dayPlans.length > 0)
        ? data.dayPlans
        : ((Array.isArray(data.days) && data.days.length > 0)
          ? data.days
          : ((Array.isArray(data.dayItineraries) && data.dayItineraries.length > 0) ? data.dayItineraries : []));

      if (incomingDays.length > 0) {
        const mappedManual = incomingDays.map((dp: any, idx: number) => {
          const rawPoints = Array.isArray(dp.sightseeingPoints) && dp.sightseeingPoints.length > 0
            ? dp.sightseeingPoints
            : (Array.isArray(dp.timeline) && dp.timeline.length > 0
              ? dp.timeline
              : (Array.isArray(dp.activities) && dp.activities.length > 0 ? dp.activities : []));
          const cleanPoints = rawPoints.map((p: any) => String(p).trim()).filter(Boolean);

          return {
            dayNumber: dp.day || dp.dayNumber || idx + 1,
            title: dp.title || `Day ${dp.day || idx + 1}: ${dp.toCity || destination || 'Exploration'}`,
            fromCity: dp.fromCity || (idx === 0 ? (departureCity || dp.city || '') : (incomingDays[idx - 1]?.toCity || dp.city || '')),
            enRouteStops: Array.isArray(dp.enRouteStops) ? dp.enRouteStops : [],
            toCity: dp.toCity || dp.stayLocation || dp.city || destination || 'City',
            breakfast: Boolean(dp.meals?.breakfast),
            lunch: Boolean(dp.meals?.lunch),
            dinner: Boolean(dp.meals?.dinner),
            guidedTour: dp.guidedTour !== undefined ? Boolean(dp.guidedTour) : true,
            sightseeingPoints: cleanPoints.length > 0 ? cleanPoints : [`Sightseeing & experiences in ${dp.toCity || destination}.`]
          };
        });
        setManualDays(mappedManual);
        setNoOfDays(mappedManual.length);
        setNoOfNights(Math.max(1, mappedManual.length - 1));
      }

      // 8. Hotels
      if (Array.isArray(data.hotelStays) && data.hotelStays.length > 0) {
        const mappedHotels: HotelItem[] = data.hotelStays.map((hs: any, idx: number) => ({
          index: idx + 1,
          hotelName: hs.hotelName || `Hotel in ${hs.city}`,
          city: hs.city || destination || 'City',
          nights: Number(hs.nights) || 1,
          roomCategory: hs.roomCategory || (sharingType ? `${sharingType} Deluxe Room` : 'Deluxe Room'),
          category: hs.category || 'Deluxe',
          stayDates: '',
          basePrice: 0,
          extraBedPrice: 0,
          childWithoutBedPrice: 0
        }));
        setHotels(mappedHotels);
        setIsHotelsManuallyCustomized(true);
      }

      // 8b. Curated Wanderphilia Moments (Pure Experiences Only)
      if (Array.isArray(data.moments) && data.moments.length > 0) {
        setCustomMoments(data.moments);
      }

      // 9. Dedicated Flight Quotations (Airline, routes, cabin class, tickets)
      if (Array.isArray(data.flightQuotations) && data.flightQuotations.length > 0) {
        setFlightQuotations(data.flightQuotations);
      }

      // 10. Dedicated Hotel Cost Details
      if (data.hotelCostDetails) {
        setHotelCostDetails(data.hotelCostDetails);
      }

      // 11. Pricing Breakdown
      const pricingObj = data.pricing || {
        adults: data.adults,
        kids: data.kids,
        perAdultPrice: data.perAdultPrice,
        perKidPrice: data.perKidPrice,
        baseAmount: data.baseAmount,
        finalQuotationAmount: data.finalQuotationAmount,
        advanceAmount: data.advanceAmount
      };

      if (pricingObj) {
        const adultsCount = Number(pricingObj.adults !== undefined ? pricingObj.adults : adults) || 1;
        const kidsCount = Number(pricingObj.kids !== undefined ? pricingObj.kids : kids) || 0;
        const perAdult = Number(pricingObj.perAdultPrice) || 0;
        const perKid = Number(pricingObj.perKidPrice) || 0;
        const calculatedTotal = perAdult > 0 ? (perAdult * adultsCount + perKid * kidsCount) : 0;
        const totalBase = pricingObj.baseAmount ? Number(pricingObj.baseAmount) : calculatedTotal;
        const finalQ = pricingObj.finalQuotationAmount ? Number(pricingObj.finalQuotationAmount) : totalBase;

        if (perAdult > 0) setPerAdultPrice(String(perAdult));
        if (perKid > 0) setPerKidPrice(String(perKid));
        if (totalBase > 0) setBaseQuotation(String(totalBase));
        if (finalQ > 0) setFinalQuotation(String(finalQ));
        if (pricingObj.advanceAmount) setAdvanceAmount(String(pricingObj.advanceAmount));
        if (pricingObj.gstPercentage) setGstPercentage(Number(pricingObj.gstPercentage));
        if (pricingObj.tcsPercentage) setTcsPercentage(Number(pricingObj.tcsPercentage));
        if (pricingObj.childPricingNote) setChildPricingNote(pricingObj.childPricingNote);
      }

      // 12. Inclusions & Exclusions
      if (Array.isArray(data.inclusions) && data.inclusions.length > 0) {
        setInclusions(data.inclusions);
        setIsCustomInclusionsEdited(true);
      }
      if (Array.isArray(data.exclusions) && data.exclusions.length > 0) {
        setExclusions(data.exclusions);
      }

      // Build user-friendly summary of everything generated
      const summaryParts: string[] = [];
      if (data.destination) summaryParts.push(data.destination);
      if (data.dayPlans?.length) summaryParts.push(`${data.dayPlans.length} Days`);
      if (data.flightQuotations?.length) summaryParts.push(`Flights (${data.flightQuotations[0]?.optionTitle || 'Included'})`);
      if (data.hotelCostDetails?.hotelName) summaryParts.push(`Hotel Cost: ${data.hotelCostDetails.hotelName}`);
      if (data.pricing?.finalQuotationAmount) summaryParts.push(`Total: ₹${Number(data.pricing.finalQuotationAmount).toLocaleString('en-IN')}`);

      setMultimodalSummary(`✓ Auto-Filled Successfully: ${summaryParts.join(' • ')}`);
      if (Array.isArray(json.errors) && json.errors.length > 0) {
        setMultimodalErrors(json.errors);
      }
    } catch (err: any) {
      console.error('Multimodal parse error:', err);
      alert('AI Error: ' + err.message);
    } finally {
      setMultimodalLoading(false);
      setMultimodalProgress(null);
    }
  };
  const handleMarginChange = (val: string) => {
    setMarginPercent(val);
    const base = Number(baseQuotation) || 0;
    if (!val || isNaN(Number(val)) || base <= 0) {
      setFinalQuotation(baseQuotation);
      return;
    }
    const finalVal = Math.round(base * (1 + Number(val) / 100));
    setFinalQuotation(String(finalVal));
  };

  // Generate Itinerary
  const handleGenerateItinerary = async () => {
    if (!destination.trim()) {
      setGenError('Destination is required.');
      return;
    }
    setGenerating(true);
    setGenError(null);
    setGenSuccess(null);

    // Prepare day activities with rich descriptions and cost details
    const preparedDayActivities = creationMode === 'manual'
      ? manualDays.map(d => {
        const points = (d.sightseeingPoints || []).filter(p => p && p.trim());
        const allExperiences = points.map(pt => ({
          name: pt,
          description: pt,
          ppCost: 0,
          guidedTour: d.guidedTour
        }));
        const dayMealsStr = formatDayMeals(d.breakfast, d.lunch, d.dinner);
        return {
          dayNumber: d.dayNumber,
          dayText: d.title || `Day ${d.dayNumber}: ${d.fromCity && d.toCity ? (d.fromCity === d.toCity ? d.toCity : `${d.fromCity} to ${d.toCity}`) : (d.toCity || d.fromCity || destination)}`,
          city: d.fromCity || d.toCity || destination,
          city2: d.toCity || undefined,
          guidedTour: d.guidedTour,
          enRouteExperiences: (d.enRouteStops || []).filter(Boolean).join(', ') || undefined,
          experiences: allExperiences,
          optionalExperiences: [],
          meals: dayMealsStr,
          breakfast: d.breakfast,
          lunch: d.lunch,
          dinner: d.dinner,
          dayNarrativeTitle: d.title
        };
      })
      : dayRows.map(d => {
        const allExperiences: any[] = [];
        (d.experiences || []).forEach((expName, idx) => {
          if (expName && expName.trim()) {
            allExperiences.push({
              name: expName.trim(),
              description: (d.descriptions[idx] || '').trim(),
              ppCost: d.experienceCosts[idx] || 0,
              cost: (d.experienceCosts[idx] || 0) * (Number(adults) || 2),
              paidBy: 'wanderphilia',
              guidedTour: d.guidedTour
            });
          }
        });

        const allOptional: any[] = [];
        (d.optionalExperiences || []).forEach((optName, idx) => {
          if (optName && optName.trim()) {
            allOptional.push({
              name: optName.trim(),
              description: (d.optionalDescriptions[idx] || '').trim(),
              ppCost: d.optionalExperienceCosts[idx] || 0
            });
          }
        });

        const dayMealsStr = formatDayMeals(d.breakfast, d.lunch, d.dinner);

        return {
          dayNumber: d.dayNumber,
          dayText: d.dayText,
          city: d.city,
          city2: d.city2 || undefined,
          guidedTour: d.guidedTour,
          enRouteExperiences: d.enRouteExperiences.filter(Boolean).join(', ') || undefined,
          experiences: allExperiences,
          optionalExperiences: allOptional,
          meals: dayMealsStr,
          breakfast: d.breakfast,
          lunch: d.lunch,
          dinner: d.dinner
        };
      });

    const payload = {
      inquiryId: inquiryId || `GS-${Date.now().toString().slice(-6)}`,
      zohoLeadId: zohoLeadId || undefined,
      firstName,
      lastName,
      fullName: fullName || `${firstName} ${lastName}`.trim() || 'Valued Guest',
      email,
      mobile,
      departureCity,
      destination,
      destinationType,
      startDate,
      endDate,
      noOfDays: Number(noOfDays) || (creationMode === 'manual' ? manualDays.length : dayRows.length),
      noOfNights: Number(noOfNights) || (creationMode === 'manual' ? Math.max(1, manualDays.length - 1) : (dayRows.length > 1 ? dayRows.length - 1 : 1)),
      adults: Number(adults) || 2,
      kids: Number(kids) || 0,
      kidsDetails: kidsDetails.slice(0, Number(kids) || 0),
      childrenDetails: kidsDetails.slice(0, Number(kids) || 0),
      roomsCount: Number(roomsCount) || 1,
      sharingType,
      travelStyle,
      tripType: 'Customised Trip',
      vehicleType,
      mealPlan,
      hotels: hotels.filter(h => h.hotelName.trim().length > 0),
      dayActivities: preparedDayActivities,
      // MANUAL ITINERARY CREATION FIELDS
      isManualItinerary: creationMode === 'manual',
      creationMode,
      manualDayPlans: creationMode === 'manual' ? manualDays.map(md => ({
        dayNumber: md.dayNumber,
        title: md.title,
        fromCity: md.fromCity,
        enRouteStops: md.enRouteStops,
        toCity: md.toCity,
        stayCity: md.toCity,
        city: md.toCity,
        breakfast: md.breakfast,
        lunch: md.lunch,
        dinner: md.dinner,
        guidedTour: md.guidedTour,
        points: md.sightseeingPoints.filter(p => p && p.trim()),
        sightseeingPoints: md.sightseeingPoints.filter(p => p && p.trim())
      })) : undefined,
      moments: (creationMode === 'manual' && customMoments.length > 0) ? customMoments.filter(m => m && m.trim()) : undefined,
      optionNumber: selectedOption,
      enableTokenPayment,
      enableAdvancePayment,
      enableFullPayment,
      baseQuotationAmount: baseQuotation ? Number(baseQuotation) : undefined,
      marginPercentage: marginPercent ? Number(marginPercent) : undefined,
      finalQuotationAmount: finalQuotation ? Number(finalQuotation) : undefined,
      perAdultPrice: perAdultPrice ? Number(perAdultPrice) : undefined,
      perKidPrice: perKidPrice ? Number(perKidPrice) : undefined,
      advanceAmountPaid: advanceAmount ? Number(advanceAmount) : undefined,
      balancePendingAmount: balanceAmount ? Number(balanceAmount) : undefined,
      specialRequirements,
      inclusions: inclusions.map(s => s.trim()).filter(Boolean),
      exclusions: exclusions.map(s => s.trim()).filter(Boolean),
      heroImage: heroImage ? heroImage.trim() : undefined,
      galleryImages: galleryImages.filter(Boolean),
      flightQuotations: flightQuotations.length > 0 ? flightQuotations : undefined,
      hotelCostDetails: hotelCostDetails || undefined
    };

    try {
      const res = await fetch('/api/sheet/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Failed to generate itinerary.');
      setGenSuccess(data);
      if (payload.inquiryId) {
        checkExistingItineraryOptions(payload.inquiryId);
      }
    } catch (err: any) {
      setGenError(err.message || 'Error occurred while generating itinerary.');
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // --------------------------------------------------------------------------
  // SALES PIN LOCKSCREEN GATEWAY
  // --------------------------------------------------------------------------
  if (!isSalesAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 selection:bg-orange-500 selection:text-white">
        <div className="w-full max-w-md">
          {/* Logo Branding */}
          <div className="text-center mb-8 space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 shadow-xl shadow-orange-500/20 mb-2">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">Wanderphilia Sales Portal</h1>
            <p className="text-slate-400 text-xs">
              Direct Quotations &bull; Multi-Option Proposals &bull; Operations Handover
            </p>
          </div>

          {/* Passcode Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800 text-slate-300">
              <Lock className="w-5 h-5 text-orange-500" />
              <div>
                <h2 className="text-sm font-bold text-white">Sales Team Access Gateway</h2>
                <p className="text-[11px] text-slate-400">Enter your secure Sales PIN to generate proposals</p>
              </div>
            </div>

            <form onSubmit={handleVerifySalesPin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Sales Access PIN
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter Sales PIN code"
                    value={salesPinInput}
                    onChange={e => setSalesPinInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-mono tracking-widest"
                    autoFocus
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <ShieldCheck className="w-5 h-5 text-emerald-500/80" />
                  </div>
                </div>
              </div>

              {salesPinError && (
                <div className="p-3 bg-red-950/50 border border-red-800/80 rounded-xl text-xs text-red-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{salesPinError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifyingSalesPin}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isVerifyingSalesPin ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Access...</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>Unlock Sales Command</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <a href="/wanderphilia-operations" className="text-orange-400 hover:underline flex items-center gap-1 font-semibold">
                Switch to Operations Portal &rarr;
              </a>
              <span>Wanderphilia &copy; {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-orange-500 selection:text-white sales-hub-workspace"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}
    >
      <style>{`
        /* Force standard, clean, highly readable modern sans-serif across all elements */
        html, body, button, input, select, textarea, table, th, td, p, span, h1, h2, h3, h4, h5, h6, label, div {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
        }

        /* Completely remove up/down stepper spin buttons across all browsers */
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none !important;
          margin: 0 !important;
        }
        input[type="number"],
        input {
          -moz-appearance: textfield !important;
        }

        /* Modern Dark Luxury Executive Theme for Sales Workspace */
        .sales-hub-workspace {
          background-color: #020617 !important;
          color: #f1f5f9 !important;
        }
        .sales-hub-workspace .bg-white,
        .sales-hub-workspace [class*="bg-white"] {
          background-color: #0b0f19 !important;
          border-color: #1e293b !important;
          color: #f1f5f9 !important;
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.6) !important;
        }
        .sales-hub-workspace .bg-slate-50,
        .sales-hub-workspace [class*="bg-slate-50"] {
          background-color: #030712 !important;
          border-color: #1e293b !important;
          color: #f1f5f9 !important;
        }
        .sales-hub-workspace .bg-slate-100,
        .sales-hub-workspace [class*="bg-slate-100"] {
          background-color: #0f172a !important;
          border-color: #1e293b !important;
          color: #e2e8f0 !important;
        }
        .sales-hub-workspace .bg-slate-200,
        .sales-hub-workspace [class*="bg-slate-200"] {
          background-color: #1e293b !important;
          border-color: #334155 !important;
          color: #e2e8f0 !important;
        }
        .sales-hub-workspace [class*="bg-orange-50"] {
          background-color: rgba(249, 115, 22, 0.1) !important;
          border-color: rgba(249, 115, 22, 0.3) !important;
        }
        .sales-hub-workspace [class*="bg-blue-50"] {
          background-color: rgba(59, 130, 246, 0.1) !important;
          border-color: rgba(59, 130, 246, 0.3) !important;
        }
        .sales-hub-workspace [class*="bg-emerald-50"] {
          background-color: rgba(16, 185, 129, 0.1) !important;
          border-color: rgba(16, 185, 129, 0.3) !important;
        }
        .sales-hub-workspace [class*="bg-amber-50"] {
          background-color: rgba(245, 158, 11, 0.1) !important;
          border-color: rgba(245, 158, 11, 0.3) !important;
        }
        .sales-hub-workspace .border-slate-300,
        .sales-hub-workspace .border-slate-200 {
          border-color: #1e293b !important;
        }
        .sales-hub-workspace .text-slate-900,
        .sales-hub-workspace .text-slate-800 {
          color: #f8fafc !important;
        }
        .sales-hub-workspace .text-slate-700,
        .sales-hub-workspace .text-slate-600 {
          color: #cbd5e1 !important;
        }
        .sales-hub-workspace .text-slate-500 {
          color: #94a3b8 !important;
        }
        .sales-hub-workspace input:not([type="checkbox"]):not([type="radio"]):not([type="file"]),
        .sales-hub-workspace select,
        .sales-hub-workspace textarea {
          background-color: #020617 !important;
          border-color: #334155 !important;
          color: #f8fafc !important;
          transition: all 0.2s ease;
        }
        .sales-hub-workspace input:focus,
        .sales-hub-workspace select:focus,
        .sales-hub-workspace textarea:focus {
          border-color: #f97316 !important;
          box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.25) !important;
          background-color: #020617 !important;
        }
        .sales-hub-workspace table {
          border-color: #1e293b !important;
        }
        .sales-hub-workspace th {
          background-color: #090d16 !important;
          color: #94a3b8 !important;
          border-color: #1e293b !important;
        }
        .sales-hub-workspace td {
          border-color: #1e293b !important;
          color: #e2e8f0 !important;
        }
        .sales-hub-workspace tr:hover td {
          background-color: rgba(30, 41, 59, 0.5) !important;
        }
      `}</style>

      {/* SALES COMMAND EXECUTIVE TOP BAR */}
      <div className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-xl text-white py-3 px-4 sm:px-8 sticky top-0 z-30 shadow-lg">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center font-black text-white text-sm shadow-md">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-white text-sm tracking-tight">WANDERPHILIA</span>
                <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider text-[10px]">
                  Sales Command Hub
                </span>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-bold px-2 py-0.5 rounded-full hidden md:inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Zoho Deals &amp; Pricing Connected
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden sm:block">
                Itinerary Quotation Studio &bull; Real-time Pricing &bull; Instant Operations Handover
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/wanderphilia-sales"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition-all shadow-sm cursor-pointer text-xs"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-orange-400" />
              <span>&larr; Sales Dashboard</span>
            </a>

            <a
              href="/wanderphilia-operations"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-orange-400 border border-slate-700 font-bold transition-all shadow-sm cursor-pointer text-xs"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Operations Hub ⇄</span>
            </a>

            {isLeadHandedOver ? (
              <div className="px-3.5 py-1.5 bg-emerald-950/80 border border-emerald-600/70 text-emerald-300 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Handed Over to Ops ✓</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleOpenHandoverForOption(selectedOption)}
                className="px-4 py-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-bold transition-all shadow-md shadow-orange-600/30 cursor-pointer text-xs flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confirm Booking 🚀</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSalesLogout}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950/60 text-slate-400 hover:text-red-400 font-medium transition-all cursor-pointer border border-slate-800 text-xs"
              title="Lock Sales Portal"
            >
              Lock 🔒
            </button>
          </div>
        </div>
      </div>

            <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* STICKY SECTION JUMP BAR & QUICK PREVIEW */}
        <div className="sticky top-[61px] z-20 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-2xl px-3.5 py-2.5 shadow-xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span className="text-slate-400 mr-1 hidden sm:inline">Jump to:</span>
            {[
              { label: '1. Client & Zoho', id: 'sec-client-pax' },
              { label: '2. Master Data', id: 'sec-master-data' },
              { label: '3. Transport', id: 'sec-destination' },
              { label: '4. Hotels', id: 'sec-hotels' },
              { label: '5. Day Plan', id: 'sec-days' },
              { label: '6. Costing & GST', id: 'sec-pricing' },
              { label: '7. Photos', id: 'sec-media' },
              { label: '8. Generate', id: 'sec-generate' },
            ].map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(sec.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-orange-600/20 border border-slate-800 hover:border-orange-500/50 text-slate-300 hover:text-orange-300 transition-colors cursor-pointer"
              >
                {sec.label}
              </button>
            ))}
          </div>
          {(genSuccess?.url || existingOptions[selectedOption]?.url || loadedItineraryId) && (
            <button
              type="button"
              onClick={() => {
                const rawUrl =
                  genSuccess?.url ||
                  existingOptions[selectedOption]?.url ||
                  `/itinerary/${loadedItineraryId}`;
                setPreviewProposalUrl(rawUrl);
              }}
              className="px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-bold flex items-center gap-1.5 shadow cursor-pointer shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview as Client</span>
            </button>
          )}
        </div>
        {/* SALES EXECUTIVE COCKPIT / HUD HERO */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden">
          {/* Ambient background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black tracking-wide uppercase mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Sales Executive Proposal Studio
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
                  Create High-Conversion Luxury Itineraries
                </h1>
                <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                  Generate 10-15 day luxury itineraries with live Zoho CRM pricing. Once client confirms an option and completes bank transfer, click <strong>Confirm Booking &amp; Send to Operations</strong> to dispatch instantly.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 self-start md:self-auto">
                {hasSavedDraft && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800 px-3 py-1.5 rounded-xl shadow-xs">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Draft Auto-Saved
                  </span>
                )}
                <Button
                  onClick={handleResetForm}
                  variant="outline"
                  size="sm"
                  className="h-10 px-4 text-xs border border-red-800/80 bg-red-950/40 text-red-300 hover:bg-red-900/60 hover:text-white rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer"
                  title="Reset all form inputs and start a fresh proposal"
                >
                  <RotateCcw className="w-4 h-4 text-red-400" />
                  Reset / Fresh Form
                </Button>
              </div>
            </div>

            {/* QUICK DESTINATION LAUNCHER PILLS */}
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                ⚡ 1-Click Popular Destination Selector:
              </span>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {[
                  { name: 'Rajasthan', icon: '🏰', type: 'India' },
                  { name: 'Kashmir', icon: '❄️', type: 'India' },
                  { name: 'Spiti Valley', icon: '🏔️', type: 'India' },
                  { name: 'Himachal Pradesh', icon: '⛰️', type: 'India' },
                  { name: 'Andaman & Nicobar Islands', icon: '🏝️', type: 'India' },
                  { name: 'Goa', icon: '🏖️', type: 'India' },
                  { name: 'Kerala', icon: '🐘', type: 'India' },
                  { name: 'Tadoba National Park', icon: '🐅', type: 'India' },
                  { name: 'Vietnam', icon: '🐉', type: 'International' },
                  { name: 'Bali (Indonesia)', icon: '🌺', type: 'International' },
                  { name: 'Dubai & Abu Dhabi (UAE)', icon: '🕌', type: 'International' },
                  { name: 'Thailand', icon: '🏖️', type: 'International' },
                  { name: 'Singapore', icon: '🦁', type: 'International' },
                  { name: 'Maldives', icon: '🌊', type: 'International' },
                ].map(dest => {
                  const isSelected = destination.toLowerCase().includes(dest.name.toLowerCase().split(' ')[0]);
                  return (
                    <button
                      key={dest.name}
                      type="button"
                      onClick={() => {
                        setDestination(dest.name);
                        setDestinationType(dest.type);
                      }}
                      className={`px-3 py-1.5 rounded-xl font-bold transition-all text-xs flex items-center gap-1.5 cursor-pointer border ${isSelected
                        ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-orange-500 shadow-md shadow-orange-600/30 ring-1 ring-orange-500/50'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                    >
                      <span>{dest.icon}</span>
                      <span>{dest.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE DEAL LIVE SNAPSHOT BAR */}
            <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Active Guest</span>
                <span className="font-bold text-white truncate block">
                  {fullName || 'New Valued Traveler'}
                </span>
                {inquiryId && (
                  <span className="text-[10px] font-mono text-orange-400 font-bold">
                    Inquiry #{inquiryId}
                  </span>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Destination &amp; Pax</span>
                <span className="font-bold text-slate-200 block">
                  {destination || 'Rajasthan'}
                </span>
                <span className="text-[10px] text-slate-400">
                  {adults} Adults{kids > 0 ? `, ${kids} Kids` : ''} &bull; {roomsCount} Room(s)
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Duration Window</span>
                <span className="font-bold text-slate-200 block">
                  {noOfNights} Nights / {noOfDays} Days
                </span>
                <span className="text-[10px] text-slate-400">
                  {startDate ? `${startDate} → ${endDate || 'TBA'}` : 'Dates TBA'}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Active Option</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="font-black text-amber-400 text-sm">
                    Option {selectedOption}
                  </span>
                  <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-1.5 py-0.2 rounded">
                    ₹{finalQuotation ? Number(finalQuotation).toLocaleString('en-IN') : '0'}
                  </span>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-4 md:col-span-1 flex items-center justify-end">
                {isLeadHandedOver ? (
                  <div className="w-full py-2.5 px-3 bg-emerald-950/80 border border-emerald-600/70 text-emerald-300 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-sm text-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Handed Over to Ops ✓</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenHandoverForOption(selectedOption)}
                    className="w-full py-2.5 px-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl font-black text-xs transition-all shadow-md shadow-orange-600/30 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Send to Ops 🚀</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BUILDER CREATION MODE SWITCH: Sheet Subform vs Manually Itinerary Creation */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-black text-slate-300 uppercase tracking-wider mr-1 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-orange-400" />
              Itinerary Creation Mode:
            </span>
            <div className="inline-flex p-1 bg-slate-950 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setCreationMode('sheet')}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${creationMode === 'sheet'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                <Layers className="w-3.5 h-3.5 text-orange-300" />
                <span>⚡ Sheet Subform Mode</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreationMode('manual');
                  setShowMultimodalBuilder(true);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center gap-2 cursor-pointer ${creationMode === 'manual'
                  ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>✍️ Manually Itinerary creation</span>
              </button>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-400 flex items-center gap-2">
            {creationMode === 'manual' ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-950/80 text-sky-300 border border-sky-700/60 font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                Manual Itinerary Mode: Custom narrative titles, typeable cities &amp; exact highlight points as-is
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-950/80 text-orange-300 border border-orange-700/60 font-bold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-orange-400" />
                Sheet Subform Mode: Live spreadsheet data-grid &amp; auto catalog pricing
              </span>
            )}
          </div>
        </div>

        {/* SMART MULTIMODAL AI ITINERARY BUILDER (PDF + SCREENSHOTS + PROMPT) - VISIBLE ONLY IN MANUAL ITINERARY MODE */}
        {creationMode === 'manual' && (
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border-2 border-indigo-400/40 rounded-3xl p-6 mb-8 shadow-xl text-white relative overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
            {/* Decorative ambient glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 border border-purple-300/40 flex items-center justify-center text-white shadow-lg shrink-0">
                    <Sparkles className="w-6 h-6 animate-pulse text-amber-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-white">
                        Smart AI Itinerary Builder
                      </h3>
                      <span className="text-[10px] font-bold bg-purple-500/30 text-purple-200 border border-purple-400/30 px-2.5 py-0.5 rounded-full">
                        ⚡ Multimodal AI
                      </span>
                      <span className="hidden md:inline-flex text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                        PDFs + Screenshots + Chat Prompt
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Upload supplier PDF quotation, flight ticket screenshots, or chat notes with custom instructions. AI will automatically build the itinerary, flights, hotel quotes, and day-by-day table.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  onClick={() => setShowMultimodalBuilder(!showMultimodalBuilder)}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs h-9 px-4 rounded-xl cursor-pointer font-semibold shrink-0 transition"
                >
                  {showMultimodalBuilder ? 'Collapse Builder' : '✨ Open AI Builder'}
                </Button>
              </div>

              {showMultimodalBuilder && (
                <div className="space-y-4 pt-1">
                  {/* File Upload Dropzone */}
                  <div>
                    <label className="text-xs font-bold text-indigo-200 uppercase tracking-wider mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <FileUp className="w-4 h-4 text-amber-400" />
                        Attach Files (PDFs, Flight Tickets &amp; Rate Screenshots)
                      </span>
                      <span className="text-[11px] text-slate-400 font-normal">
                        Supports multiple .pdf, .png, .jpg, .jpeg, .webp
                      </span>
                    </label>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <label className="cursor-pointer border-2 border-dashed border-indigo-400/40 hover:border-indigo-400/80 bg-white/5 hover:bg-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center transition flex-1 group">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 group-hover:scale-110 transition mb-2">
                          <UploadCloud className="w-5 h-5 text-indigo-300" />
                        </div>
                        <span className="text-xs font-bold text-white">
                          Click to Browse or Drag &amp; Drop Documents / Screenshots
                        </span>
                        <span className="text-[10px] text-slate-400 mt-0.5">
                          Upload Supplier PDF, Flight Booking Image, WhatsApp Rates, Hotel Voucher
                        </span>
                        <input
                          type="file"
                          multiple
                          accept=".pdf,image/png,image/jpeg,image/jpg,image/webp"
                          onChange={(e) => {
                            const files = Array.from(e.target.files || []);
                            if (files.length > 0) {
                              setMultimodalFiles((prev) => [...prev, ...files]);
                            }
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* Attached Files Chips */}
                    {multimodalFiles.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {multimodalFiles.map((file, idx) => {
                          const isPdf = file.name.toLowerCase().endsWith('.pdf') || file.type.includes('pdf');
                          return (
                            <div
                              key={idx}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-white shadow-sm"
                            >
                              {isPdf ? (
                                <File className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                              ) : (
                                <Camera className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                              )}
                              <span className="font-medium truncate max-w-[180px]">{file.name}</span>
                              <span className="text-[10px] text-slate-400 shrink-0">
                                ({Math.round(file.size / 1024)} KB)
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setMultimodalFiles((prev) => prev.filter((_, i) => i !== idx));
                                }}
                                className="text-slate-400 hover:text-rose-400 ml-1 p-0.5 cursor-pointer"
                                title="Remove file"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Natural Instructions Prompt */}
                  <div>
                    <label className="text-xs font-bold text-indigo-200 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Instructions for AI (Write in English / Hindi / Hinglish):</span>
                      <span className="text-[11px] text-slate-400 font-normal">
                        Give special notes, flight preferences, pax pricing, or custom requests
                      </span>
                    </label>

                    <textarea
                      value={multimodalPrompt}
                      onChange={(e) => setMultimodalPrompt(e.target.value)}
                      placeholder="e.g. Flight screenshot attached. Separate Marina Bay Sands hotel quote (5-Star Luxury Premier Room Harbour View @ ₹5,44,000). 1 child 11 yrs @ ₹66,500, 1 infant 2 yrs complimentary. Add 5% GST + 2% TCS. Mercedes-Benz V-Class chauffeur."
                      rows={4}
                      className="w-full bg-slate-950/80 border border-indigo-400/30 text-white placeholder-slate-500 text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 font-sans leading-relaxed"
                    />

                    {/* Helpful Preset Instruction Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="text-[10px] text-slate-400 font-semibold mr-1">Quick Add:</span>
                      {[
                        '✈️ Flight Details Attached',
                        '🏨 Separate Hotel Cost (Marina Bay Sands)',
                        '👶 1 Kid + 1 Infant Free Complimentary',
                        '🏷️ 5% GST + 2% TCS Applicable',
                        '🚗 Mercedes-Benz V Class with Chauffeur'
                      ].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setMultimodalPrompt((prev) => (prev ? `${prev} | ${preset}` : preset));
                          }}
                          className="text-[11px] bg-white/5 hover:bg-white/10 text-indigo-200 border border-indigo-400/20 px-2.5 py-1 rounded-lg cursor-pointer transition"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Actions & Submit */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <div className="text-xs text-slate-300">
                      {multimodalFiles.length > 0 ? (
                        <span className="text-emerald-400 font-semibold">
                          ✓ {multimodalFiles.length} file(s) attached and ready for AI analysis
                        </span>
                      ) : (
                        <span>You can attach PDFs / images or just type your instructions.</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {(multimodalPrompt || multimodalFiles.length > 0) && (
                        <button
                          type="button"
                          onClick={() => {
                            setMultimodalPrompt('');
                            setMultimodalFiles([]);
                            setMultimodalSummary(null);
                            setMultimodalErrors([]);
                          }}
                          className="text-xs text-slate-400 hover:text-white px-2 py-1 cursor-pointer font-medium"
                        >
                          Clear All
                        </button>
                      )}

                      <Button
                        type="button"
                        disabled={multimodalLoading || (!multimodalPrompt.trim() && multimodalFiles.length === 0)}
                        onClick={handleMultimodalAIGenerate}
                        className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-extrabold text-xs h-10 px-5 rounded-xl cursor-pointer shadow-lg shadow-orange-500/20 flex items-center gap-2 transition"
                      >
                        {multimodalLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>{multimodalProgress || 'AI Processing Files...'}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-amber-200" />
                            <span>✨ Auto-Generate Itinerary with AI</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Success Result Banner */}
                  {multimodalSummary && (
                    <div className="p-3.5 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs font-bold flex items-center gap-2.5 animate-in fade-in">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{multimodalSummary}</span>
                    </div>
                  )}

                  {/* Warning/Errors Banner */}
                  {multimodalErrors.length > 0 && (
                    <div className="p-3 bg-amber-500/20 border border-amber-400/40 rounded-xl text-amber-200 text-xs space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" /> File Notice:
                      </div>
                      {multimodalErrors.map((err, i) => (
                        <p key={i} className="text-[11px] text-amber-300">• {err}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECTION 1: TRAVELER & CLIENT DETAILS */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-300 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-600" />
                <span id="sec-client-pax" className="scroll-mt-32" />1. Traveler &amp; Client Details
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Client details are kept separate. You can enter manually or sync from Zoho.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-300">
              <Input
                type="text"
                placeholder="Zoho Inquiry ID..."
                value={zohoInquiryInput}
                onChange={e => setZohoInquiryInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleFetchFromZoho();
                  }
                }}
                className="h-8 bg-white border border-slate-400 text-xs w-40 text-slate-900 placeholder:text-slate-500 font-medium focus-visible:ring-orange-500"
              />
              <Button
                onClick={handleFetchFromZoho}
                disabled={fetchingZoho}
                variant="outline"
                size="sm"
                className="h-8 text-xs border border-slate-400 text-slate-800 hover:bg-slate-100 hover:text-slate-950 rounded-lg shrink-0 font-bold"
              >
                {fetchingZoho ? <RefreshCw className="w-3 h-3 animate-spin" /> : 'Sync from Zoho'}
              </Button>
              <Button
                onClick={handleResetForm}
                variant="outline"
                size="sm"
                className="h-8 px-2.5 text-xs border border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg shrink-0 font-bold flex items-center gap-1"
                title="Reset form to fresh state"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </Button>
            </div>
          </div>

          {zohoSyncMsg && (
            <div className="mb-4 text-xs font-semibold px-3 py-2 rounded-lg bg-blue-50 border border-blue-300 text-blue-800">
              {zohoSyncMsg}
            </div>
          )}

          {/* Existing Itinerary Links Found For This Inquiry */}
          {Object.keys(existingOptions).length > 0 && (
            <div className="mb-4 p-4 rounded-xl bg-amber-50/90 border border-amber-300 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                <div className="flex items-center gap-2 font-bold text-xs text-amber-950">
                  <Lock className="w-4 h-4 text-amber-700" />
                  Existing Itinerary Option Links for {inquiryId || 'this inquiry'}:
                </div>
                <span className="text-[11px] text-amber-800 font-medium">
                  Already generated options are locked below to avoid accidental overwrite.
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(optNum => {
                  const exist = existingOptions[optNum];
                  if (!exist) {
                    return (
                      <div key={optNum} className="p-2.5 rounded-lg bg-white/70 border border-dashed border-slate-300 text-xs flex items-center justify-between text-slate-500">
                        <span className="font-semibold text-slate-600">Option {optNum}</span>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          Available to Create
                        </span>
                      </div>
                    );
                  }
                  return (
                    <div key={optNum} className="p-2.5 rounded-lg bg-white border border-amber-300 text-xs flex flex-col gap-1.5 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-900 flex items-center gap-1">
                          <Lock className="w-3 h-3 text-amber-700" />
                          Option {optNum} (Link Exists)
                        </span>
                        {exist.quote && (
                          <span className="text-[11px] font-bold text-orange-600">
                            ₹{exist.quote.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate" title={exist.title}>
                        {exist.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <a
                          href={exist.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-orange-500 hover:bg-orange-600 text-white rounded text-[11px] font-bold transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Open Link ↗
                        </a>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(typeof window !== 'undefined' ? `${window.location.origin}${exist.url}` : exist.url)}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-semibold border border-slate-200"
                        >
                          <Copy className="w-3 h-3" />
                          Copy
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Inquiry ID</label>
              <Input
                value={inquiryId}
                onChange={e => setInquiryId(e.target.value)}
                onBlur={e => {
                  const val = e.target.value.trim();
                  if (val) {
                    checkExistingItineraryOptions(val);
                  }
                }}
                placeholder="e.g. INQ-1042"
                className="bg-slate-100 border border-slate-400 text-xs h-10 font-mono font-bold text-orange-600 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Full Client Name</label>
              <Input
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="e.g. Jigna Shah"
                className="bg-white border border-slate-400 text-xs h-10 font-semibold text-slate-900 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Mobile / WhatsApp</label>
              <Input
                value={mobile}
                onChange={e => setMobile(e.target.value)}
                placeholder="+91 9876543210"
                className="bg-white border border-slate-400 text-xs h-10 font-medium text-slate-900 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Departure City</label>
              <Input
                value={departureCity}
                onChange={e => setDepartureCity(e.target.value)}
                placeholder="e.g. Mumbai / Delhi"
                className="bg-white border border-slate-400 text-xs h-10 font-medium text-slate-900 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Travel Start Date</label>
              <Input
                type="date"
                value={startDate}
                onChange={e => handleStartDateChange(e.target.value)}
                className="bg-white border border-slate-400 text-xs h-10 font-medium text-slate-900 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Travel End Date</label>
              <Input
                type="date"
                value={endDate}
                onChange={e => handleEndDateChange(e.target.value)}
                className="bg-white border border-slate-400 text-xs h-10 font-medium text-slate-900 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Number of Days / Nights</label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={noOfDays}
                  onChange={e => {
                    const val = Number(e.target.value.replace(/\D/g, '')) || 1;
                    handleDaysCountChange(val);
                  }}
                  className="bg-white border border-slate-400 text-xs h-10 text-center font-bold text-orange-600 focus-visible:ring-orange-500"
                  title="Days"
                />
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={noOfNights}
                  onChange={e => {
                    const val = Number(e.target.value.replace(/\D/g, '')) || 1;
                    handleNightsCountChange(val);
                  }}
                  className="bg-white border border-slate-400 text-xs h-10 text-center font-bold text-slate-900 focus-visible:ring-orange-500"
                  title="Nights"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-800">Adults / Kids</label>
                {kids > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsKidsModalOpen(true)}
                    className="text-[11px] font-bold text-orange-600 hover:text-orange-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    👶 {kids} {kids === 1 ? 'Child' : 'Kids'} Details
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={adults}
                  onChange={e => {
                    const val = Number(e.target.value.replace(/\D/g, '')) || 0;
                    setAdults(val);
                    if (!isRoomsManuallySet) {
                      setRoomsCount(calculateRecommendedRooms(val, kids, sharingType, kidsDetails));
                    }
                  }}
                  className="bg-white border border-slate-400 text-xs h-10 text-center font-bold text-emerald-800 focus-visible:ring-orange-500"
                  title="Adults"
                  placeholder="2"
                />
                <div className="relative">
                  <Input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={kids}
                    onChange={e => {
                      const val = Number(e.target.value.replace(/\D/g, '')) || 0;
                      handleKidsCountChange(val);
                    }}
                    className="bg-white border border-slate-400 text-xs h-10 text-center font-bold text-slate-900 focus-visible:ring-orange-500 pr-14"
                    title="Kids"
                    placeholder="0"
                  />
                  {kids > 0 && (
                    <button
                      type="button"
                      onClick={() => setIsKidsModalOpen(true)}
                      title="Edit Kids Age & Bed Preferences"
                      className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded bg-orange-100 border border-orange-300 text-orange-800 font-bold hover:bg-orange-200 transition-colors"
                    >
                      Age &amp; Bed
                    </button>
                  )}
                </div>
              </div>
              {kids > 0 && kidsDetails.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {kidsDetails.slice(0, kids).map(k => (
                    <span
                      key={k.childNumber}
                      onClick={() => setIsKidsModalOpen(true)}
                      className="cursor-pointer text-[10px] px-2 py-0.5 rounded-md bg-orange-50 border border-orange-200 text-orange-800 font-medium hover:bg-orange-100 transition-colors"
                      title="Click to edit details"
                    >
                      C{k.childNumber}: {k.age ? `${k.age}y` : 'Age?'} • {k.bedPreference === 'With Bed' ? 'Extra Bed' : k.bedPreference === 'Crib' ? 'Crib' : 'No Bed'}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Row 3: Additional Lead Details: Email, Rooms, Sharing, Style */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Email Address</label>
              <Input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. client@example.com"
                className="bg-white border border-slate-400 text-xs h-10 font-medium text-slate-900 focus-visible:ring-orange-500"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-800">Rooms Count</label>
                <span className="text-[10px] text-slate-500 font-medium">
                  {isRoomsManuallySet ? 'Manual' : 'Auto-Calculated'}
                </span>
              </div>
              <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={roomsCount}
                onChange={e => {
                  const val = Number(e.target.value.replace(/\D/g, '')) || 1;
                  setRoomsCount(val);
                  setIsRoomsManuallySet(true);
                }}
                className="bg-white border border-slate-400 text-xs h-10 text-center font-bold text-slate-900 focus-visible:ring-orange-500"
              />
              {isRoomsManuallySet && (
                <button
                  type="button"
                  onClick={() => {
                    setIsRoomsManuallySet(false);
                    setRoomsCount(calculateRecommendedRooms(adults, kids, sharingType, kidsDetails));
                  }}
                  className="text-[10px] text-orange-600 hover:underline mt-0.5 block font-semibold"
                >
                  ↺ Reset to Auto ({calculateRecommendedRooms(adults, kids, sharingType, kidsDetails)} Rooms)
                </button>
              )}
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Sharing Type</label>
              <select
                value={sharingType}
                onChange={e => {
                  const s = e.target.value;
                  setSharingType(s);
                  if (!isRoomsManuallySet) {
                    setRoomsCount(calculateRecommendedRooms(adults, kids, s, kidsDetails));
                  }
                }}
                className="w-full bg-white border border-slate-400 text-xs h-10 font-semibold text-slate-900 rounded-md px-3 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              >
                <option value="Double Sharing">Double Sharing (2 Adults/Room)</option>
                <option value="Triple Sharing">Triple Sharing (3 Adults/Room)</option>
                <option value="Quad Sharing">Quad Sharing (4 Pax/Room)</option>
                <option value="Single Sharing">Single Sharing (1 Adult/Room)</option>
                <option value="Multiple Rooms">Multiple Rooms</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Travel Style</label>
              <select
                value={travelStyle}
                onChange={e => setTravelStyle(e.target.value)}
                className="w-full bg-white border border-slate-400 text-xs h-10 font-semibold text-slate-900 rounded-md px-3 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              >
                <option value="Family Trip">Family Trip</option>
                <option value="Couples / Honeymoon">Couples / Honeymoon</option>
                <option value="Friends Group">Friends Group</option>
                <option value="Solo Traveler">Solo Traveler</option>
                <option value="Corporate / Group">Corporate / Group</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 2: MASTER DATA & LOOKUP SOURCES (ZOHO CRM / GOOGLE SHEET) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-orange-600" />
                <span id="sec-master-data" className="scroll-mt-32" />2. Master Data &amp; Lookups Catalog
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold uppercase">
                  {dataSource === 'zoho' ? 'Zoho CRM Live Modules' : 'Google Sheet Mode'}
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Activities, Hotels, Room Rates, and Vehicles are automatically fetched to power all subform dropdowns.
              </p>
            </div>

            {/* Source Switcher Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 border border-slate-300 rounded-xl self-start md:self-auto">
              <button
                type="button"
                onClick={() => {
                  setDataSource('zoho');
                  if (!zohoMasterStats) handleFetchZohoMasterData();
                }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${dataSource === 'zoho'
                  ? 'bg-white text-orange-700 shadow-xs border border-orange-200'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Database className="w-3.5 h-3.5 text-orange-600" />
                Zoho CRM Modules (Live)
              </button>
              <button
                type="button"
                onClick={() => setDataSource('sheet')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${dataSource === 'sheet'
                  ? 'bg-white text-emerald-700 shadow-xs border border-emerald-200'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                Google Sheet (URL)
              </button>
            </div>
          </div>

          {dataSource === 'zoho' ? (
            /* ZOHO CRM MASTER MODULES PANEL */
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-orange-50/70 border border-orange-200 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-orange-900 block">Activities &amp; Experiences</span>
                    <span className="text-lg font-extrabold text-orange-700 font-mono">
                      {zohoMasterStats?.activitiesCount ?? Object.values(sheetExpByCity).reduce((a, b) => a + (b?.length || 0), 0)}{' '}
                      <span className="text-xs font-normal text-slate-600">Records</span>
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-orange-200 text-orange-900 font-bold uppercase">
                    Live CRM
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-amber-900 block">Hotel &amp; Room Pricing</span>
                    <span className="text-lg font-extrabold text-amber-700 font-mono">
                      {zohoMasterStats?.hotelsCount ?? Object.values(sheetHotelsByCity).reduce((a, b) => a + (b?.length || 0), 0)}{' '}
                      <span className="text-xs font-normal text-slate-600">Properties</span>
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-200 text-amber-900 font-bold uppercase">
                    Live CRM
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-emerald-900 block">Vehicles &amp; Capacities</span>
                    <span className="text-lg font-extrabold text-emerald-700 font-mono">
                      {zohoVehicles.length || 5}{' '}
                      <span className="text-xs font-normal text-slate-600">Fleets</span>
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-200 text-emerald-900 font-bold uppercase">
                    Live CRM
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                <div className="text-xs text-slate-600 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>
                    Directly synced with Zoho CRM modules: <strong>Activities_and_Experiences</strong>, <strong>Hotel</strong>, and <strong>Vehicles</strong>.
                  </span>
                </div>

                <Button
                  onClick={() => handleFetchZohoMasterData(true)}
                  disabled={loadingZohoMaster}
                  size="sm"
                  className="h-9 px-4 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shrink-0 shadow-xs flex items-center justify-center gap-2"
                >
                  {loadingZohoMaster ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Syncing with Zoho...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh Zoho Master Data
                    </>
                  )}
                </Button>
              </div>

              {zohoMasterError && (
                <div className="p-3 bg-red-50 border border-red-300 rounded-xl text-xs text-red-700 font-semibold">
                  ⚠ {zohoMasterError}
                </div>
              )}
            </div>
          ) : (
            /* GOOGLE SHEET PANEL */
            <div>
              <div className="flex flex-col sm:flex-row gap-3 mb-3">
                <Input
                  type="text"
                  placeholder="https://docs.google.com/spreadsheets/d/your-sheet-id/edit"
                  value={sheetUrl}
                  onChange={e => setSheetUrl(e.target.value)}
                  className="bg-white border border-slate-400 text-slate-900 placeholder:text-slate-500 text-sm h-11 font-medium focus-visible:ring-emerald-500 rounded-xl"
                />
                <Button
                  onClick={() => handleFetchSheetData()}
                  disabled={connectingSheet}
                  className="h-11 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shrink-0 shadow-sm transition-all flex items-center gap-2"
                >
                  {connectingSheet ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Loading Sheet Lookups...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Refresh Sheet Lookups
                    </>
                  )}
                </Button>
              </div>

              {sheetSuccessMsg && (
                <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-800 font-semibold mb-3">
                  {sheetSuccessMsg}
                </div>
              )}

              {sheetError && (
                <div className="p-3 bg-red-50 border border-red-300 rounded-xl text-xs text-red-700 mb-3 font-semibold">
                  {sheetError}
                </div>
              )}
            </div>
          )}
        </div>

        {/* SECTION 3: DESTINATION & HOTELS CONFIGURATION */}
        <div className="space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 border-b border-slate-300 pb-3">
              <Compass className="w-4 h-4 text-orange-600" />
              <span id="sec-destination" className="scroll-mt-32" />3. Destination &amp; Transport Configuration
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Select Destination (Lookup)
                </label>
                <LookupField
                  value={destination}
                  onChange={val => setDestination(val)}
                  options={destinationOptions}
                  placeholder="Select Destination..."
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Cities in Day Grid will filter based on this!
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Hotel Category (All Hotels)
                </label>
                <select
                  value={masterHotelCategory}
                  onChange={e => handleMasterHotelCategoryChange(e.target.value)}
                  className="w-full bg-white border border-slate-400 text-slate-900 font-bold text-xs h-9 rounded-md px-2.5 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                >
                  {HOTEL_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value="All">All Categories</option>
                </select>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Auto-updates category for all hotels below!
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Vehicle / Transport (Zoho CRM)</label>
                <LookupField
                  value={vehicleType}
                  onChange={val => setVehicleType(val)}
                  options={vehicleOptions}
                  placeholder="Select or type vehicle..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Meal Plan (Select to Auto-Apply to All Days)
                </label>
                <div className="space-y-1.5">
                  <select
                    value={
                      [
                        'Breakfast & Dinner (MAP)',
                        'Breakfast & Dinner',
                        'Breakfast Only (CP)',
                        'Breakfast Only',
                        'All Meals (AP) - Breakfast, Lunch & Dinner',
                        'All Meals',
                        'Breakfast, Lunch & Dinner',
                        'Room Only (EP)',
                        'Room Only',
                        'Jain Breakfast & Dinner',
                        'Jain All Meals'
                      ].includes(mealPlan)
                        ? mealPlan
                        : 'custom'
                    }
                    onChange={e => {
                      if (e.target.value === 'custom') {
                        // User wants custom
                      } else {
                        handleMealPlanChange(e.target.value);
                      }
                    }}
                    className="w-full bg-white border border-slate-400 text-slate-900 font-bold text-xs h-9 rounded-md px-2 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 cursor-pointer shadow-xs"
                  >
                    <option value="Breakfast & Dinner (MAP)">🍽️ Breakfast & Dinner (MAP)</option>
                    <option value="Breakfast Only (CP)">☕ Breakfast Only (CP)</option>
                    <option value="All Meals (AP) - Breakfast, Lunch & Dinner">🍱 All Meals (AP) - Breakfast, Lunch & Dinner</option>
                    <option value="Room Only (EP)">🛏️ Room Only (EP) - No Meals</option>
                    <option value="Jain Breakfast & Dinner">🌱 Jain Breakfast & Dinner</option>
                    <option value="Jain All Meals">🌱 Jain All Meals (Breakfast, Lunch & Dinner)</option>
                    <option value="custom">✏️ Custom / Specific Plan...</option>
                  </select>

                  {(![
                    'Breakfast & Dinner (MAP)',
                    'Breakfast & Dinner',
                    'Breakfast Only (CP)',
                    'Breakfast Only',
                    'All Meals (AP) - Breakfast, Lunch & Dinner',
                    'All Meals',
                    'Breakfast, Lunch & Dinner',
                    'Room Only (EP)',
                    'Room Only',
                    'Jain Breakfast & Dinner',
                    'Jain All Meals'
                  ].includes(mealPlan)) && (
                      <Input
                        type="text"
                        value={mealPlan}
                        onChange={e => handleMealPlanChange(e.target.value)}
                        placeholder="e.g. Jain Breakfast only, Dinner at local cafe"
                        className="w-full bg-white border border-amber-400 text-slate-900 font-medium text-xs h-8 rounded-md px-3 focus:outline-none focus:border-sky-500"
                      />
                    )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Destination Type</label>
                <select
                  value={destinationType}
                  onChange={e => setDestinationType(e.target.value)}
                  className="w-full bg-white border border-slate-400 text-slate-900 font-medium text-xs h-9 rounded-md px-3 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                >
                  <option value="India">India (Domestic)</option>
                  <option value="International">International</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 4: HOTELS 1 TO 6 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Hotel className="w-4 h-4 text-orange-400" />
                  <span id="sec-hotels" className="scroll-mt-32" />4. Hotel Stays (Categorized by City 2 Night Stays)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Hotel cities and night counts are auto-calculated directly from <strong>City 2</strong> (night stay destination) of each day. You can also customize them manually.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Sync from City 2 Button */}
                <Button
                  type="button"
                  onClick={() => {
                    setIsHotelsManuallyCustomized(false);
                    const rowsToUse = creationMode === 'manual'
                      ? manualDays.map(d => ({ city: d.fromCity, city2: d.toCity }))
                      : dayRows;
                    const derived = deriveHotelsFromDayRows(rowsToUse, noOfNights, masterHotelCategory);
                    if (derived.length > 0) setHotels(derived);
                  }}
                  variant="outline"
                  size="sm"
                  className="h-9 text-xs border border-blue-500/50 text-blue-400 hover:bg-blue-950/40 bg-slate-950 rounded-xl flex items-center gap-1.5 font-bold shadow-xs cursor-pointer"
                  title="Re-calculate hotel cities and nights based on City 2 of the itinerary"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
                  Sync from City 2
                </Button>

                {/* Master Hotel Category Quick Selector */}
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl shadow-xs">
                  <span className="text-xs font-extrabold text-orange-400 whitespace-nowrap flex items-center gap-1">
                    <Hotel className="w-3.5 h-3.5 text-orange-400" />
                    Category for All:
                  </span>
                  <select
                    value={masterHotelCategory}
                    onChange={e => handleMasterHotelCategoryChange(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-white font-extrabold text-xs h-8 rounded-lg px-2.5 shadow-xs focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    {HOTEL_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                    <option value="All">All Categories</option>
                  </select>
                </div>

                {hotels.length < 6 && (
                  <Button
                    onClick={addHotel}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-orange-500/50 text-orange-400 hover:bg-orange-950/40 bg-slate-950 rounded-xl flex items-center gap-1.5 font-bold shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Hotel
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {hotels.map((h, idx) => {
                const hBreakdown = quotationCalculations.hotelBreakdowns?.find((hb: any) => hb.hotelIndex === idx + 1) || quotationCalculations.hotelBreakdowns?.[idx];
                return (
                  <div key={idx} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl relative shadow-xl">
                    <div className="flex items-center justify-between mb-3 border-b border-slate-800/80 pb-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                          <Hotel className="w-4 h-4 text-orange-400" />
                          Hotel #{idx + 1}
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 font-black">
                            {h.category || masterHotelCategory || 'Deluxe'}
                          </span>
                        </span>
                        {h.stayDates && (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-mono font-bold">
                            📅 {h.stayDates}
                          </span>
                        )}
                      </div>
                      {hotels.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeHotel(idx)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-900 transition-all cursor-pointer"
                          title="Remove Hotel"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
                      <div className="lg:col-span-2">
                        <label className="block text-xs font-black text-slate-200 mb-1.5 tracking-wide">
                          City ({destination})
                        </label>
                        <LookupField
                          value={h.city}
                          onChange={val => updateHotel(idx, 'city', val)}
                          options={availableCitiesForDestination}
                          placeholder="Select City..."
                        />
                      </div>

                      <div className="lg:col-span-2">
                        <label className="block text-xs font-black text-slate-200 mb-1.5 tracking-wide">
                          Hotel Category
                        </label>
                        <select
                          value={h.category || masterHotelCategory || 'Deluxe'}
                          onChange={e => updateHotel(idx, 'category', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white font-bold text-xs h-9 rounded-xl px-2.5 focus:outline-none focus:border-orange-500 cursor-pointer"
                        >
                          {HOTEL_CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                          <option value="All">All Categories</option>
                        </select>
                      </div>

                      <div className="lg:col-span-4">
                        <label className="block text-xs font-black text-slate-200 mb-1.5 tracking-wide">
                          Hotel / Property Name ({h.category || masterHotelCategory || 'Deluxe'})
                        </label>
                        <LookupField
                          value={h.hotelName}
                          onChange={(val, meta) => updateHotel(idx, 'hotelName', val, meta)}
                          options={getHotelsLookupForCity(h.city, h.category)}
                          placeholder={`Select ${h.category || masterHotelCategory} Hotel...`}
                        />
                        {h.hotelName ? (
                          <div className="mt-1.5 flex items-center gap-1.5 text-xs font-mono">
                            <span className="font-semibold text-slate-400">Rate:</span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-amber-950/80 text-amber-300 font-bold border border-amber-600/50">
                              Base: ₹{Number(hBreakdown?.matchedRate || h.basePrice || 0).toLocaleString('en-IN')} / Extra Bed: ₹{Number(hBreakdown?.extraBedRate || h.extraBedPrice || 0).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ) : (
                          <div className="mt-1.5 text-xs text-slate-500 font-mono italic">
                            Rate: ₹0 (No hotel selected)
                          </div>
                        )}
                      </div>

                      <div className="lg:col-span-3">
                        <label className="block text-xs font-black text-slate-200 mb-1.5 tracking-wide">Room Category</label>
                        <LookupField
                          value={h.roomCategory}
                          onChange={(val, meta) => updateHotel(idx, 'roomCategory', val, meta)}
                          options={getRoomCategoriesForHotel(h.hotelName, h.city)}
                          placeholder={h.hotelName ? "Select Room Category..." : "Select Hotel first..."}
                        />
                      </div>

                      <div className="lg:col-span-1">
                        <label className="block text-xs font-black text-slate-200 mb-1.5 tracking-wide">Nights</label>
                        <Input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={h.nights === 0 ? '' : h.nights}
                          onChange={e => {
                            const sanitized = e.target.value.replace(/\D/g, '');
                            updateHotel(idx, 'nights', sanitized === '' ? 1 : Number(sanitized));
                          }}
                          className="bg-slate-900 border border-slate-700 text-xs h-9 text-center font-bold text-white rounded-xl focus-visible:ring-orange-500"
                        />
                      </div>
                    </div>

                    {/* Individual Hotel Cost Breakdown & Total */}
                    <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                        <span className="font-bold text-slate-400">Cost Calculation:</span>
                        {h.hotelName && Number(hBreakdown?.singleHotelTotal || 0) > 0 ? (
                          <>
                            <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-slate-200 font-mono shadow-xs">
                              Base: ₹{Number(hBreakdown?.matchedRate || 0).toLocaleString('en-IN')} × {h.nights} Nts × {quotationCalculations.rooms} Rms = <strong className="text-amber-400 font-black">₹{Number(hBreakdown?.hotelRoomTotal || 0).toLocaleString('en-IN')}</strong>
                            </span>
                            {Number(hBreakdown?.extraBedCost || 0) > 0 && (
                              <span className="bg-orange-950/80 border border-orange-700/60 px-2.5 py-1 rounded-lg text-orange-300 font-mono shadow-xs">
                                Extra Bed: ₹{Number(hBreakdown?.extraBedRate || 0).toLocaleString('en-IN')} × {quotationCalculations.billableExtraBeds} EB × {h.nights} Nts = <strong className="text-orange-400 font-black">₹{Number(hBreakdown?.extraBedCost || 0).toLocaleString('en-IN')}</strong>
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-slate-500 italic font-mono text-xs bg-slate-900/60 border border-slate-800/80 px-2.5 py-1 rounded-lg">
                            ₹0 (Select a hotel to calculate cost)
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 ml-auto">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-wider">Hotel #{idx + 1} Total:</span>
                        <span className={`text-sm font-black px-3.5 py-1.5 rounded-xl font-mono shadow-md ${h.hotelName && Number(hBreakdown?.singleHotelTotal || 0) > 0 ? 'text-emerald-400 bg-emerald-950/90 border border-emerald-500/70' : 'text-slate-400 bg-slate-900 border border-slate-800'}`}>
                          ₹{Number(hBreakdown?.singleHotelTotal || 0).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ZOHO FIXED ITINERARY TEMPLATE LOADER */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center shrink-0 shadow-sm">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex flex-wrap items-center gap-2">
                    Load Pre-saved Itinerary from Zoho CRM
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-extrabold uppercase">
                      Zoho Itineraries Module
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRefreshZohoFixedItineraries(true)}
                      disabled={isRefreshingFixedItineraries}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-orange-400 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 transition-all cursor-pointer shadow-xs active:scale-95 disabled:opacity-60"
                      title="Fetch latest itineraries created in Zoho CRM Products"
                    >
                      <RefreshCw className={`w-3 h-3 text-orange-400 ${isRefreshingFixedItineraries ? 'animate-spin' : ''}`} />
                      {isRefreshingFixedItineraries ? 'Syncing...' : 'Sync from Zoho'}
                    </button>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Select a fixed itinerary to auto-populate all Days, Cities, Guided Tours, En-route spots, Experiences &amp; Descriptions directly into the grid!
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                <div className="flex flex-col gap-1">
                  <select
                    value={selectedFixedItineraryId}
                    onChange={e => setSelectedFixedItineraryId(e.target.value)}
                    className="bg-slate-950 border border-slate-700 text-white font-bold text-xs h-10 rounded-xl px-3 min-w-[300px] focus:outline-none focus:border-orange-500 shadow-xs cursor-pointer"
                  >
                    <option value="">
                      {filteredZohoFixedItineraries.length > 0
                        ? `-- Select ${destination} Itinerary from Zoho (${filteredZohoFixedItineraries.length}) --`
                        : `-- No itineraries found for ${destination} (Click Show All below) --`}
                    </option>
                    {filteredZohoFixedItineraries.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.name} {item.destination ? `(${item.destination})` : ''}
                      </option>
                    ))}
                  </select>

                  {/* Filter Status Badge & Toggle */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                    <span>
                      {showAllZohoFixedItineraries
                        ? `Showing all (${zohoFixedItineraries.length})`
                        : `Filtered for ${destination} (${filteredZohoFixedItineraries.length} of ${zohoFixedItineraries.length})`}
                    </span>
                    {zohoFixedItineraries.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAllZohoFixedItineraries(!showAllZohoFixedItineraries)}
                        className="text-orange-400 hover:text-orange-300 font-bold underline cursor-pointer ml-2"
                      >
                        {showAllZohoFixedItineraries ? `Filter strictly for ${destination}` : 'Show All'}
                      </button>
                    )}
                  </div>
                </div>

                <Button
                  onClick={() => handleApplyZohoFixedItinerary()}
                  disabled={!selectedFixedItineraryId || loadingZohoFixed}
                  className="h-10 px-5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  {loadingZohoFixed ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Loading Itinerary...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Load Itinerary into Grid
                    </>
                  )}
                </Button>
              </div>
            </div>

            {zohoFixedMsg && (
              <div
                className={`mt-3 p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${zohoFixedMsg.type === 'success'
                  ? 'bg-emerald-950/80 border-emerald-700/60 text-emerald-300'
                  : 'bg-red-950/80 border-red-700/60 text-red-300'
                  }`}
              >
                {zohoFixedMsg.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {zohoFixedMsg.text}
              </div>
            )}
          </div>

          {/* SECTION 4.5: FLIGHT DETAILS & DEDICATED SEPARATE HOTEL COST */}
          <div className="space-y-6">
            {/* FLIGHT QUOTATIONS CARD */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-300 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-300 flex items-center justify-center text-sky-700">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      Flight Quotations &amp; Sector Details
                      {flightQuotations.length > 0 && (
                        <span className="text-xs bg-sky-100 text-sky-800 border border-sky-300 px-2 py-0.5 rounded-full font-bold">
                          {flightQuotations.reduce((acc, fq) => acc + (fq.sectors?.length || 0), 0)} Sectors Included
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Airlines, flight numbers, timings, cabin class (e.g. Business Class Stretch Plus) &amp; airfare.
                    </p>
                  </div>
                </div>

                {flightQuotations.length === 0 ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setFlightQuotations([
                        {
                          optionTitle: 'Round-Trip Flight Option',
                          totalPrice: 0,
                          paxDetails: `${adults} Adults${kids > 0 ? `, ${kids} Kids` : ''}`,
                          sectors: [
                            {
                              fromCity: departureCity || 'Departure Airport',
                              toCity: destination || 'Arrival Airport',
                              airline: 'IndiGo',
                              flightNumber: '',
                              departureDate: startDate || '',
                              departureTime: '',
                              arrivalDate: startDate || '',
                              arrivalTime: '',
                              duration: '',
                              stops: 'Direct / Non-stop',
                              cabinClass: 'Economy Class',
                              baggage: '15 Kg + 7 Kg Cabin',
                              journeyType: 'Onward Journey'
                            }
                          ]
                        }
                      ]);
                    }}
                    className="border-sky-300 text-sky-700 hover:bg-sky-50 text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> + Add Flight Details
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setFlightQuotations([])}
                    className="border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" /> Remove Flights Section
                  </Button>
                )}
              </div>

              {flightQuotations.length === 0 ? (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-500">
                  No flights added. AI will automatically populate this section when flight ticket screenshots or details are uploaded above!
                </div>
              ) : (
                <div className="space-y-6">
                  {flightQuotations.map((fq, fqIdx) => (
                    <div key={fqIdx} className="border border-sky-200 rounded-2xl p-4 bg-sky-50/30 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Flight Option Title</label>
                          <Input
                            value={fq.optionTitle || ''}
                            onChange={(e) => {
                              const updated = [...flightQuotations];
                              updated[fqIdx].optionTitle = e.target.value;
                              setFlightQuotations(updated);
                            }}
                            placeholder="e.g. Business Class Stretch Plus Flight"
                            className="bg-white border-slate-300 text-xs font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Total Airfare (₹)</label>
                          <Input
                            type="number"
                            value={fq.totalPrice || ''}
                            onChange={(e) => {
                              const updated = [...flightQuotations];
                              updated[fqIdx].totalPrice = Number(e.target.value) || 0;
                              setFlightQuotations(updated);
                            }}
                            placeholder="e.g. 735294"
                            className="bg-white border-slate-300 text-xs font-bold text-emerald-700"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Pax Coverage</label>
                          <Input
                            value={fq.paxDetails || ''}
                            onChange={(e) => {
                              const updated = [...flightQuotations];
                              updated[fqIdx].paxDetails = e.target.value;
                              setFlightQuotations(updated);
                            }}
                            placeholder="e.g. 3 Adults, 2 Children (Round-Trip)"
                            className="bg-white border-slate-300 text-xs font-medium"
                          />
                        </div>
                      </div>

                      {/* Sectors / Flight Legs */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                          <span>Flight Sectors / Legs:</span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...flightQuotations];
                              updated[fqIdx].sectors = [
                                ...(updated[fqIdx].sectors || []),
                                {
                                  fromCity: destination || '',
                                  toCity: departureCity || '',
                                  airline: 'IndiGo',
                                  flightNumber: '',
                                  departureDate: endDate || '',
                                  departureTime: '',
                                  arrivalDate: endDate || '',
                                  arrivalTime: '',
                                  duration: '',
                                  stops: 'Direct / Non-stop',
                                  cabinClass: 'Economy Class',
                                  baggage: '15 Kg + 7 Kg Cabin',
                                  journeyType: 'Return Journey'
                                }
                              ];
                              setFlightQuotations(updated);
                            }}
                            className="text-xs text-sky-700 hover:text-sky-900 font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> + Add Sector (Return / Connecting)
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {(fq.sectors || []).map((sec, secIdx) => (
                            <div
                              key={secIdx}
                              className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs space-y-2 relative"
                            >
                              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700">
                                  Sector #{secIdx + 1} • {sec.journeyType || 'Journey'}
                                </span>
                                {(fq.sectors || []).length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors = updated[fqIdx].sectors.filter((_, i) => i !== secIdx);
                                      setFlightQuotations(updated);
                                    }}
                                    className="text-slate-400 hover:text-red-600 p-0.5 cursor-pointer"
                                    title="Remove sector"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                <div>
                                  <label className="text-[10px] text-slate-500 font-bold">Airline</label>
                                  <Input
                                    value={sec.airline || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].airline = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    className="h-7 text-xs bg-slate-50"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-slate-500 font-bold">Flight No.</label>
                                  <Input
                                    value={sec.flightNumber || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].flightNumber = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    placeholder="6E-1339"
                                    className="h-7 text-xs bg-slate-50 font-mono"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-slate-500 font-bold">From (Code)</label>
                                  <Input
                                    value={sec.fromCode || sec.fromCity || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].fromCode = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    placeholder="BOM"
                                    className="h-7 text-xs bg-slate-50 uppercase"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-slate-500 font-bold">To (Code)</label>
                                  <Input
                                    value={sec.toCode || sec.toCity || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].toCode = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    placeholder="SIN"
                                    className="h-7 text-xs bg-slate-50 uppercase"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                <div>
                                  <label className="text-[10px] text-slate-500 font-bold">Dep Time</label>
                                  <Input
                                    value={sec.departureTime || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].departureTime = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    placeholder="10:15"
                                    className="h-7 text-xs bg-slate-50 font-mono"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] text-slate-500 font-bold">Arr Time</label>
                                  <Input
                                    value={sec.arrivalTime || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].arrivalTime = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    placeholder="18:35"
                                    className="h-7 text-xs bg-slate-50 font-mono"
                                  />
                                </div>
                                <div className="sm:col-span-2">
                                  <label className="text-[10px] text-slate-500 font-bold">Cabin Class</label>
                                  <Input
                                    value={sec.cabinClass || ''}
                                    onChange={(e) => {
                                      const updated = [...flightQuotations];
                                      updated[fqIdx].sectors[secIdx].cabinClass = e.target.value;
                                      setFlightQuotations(updated);
                                    }}
                                    placeholder="e.g. Business Class Stretch Plus"
                                    className="h-7 text-xs bg-slate-50 font-semibold text-purple-700"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DEDICATED SEPARATE HOTEL COST CARD */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-300 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      Dedicated Hotel Quotation (Separate Costing)
                      {hotelCostDetails && (
                        <span className="text-xs bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full font-bold">
                          ₹{Number(hotelCostDetails.totalCost || 0).toLocaleString('en-IN')}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Agar client ko land package se alag luxury hotel ka quotation dikhana hai (e.g. Marina Bay Sands).
                    </p>
                  </div>
                </div>

                {!hotelCostDetails ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setHotelCostDetails({
                        hotelName: destination === 'Singapore' ? 'Marina Bay Sands Singapore' : 'Luxury 5-Star Hotel',
                        rating: '5-Star Luxury',
                        checkIn: startDate || 'Check-in Date',
                        checkOut: endDate || 'Check-out Date',
                        nights: noOfNights || 4,
                        roomsCount: 1,
                        roomCategory: 'Sands Premier Room Harbour View',
                        paxDetails: `${adults} Adults${kids > 0 ? `, ${kids} Kids` : ''}`,
                        totalCost: 0,
                        inclusions: ['Daily Breakfast at RISE Restaurant', 'Infinity Pool Access'],
                        note: 'Booking subject to real-time hotel availability at time of confirmation.'
                      });
                    }}
                    className="border-amber-300 text-amber-800 hover:bg-amber-50 text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> + Add Separate Hotel Cost
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setHotelCostDetails(null)}
                    className="border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" /> Remove Separate Hotel Cost
                  </Button>
                )}
              </div>

              {hotelCostDetails ? (
                <div className="p-4 bg-amber-50/40 border border-amber-200 rounded-2xl space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Hotel Name</label>
                      <Input
                        value={hotelCostDetails.hotelName || ''}
                        onChange={(e) => {
                          setHotelCostDetails({ ...hotelCostDetails, hotelName: e.target.value });
                        }}
                        placeholder="e.g. Marina Bay Sands Singapore"
                        className="bg-white border-slate-300 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Room Category</label>
                      <Input
                        value={hotelCostDetails.roomCategory || ''}
                        onChange={(e) => {
                          setHotelCostDetails({ ...hotelCostDetails, roomCategory: e.target.value });
                        }}
                        placeholder="e.g. Sands Premier Room Harbour View"
                        className="bg-white border-slate-300 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Total Hotel Cost (₹)</label>
                      <Input
                        type="number"
                        value={hotelCostDetails.totalCost || ''}
                        onChange={(e) => {
                          setHotelCostDetails({ ...hotelCostDetails, totalCost: Number(e.target.value) || 0 });
                        }}
                        placeholder="e.g. 544000"
                        className="bg-white border-slate-300 text-xs font-extrabold text-amber-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Star Rating</label>
                      <Input
                        value={hotelCostDetails.rating || '5-Star Luxury'}
                        onChange={(e) => {
                          setHotelCostDetails({ ...hotelCostDetails, rating: e.target.value });
                        }}
                        placeholder="5-Star Luxury"
                        className="bg-white border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Nights</label>
                      <Input
                        type="number"
                        value={hotelCostDetails.nights || 1}
                        onChange={(e) => {
                          setHotelCostDetails({ ...hotelCostDetails, nights: Number(e.target.value) || 1 });
                        }}
                        className="bg-white border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">Special Hotel Note</label>
                      <Input
                        value={hotelCostDetails.note || ''}
                        onChange={(e) => {
                          setHotelCostDetails({ ...hotelCostDetails, note: e.target.value });
                        }}
                        placeholder="e.g. Rates subject to dynamic seasonal fluctuation"
                        className="bg-white border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-500">
                  Land package includes default hotel stays. If a separate hotel quotation is uploaded via AI, it will appear here.
                </div>
              )}
            </div>
          </div>

          {/* SECTION 5: DAY-WISE ITINERARY (SWITCHABLE: MANUAL POINTS MODE vs SHEET SUBFORM VIEW) */}
          {creationMode === 'manual' ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <PenTool className="w-4 h-4 text-sky-400" />
                    <span id="sec-days" className="scroll-mt-32" />5. Day-by-Day Itinerary (Manual Points Mode)
                    <span className="text-[10px] font-extrabold bg-sky-950 text-sky-300 border border-sky-700/60 px-2.5 py-0.5 rounded-full uppercase">
                      Custom Highlights
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Each day has custom narrative headings, route movements, and exact milestone sightseeing points. Fits cleanly on all screens.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold text-slate-300 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
                    {manualDays.length} Days Planned
                  </span>
                  <Button
                    type="button"
                    onClick={handleRegenerateAllDayTitles}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-amber-500/50 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 hover:from-amber-500/30 hover:to-orange-500/30 text-amber-200 font-bold rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer transition active:scale-95"
                    title="Generate catchy, luxury narrative headings for all days based on route & sightseeing"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Generate / Regenerate Day Headings
                  </Button>
                  <Button
                    type="button"
                    onClick={addManualDay}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-sky-500 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Day
                  </Button>
                </div>
              </div>

              {/* Responsive Day Cards (Zero Horizontal Scrollbar!) */}
              <div className="space-y-4">
                {manualDays.map((day, dIdx) => (
                  <div
                    key={dIdx}
                    className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4 transition-all hover:border-sky-500/40"
                  >
                    {/* Day Top Bar: Badge, Title Input, Meals, Guide, Day Actions */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                      <div className="flex items-center gap-3 flex-1 min-w-[280px]">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-blue-500 text-white font-black flex items-center justify-center text-sm shrink-0 shadow-md">
                          D{day.dayNumber}
                        </div>
                        <div className="flex-1">
                          <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">
                            Day {day.dayNumber} Narrative Title / Heading
                          </label>
                          <div className="flex items-center gap-1.5">
                            <Input
                              type="text"
                              value={day.title}
                              onChange={e => updateManualDay(dIdx, 'title', e.target.value)}
                              placeholder={`e.g. Day ${day.dayNumber}: Arrival & Exploration`}
                              className="text-xs h-9 bg-slate-900 border border-slate-700 text-white font-semibold focus-visible:ring-sky-500 rounded-xl w-full"
                            />
                            <button
                              type="button"
                              onClick={() => handleRegenerateSingleDayTitle(dIdx)}
                              className="h-9 px-2.5 text-slate-400 hover:text-amber-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition cursor-pointer shrink-0 flex items-center gap-1"
                              title="Regenerate this day's heading from route & sightseeing"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                              <span className="text-[10px] font-bold hidden sm:inline">Regen</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Meals, Guide & Day Controls */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        {/* Meal Toggles */}
                        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                          <span className="text-[10px] text-slate-400 font-bold px-1.5 uppercase">Meals:</span>
                          <button
                            type="button"
                            onClick={() => toggleManualMeal(dIdx, 'breakfast')}
                            className={`w-7 h-7 rounded-lg text-xs font-black transition-all cursor-pointer ${day.breakfast
                              ? 'bg-sky-600 text-white shadow-xs'
                              : 'text-slate-400 hover:text-white bg-slate-800/50'
                              }`}
                            title={day.breakfast ? 'Breakfast Included' : 'No Breakfast'}
                          >
                            B
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleManualMeal(dIdx, 'lunch')}
                            className={`w-7 h-7 rounded-lg text-xs font-black transition-all cursor-pointer ${day.lunch
                              ? 'bg-sky-600 text-white shadow-xs'
                              : 'text-slate-400 hover:text-white bg-slate-800/50'
                              }`}
                            title={day.lunch ? 'Lunch Included' : 'No Lunch'}
                          >
                            L
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleManualMeal(dIdx, 'dinner')}
                            className={`w-7 h-7 rounded-lg text-xs font-black transition-all cursor-pointer ${day.dinner
                              ? 'bg-sky-600 text-white shadow-xs'
                              : 'text-slate-400 hover:text-white bg-slate-800/50'
                              }`}
                            title={day.dinner ? 'Dinner Included' : 'No Dinner'}
                          >
                            D
                          </button>
                        </div>

                        {/* Guide Toggle */}
                        <button
                          type="button"
                          onClick={() => toggleManualGuide(dIdx)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${day.guidedTour
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-xs'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                            }`}
                        >
                          <span>Guide:</span>
                          <span className="font-extrabold">{day.guidedTour ? 'Yes ✓' : 'No'}</span>
                        </button>

                        {/* Day Reorder / Delete */}
                        <div className="flex items-center gap-1 border-l border-slate-800 pl-2">
                          <button
                            type="button"
                            disabled={dIdx === 0}
                            onClick={() => moveManualDay(dIdx, -1)}
                            className="text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed p-1.5 rounded-lg hover:bg-slate-800 transition"
                            title="Move Up"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={dIdx === manualDays.length - 1}
                            onClick={() => moveManualDay(dIdx, 1)}
                            className="text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed p-1.5 rounded-lg hover:bg-slate-800 transition"
                            title="Move Down"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={manualDays.length <= 1}
                            onClick={() => deleteManualDay(dIdx)}
                            className="text-slate-400 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed p-1.5 rounded-lg hover:bg-red-950/40 transition"
                            title="Delete Day"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Route Row: From City, En-Route Stops, To City */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                          From City (Start)
                        </label>
                        <Input
                          type="text"
                          value={day.fromCity}
                          onChange={e => updateManualDay(dIdx, 'fromCity', e.target.value)}
                          placeholder="e.g. Chandigarh / Colombo"
                          className="text-xs h-9 bg-slate-950 border border-slate-700 text-white rounded-xl shadow-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                          En-Route Stops (Optional)
                        </label>
                        <div className="space-y-1.5">
                          {day.enRouteStops.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {day.enRouteStops.map((stop, sIdx) => (
                                <span
                                  key={sIdx}
                                  className="inline-flex items-center gap-1 text-[11px] bg-slate-800 text-slate-200 px-2 py-0.5 rounded-lg border border-slate-700 font-medium"
                                >
                                  {stop}
                                  <button
                                    type="button"
                                    onClick={() => removeManualEnRouteStop(dIdx, sIdx)}
                                    className="text-slate-400 hover:text-red-400 text-xs font-bold ml-0.5"
                                  >
                                    ×
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <input
                              type="text"
                              placeholder="e.g. Sissu Lake, Atal Tunnel"
                              id={`manual-enroute-${dIdx}`}
                              onKeyDown={e => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  const target = e.currentTarget;
                                  if (target.value.trim()) {
                                    addManualEnRouteStop(dIdx, target.value.trim());
                                    target.value = '';
                                  }
                                }
                              }}
                              className="text-xs h-9 px-3 bg-slate-950 border border-slate-700 text-white rounded-xl flex-1 min-w-0"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const el = document.getElementById(`manual-enroute-${dIdx}`) as HTMLInputElement;
                                if (el && el.value.trim()) {
                                  addManualEnRouteStop(dIdx, el.value.trim());
                                  el.value = '';
                                }
                              }}
                              className="text-xs font-bold text-sky-400 hover:text-sky-300 bg-slate-800 px-3 py-2 rounded-xl shrink-0 border border-slate-700 cursor-pointer"
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                          To / Night Stay City
                        </label>
                        <Input
                          type="text"
                          value={day.toCity}
                          onChange={e => updateManualDay(dIdx, 'toCity', e.target.value)}
                          placeholder="e.g. Manali / Kaza"
                          className="text-xs h-9 bg-slate-950 border border-slate-700 text-white rounded-xl shadow-none"
                        />
                      </div>
                    </div>

                    {/* Sightseeing & Milestone Points */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-extrabold text-sky-400 uppercase tracking-wide flex items-center gap-1.5">
                          <span>✦</span> Sightseeing Points &amp; Activities ({day.sightseeingPoints.length} points)
                        </label>
                        <span className="text-[10px] text-slate-500 font-medium hidden sm:inline">
                          Press Enter on any point to quickly add the next point
                        </span>
                      </div>

                      <div className="space-y-2">
                        {day.sightseeingPoints.map((point, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-2 w-full">
                            <span className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-bold flex items-center justify-center shrink-0">
                              {pIdx + 1}
                            </span>
                            <Input
                              type="text"
                              value={point}
                              onChange={e => updateManualSightseeingPoint(dIdx, pIdx, e.target.value)}
                              onKeyDown={e => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  addManualSightseeingPoint(dIdx);
                                }
                              }}
                              placeholder={`Point ${pIdx + 1}: e.g. Visit Hadimba Devi Temple surrounded by cedar forests...`}
                              className="h-9 text-xs bg-slate-900 border border-slate-700 text-slate-100 rounded-xl flex-1 shadow-none focus-visible:ring-sky-500 font-medium"
                            />
                            <button
                              type="button"
                              onClick={() => deleteManualSightseeingPoint(dIdx, pIdx)}
                              className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-800 transition-colors shrink-0"
                              title="Delete point"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => addManualSightseeingPoint(dIdx)}
                          className="text-xs font-bold text-sky-400 hover:text-sky-300 bg-sky-950/60 border border-sky-800/80 px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer transition shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+ Add Sightseeing Point</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Add Day Button */}
              <div className="flex justify-end pt-2">
                <Button
                  type="button"
                  onClick={addManualDay}
                  variant="outline"
                  size="sm"
                  className="h-10 text-xs border border-sky-500 text-sky-300 hover:bg-sky-950/60 bg-slate-950 font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-sky-400" />
                  Add Another Day
                </Button>
              </div>

              {/* Wanderphilia Moments (Curated Pure Experiences ONLY) */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div>
                    <h4 className="text-sm font-extrabold text-amber-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      Wanderphilia Moments (Pure Experiences Only)
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      These appear as highlighted experience cards on the official proposal. Strictly authentic travel experiences (no transit/food boilerplate).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addCustomMoment}
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-950/60 border border-amber-800/80 px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    + Add Moment
                  </button>
                </div>

                <div className="space-y-2">
                  {customMoments.map((moment, mIdx) => (
                    <div key={mIdx} className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center justify-center shrink-0">
                        ✦
                      </span>
                      <Input
                        type="text"
                        value={moment}
                        onChange={e => updateCustomMoment(mIdx, e.target.value)}
                        placeholder="e.g. Tandem Paragliding Flight from World-Renowned Takeoff Site..."
                        className="h-9 text-xs bg-slate-900 border border-slate-700 text-slate-100 rounded-xl flex-1 shadow-none focus-visible:ring-amber-500 font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => deleteCustomMoment(mIdx)}
                        className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-800 transition-colors shrink-0"
                        title="Delete moment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              {/* Top Bar with Live Per-Person Cost & Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 border-b border-slate-300 pb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    5. Day-wise Itinerary Grid (Subform Table View)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Compact horizontal data-grid. Cities filter for <strong className="text-orange-600">{destination}</strong>. Selecting an experience auto-fills descriptions and per-person costs from the sheet!
                  </p>
                </div>

                {/* Live Cost Calculation Badge */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-emerald-50/80 border border-emerald-300 px-4 py-2 rounded-xl flex items-center gap-3">
                    <div>
                      <span className="text-[10px] text-slate-600 block font-bold">Activity Cost (Per Person):</span>
                      <span className="text-xs font-extrabold text-slate-900 font-mono">
                        ₹{totalPerPersonActivityCost.toLocaleString('en-IN')} / pax
                      </span>
                    </div>
                    <div className="h-6 w-px bg-emerald-300" />
                    <div>
                      <span className="text-[10px] text-slate-600 block font-bold">Total Activity Cost:</span>
                      <span className="text-xs font-extrabold text-emerald-800 font-mono">
                        ₹{totalActivityCost.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="h-6 w-px bg-emerald-300" />
                    <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded-lg border border-emerald-300 shadow-2xs">
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Auto-Added to Quotation</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handleAutoFillAllDescriptions}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-blue-400 text-blue-700 hover:bg-blue-50 bg-white font-bold rounded-xl flex items-center gap-1.5 shrink-0"
                    title="Auto-fill descriptions for all selected experiences from catalog"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    Auto-Fill Descriptions
                  </Button>

                  <Button
                    type="button"
                    onClick={handleResetAllDayMealsToPlan}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-amber-400 text-amber-800 hover:bg-amber-50 bg-white font-bold rounded-xl flex items-center gap-1.5 shrink-0"
                    title={`Reset all days to default meal schedule (${mealPlan})`}
                  >
                    <Utensils className="w-3.5 h-3.5 text-amber-600" />
                    Reset Day Meals
                  </Button>

                  <Button
                    onClick={addDay}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-orange-400 text-orange-700 hover:bg-orange-50 bg-white font-bold rounded-xl flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Day
                  </Button>
                </div>
              </div>

              {/* HORIZONTAL DATA-GRID TABLE */}
              <div className="overflow-x-auto rounded-xl border-2 border-slate-400 bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-xs min-w-[2800px]">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900 border-b-2 border-slate-400 text-xs font-bold uppercase tracking-wider">
                      {/* 1. Days (Sticky Left Column) */}
                      <th className="sticky left-0 z-20 bg-slate-200 px-3.5 py-3 w-28 border-r-2 border-slate-400 text-slate-950 font-extrabold shadow-[2px_0_6px_-1px_rgba(0,0,0,0.15)]">
                        Days
                      </th>
                      {/* 2. Guided Tour */}
                      <th className="px-3 py-3 w-28 text-center border-r border-slate-300 text-slate-800 font-bold">
                        Guided Tour
                      </th>
                      {/* 3. Meals Included */}
                      <th className="px-3 py-3 w-64 border-r border-slate-300 text-amber-950 font-bold bg-amber-50/70">
                        <div className="flex items-center gap-1.5">
                          <Utensils className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <span>Meals Included</span>
                        </div>
                      </th>
                      {/* 4. City */}
                      <th className="px-3 py-3 w-44 border-r border-slate-300 text-slate-800 font-bold">
                        City
                      </th>
                      {/* 4. En-route Experience */}
                      <th className="px-3 py-3 w-56 border-r border-slate-300 text-slate-800 font-bold">
                        En-route Experience
                      </th>
                      {/* 5. City 2 */}
                      <th className="px-3 py-3 w-44 border-r border-slate-300 text-slate-800 font-bold">
                        City 2
                      </th>
                      {/* 6. Experience 1 */}
                      <th className="px-3 py-3 w-56 border-r border-slate-300 text-blue-900 font-extrabold">
                        Experience 1
                      </th>
                      {/* 7. Experience 2 */}
                      <th className="px-3 py-3 w-56 border-r border-slate-300 text-blue-900 font-extrabold">
                        Experience 2
                      </th>
                      {/* 8. Experience 3 */}
                      <th className="px-3 py-3 w-56 border-r border-slate-300 text-blue-900 font-extrabold">
                        Experience 3
                      </th>
                      {/* 9. Experience 4 */}
                      <th className="px-3 py-3 w-64 border-r border-slate-300 text-blue-900 font-extrabold">
                        Experience 4 (+)
                      </th>
                      {/* 10. Optional Experience 1 */}
                      <th className="px-3 py-3 w-52 border-r border-slate-300 text-purple-900 font-extrabold">
                        Optional Exp 1
                      </th>
                      {/* 11. Optional Experience 2 */}
                      <th className="px-3 py-3 w-52 border-r border-slate-300 text-purple-900 font-extrabold">
                        Optional Exp 2
                      </th>
                      {/* 12. Description 1 */}
                      <th className="px-3 py-3 w-64 border-r border-slate-300 text-slate-800 font-bold">
                        Description 1 (Sheet)
                      </th>
                      {/* 13. Description 2 */}
                      <th className="px-3 py-3 w-64 border-r border-slate-300 text-slate-800 font-bold">
                        Description 2
                      </th>
                      {/* 14. Description 3 */}
                      <th className="px-3 py-3 w-64 border-r border-slate-300 text-slate-800 font-bold">
                        Description 3
                      </th>
                      {/* 15. Description 4 */}
                      <th className="px-3 py-3 w-64 border-r border-slate-300 text-slate-800 font-bold">
                        Description 4
                      </th>
                      {/* 16. Optional Description 1 */}
                      <th className="px-3 py-3 w-60 border-r border-slate-300 text-slate-800 font-bold">
                        Opt Description 1
                      </th>
                      {/* 17. Optional Description 2 */}
                      <th className="px-3 py-3 w-60 border-r border-slate-300 text-slate-800 font-bold">
                        Opt Description 2
                      </th>
                      {/* 18. Delete Day */}
                      <th className="px-2 py-3 w-14 text-center text-slate-800 font-bold">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-300">
                    {dayRows.map((day, dIdx) => (
                      <tr
                        key={day.dayNumber}
                        className={`hover:bg-slate-50 transition-colors border-b border-slate-300 ${day.guidedTour ? 'bg-amber-50/40' : ''
                          }`}
                      >
                        {/* 1. Days (Sticky Left Column) */}
                        <td className={`sticky left-0 z-10 px-3 py-3 border-r-2 border-slate-400 font-extrabold shadow-[2px_0_6px_-1px_rgba(0,0,0,0.15)] ${day.guidedTour ? 'bg-amber-100/70 text-slate-950' : 'bg-slate-50 text-slate-950'
                          }`}>
                          <div className="flex items-center gap-1.5">
                            <span className="px-2.5 py-1 bg-white rounded border border-slate-400 text-slate-900 font-bold font-mono text-xs shadow-2xs flex flex-col items-start leading-tight">
                              <span>{day.dayText}</span>
                              {startDate && (
                                <span className="text-[10px] text-orange-600 font-medium font-sans mt-0.5 whitespace-nowrap">
                                  {formatToReadableDate(addDaysToDateStr(startDate, dIdx))}
                                </span>
                              )}
                            </span>
                          </div>
                        </td>

                        {/* 2. Guided Tour */}
                        <td className="px-3 py-2.5 text-center border-r border-slate-300">
                          <label className="inline-flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={day.guidedTour}
                              onChange={e => updateDayField(dIdx, 'guidedTour', e.target.checked)}
                              className="w-4 h-4 accent-orange-600 rounded cursor-pointer"
                            />
                            <span className={`text-xs font-bold ${day.guidedTour ? 'text-orange-700' : 'text-slate-600'}`}>
                              {day.guidedTour ? 'Guided' : 'No'}
                            </span>
                          </label>
                        </td>

                        {/* 3. Meals Included (Breakfast, Lunch, Dinner toggles) */}
                        <td className="px-3 py-2 border-r border-slate-300 bg-amber-50/20">
                          <div className="flex flex-col gap-1.5 min-w-[210px]">
                            <div className="flex items-center gap-1.5">
                              {/* Breakfast Toggle */}
                              <label
                                title="Include Breakfast on this day"
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold cursor-pointer border select-none transition-all ${Boolean(day.breakfast)
                                  ? 'bg-amber-100/90 border-amber-300 text-amber-900 shadow-2xs'
                                  : 'bg-white border-slate-200 text-slate-400 opacity-60 hover:opacity-90'
                                  }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(day.breakfast)}
                                  onChange={e => updateDayMeal(dIdx, 'breakfast', e.target.checked)}
                                  className="w-3.5 h-3.5 accent-amber-600 rounded cursor-pointer"
                                />
                                <span>B</span>
                                <span className="hidden xl:inline text-[10px] font-medium text-amber-800">reakfast</span>
                              </label>

                              {/* Lunch Toggle */}
                              <label
                                title="Include Lunch on this day"
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold cursor-pointer border select-none transition-all ${Boolean(day.lunch)
                                  ? 'bg-orange-100/90 border-orange-300 text-orange-900 shadow-2xs'
                                  : 'bg-white border-slate-200 text-slate-400 opacity-60 hover:opacity-90'
                                  }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(day.lunch)}
                                  onChange={e => updateDayMeal(dIdx, 'lunch', e.target.checked)}
                                  className="w-3.5 h-3.5 accent-orange-600 rounded cursor-pointer"
                                />
                                <span>L</span>
                                <span className="hidden xl:inline text-[10px] font-medium text-orange-800">unch</span>
                              </label>

                              {/* Dinner Toggle */}
                              <label
                                title="Include Dinner on this day"
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold cursor-pointer border select-none transition-all ${Boolean(day.dinner)
                                  ? 'bg-indigo-100/90 border-indigo-300 text-indigo-900 shadow-2xs'
                                  : 'bg-white border-slate-200 text-slate-400 opacity-60 hover:opacity-90'
                                  }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={Boolean(day.dinner)}
                                  onChange={e => updateDayMeal(dIdx, 'dinner', e.target.checked)}
                                  className="w-3.5 h-3.5 accent-indigo-600 rounded cursor-pointer"
                                />
                                <span>D</span>
                                <span className="hidden xl:inline text-[10px] font-medium text-indigo-800">inner</span>
                              </label>
                            </div>

                            {/* Live preview badge */}
                            <div className="flex items-center gap-1">
                              <span
                                className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] truncate ${formatDayMeals(day.breakfast, day.lunch, day.dinner)
                                  ? 'font-bold bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'font-medium bg-rose-50 text-rose-600 border border-rose-200 italic'
                                  }`}
                              >
                                {formatDayMeals(day.breakfast, day.lunch, day.dinner)
                                  ? `✓ ${formatDayMeals(day.breakfast, day.lunch, day.dinner)}`
                                  : 'No Meals Included'}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* 4. City */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <LookupField
                            value={day.city}
                            onChange={val => updateDayField(dIdx, 'city', val)}
                            options={availableCitiesForDestination}
                            placeholder="Select City..."
                          />
                        </td>

                        {/* 4. En-route Experience (Multiple supported with + Add Spot) */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <div className="space-y-1.5">
                            {(day.enRouteExperiences || ['']).map((spot, sIdx) => (
                              <div key={sIdx} className="space-y-1">
                                <div className="flex items-center gap-1">
                                  <ActivityHoverTooltip
                                    item={findExperienceInCatalogs(spot, day.city, day.city2)}
                                    adults={adults}
                                    kidsDetails={kidsDetails}
                                  >
                                    <LookupField
                                      value={spot}
                                      onChange={val => updateEnRouteSpot(dIdx, sIdx, val)}
                                      options={getEnRouteLookupForDay(day.city, day.city2)}
                                      placeholder="En-route spot..."
                                    />
                                  </ActivityHoverTooltip>
                                </div>
                                <ActivityCostBadge
                                  item={findExperienceInCatalogs(spot, day.city, day.city2)}
                                  adults={adults}
                                  kidsDetails={kidsDetails}
                                />
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addEnRouteSpot(dIdx)}
                              className="text-xs text-orange-600 hover:text-orange-800 flex items-center gap-0.5 font-bold mt-1"
                            >
                              <Plus className="w-3 h-3" /> Add En-route Spot
                            </button>
                          </div>
                        </td>

                        {/* 5. City 2 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <LookupField
                            value={day.city2}
                            onChange={val => updateDayField(dIdx, 'city2', val)}
                            options={availableCitiesForDestination}
                            placeholder="Transit City..."
                          />
                        </td>

                        {/* 6. Experience 1 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <ActivityHoverTooltip
                            item={findExperienceInCatalogs(day.experiences[0], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                          >
                            <LookupField
                              value={day.experiences[0] || ''}
                              onChange={(val, meta) => handleSelectExperience(dIdx, 0, val, meta)}
                              options={getExperiencesLookupForDay(day.city, day.city2)}
                              placeholder={day.city2 ? `Exp 1 (${day.city} / ${day.city2})...` : `Exp 1 in ${day.city}...`}
                            />
                          </ActivityHoverTooltip>
                          <ActivityCostBadge
                            item={findExperienceInCatalogs(day.experiences[0], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                            fallbackCost={day.experienceCosts?.[0]}
                            fallbackPrivateCost={day.experiencePrivateCosts?.[0]}
                          />
                        </td>

                        {/* 7. Experience 2 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <ActivityHoverTooltip
                            item={findExperienceInCatalogs(day.experiences[1], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                          >
                            <LookupField
                              value={day.experiences[1] || ''}
                              onChange={(val, meta) => handleSelectExperience(dIdx, 1, val, meta)}
                              options={getExperiencesLookupForDay(day.city, day.city2)}
                              placeholder={day.city2 ? `Exp 2 (${day.city} / ${day.city2})...` : `Exp 2 in ${day.city}...`}
                            />
                          </ActivityHoverTooltip>
                          <ActivityCostBadge
                            item={findExperienceInCatalogs(day.experiences[1], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                            fallbackCost={day.experienceCosts?.[1]}
                            fallbackPrivateCost={day.experiencePrivateCosts?.[1]}
                          />
                        </td>

                        {/* 8. Experience 3 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <ActivityHoverTooltip
                            item={findExperienceInCatalogs(day.experiences[2], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                          >
                            <LookupField
                              value={day.experiences[2] || ''}
                              onChange={(val, meta) => handleSelectExperience(dIdx, 2, val, meta)}
                              options={getExperiencesLookupForDay(day.city, day.city2)}
                              placeholder={day.city2 ? `Exp 3 (${day.city} / ${day.city2})...` : `Exp 3 in ${day.city}...`}
                            />
                          </ActivityHoverTooltip>
                          <ActivityCostBadge
                            item={findExperienceInCatalogs(day.experiences[2], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                            fallbackCost={day.experienceCosts?.[2]}
                            fallbackPrivateCost={day.experiencePrivateCosts?.[2]}
                          />
                        </td>

                        {/* 9. Experience 4 (with + Add Spot option) */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <div className="space-y-1.5">
                            <ActivityHoverTooltip
                              item={findExperienceInCatalogs(day.experiences[3], day.city, day.city2)}
                              adults={adults}
                              kidsDetails={kidsDetails}
                            >
                              <LookupField
                                value={day.experiences[3] || ''}
                                onChange={(val, meta) => handleSelectExperience(dIdx, 3, val, meta)}
                                options={getExperiencesLookupForDay(day.city, day.city2)}
                                placeholder={day.city2 ? `Exp 4 (${day.city} / ${day.city2})...` : `Exp 4 in ${day.city}...`}
                              />
                            </ActivityHoverTooltip>
                            <ActivityCostBadge
                              item={findExperienceInCatalogs(day.experiences[3], day.city, day.city2)}
                              adults={adults}
                              kidsDetails={kidsDetails}
                              fallbackCost={day.experienceCosts?.[3]}
                              fallbackPrivateCost={day.experiencePrivateCosts?.[3]}
                            />
                            {/* Extra experiences beyond index 3 */}
                            {(day.experiences || []).slice(4).map((extraExp, extraIdx) => (
                              <div key={extraIdx + 4} className="space-y-1">
                                <div className="flex items-center gap-1">
                                  <ActivityHoverTooltip
                                    item={findExperienceInCatalogs(extraExp, day.city, day.city2)}
                                    adults={adults}
                                    kidsDetails={kidsDetails}
                                  >
                                    <LookupField
                                      value={extraExp || ''}
                                      onChange={(val, meta) => handleSelectExperience(dIdx, extraIdx + 4, val, meta)}
                                      options={getExperiencesLookupForDay(day.city, day.city2)}
                                      placeholder={`Exp ${extraIdx + 5}...`}
                                    />
                                  </ActivityHoverTooltip>
                                </div>
                                <ActivityCostBadge
                                  item={findExperienceInCatalogs(extraExp, day.city, day.city2)}
                                  adults={adults}
                                  kidsDetails={kidsDetails}
                                  fallbackCost={day.experienceCosts?.[extraIdx + 4]}
                                  fallbackPrivateCost={day.experiencePrivateCosts?.[extraIdx + 4]}
                                />
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addExtraExperienceSpot(dIdx)}
                              className="text-xs text-orange-600 hover:text-orange-800 flex items-center gap-0.5 font-bold mt-1"
                            >
                              <Plus className="w-3 h-3" /> Add Spot
                            </button>
                          </div>
                        </td>

                        {/* 10. Optional Experience 1 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <ActivityHoverTooltip
                            item={findExperienceInCatalogs(day.optionalExperiences[0], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                          >
                            <LookupField
                              value={day.optionalExperiences[0] || ''}
                              onChange={(val, meta) => handleSelectOptionalExperience(dIdx, 0, val, meta)}
                              options={getExperiencesLookupForDay(day.city, day.city2)}
                              placeholder={day.city2 ? `Opt Exp 1 (${day.city} / ${day.city2})...` : "Optional Exp 1..."}
                            />
                          </ActivityHoverTooltip>
                        </td>

                        {/* 11. Optional Experience 2 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <ActivityHoverTooltip
                            item={findExperienceInCatalogs(day.optionalExperiences[1], day.city, day.city2)}
                            adults={adults}
                            kidsDetails={kidsDetails}
                          >
                            <LookupField
                              value={day.optionalExperiences[1] || ''}
                              onChange={(val, meta) => handleSelectOptionalExperience(dIdx, 1, val, meta)}
                              options={getExperiencesLookupForDay(day.city, day.city2)}
                              placeholder={day.city2 ? `Opt Exp 2 (${day.city} / ${day.city2})...` : "Optional Exp 2..."}
                            />
                          </ActivityHoverTooltip>
                        </td>

                        {/* 12. Description 1 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <textarea
                            rows={2}
                            value={day.descriptions[0] || ''}
                            onChange={e => updateDescriptionText(dIdx, 0, e.target.value)}
                            placeholder="Description 1 (auto from sheet)..."
                            className="w-full bg-white border border-slate-400 rounded-md p-2 text-xs text-slate-900 placeholder:text-slate-500 font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-none"
                          />
                        </td>

                        {/* 13. Description 2 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <textarea
                            rows={2}
                            value={day.descriptions[1] || ''}
                            onChange={e => updateDescriptionText(dIdx, 1, e.target.value)}
                            placeholder="Description 2 (auto from sheet)..."
                            className="w-full bg-white border border-slate-400 rounded-md p-2 text-xs text-slate-900 placeholder:text-slate-500 font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-none"
                          />
                        </td>

                        {/* 14. Description 3 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <textarea
                            rows={2}
                            value={day.descriptions[2] || ''}
                            onChange={e => updateDescriptionText(dIdx, 2, e.target.value)}
                            placeholder="Description 3 (auto from sheet)..."
                            className="w-full bg-white border border-slate-400 rounded-md p-2 text-xs text-slate-900 placeholder:text-slate-500 font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-none"
                          />
                        </td>

                        {/* 15. Description 4 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <textarea
                            rows={2}
                            value={day.descriptions[3] || ''}
                            onChange={e => updateDescriptionText(dIdx, 3, e.target.value)}
                            placeholder="Description 4 (auto from sheet)..."
                            className="w-full bg-white border border-slate-400 rounded-md p-2 text-xs text-slate-900 placeholder:text-slate-500 font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-none"
                          />
                        </td>

                        {/* 16. Optional Description 1 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <textarea
                            rows={2}
                            value={day.optionalDescriptions[0] || ''}
                            onChange={e => updateOptionalDescriptionText(dIdx, 0, e.target.value)}
                            placeholder="Opt Description 1..."
                            className="w-full bg-white border border-slate-400 rounded-md p-2 text-xs text-slate-900 placeholder:text-slate-500 font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-none"
                          />
                        </td>

                        {/* 17. Optional Description 2 */}
                        <td className="px-3 py-2.5 border-r border-slate-300">
                          <textarea
                            rows={2}
                            value={day.optionalDescriptions[1] || ''}
                            onChange={e => updateOptionalDescriptionText(dIdx, 1, e.target.value)}
                            placeholder="Opt Description 2..."
                            className="w-full bg-white border border-slate-400 rounded-md p-2 text-xs text-slate-900 placeholder:text-slate-500 font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-none"
                          />
                        </td>

                        {/* 18. Delete */}
                        <td className="px-2 py-2.5 text-center">
                          {dayRows.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeDay(dIdx)}
                              className="text-slate-500 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors"
                              title="Delete Day"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 6: COSTING, MARGINS & 5% GST */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-300 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-emerald-600" />
                  <span id="sec-pricing" className="scroll-mt-32" />6. Costing, Margins &amp; 5% GST
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Live calculated based on Hotels, Transport, Activities, and Pax count. You can apply the live quote or manually edit any field.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {isQuoteManuallyEdited ? (
                  <Button
                    type="button"
                    onClick={handleApplyCalculatedQuote}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-9 px-4 rounded-xl shadow-xs flex items-center gap-1.5 shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset to Live Auto Quote (₹{quotationCalculations.calculatedFinalQuote.toLocaleString('en-IN')})
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Live Quotation Auto-Synced (₹{quotationCalculations.calculatedFinalQuote.toLocaleString('en-IN')})
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleApplyCalculatedQuote}
                      className="border-emerald-500 text-emerald-700 hover:bg-emerald-50 text-xs h-8 px-2.5 font-bold rounded-lg"
                      title="Re-apply live quotation calculation"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Refresh
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Comprehensive Live Cost Breakdown Card */}
            <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 mb-5">
              <div className="text-xs font-bold text-slate-700 mb-2 flex items-center justify-between">
                <span>Itinerary Cost Components Breakdown (Live Calculation):</span>
                <span className="text-slate-500 font-normal">
                  {adults} Adults {kids > 0 ? `• ${kids} Kids` : ''} • {roomsCount} Rooms • {noOfDays} Days
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block font-bold">1. Hotels Total:</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono">
                    ₹{Number(quotationCalculations.totalHotelsCost || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    {hotels.reduce((acc, h) => acc + (Number(h.nights) || 1), 0)} Nts • {quotationCalculations.rooms} Rms
                  </span>
                  {quotationCalculations.hotelBreakdowns && quotationCalculations.hotelBreakdowns.length > 0 && (
                    <div className="mt-1.5 pt-1.5 border-t border-slate-100 space-y-0.5">
                      {quotationCalculations.hotelBreakdowns.map((hb: any, hbIdx: number) => (
                        <div key={hbIdx} className="flex items-center justify-between text-[9px] text-slate-600 font-mono truncate" title={`${hb.hotelName}: ₹${Number(hb.singleHotelTotal || 0).toLocaleString('en-IN')}`}>
                          <span className="truncate pr-1">H#{hbIdx + 1} {hb.hotelName?.slice(0, 10)}:</span>
                          <span className="font-bold text-slate-900 shrink-0">₹{Number(hb.singleHotelTotal || 0).toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block font-bold">2. Transport / Cab:</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono">
                    ₹{Number(quotationCalculations.totalVehicleCost || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    {noOfDays} Days • ₹{Number(quotationCalculations.perHeadTransportCost || 0).toLocaleString('en-IN')}/pax
                  </span>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block font-bold">3. Activities / Sights:</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono">
                    ₹{Number(quotationCalculations.totalActivitiesCost || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    SIC &amp; Private Share
                  </span>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block font-bold">4. Guided Tour:</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono">
                    ₹{Number(quotationCalculations.totalGuideCost || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    ₹2,000/guided day
                  </span>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block font-bold">Base Package:</span>
                  <span className="text-xs font-extrabold text-slate-900 font-mono">
                    ₹{Number(quotationCalculations.calculatedBase || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Deluge Net Cost
                  </span>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-500 block font-bold">Margin ({quotationCalculations.marginPct}%):</span>
                  <span className="text-xs font-extrabold text-orange-600 font-mono">
                    +₹{Number(quotationCalculations.marginAmount || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    5% GST: +₹{Number(quotationCalculations.gstAmount || 0).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-300">
                  <span className="text-[10px] text-emerald-800 block font-extrabold uppercase">Calculated Total:</span>
                  <span className="text-sm font-extrabold text-emerald-950 font-mono">
                    ₹{Number(quotationCalculations.calculatedFinalQuote || 0).toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-emerald-700 block mt-0.5 font-semibold">
                    With GST &amp; Margin
                  </span>
                </div>

                <div className="bg-blue-50 p-2.5 rounded-lg border border-blue-300">
                  <span className="text-[10px] text-blue-800 block font-extrabold uppercase">Per Pax Cost:</span>
                  <span className="text-xs font-extrabold text-blue-950 font-mono block">
                    Adult: ₹{Number(quotationCalculations.calculatedPerAdult || 0).toLocaleString('en-IN')}
                  </span>
                  {kids > 0 && (
                    <span className="text-[11px] font-extrabold text-orange-700 font-mono block mt-0.5">
                      Child: ₹{Number(quotationCalculations.calculatedPerKid || 0).toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>

              {/* Zoho Deluge Capacity Details Pill */}
              <div className="mt-3 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between text-[11px] text-slate-600 gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-700">Zoho Deluge Capacity Formula:</span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-800 font-medium">
                    Rooms: <strong>{quotationCalculations.rooms}</strong> ({quotationCalculations.baseRooms} Base {quotationCalculations.extraRoomsAdded > 0 ? `+ ${quotationCalculations.extraRoomsAdded} Extra Needed` : ''})
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-800 font-medium">
                    Extra Beds: <strong>{quotationCalculations.extraBedCount}</strong> ({quotationCalculations.billableExtraBeds} Billable)
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-800 font-medium">
                    Transport Pax: <strong>{quotationCalculations.totalTransportPax}</strong> (Adults + Kids &gt; 3 yrs)
                  </span>
                  {kids > 0 && (
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-800 font-medium">
                      Child Hotel Share: <strong>₹{Number(quotationCalculations.childHotelShare || 0).toLocaleString('en-IN')}</strong>
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  Exact distribution: (Adults × ₹{Number(quotationCalculations.delugePerAdultCost || 0).toLocaleString('en-IN')}) {kids > 0 ? `+ (Kids × ₹${Number(quotationCalculations.delugePerChildCost || 0).toLocaleString('en-IN')})` : ''} = ₹{Number(quotationCalculations.calculatedBase || 0).toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Editable Form Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Base Quotation Amount (₹)
                </label>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="e.g. 100000"
                  value={baseQuotation}
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    setIsQuoteManuallyEdited(true);
                    setBaseQuotation(val);
                    if (!marginPercent) setFinalQuotation(val);
                  }}
                  className="bg-white border border-slate-400 text-xs h-10 font-bold text-slate-900 focus-visible:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Margin % (Optional)</label>
                <div className="flex items-center gap-1.5">
                  <Input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="e.g. 15"
                    value={marginPercent}
                    onChange={e => handleMarginChange(e.target.value.replace(/\D/g, ''))}
                    className="bg-white border border-slate-400 text-xs h-10 w-20 text-center font-bold text-orange-600 focus-visible:ring-orange-500"
                  />
                  <div className="flex gap-1">
                    {['10', '15', '20'].map(pct => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => handleMarginChange(pct)}
                        className="px-2 py-1 text-[11px] font-bold rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-400 transition-colors"
                      >
                        +{pct}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-800 mb-1">
                  Final Quotation Amount (₹)
                </label>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Total Quote"
                  value={finalQuotation}
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    setIsQuoteManuallyEdited(true);
                    setFinalQuotation(val);
                    const num = Number(val) || 0;
                    if (num > 0) {
                      const effPax = (Number(adults) || 1) + (Number(kids) > 0 ? Number(kids) * 0.7 : 0);
                      const perA = Math.round(num / effPax);
                      setPerAdultPrice(String(perA));
                      if (kids > 0) setPerKidPrice(String(Math.round(perA * 0.7)));
                    }
                  }}
                  className="bg-emerald-50 border-2 border-emerald-500 text-emerald-900 text-sm h-10 font-extrabold focus-visible:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-900 mb-1">
                  Per Adult Cost (₹)
                </label>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Per Adult Price"
                  value={perAdultPrice}
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    setIsQuoteManuallyEdited(true);
                    setPerAdultPrice(val);
                    const perA = Number(val) || 0;
                    if (perA > 0) {
                      const adultsCount = Number(adults) || 1;
                      const kidsCount = Number(kids) || 0;
                      const perK = Number(perKidPrice) || 0;
                      const calculatedBase = perA * adultsCount + perK * kidsCount;
                      setBaseQuotation(String(calculatedBase));
                      const margin = Number(marginPercent) || 0;
                      const finalVal = margin > 0 ? Math.round(calculatedBase * (1 + margin / 100)) : calculatedBase;
                      setFinalQuotation(String(finalVal));
                    }
                  }}
                  className="bg-blue-50/50 border border-blue-400 text-xs h-10 font-bold text-blue-950 focus-visible:ring-blue-500"
                />
              </div>

              {kids > 0 && (
                <div>
                  <label className="block text-xs font-bold text-orange-900 mb-1">
                    Per Child Cost (₹)
                  </label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Per Child Price"
                    value={perKidPrice}
                    onChange={e => {
                      setIsQuoteManuallyEdited(true);
                      setPerKidPrice(e.target.value.replace(/\D/g, ''));
                    }}
                    className="bg-orange-50/50 border border-orange-400 text-xs h-10 font-bold text-orange-950 focus-visible:ring-orange-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Advance Amount Paid (₹)</label>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="e.g. 25000"
                  value={advanceAmount}
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    setAdvanceAmount(val);
                    const f = Number(finalQuotation) || 0;
                    const a = Number(val) || 0;
                    if (f > 0) setBalanceAmount(String(Math.max(0, f - a)));
                  }}
                  className="bg-white border border-slate-400 text-xs h-10 text-slate-900 font-semibold focus-visible:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Balance Pending Amount (₹)</label>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Auto calculated"
                  value={balanceAmount}
                  onChange={e => setBalanceAmount(e.target.value.replace(/\D/g, ''))}
                  className="bg-slate-100 border border-slate-400 text-xs h-10 text-slate-800 font-semibold focus-visible:ring-orange-500"
                />
              </div>
            </div>
          </div>

          {/* SECTION 7: PACKAGE INCLUSIONS & EXCLUSIONS */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 text-orange-600 flex items-center justify-center font-bold shrink-0">
                  <ListChecks className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    Section 7: Package Inclusions &amp; Exclusions
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Customize the exact package inclusions and exclusions displayed to the guest on their itinerary quotation.
                  </p>
                </div>
              </div>

              {/* Status & Actions */}
              <div className="flex flex-wrap items-center gap-2">
                {isCustomInclusionsEdited ? (
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    Custom Edited ({inclusions.length} Inc • {exclusions.length} Exc)
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    Auto-Synced with Itinerary ({inclusions.length} Inc • {exclusions.length} Exc)
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleRegenerateDefaults}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 transition-all hover:shadow-2xs active:scale-95 cursor-pointer"
                  title="Reset to dynamic smart defaults based on vehicle, hotel nights, meal plan & day experiences"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                  Reset to Smart Defaults
                </button>
              </div>
            </div>

            {/* Inclusions & Exclusions 2-Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* --- INCLUSIONS COLUMN --- */}
              <div className="bg-emerald-50/50 border border-emerald-200/90 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                {/* Column Header */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-emerald-200">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-sm text-emerald-950 uppercase tracking-wide">
                      What's Included
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      {inclusions.length} Points
                    </span>
                  </div>

                  {inclusions.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearAllInclusions}
                      className="text-[11px] text-slate-500 hover:text-rose-600 font-semibold transition-colors cursor-pointer"
                      title="Clear all inclusions"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Quick Add Presets */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800/80 block mb-1.5">
                    Quick Add Inclusions Presets:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_INCLUSIONS_PRESETS.map((preset, pIdx) => {
                      const isAdded = inclusions.some(item => item.toLowerCase() === preset.toLowerCase());
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => handleAddInclusion(preset)}
                          disabled={isAdded}
                          className={`text-[11px] px-2.5 py-1 rounded-lg font-semibold border transition-all flex items-center gap-1 ${isAdded
                            ? 'bg-emerald-200/60 border-emerald-300 text-emerald-900 cursor-default opacity-80'
                            : 'bg-white hover:bg-emerald-100 border-emerald-300 text-emerald-900 hover:border-emerald-400 cursor-pointer shadow-2xs active:scale-95'
                            }`}
                        >
                          {isAdded ? <Check className="w-3 h-3 text-emerald-700 stroke-[3]" /> : <Plus className="w-3 h-3 text-emerald-600" />}
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inclusions List */}
                <div className="space-y-2.5 flex-1">
                  {inclusions.length === 0 ? (
                    <div className="text-center py-6 px-4 bg-white/70 border border-dashed border-emerald-300 rounded-xl text-xs text-slate-500">
                      No inclusions listed yet. Click presets above or enter custom points below.
                    </div>
                  ) : (
                    inclusions.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-emerald-200/80 hover:border-emerald-400 rounded-xl p-2.5 flex items-start gap-2 shadow-2xs transition-all group focus-within:ring-2 focus-within:ring-emerald-500/40 focus-within:border-emerald-500"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                          {idx + 1}
                        </span>

                        <textarea
                          rows={Math.max(1, Math.min(3, Math.ceil((item.length || 1) / 48)))}
                          value={item}
                          onChange={e => handleUpdateInclusion(idx, e.target.value)}
                          placeholder="Describe included item..."
                          className="flex-1 text-xs text-slate-800 font-medium bg-transparent border-0 focus:outline-hidden p-1 resize-y leading-relaxed"
                        />

                        {/* Order & Delete Buttons */}
                        <div className="flex items-center gap-0.5 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => handleMoveInclusion(idx, 'up')}
                            disabled={idx === 0}
                            className={`p-1 rounded hover:bg-slate-100 text-slate-500 ${idx === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:text-slate-800 cursor-pointer'
                              }`}
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveInclusion(idx, 'down')}
                            disabled={idx === inclusions.length - 1}
                            className={`p-1 rounded hover:bg-slate-100 text-slate-500 ${idx === inclusions.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:text-slate-800 cursor-pointer'
                              }`}
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveInclusion(idx)}
                            className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer ml-0.5"
                            title="Delete inclusion"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add New Inclusion Input */}
                <div className="pt-2 border-t border-emerald-200 flex items-center gap-2">
                  <Input
                    type="text"
                    value={newInclusionText}
                    onChange={e => setNewInclusionText(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddInclusion();
                      }
                    }}
                    placeholder="Type new inclusion (press Enter to add)..."
                    className="bg-white border-emerald-300 text-xs h-9 text-slate-800 placeholder:text-slate-400 font-medium focus-visible:ring-emerald-500"
                  />
                  <Button
                    type="button"
                    onClick={() => handleAddInclusion()}
                    disabled={!newInclusionText.trim()}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-9 px-3.5 rounded-xl shrink-0 flex items-center gap-1 shadow-xs"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </Button>
                </div>
              </div>

              {/* --- EXCLUSIONS COLUMN --- */}
              <div className="bg-rose-50/50 border border-rose-200/90 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                {/* Column Header */}
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-rose-200">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-rose-600 text-white flex items-center justify-center">
                      <XCircle className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-sm text-rose-950 uppercase tracking-wide">
                      What's Excluded
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
                      {exclusions.length} Points
                    </span>
                  </div>

                  {exclusions.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearAllExclusions}
                      className="text-[11px] text-slate-500 hover:text-rose-600 font-semibold transition-colors cursor-pointer"
                      title="Clear all exclusions"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Quick Add Presets */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800/80 block mb-1.5">
                    Quick Add Exclusions Presets:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_EXCLUSIONS_PRESETS.map((preset, pIdx) => {
                      const isAdded = exclusions.some(item => item.toLowerCase() === preset.toLowerCase());
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => handleAddExclusion(preset)}
                          disabled={isAdded}
                          className={`text-[11px] px-2.5 py-1 rounded-lg font-semibold border transition-all flex items-center gap-1 ${isAdded
                            ? 'bg-rose-200/60 border-rose-300 text-rose-900 cursor-default opacity-80'
                            : 'bg-white hover:bg-rose-100 border-rose-300 text-rose-900 hover:border-rose-400 cursor-pointer shadow-2xs active:scale-95'
                            }`}
                        >
                          {isAdded ? <Check className="w-3 h-3 text-rose-700 stroke-[3]" /> : <Plus className="w-3 h-3 text-rose-600" />}
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Exclusions List */}
                <div className="space-y-2.5 flex-1">
                  {exclusions.length === 0 ? (
                    <div className="text-center py-6 px-4 bg-white/70 border border-dashed border-rose-300 rounded-xl text-xs text-slate-500">
                      No exclusions listed yet. Click presets above or enter custom points below.
                    </div>
                  ) : (
                    exclusions.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-rose-200/80 hover:border-rose-400 rounded-xl p-2.5 flex items-start gap-2 shadow-2xs transition-all group focus-within:ring-2 focus-within:ring-rose-500/40 focus-within:border-rose-500"
                      >
                        <span className="w-5 h-5 rounded-full bg-rose-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-1 shadow-2xs">
                          {idx + 1}
                        </span>

                        <textarea
                          rows={Math.max(1, Math.min(3, Math.ceil((item.length || 1) / 48)))}
                          value={item}
                          onChange={e => handleUpdateExclusion(idx, e.target.value)}
                          placeholder="Describe excluded item..."
                          className="flex-1 text-xs text-slate-800 font-medium bg-transparent border-0 focus:outline-hidden p-1 resize-y leading-relaxed"
                        />

                        {/* Order & Delete Buttons */}
                        <div className="flex items-center gap-0.5 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => handleMoveExclusion(idx, 'up')}
                            disabled={idx === 0}
                            className={`p-1 rounded hover:bg-slate-100 text-slate-500 ${idx === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:text-slate-800 cursor-pointer'
                              }`}
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveExclusion(idx, 'down')}
                            disabled={idx === exclusions.length - 1}
                            className={`p-1 rounded hover:bg-slate-100 text-slate-500 ${idx === exclusions.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:text-slate-800 cursor-pointer'
                              }`}
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveExclusion(idx)}
                            className="p-1 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer ml-0.5"
                            title="Delete exclusion"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add New Exclusion Input */}
                <div className="pt-2 border-t border-rose-200 flex items-center gap-2">
                  <Input
                    type="text"
                    value={newExclusionText}
                    onChange={e => setNewExclusionText(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddExclusion();
                      }
                    }}
                    placeholder="Type new exclusion (press Enter to add)..."
                    className="bg-white border-rose-300 text-xs h-9 text-slate-800 placeholder:text-slate-400 font-medium focus-visible:ring-rose-500"
                  />
                  <Button
                    type="button"
                    onClick={() => handleAddExclusion()}
                    disabled={!newExclusionText.trim()}
                    className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs h-9 px-3.5 rounded-xl shrink-0 flex items-center gap-1 shadow-xs"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 8: ITINERARY PHOTOS & MEDIA GALLERY (COVER & PAGE 2 COLLAGE) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center font-bold shrink-0">
                  <Camera className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white flex flex-wrap items-center gap-2">
                    <span id="sec-media" className="scroll-mt-32" />8. Itinerary Photos &amp; Media Gallery (Cover &amp; Page 2 Collage)
                    {isCustomImagesEdited ? (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Custom / Uploaded Photos
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                        Official {destination || 'Destination'} Library Loaded
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    These photos define the visual beauty of the generated proposal. Page 1 uses the Cover Hero Banner, and Page 2 showcases the 6-photo mosaic collage.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <label className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 px-3.5 py-2 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95">
                  <UploadCloud className="w-4 h-4" />
                  {uploadingSlot === 'batch' ? 'Uploading...' : 'Upload Photos from Computer'}
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    disabled={uploadingSlot !== null}
                    onChange={e => {
                      if (e.target.files && e.target.files.length > 0) {
                        handleBatchUploadImages(e.target.files);
                      }
                    }}
                  />
                </label>

                {isCustomImagesEdited && (
                  <button
                    type="button"
                    onClick={handleResetImagesToDefault}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-700 px-3 py-2 rounded-xl transition-colors cursor-pointer"
                    title="Reset to official destination photos"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset to Defaults
                  </button>
                )}
              </div>
            </div>

            {/* Photos Grid */}
            <div className="space-y-6">
              {/* PAGE 1: HERO / COVER BANNER */}
              <div className="border border-slate-800 rounded-xl p-4 bg-slate-950">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wide">
                      Page 1: Main Cover Photo (Hero Banner)
                    </span>
                    <span className="text-[10px] font-semibold text-slate-300 bg-slate-900 border border-slate-700 px-2 py-0.5 rounded-md">
                      Landscape 16:9 Banner
                    </span>
                  </div>
                  {heroImage && (
                    <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="w-3 h-3 stroke-[3]" /> Photo Set
                    </span>
                  )}
                </div>

                <div className="flex flex-col md:flex-row gap-4 items-start">
                  {/* Thumbnail Preview */}
                  <div className="w-full md:w-64 h-36 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative shrink-0 shadow-inner group">
                    {heroImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={heroImage}
                        alt="Page 1 Cover Hero"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-1">
                        <ImageIcon className="w-8 h-8 opacity-50" />
                        <span className="text-[11px]">No cover photo</span>
                      </div>
                    )}
                    {uploadingSlot === 'hero' && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-bold gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" /> Uploading...
                      </div>
                    )}
                  </div>

                  {/* Upload & URL Input */}
                  <div className="flex-1 space-y-3 w-full">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-200 mb-1">
                        Image URL or File Upload:
                      </label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="text"
                          value={heroImage}
                          onChange={e => {
                            setHeroImage(e.target.value);
                            setIsCustomImagesEdited(true);
                          }}
                          placeholder="e.g. /images/tadoba/tadoba_hero.jpg or https://..."
                          className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 text-xs h-9 font-medium"
                        />
                        <label className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 h-9 px-3 rounded-lg cursor-pointer transition-colors shadow-xs">
                          <UploadCloud className="w-3.5 h-3.5 text-orange-400" /> Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={e => {
                              if (e.target.files?.[0]) handleUploadSlot(e.target.files[0], 'hero');
                            }}
                          />
                        </label>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      This picture is displayed as the full-width front cover hero header on Page 1 of the client's proposal. Choose an eye-catching, high-resolution landscape photo.
                    </p>
                  </div>
                </div>
              </div>

              {/* PAGE 2: 6-PHOTO MOSAIC SHOWCASE COLLAGE */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide">
                      Page 2: Experience &amp; Highlights Collage (6 Photos)
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      These 6 photos form the visual mosaic on Page 2 (Safari, Wildlife, Stays, Scenic Landscapes).
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-orange-400 bg-orange-500/20 border border-orange-500/40 px-2 py-0.5 rounded-md">
                    6 / 6 Slots
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {[0, 1, 2, 3, 4, 5].map(idx => {
                    const currentImg = galleryImages[idx] || '';
                    const slotLabels = [
                      'Photo #1 • Main Experience / Landscape',
                      'Photo #2 • Safari / Wildlife Encounter',
                      'Photo #3 • Luxury Resort / Camp Stay',
                      'Photo #4 • Scenic Trail / Nature Spot',
                      'Photo #5 • Wildlife Activity / Fauna',
                      'Photo #6 • Sunset / Evening Moments'
                    ];

                    return (
                      <div
                        key={idx}
                        className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-2.5 hover:border-orange-500/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-300 truncate" title={slotLabels[idx]}>
                            {slotLabels[idx]}
                          </span>
                          <span className="w-5 h-5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-[10px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                        </div>

                        {/* Image Preview */}
                        <div className="w-full h-28 rounded-lg overflow-hidden bg-slate-900 border border-slate-800 relative group">
                          {currentImg ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={currentImg}
                              alt={`Collage ${idx + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-1">
                              <ImageIcon className="w-6 h-6 opacity-40" />
                              <span className="text-[10px]">Empty Slot</span>
                            </div>
                          )}
                          {uploadingSlot === String(idx) && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-[11px] font-bold gap-1.5">
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Uploading...
                            </div>
                          )}
                        </div>

                        {/* Upload & URL Input */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5">
                            <Input
                              type="text"
                              value={currentImg}
                              onChange={e => {
                                const v = e.target.value;
                                setGalleryImages(prev => {
                                  const copy = [...prev];
                                  copy[idx] = v;
                                  return copy;
                                });
                                setIsCustomImagesEdited(true);
                              }}
                              placeholder="Image path or URL..."
                              className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 text-[11px] h-8 font-medium px-2"
                            />
                            <label className="shrink-0 inline-flex items-center gap-1 text-[11px] font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 h-8 px-2 rounded cursor-pointer transition-colors">
                              <UploadCloud className="w-3 h-3 text-orange-400" />
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={e => {
                                  if (e.target.files?.[0]) handleUploadSlot(e.target.files[0], idx);
                                }}
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 9: OPTION SELECTOR & GENERATION TRIGGER */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="flex-1">
              <div className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-400" />
                Select Itinerary Option:
              </div>

              {/* Option Selector Buttons */}
              <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 inline-flex">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(optNum => {
                  const existing = existingOptions[optNum];
                  const isLocked = Boolean(existing && !unlockedOptions[optNum]);
                  const isSelected = selectedOption === optNum;
                  const isBooked = Boolean(isLeadHandedOver && leadHandoverDetails?.optionNumber === optNum);

                  return (
                    <button
                      key={optNum}
                      type="button"
                      onClick={() => {
                        setSelectedOption(optNum);
                        loadOptionIntoForm(optNum);
                        setUnlockedOptions(prev => ({ ...prev, [optNum]: true }));
                        if (isBooked) {
                          setOptionLockAlert(`Option ${optNum} is the booked option! Full costing, hotels, vehicle, and activities are loaded below for your inspection.`);
                        } else if (existing) {
                          setOptionLockAlert(`Option ${optNum} loaded into form. All hotels, vehicle, and costing details are visible below.`);
                        } else {
                          setOptionLockAlert(null);
                        }
                      }}
                      className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${isBooked
                        ? isSelected
                          ? 'bg-emerald-600 text-white shadow-md ring-2 ring-emerald-400/50'
                          : 'bg-emerald-950/80 text-emerald-300 border border-emerald-600/70 hover:bg-emerald-900/60'
                        : isSelected
                          ? 'bg-orange-500 text-white shadow-xs'
                          : isLocked
                            ? 'bg-slate-900 text-amber-300 border border-amber-600/30 hover:bg-slate-850'
                            : 'text-slate-300 hover:text-white hover:bg-slate-850'
                        }`}
                      title={isBooked ? `Option ${optNum} Booked & Handed over to Ops. Click to view full costing.` : (isLocked ? `Option ${optNum} generated. Click to view costing & selection.` : `Select Option ${optNum}`)}
                    >
                      {isBooked ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Option {optNum} (Booked ✓)</span>
                        </>
                      ) : isLocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5 text-amber-400" />
                          <span>Option {optNum} (Link Exists)</span>
                        </>
                      ) : (
                        <>
                          <span>Option {optNum}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Lock Alert / Information message */}
              {optionLockAlert && (
                <div className="mt-3 text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-orange-500/40 text-amber-200 flex items-center justify-between gap-3 animate-in fade-in duration-200">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{optionLockAlert}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOptionLockAlert(null)}
                    className="text-amber-400 hover:text-amber-200 font-bold text-xs shrink-0 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Prominent Lead Handed Over Banner */}
              {isLeadHandedOver && (
                <div className="mt-3 p-4 bg-gradient-to-r from-emerald-950/90 via-slate-900 to-emerald-950/80 border border-emerald-500/60 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-xs font-black text-emerald-300 flex flex-wrap items-center gap-2">
                        <span>✓ Handed Over to Operations (Booking Confirmed)</span>
                        {leadHandoverDetails?.optionNumber && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 shadow-xs">
                            Option {leadHandoverDetails.optionNumber} Booked
                          </span>
                        )}
                        {leadHandoverDetails?.totalQuotationAmount > 0 && (
                          <span className="text-amber-400 font-mono font-bold text-xs">
                            Total: ₹{Number(leadHandoverDetails.totalQuotationAmount).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-emerald-400/80 mt-1">
                        Yeh lead Operations team ko handover ho chuki hai. Neeche aap costing, selected hotels aur activities dekh sakte hain.
                        {leadHandoverDetails?.utrNumber ? ` • UTR: ${leadHandoverDetails.utrNumber}` : ''}
                        {leadHandoverDetails?.advanceAmountPaid ? ` • Advance: ₹${Number(leadHandoverDetails.advanceAmountPaid).toLocaleString('en-IN')}` : ''}
                        {leadHandoverDetails?.salesRepName ? ` • By: ${leadHandoverDetails.salesRepName}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const opt = Number(leadHandoverDetails?.optionNumber || 1);
                        setSelectedOption(opt);
                        loadOptionIntoForm(opt);
                        setUnlockedOptions(prev => ({ ...prev, [opt]: true }));
                        const el = document.getElementById('sales-pricing-section') || document.querySelector('.main-quotation-card');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600/20 hover:bg-amber-600 text-amber-300 hover:text-white border border-amber-500/50 font-bold text-xs shadow-sm transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View in Form 👁️</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsCostingBreakdownModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      <span>Costing Breakdown 📊</span>
                    </button>

                    <a
                      href="/wanderphilia-operations"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 font-bold text-xs shadow-sm transition-all shrink-0"
                    >
                      <span>Ops Hub ↗</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Action Buttons for Already Generated Options */}
              {Object.keys(existingOptions).length > 0 && (
                <div className="mt-3.5 pt-3 border-t border-slate-800/80 space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Existing Generated Links for this Lead:
                  </span>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(optNum => {
                      const exist = existingOptions[optNum];
                      if (!exist) return null;
                      const isUnlocked = Boolean(unlockedOptions[optNum]);
                      const isBooked = Boolean(isLeadHandedOver && leadHandoverDetails?.optionNumber === optNum);

                      return (
                        <div
                          key={optNum}
                          className="flex flex-wrap items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 shadow-xs text-xs"
                        >
                          <span className="font-extrabold text-amber-400 flex items-center gap-1">
                            {isBooked ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Lock className="w-3 h-3 text-amber-400" />}
                            Option {optNum}:
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              setUnlockedOptions(prev => ({ ...prev, [optNum]: true }));
                              setSelectedOption(optNum);
                              loadOptionIntoForm(optNum);
                              const el = document.getElementById('sales-pricing-section') || document.querySelector('.main-quotation-card');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-600/20 hover:bg-amber-600 text-amber-300 hover:text-white border border-amber-500/40 rounded-md text-[11px] font-bold transition-colors cursor-pointer"
                            title="View what costing, hotels, and activities were selected for this option"
                          >
                            <Eye className="w-3 h-3" />
                            <span>View Costing &amp; Selection</span>
                          </button>

                          <a
                            href={exist.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-orange-600 hover:bg-orange-500 text-white rounded-md text-[11px] font-bold transition-colors shadow-xs"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Open Link ↗
                          </a>

                          <button
                            type="button"
                            onClick={() => copyToClipboard(typeof window !== 'undefined' ? `${window.location.origin}${exist.url}` : exist.url)}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-md text-[11px] font-semibold cursor-pointer"
                            title="Copy Option Link"
                          >
                            <Copy className="w-3 h-3" />
                            Copy
                          </button>

                          {isLeadHandedOver ? (
                            (leadHandoverDetails?.optionNumber === optNum) ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/90 text-emerald-300 border border-emerald-600/80 font-extrabold rounded-lg text-[11px] shadow-sm">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Booked Option ✓</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 text-slate-500 border border-slate-800 rounded-lg text-[11px] font-semibold cursor-not-allowed">
                                Option {leadHandoverDetails?.optionNumber || 1} Booked
                              </span>
                            )
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenHandoverForOption(optNum)}
                              className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-lg text-[11px] shadow-sm cursor-pointer transition-all"
                              title={`Confirm Booking & Send Option ${optNum} to Operations Team`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              <span>Confirm &amp; Send Option {optNum} to Ops 🚀</span>
                            </button>
                          )}

                          {!isUnlocked ? (
                            <button
                              type="button"
                              onClick={() => {
                                setUnlockedOptions(prev => ({ ...prev, [optNum]: true }));
                                setSelectedOption(optNum);
                                setOptionLockAlert(null);
                                loadOptionIntoForm(optNum);
                              }}
                              className="text-[11px] text-amber-400 hover:text-amber-300 underline ml-1 font-semibold cursor-pointer"
                              title="Unlock this option if you want to edit and regenerate it"
                            >
                              Unlock to edit 🔓
                            </button>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-700/60 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                              <Unlock className="w-2.5 h-2.5" /> Unlocked
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="text-[11px] text-slate-400 mt-2">
                Options 1 to 8 generate separate unique luxury itinerary links.
              </p>

              {/* PAYMENT OPTIONS SELECTOR (Token, Advance, Full Payment) */}
              <div className="mt-4 pt-3.5 border-t border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-orange-400" />
                    Client Payment Options:
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    By default, all 3 are enabled. Uncheck any option (e.g. Token) to hide it from this itinerary.
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <label className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${enableTokenPayment
                    ? 'bg-amber-950/80 border-amber-600/70 text-amber-200 shadow-xs'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                    }`}>
                    <input
                      type="checkbox"
                      checked={enableTokenPayment}
                      onChange={e => {
                        if (!e.target.checked && !enableAdvancePayment && !enableFullPayment) return;
                        setEnableTokenPayment(e.target.checked);
                      }}
                      className="w-4 h-4 text-orange-500 rounded border-slate-700 bg-slate-900 focus:ring-orange-500 cursor-pointer"
                    />
                    <span>10% Token Payment</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${enableTokenPayment ? 'bg-amber-900/80 text-amber-200' : 'bg-slate-800 text-slate-400'
                      }`}>
                      Stage 1
                    </span>
                  </label>

                  <label className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${enableAdvancePayment
                    ? 'bg-emerald-950/80 border-emerald-600/70 text-emerald-200 shadow-xs'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                    }`}>
                    <input
                      type="checkbox"
                      checked={enableAdvancePayment}
                      onChange={e => {
                        if (!e.target.checked && !enableTokenPayment && !enableFullPayment) return;
                        setEnableAdvancePayment(e.target.checked);
                      }}
                      className="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500 cursor-pointer"
                    />
                    <span>50% Advance Payment</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${enableAdvancePayment ? 'bg-emerald-900/80 text-emerald-200' : 'bg-slate-800 text-slate-400'
                      }`}>
                      Stage 2
                    </span>
                  </label>

                  <label className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${enableFullPayment
                    ? 'bg-blue-950/80 border-blue-600/70 text-blue-200 shadow-xs'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                    }`}>
                    <input
                      type="checkbox"
                      checked={enableFullPayment}
                      onChange={e => {
                        if (!e.target.checked && !enableTokenPayment && !enableAdvancePayment) return;
                        setEnableFullPayment(e.target.checked);
                      }}
                      className="w-4 h-4 text-blue-500 rounded border-slate-700 bg-slate-900 focus:ring-blue-500 cursor-pointer"
                    />
                    <span>100% Full Payment</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${enableFullPayment ? 'bg-blue-900/80 text-blue-200' : 'bg-slate-800 text-slate-400'
                      }`}>
                      One-shot
                    </span>
                  </label>
                </div>
              </div>
            
{/* PRE-SEND ACCOUNTABILITY CHECKLIST & MULTI-OPTION COMPARISON */}
            <div id="sec-generate" className="w-full mt-4 pt-4 border-t border-slate-800 space-y-3 scroll-mt-32">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="text-slate-400 mr-1">Pre-Send Guardrail:</span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border ${inquiryId.trim() ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300' : 'bg-amber-950/60 border-amber-600/50 text-amber-300'}`}>
                  {inquiryId.trim() ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  Inquiry ID {inquiryId.trim() ? 'Linked' : 'Missing'}
                </span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border ${hotels.length > 0 ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300' : 'bg-amber-950/60 border-amber-600/50 text-amber-300'}`}>
                  {hotels.length > 0 ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  {hotels.length} Hotel{hotels.length === 1 ? '' : 's'} Added
                </span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border ${Number(finalQuotation || 0) > 0 ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300' : 'bg-amber-950/60 border-amber-600/50 text-amber-300'}`}>
                  {Number(finalQuotation || 0) > 0 ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  Quote: {Number(finalQuotation || 0) > 0 ? `₹${Number(finalQuotation).toLocaleString('en-IN')}` : 'Not Set'}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border bg-emerald-950/60 border-emerald-600/50 text-emerald-300">
                  <CheckCircle2 className="w-3 h-3" />
                  Book Now Enabled
                </span>
              </div>

              {Object.keys(existingOptions).length > 0 && (
                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Multi-Option Comparison Summary
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {Object.entries(existingOptions)
                      .sort(([a], [b]) => Number(a) - Number(b))
                      .map(([optKey, optData]: [string, any]) => (
                        <div
                          key={optKey}
                          className={`p-2.5 rounded-xl border text-xs ${
                            Number(optKey) === selectedOption
                              ? 'bg-orange-950/30 border-orange-500/60'
                              : 'bg-slate-900/70 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold text-white">
                            <span>Option {optKey}</span>
                            <span className="text-orange-400">
                              {optData?.finalQuotationAmount
                                ? `₹${Number(optData.finalQuotationAmount).toLocaleString('en-IN')}`
                                : '—'}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-1 truncate">
                            {optData?.hotelName || `${(optData?.hotels || []).length} Stays`}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
            </div>

                        <div className="shrink-0 self-start md:self-auto flex flex-col items-end gap-1.5">
              <Button
                onClick={handleGenerateItinerary}
                disabled={generating || Boolean(existingOptions[selectedOption] && !unlockedOptions[selectedOption])}
                className="h-12 px-8 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center gap-2.5"
              >
                {generating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Generating Itinerary with AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Option {selectedOption} Itinerary ↗
                  </>
                )}
              </Button>
              {Boolean(existingOptions[selectedOption] && !unlockedOptions[selectedOption]) && (
                <span className="text-[11px] font-bold text-amber-800 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Option {selectedOption} is locked (Link exists).
                </span>
              )}
            </div>
          </div>

          {genError && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
              <span className="font-bold">Error:</span> {genError}
            </div>
          )}

          {/* Success Result Card */}
          {genSuccess && (
            <div className="p-6 bg-slate-900 border border-emerald-600/70 rounded-2xl shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">
                    {genSuccess.updated ? 'Option Updated Successfully!' : 'Option Generated Successfully!'}
                  </h4>
                  <p className="text-xs text-emerald-300">
                    Option {genSuccess.optionNumber} has been saved with the latest hotels, guided experiences &amp; transport!
                  </p>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                <div className="text-xs text-emerald-300 truncate font-mono font-medium">
                  {genSuccess.publicUrl || genSuccess.url}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    onClick={() => copyToClipboard(genSuccess.publicUrl || `${window.location.origin}${genSuccess.url}`)}
                    variant="outline"
                    size="sm"
                    className="h-9 text-xs border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg flex items-center gap-1.5 font-medium cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied Link!' : 'Copy Link'}
                  </Button>
                  <a
                    href={genSuccess.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-4 text-xs font-bold rounded-lg bg-orange-600 hover:bg-orange-500 text-white transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    Open Live Itinerary
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewProposalUrl(genSuccess.url)}
                    className="h-9 px-3.5 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-orange-400" />
                    Preview Modal
                  </button>
                  {isLeadHandedOver ? (
                    <div className="h-9 px-3.5 text-xs font-bold rounded-lg bg-emerald-950/90 text-emerald-300 border border-emerald-600/80 flex items-center gap-1.5 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Handed Over to Ops ✓</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenHandoverForOption(genSuccess.optionNumber || selectedOption)}
                      className="h-9 px-3.5 text-xs font-black rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white transition-all flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                      <span>Confirm &amp; Send Option {genSuccess.optionNumber || selectedOption} to Ops 🚀</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section: Itinerary History Section */}
        <div className="mt-14 pt-8 border-t border-slate-300">
          <ItineraryHistorySection
            lastGeneratedId={genSuccess?.id}
            onLoadIntoForm={(item) => {
              if (item.inquiryId) setInquiryId(item.inquiryId);
              if (item.travelerName) setFullName(item.travelerName);
              if (item.destination) setDestination(item.destination);
              if (item.optionNumber) setSelectedOption(item.optionNumber);
              if (item.finalQuotationAmount) setFinalQuotation(String(item.finalQuotationAmount));
              if (item.baseQuotationAmount) setBaseQuotation(String(item.baseQuotationAmount));
              if (item.marginPercentage) setMarginPercent(String(item.marginPercentage));
              if (item.perAdultPrice) setPerAdultPrice(String(item.perAdultPrice));
              if (item.perKidPrice) setPerKidPrice(String(item.perKidPrice));
              if (item.advanceAmountPaid) setAdvanceAmount(String(item.advanceAmountPaid));
              if (item.balancePendingAmount) setBalanceAmount(String(item.balancePendingAmount));
              if (item.vehicleType) setVehicleType(item.vehicleType);
              if (item.mealPlan) setMealPlan(item.mealPlan);
              if (item.nights) setNoOfNights(item.nights);
              if (item.days) setNoOfDays(item.days);
              if (item.adults) setAdults(item.adults);
              if (item.kids !== undefined) setKids(item.kids);
              if (item.roomsCount) setRoomsCount(item.roomsCount);
              if (Array.isArray(item.hotels) && item.hotels.length > 0) {
                setHotels(item.hotels);
                setIsHotelsManuallyCustomized(true);
              }
              if (Array.isArray(item.inclusions) && item.inclusions.length > 0) {
                setInclusions(item.inclusions);
                setIsCustomInclusionsEdited(true);
              }
              if (Array.isArray(item.exclusions) && item.exclusions.length > 0) {
                setExclusions(item.exclusions);
              }
              if (Array.isArray(item.dayActivities) && item.dayActivities.length > 0) {
                setDayRows(item.dayActivities);
              }
              setIsQuoteManuallyEdited(true);
              const el = document.getElementById('sales-pricing-section') || document.querySelector('.main-quotation-card') || document.getElementById('sales-builder-content');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </main>

      {/* LIVE CLIENT PROPOSAL PREVIEW MODAL */}
      {previewProposalUrl && (
        <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex flex-col p-3 sm:p-6">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl flex-1 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Eye className="w-4 h-4 text-orange-400" />
                <span>Client Proposal Preview (View counter paused)</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewProposalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  Open in New Tab <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewProposalUrl(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                >
                  <X className="w-4 h-4" /> Close
                </button>
              </div>
            </div>
            <iframe
              src={`${previewProposalUrl}${previewProposalUrl.includes('?') ? '&' : '?'}preview=1`}
              className="w-full flex-1 bg-white"
              title="Client Proposal Preview"
            />
          </div>
        </div>
      )}

      {/* POP-UP MODAL: KIDS AGE & BED PREFERENCE */}
      {isKidsModalOpen && kids > 0 && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div
            className="bg-white border border-slate-300 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-orange-50 to-amber-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold shadow-md shadow-orange-500/20">
                  <Baby className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    Child Details ({kids} {kids === 1 ? 'Child' : 'Children'})
                  </h3>
                  <p className="text-xs text-slate-600">
                    Specify age and bed preference for each child to determine hotel room policies and extra bed rates.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsKidsModalOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Actions Bar */}
            <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 font-semibold">Quick Set All:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAllBedPreferences('Without Bed')}
                  className="px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold transition-colors"
                >
                  All: Without Extra Bed (Sharing)
                </button>
                <button
                  type="button"
                  onClick={() => setAllBedPreferences('With Bed')}
                  className="px-2.5 py-1 rounded-md bg-orange-100 border border-orange-300 text-orange-800 hover:bg-orange-200 font-bold transition-colors"
                >
                  All: With Extra Bed
                </button>
              </div>
            </div>

            {/* Modal Body - Child Cards */}
            <div className="p-6 overflow-y-auto space-y-4 divide-y divide-slate-100 flex-1">
              {kidsDetails.slice(0, kids).map((child) => (
                <div key={child.childNumber} className="pt-4 first:pt-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                      <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 inline-flex items-center justify-center text-[11px] font-bold">
                        {child.childNumber}
                      </span>
                      Child {child.childNumber}
                    </span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold border ${child.bedPreference === 'With Bed'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : child.bedPreference === 'Crib'
                        ? 'bg-blue-50 text-blue-800 border-blue-300'
                        : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}>
                      {child.bedPreference === 'With Bed' ? 'Extra Bed Included' : child.bedPreference === 'Crib' ? 'Crib / Cot' : 'Sharing Bed (No Extra Bed)'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    {/* Age Input */}
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Age (Years)
                      </label>
                      <Input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="e.g. 5"
                        value={child.age}
                        onChange={e => {
                          const sanitized = e.target.value.replace(/\D/g, '');
                          updateChildDetail(child.childNumber, 'age', sanitized);
                        }}
                        className="bg-white border border-slate-400 text-xs h-9 font-bold text-slate-900 focus-visible:ring-orange-500"
                      />
                    </div>

                    {/* Bed Preference Selector */}
                    <div className="sm:col-span-8">
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Bed Preference
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateChildDetail(child.childNumber, 'bedPreference', 'Without Bed')}
                          className={`px-2 py-2 rounded-lg text-xs font-bold border transition-all text-center flex flex-col items-center justify-center gap-0.5 ${child.bedPreference === 'Without Bed'
                            ? 'bg-amber-500 text-white border-amber-600 shadow-2xs'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                        >
                          <span>Without Bed</span>
                          <span className={`text-[9px] font-medium ${child.bedPreference === 'Without Bed' ? 'text-amber-100' : 'text-slate-500'}`}>
                            Sharing
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => updateChildDetail(child.childNumber, 'bedPreference', 'With Bed')}
                          className={`px-2 py-2 rounded-lg text-xs font-bold border transition-all text-center flex flex-col items-center justify-center gap-0.5 ${child.bedPreference === 'With Bed'
                            ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                        >
                          <span>With Bed</span>
                          <span className={`text-[9px] font-medium ${child.bedPreference === 'With Bed' ? 'text-emerald-100' : 'text-slate-500'}`}>
                            Extra Bed
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => updateChildDetail(child.childNumber, 'bedPreference', 'Crib')}
                          className={`px-2 py-2 rounded-lg text-xs font-bold border transition-all text-center flex flex-col items-center justify-center gap-0.5 ${child.bedPreference === 'Crib'
                            ? 'bg-blue-600 text-white border-blue-700 shadow-2xs'
                            : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                        >
                          <span>Crib / Cot</span>
                          <span className={`text-[9px] font-medium ${child.bedPreference === 'Crib' ? 'text-blue-100' : 'text-slate-500'}`}>
                            0-2 yrs
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                {kidsDetails.filter(k => k.bedPreference === 'With Bed').length} With Bed • {kidsDetails.filter(k => k.bedPreference === 'Without Bed').length} Without Bed • {kidsDetails.filter(k => k.bedPreference === 'Crib').length} Crib
              </span>
              <Button
                type="button"
                onClick={() => setIsKidsModalOpen(false)}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs h-9 px-5 rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" /> Save &amp; Continue
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* POP-UP MODAL: SALES HANDOVER TO OPERATIONS */}
      <ConfirmBookingModal
        isOpen={isConfirmBookingModalOpen}
        onClose={() => setIsConfirmBookingModalOpen(false)}
        initialSelectedOption={handoverTargetOption || selectedOption}
        inquiryId={inquiryId || zohoInquiryInput || 'INQ-MANUAL'}
        customerName={fullName || 'Valued Guest'}
        customerMobile={mobile}
        customerEmail={email}
        destination={destination}
        travelStartDate={startDate}
        travelEndDate={endDate}
        duration={`${noOfNights} Nights / ${noOfDays} Days`}
        noOfDays={noOfDays}
        noOfNights={noOfNights}
        adults={adults}
        kids={kids}
        childrenDetails={kidsDetails}
        roomsCount={roomsCount}
        sharingType={sharingType}
        itineraryUrl={(existingOptions[handoverTargetOption || selectedOption]?.url) || genSuccess?.url || ''}
        zohoLeadId={zohoLeadId}
        dayActivities={(existingOptions[handoverTargetOption || selectedOption]?.dayActivities) || dayRows}
        availableOptions={(() => {
          const computeHotelDatesWithNights = (rawHotelsList: any[], startDateInput?: string) => {
            let baseDate: Date | null = null;
            if (startDateInput) {
              if (/^\d{4}-\d{2}-\d{2}/.test(startDateInput)) {
                baseDate = new Date(startDateInput);
              } else if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/.test(startDateInput)) {
                const [d, m, y] = startDateInput.split(/[\/\-]/);
                baseDate = new Date(Number(y), Number(m) - 1, Number(d));
              }
            }

            let cumulativeNights = 0;
            return rawHotelsList.map((h: any) => {
              const nights = Number(h.nights || 1);
              let dates = h.dates || h.stayDates || '';
              if (!dates && baseDate && !isNaN(baseDate.getTime())) {
                const inDate = new Date(baseDate);
                inDate.setDate(inDate.getDate() + cumulativeNights);
                const outDate = new Date(inDate);
                outDate.setDate(outDate.getDate() + nights);
                const inStr = inDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
                const outStr = outDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
                dates = `${inStr} to ${outStr}`;
                cumulativeNights += nights;
              }
              return {
                ...h,
                dates,
                stayDates: dates,
              };
            });
          };

          const opts: any[] = [];
          [1, 2, 3, 4, 5, 6, 7, 8].forEach(optNum => {
            const exist = existingOptions[optNum];
            if (exist) {
              const optAdults = Number(exist.adults) || Number(adults) || 2;
              const optKids = Number(exist.kids) || Number(kids) || 0;
              const optKidsDetails = exist.kidsDetails || kidsDetails;
              const optSharingType = exist.sharingType || sharingType || 'Double Sharing';
              const optRooms = Number(exist.roomsCount) || Number(roomsCount) || 1;

              let optExtraBedKids = 0;
              let optChildWithoutBedCount = 0;
              if (Array.isArray(optKidsDetails)) {
                optKidsDetails.slice(0, optKids).forEach((c: any) => {
                  if (isExtraBed(c.bedPreference)) optExtraBedKids++;
                  else if (isWithoutBed(c.bedPreference)) optChildWithoutBedCount++;
                });
              } else if (optKids > 0) {
                optExtraBedKids = optKids;
              }

              const optRoomCalc = calculateRoomsAndBeds({
                adults: optAdults,
                sharingType: optSharingType,
                totalKidsCount: optKids,
                initialExtraBedCount: optExtraBedKids,
              });

              const optBillableExtraBeds = optRoomCalc.billableExtraBeds;

              const rawOptHotels = (Array.isArray(exist.hotels) && exist.hotels.length > 0)
                ? exist.hotels.map((h: any) => {
                  const nights = Number(h.nights) || 1;
                  const basePrice = Number(h.basePrice || h.roomRate) || 0;
                  const pricePerNight = Number(h.pricePerNight || (h as any).Price_Per_Night || (h as any).Price_per_night || 0);
                  const b2bNightRate = pricePerNight > 0 ? pricePerNight : basePrice;
                  const extraBedPrice = Number(h.extraBedPrice || h.extraBedRate) || 0;
                  const childWithoutBedPrice = Number(h.childWithoutBedPrice || h.childNoBedRate) || 0;
                  const b2bRoomTotal = b2bNightRate * nights * optRooms;
                  const extraBedTotal = extraBedPrice * optBillableExtraBeds * nights;
                  const childNoBedTotal = childWithoutBedPrice * optChildWithoutBedCount * nights;
                  const calculatedTotal = b2bRoomTotal + extraBedTotal + childNoBedTotal;

                  return {
                    city: h.city,
                    nights,
                    hotelName: h.hotelName,
                    roomCategory: h.roomCategory,
                    category: h.category,
                    dates: h.dates || h.stayDates || '',
                    stayDates: h.stayDates || h.dates || '',
                    basePrice,
                    pricePerNight: b2bNightRate,
                    b2bCostPerNight: b2bNightRate,
                    extraBedPrice,
                    extraBedCount: optBillableExtraBeds,
                    extraBedTotalCost: extraBedTotal,
                    childWithoutBedPrice,
                    childWithoutBedCount: optChildWithoutBedCount,
                    childWithoutBedTotalCost: childNoBedTotal,
                    b2bTotalCost: calculatedTotal > 0 ? calculatedTotal : (Number(h.b2bTotalCost) || 0),
                  };
                })
                : hotels.map(h => {
                  const nights = Number(h.nights) || 1;
                  const basePrice = Number(h.basePrice) || 0;
                  const pricePerNight = Number(h.pricePerNight || (h as any).Price_Per_Night || (h as any).Price_per_night || 0);
                  const b2bNightRate = pricePerNight > 0 ? pricePerNight : basePrice;
                  const extraBedPrice = Number(h.extraBedPrice) || 0;
                  const childWithoutBedPrice = Number(h.childWithoutBedPrice) || 0;
                  const b2bRoomTotal = b2bNightRate * nights * optRooms;
                  const extraBedTotal = extraBedPrice * optBillableExtraBeds * nights;
                  const childNoBedTotal = childWithoutBedPrice * optChildWithoutBedCount * nights;
                  const calculatedTotal = b2bRoomTotal + extraBedTotal + childNoBedTotal;

                  return {
                    city: h.city,
                    nights,
                    hotelName: h.hotelName,
                    roomCategory: h.roomCategory,
                    category: h.category,
                    dates: (h as any).dates || (h as any).stayDates || '',
                    stayDates: (h as any).stayDates || (h as any).dates || '',
                    basePrice,
                    pricePerNight: b2bNightRate,
                    b2bCostPerNight: b2bNightRate,
                    extraBedPrice,
                    extraBedCount: optBillableExtraBeds,
                    extraBedTotalCost: extraBedTotal,
                    childWithoutBedPrice,
                    childWithoutBedCount: optChildWithoutBedCount,
                    childWithoutBedTotalCost: childNoBedTotal,
                    b2bTotalCost: calculatedTotal > 0 ? calculatedTotal : (Number((h as any).b2bTotalCost) || 0),
                  };
                });

              const optHotels = computeHotelDatesWithNights(rawOptHotels, exist.startDate || startDate);

              const optDayActivities = (Array.isArray(exist.dayActivities) && exist.dayActivities.length > 0)
                ? exist.dayActivities
                : ((Array.isArray(exist.dayRows) && exist.dayRows.length > 0)
                  ? exist.dayRows
                  : (Array.isArray(dayRows) && dayRows.length > 0 ? dayRows : (exist.dayPlans || [])));

              const optVehType = exist.vehicleType || vehicleType;
              const matchedVeh = (zohoVehicles || []).find((v: any) => {
                const vClean = (v.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                const curClean = optVehType.toLowerCase().replace(/[^a-z0-9]/g, '');
                return vClean === curClean || curClean.includes(vClean) || vClean.includes(curClean);
              });
              const optDays = Number(exist.noOfDays) || Number(noOfDays) || 1;
              const optTransportCost = matchedVeh?.cost ? (matchedVeh.cost * optDays) : (optDays * 4000);

              opts.push({
                optionNumber: optNum,
                title: exist.title || `Option ${optNum}`,
                totalAmount: exist.quote ?? exist.finalQuotationAmount ?? Number(finalQuotation) ?? 0,
                hotels: optHotels,
                vehicleType: optVehType,
                b2bTransportCost: optTransportCost,
                dayActivities: optDayActivities,
                url: exist.url,
              });
            }
          });
          if (opts.length === 0) {
            const currentDays = Number(noOfDays) || 1;
            const currentRooms = Number(roomsCount) || 1;
            const extraBedsCurrent = quotationCalculations?.billableExtraBeds || 0;
            const childWithoutBedCurrent = quotationCalculations?.childWithoutBedCount || 0;

            const matchedVeh = (zohoVehicles || []).find((v: any) => {
              const vClean = (v.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
              const curClean = (vehicleType || '').toLowerCase().replace(/[^a-z0-9]/g, '');
              return vClean === curClean || curClean.includes(vClean) || vClean.includes(curClean);
            });
            const fallbackTransportCost = matchedVeh?.cost ? (matchedVeh.cost * currentDays) : (currentDays * 4000);

            opts.push({
              optionNumber: selectedOption,
              title: `Option ${selectedOption}`,
              totalAmount: Number(finalQuotation) || 0,
              hotels: computeHotelDatesWithNights(
                hotels.map(h => {
                  const nights = Number(h.nights) || 1;
                  const basePrice = Number(h.basePrice) || 0;
                  const pricePerNight = Number(h.pricePerNight || (h as any).Price_Per_Night || (h as any).Price_per_night || 0);
                  const b2bNightRate = pricePerNight > 0 ? pricePerNight : basePrice;
                  const extraBedPrice = Number(h.extraBedPrice) || 0;
                  const childWithoutBedPrice = Number(h.childWithoutBedPrice) || 0;
                  const b2bRoomTotal = b2bNightRate * nights * currentRooms;
                  const extraBedTotal = extraBedPrice * extraBedsCurrent * nights;
                  const childNoBedTotal = childWithoutBedPrice * childWithoutBedCurrent * nights;
                  const calculatedTotal = b2bRoomTotal + extraBedTotal + childNoBedTotal;

                  return {
                    city: h.city,
                    nights,
                    hotelName: h.hotelName,
                    roomCategory: h.roomCategory,
                    category: h.category,
                    dates: (h as any).dates || (h as any).stayDates || '',
                    stayDates: (h as any).stayDates || (h as any).dates || '',
                    basePrice,
                    pricePerNight: b2bNightRate,
                    b2bCostPerNight: b2bNightRate,
                    extraBedPrice,
                    extraBedCount: extraBedsCurrent,
                    extraBedTotalCost: extraBedTotal,
                    childWithoutBedPrice,
                    childWithoutBedCount: childWithoutBedCurrent,
                    childWithoutBedTotalCost: childNoBedTotal,
                    b2bTotalCost: calculatedTotal > 0 ? calculatedTotal : (Number((h as any).b2bTotalCost) || 0),
                  };
                }),
                startDate
              ),
              vehicleType,
              b2bTransportCost: fallbackTransportCost,
              dayActivities: dayRows,
              url: genSuccess?.url || '',
            });
          }
          return opts;
        })()}
        onBookingConfirmed={(booking) => {
          setIsLeadHandedOver(true);
          setLeadHandoverDetails({
            bookingId: booking.bookingId || booking.id,
            optionNumber: booking.selectedOptionNumber || selectedOption,
            optionTitle: booking.selectedOptionTitle || `Option ${booking.selectedOptionNumber || selectedOption}`,
            advanceAmountPaid: booking.advanceAmountPaid,
            totalQuotationAmount: booking.totalQuotationAmount,
            balancePendingAmount: booking.balancePendingAmount,
            utrNumber: booking.utrNumber,
            paymentDate: booking.paymentDate,
            handedOverAt: booking.handedOverAt,
            zohoDealId: booking.bookingId,
            zohoOperationsId: booking.zohoOperationsId,
          });
          setIsConfirmBookingModalOpen(false);
          checkExistingItineraryOptions(inquiryId || zohoInquiryInput, zohoLeadId);
        }}
      />

      {/* MODAL: BOOKED ITINERARY COSTING & SELECTION BREAKDOWN */}
      {isCostingBreakdownModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Receipt className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    ... [truncated for diff preview]
                    <h3 className="text-base font-black text-white">
                      Booked Option Costing &amp; Proposal Details
                    </h3>
                    <span className="text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                      Option {leadHandoverDetails?.optionNumber || selectedOption} Booked ✓
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">
                    Lead: <strong className="text-white">{fullName || zohoInquiryInput || inquiryId}</strong> &bull; Destination: <strong className="text-amber-400">{destination}</strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCostingBreakdownModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
              {/* Financial Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Quoted Price</span>
                  <span className="text-lg font-black text-amber-400 font-mono mt-0.5 block">
                    ₹{Number(leadHandoverDetails?.totalQuotationAmount || finalQuotation || 0).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Advance Received</span>
                  <span className="text-lg font-black text-emerald-400 font-mono mt-0.5 block">
                    ₹{Number(leadHandoverDetails?.advanceAmountPaid || advanceAmount || 0).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Balance Pending</span>
                  <span className="text-lg font-black text-red-400 font-mono mt-0.5 block">
                    ₹{Number(leadHandoverDetails?.balancePendingAmount || balanceAmount || 0).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Margin Locked</span>
                  <span className="text-lg font-black text-blue-400 font-mono mt-0.5 block">
                    {marginPercent || 15}%
                  </span>
                </div>
              </div>

              {/* Handover & Payment Details */}
              <div className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-2xl space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                  Payment Verification &amp; Handover Info
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-slate-300 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Bank UTR / Transaction:</span>
                    <strong className="text-white font-mono">{leadHandoverDetails?.utrNumber || 'N/A'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Payment Mode &amp; Date:</span>
                    <span className="font-semibold">{leadHandoverDetails?.paymentMode?.toUpperCase() || 'BANK TRANSFER'} &bull; {leadHandoverDetails?.paymentDate || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Sales Executive:</span>
                    <span className="font-semibold">{leadHandoverDetails?.salesRepName || 'Sales Team'}</span>
                  </div>
                </div>

                {leadHandoverDetails?.paymentProofUrl && (
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Payment Receipt Attached
                    </span>
                    <a
                      href={leadHandoverDetails.paymentProofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/50 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>View Screenshot ↗</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Hotels Section */}
              {(() => {
                const computedTotalHotelsCost = hotels.reduce((sum, h) => {
                  const hNights = Number(h.nights) || 1;
                  const hBaseRate = Number(h.basePrice || 0);
                  const hExtraBed = Number((h as any).extraBedPrice || 0);
                  const hRooms = Number(roomsCount || 1);
                  return sum + Number((h as any).b2bTotalCost || (hBaseRate * hRooms * hNights) + (hExtraBed * hNights));
                }, 0);

                const vName = String(vehicleType || '').toLowerCase();
                let dailyRate = 4000;
                if (vName.includes('crysta')) dailyRate = 6500;
                else if (vName.includes('ertiga') || vName.includes('rumion') || vName.includes('rumoin')) dailyRate = 5500;
                else if (vName.includes('tempo') || vName.includes('traveller')) dailyRate = 8000;
                else if (vName.includes('innova')) dailyRate = 5000;
                const computedTransportCost = dailyRate * (Number(noOfDays) || 7);

                return (
                  <>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black uppercase text-slate-300 tracking-wider flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-orange-400" />
                          <span>Selected Hotels ({hotels.length} Properties)</span>
                        </span>
                        {computedTotalHotelsCost > 0 && (
                          <span className="text-xs font-bold text-amber-400 bg-amber-950/50 border border-amber-800/60 px-2.5 py-0.5 rounded-lg font-mono">
                            Total Hotel B2B: ₹{Math.round(computedTotalHotelsCost).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      <div className="border border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-800 bg-slate-950">
                        {hotels.map((h, idx) => {
                          const hNights = Number(h.nights) || 1;
                          const hBaseRate = Number(h.basePrice || 0);
                          const hExtraBed = Number((h as any).extraBedPrice || 0);
                          const hRooms = Number(roomsCount || 1);
                          const hTotal = Number((h as any).b2bTotalCost || (hBaseRate * hRooms * hNights) + (hExtraBed * hNights));

                          return (
                            <div key={idx} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-900/50 transition">
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-2">
                                  <span className="w-5 h-5 rounded-md bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-[10px]">
                                    {idx + 1}
                                  </span>
                                  <strong className="text-white text-xs">{h.hotelName || `Hotel ${idx + 1}`}</strong>
                                  {h.category && (
                                    <span className="text-[10px] bg-slate-800 text-orange-300 px-2 py-0.2 rounded font-bold">
                                      {h.category}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-400 pl-7">
                                  City: <strong className="text-slate-300">{h.city}</strong> &bull; {h.roomCategory || 'Deluxe Room'} &bull; <strong className="text-white">{hNights} Night(s)</strong>
                                  {h.stayDates && <span className="text-amber-400/90 ml-2 font-mono">({h.stayDates})</span>}
                                </div>
                                <div className="text-[10px] text-slate-500 pl-7 font-mono">
                                  Base: ₹{hBaseRate.toLocaleString('en-IN')}/nt {hNights > 1 ? `× ${hNights} Nts = ₹${(hBaseRate * hNights).toLocaleString('en-IN')}` : ''}
                                  {hExtraBed > 0 && <span className="text-amber-300/80 ml-1">+ Extra Bed: ₹{(hExtraBed * hNights).toLocaleString('en-IN')}</span>}
                                </div>
                              </div>

                              <div className="text-right shrink-0 pl-7 sm:pl-0">
                                <span className="text-[10px] text-slate-500 block">Property Total B2B</span>
                                <strong className="text-amber-400 font-mono text-sm block">
                                  ₹{hTotal.toLocaleString('en-IN')}
                                </strong>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Vehicle & Meal Plan Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1.5">
                            <Car className="w-3.5 h-3.5 text-orange-400" />
                            <span>Selected Transport</span>
                          </span>
                          {computedTransportCost > 0 && (
                            <strong className="text-amber-400 font-mono text-xs">
                              ₹{Math.round(computedTransportCost).toLocaleString('en-IN')}
                            </strong>
                          )}
                        </div>
                        <div className="text-xs font-bold text-white">{vehicleType || 'Dedicated Private Cab'}</div>
                        <span className="text-[11px] text-slate-400 block">
                          Duration: {noOfNights} Nights / {noOfDays} Days
                        </span>
                        <span className="text-[10px] text-slate-500 block">
                          Includes fuel, driver allowance, toll, parking &amp; transfers
                        </span>
                      </div>

                      <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1.5">
                          <Utensils className="w-3.5 h-3.5 text-orange-400" />
                          <span>Meal Plan</span>
                        </span>
                        <div className="text-xs font-bold text-white">{mealPlan || 'Breakfast & Dinner'}</div>
                        <span className="text-[11px] text-slate-500 block">
                          Included across all hotel stays
                        </span>
                      </div>
                    </div>
                  </>
                );
              })()}

              {/* Day-Wise Sightseeing Summary */}
              {dayRows && dayRows.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[11px] font-black uppercase text-slate-300 tracking-wider flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-orange-400" />
                    <span>Day-Wise Sightseeing &amp; Experiences</span>
                  </span>
                  <div className="border border-slate-800 rounded-2xl divide-y divide-slate-800 bg-slate-950 max-h-60 overflow-y-auto">
                    {dayRows.map((dr, idx) => {
                      const totalPaxCount = (Number(adults) || 2) + (Number(kids) || 0);
                      const parsedList: Array<{ name: string; isPaid: boolean; pp: number; total: number; guided?: boolean }> = [];
                      const seen = new Set<string>();

                      const addExp = (name: string, pp: number, flat: number, guided?: boolean) => {
                        const clean = (name || '').trim();
                        if (!clean) return;
                        const key = clean.toLowerCase();
                        if (seen.has(key)) return;
                        seen.add(key);
                        let finalPp = pp > 0 ? pp : 0;
                        let finalTotal = flat > 0 ? flat : (finalPp > 0 ? finalPp * totalPaxCount : 0);
                        if (finalPp === 0 && finalTotal > 0) finalPp = Math.round(finalTotal / totalPaxCount);
                        parsedList.push({ name: clean, isPaid: finalTotal > 0, pp: finalPp, total: finalTotal, guided: !!guided });
                      };

                      if (Array.isArray(dr.experiences)) {
                        dr.experiences.forEach((exp: any, eIdx: number) => {
                          if (typeof exp === 'object' && exp !== null) {
                            const pp = Number(exp.ppCost) || 0;
                            const total = Number(exp.cost) || (pp > 0 ? pp * totalPaxCount : 0);
                            addExp(exp.name || exp.title || '', pp, total, exp.guidedTour || dr.guidedTour);
                          } else if (typeof exp === 'string' && exp.trim()) {
                            const pp = Number(dr.experienceCosts?.[eIdx]) || 0;
                            const flat = Number(dr.experiencePrivateCosts?.[eIdx]) || 0;
                            addExp(exp, pp, flat, dr.guidedTour);
                          }
                        });
                      }

                      if (Array.isArray(dr.optionalExperiences)) {
                        dr.optionalExperiences.forEach((exp: any, oIdx: number) => {
                          if (typeof exp === 'string' && exp.trim()) {
                            const pp = Number(dr.optionalExperienceCosts?.[oIdx]) || 0;
                            const flat = Number(dr.optionalExperiencePrivateCosts?.[oIdx]) || 0;
                            addExp(`${exp} (Optional)`, pp, flat, false);
                          }
                        });
                      }

                      const dayCost = parsedList.filter(p => p.isPaid).reduce((s, p) => s + p.total, 0);

                      return (
                        <div key={idx} className="p-3 hover:bg-slate-900/40 transition space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="px-2 py-0.5 rounded bg-orange-600/20 text-orange-400 font-bold text-[10px] shrink-0">
                                Day {dr.dayNumber || idx + 1}
                              </span>
                              <span className="font-bold text-white text-xs truncate">
                                {dr.city || destination}
                              </span>
                            </div>
                            {dayCost > 0 && (
                              <span className="text-[10px] font-black text-amber-300 font-mono bg-amber-950/40 border border-amber-900/60 px-2 py-0.5 rounded-md shrink-0">
                                ₹{dayCost.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>

                          <div className="pl-6 space-y-1">
                            {parsedList.length > 0 ? (
                              parsedList.map((item, pIdx) => (
                                <div key={pIdx} className="flex flex-wrap items-center justify-between gap-1 text-xs py-0.5 border-b border-slate-900/80 last:border-0">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${item.isPaid ? 'bg-amber-400' : 'bg-slate-600'}`} />
                                    <span className={`font-medium ${item.isPaid ? 'text-amber-200 font-semibold' : 'text-slate-300'}`}>
                                      {item.name}
                                    </span>
                                    {item.guided && (
                                      <span className="text-[9px] bg-indigo-950/70 text-indigo-300 border border-indigo-800/60 px-1.5 py-0.2 rounded font-semibold">
                                        Guided Tour
                                      </span>
                                    )}
                                  </div>
                                  {item.isPaid ? (
                                    <div className="flex items-center gap-1.5 text-[10px] font-mono">
                                      <span className="text-slate-400">₹{item.pp.toLocaleString('en-IN')}/pax</span>
                                      <span className="text-slate-600">&bull;</span>
                                      <span className="text-amber-400 font-bold bg-amber-950/80 border border-amber-800/80 px-1.5 py-0.5 rounded">
                                        ₹{item.total.toLocaleString('en-IN')} ({totalPaxCount} Pax)
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-[10px] text-slate-500 font-medium">Sightseeing</span>
                                  )}
                                </div>
                              ))
                            ) : (
                              <span className="text-slate-500 text-xs italic">Local sightseeing &amp; leisure</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-2.5 text-xs">
              <span className="text-slate-400 text-[11px]">
                Tip: You can inspect and tweak options in the sales form directly.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const opt = Number(leadHandoverDetails?.optionNumber || 1);
                    setSelectedOption(opt);
                    loadOptionIntoForm(opt);
                    setUnlockedOptions(prev => ({ ...prev, [opt]: true }));
                    setIsCostingBreakdownModalOpen(false);
                    const el = document.getElementById('sales-pricing-section') || document.querySelector('.main-quotation-card');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-bold cursor-pointer transition shadow-md flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Load into Form &amp; Inspect</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsCostingBreakdownModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold cursor-pointer transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}