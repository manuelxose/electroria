import { InjectionToken } from "@angular/core";

export type BoletinTier = "vivienda" | "potencia" | "local";
export type BookingSlot = "manana" | "tarde";

/** Mirrors BookingSchema in apps/api/src/routes/v1/bookings.ts. */
export type BoletinBookingRequest = {
  tier: BoletinTier;
  name: string;
  email: string;
  phone: string;
  address: string;
  municipality: string;
  /** YYYY-MM-DD, from tomorrow up to 60 days ahead. */
  preferredDate: string;
  slot: BookingSlot;
  notes?: string;
  website: string;
  privacy: true;
  turnstileToken?: string;
};

export type BoletinBookingResult = {
  id?: string;
  /** Stripe Checkout page; absent when the request was silently ignored (honeypot). */
  checkoutUrl?: string;
};

export interface BookingRepository {
  createBoletinBooking(data: BoletinBookingRequest): Promise<BoletinBookingResult>;
}

export const BOOKING_REPOSITORY = new InjectionToken<BookingRepository>("BOOKING_REPOSITORY");
