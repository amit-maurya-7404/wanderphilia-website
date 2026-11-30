export interface ItineraryPaymentRecord {
  paymentId: string;
  orderId?: string;
  paymentType: 'token' | 'advance' | 'remaining_advance' | 'remaining_balance' | 'full' | string;
  amount: number;
  totalPaidAfter?: number;
  balanceDueAfter?: number;
  paidAt: string | Date;
  invoiceNumber?: string;
  invoiceFileName?: string;
  status: 'paid' | 'verified' | 'failed';
  customerName?: string;
  customerEmail?: string;
  customerMobile?: string;
  customerGstNo?: string;
  customerPanNo?: string;
}

export interface ItineraryLeadDetails {
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  guests?: number;
  startDate?: string;
  endDate?: string;
  duration?: string;
  noOfDays?: number;
  noOfNights?: number;
  travelStyle?: string;
  tripType?: string;
  vehicleType?: string;
  preferredRoomCategory?: string;
  hotelCategory?: string;
  freezeItinerary?: boolean;
  pickItinerary?: string;
  mealPlan?: string;
  sharingType?: string;
  budget?: string | number;
  finalQuotationAmount?: number;
  baseQuotationAmount?: number;
  marginPercentage?: number;
  perAdultPrice?: number;
  perKidPrice?: number;
  adults?: number;
  kids?: number;
  kidsDetails?: any[];
  childrenDetails?: any[];
  hotels?: any[];
  baseAmount?: number;
  gstPercentage?: number;
  tcsPercentage?: number;
  gstAmount?: number;
  tcsAmount?: number;
  advanceAmountPaid?: number;
  balancePendingAmount?: number;
  paymentStage?: 'unpaid' | 'token_paid' | 'advance_paid' | 'fully_paid';
  notes?: string;
}

export interface ItineraryDayPlan {
  day: number;
  date?: string;
  durationNote?: string;
  title: string;
  description: string;
  stayLocation?: string;
  activities?: string[];
  timeline?: string[]; // Chronological flowchart milestones (morning to night)
  optionalNote?: string;
  image?: string;
  meals?: string;
  highlights?: string[];
}

export interface ItineraryStayDetails {
  hotelName?: string;
  roomCategory?: string;
  rating?: number | string;
  mealPlan?: string;
  checkIn?: string;
  checkOut?: string;
  amenities?: string[];
  location?: string;
}

export interface ItineraryDocument {
  _id?: string;
  id: string; // Public unique slug/ID (e.g. wp-x7k9q2)
  slug: string;
  subTitle?: string; // AI-generated 1-3 words or travel style
  description?: string; // AI-generated clean one-liner luxury description
  title?: string;
  destination: string;
  destinationType?: string;
  stateOrCountry?: string;
  startDate?: string;
  endDate?: string;
  optionNumber?: number;
  moments?: string[];
  travelStyle?: string; // e.g. "Family Trip", "Couple Trip" from Zoho Leads.Travel Style
  tripType?: string;
  vehicleType?: string; // e.g. "Sedan / Innova / Tempo Traveller" from Zoho Leads.Vehicle Type
  noOfDays?: number; // e.g. from Zoho Leads.No. of Days
  noOfNights?: number; // e.g. from Zoho Leads.No. of Nights
  inquiryId?: string;
  zohoLeadId?: string;
  zohoDealId?: string;
  zohoTaskId?: string;
  leadDetails?: ItineraryLeadDetails;
  stay?: ItineraryStayDetails;
  hotelName?: string;
  roomCategory?: string;
  mealPlan?: string;
  hideMealPlan?: boolean;
  finalQuotationAmount?: number;
  baseQuotationAmount?: number;
  marginPercentage?: number;
  perAdultPrice?: number;
  perKidPrice?: number;
  adults?: number;
  kids?: number;
  kidsDetails?: any[];
  childrenDetails?: any[];
  hotels?: any[];
  baseAmount?: number;
  gstPercentage?: number;
  tcsPercentage?: number;
  gstAmount?: number;
  tcsAmount?: number;
  advanceAmountPaid?: number;
  balancePendingAmount?: number;
  paymentStage?: 'unpaid' | 'token_paid' | 'advance_paid' | 'fully_paid';
  payments?: ItineraryPaymentRecord[];
  dayPlans?: ItineraryDayPlan[];
  dayActivities?: any[];
  dayRows?: any[];
  specialRequirements?: string;
  highlights?: string[];
  flightQuotations?: any[];
  hotelCostDetails?: any;
  hotelQuotations?: any[];
  inclusions?: string[];
  exclusions?: string[];
  amenities?: string[];
  packingTips?: string[];
  importantNotes?: string[];
  paymentTerms?: string[];
  cancellationPolicy?: string[];
  forceMajeurePolicy?: string[];
  heroImage?: string;
  galleryImages?: string[];
  status: 'active' | 'draft' | 'archived';
  rawZohoData?: Record<string, any>;
  enableOnlineBooking?: boolean;
  enableTokenPayment?: boolean;
  enableAdvancePayment?: boolean;
  enableFullPayment?: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
}
