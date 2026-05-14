export interface BookingFormData {
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface BookingPayload {
  paymentIntentId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  notes?: string;
}

export interface BookingRecord {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  nights: number;
  basePrice: number;
  cleaningFee: number;
  taxes: number;
  totalPrice: number;
  stripePmtIntentId: string | null;
  status: string;
  notes: string | null;
  createdAt: Date;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled";
