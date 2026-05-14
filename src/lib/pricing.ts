import { differenceInDays } from "date-fns";

export const NIGHTLY_RATE = 450; // EUR
export const CLEANING_FEE = 120; // EUR
export const TAX_RATE = 0.1; // 10%
export const MIN_STAY_NIGHTS = 2;

export interface PriceBreakdown {
  nights: number;
  base: number;
  cleaning: number;
  taxes: number;
  total: number;
}

export function calculatePrice(checkIn: Date, checkOut: Date): PriceBreakdown {
  const nights = differenceInDays(checkOut, checkIn);
  const base = nights * NIGHTLY_RATE;
  const cleaning = CLEANING_FEE;
  const subtotal = base + cleaning;
  const taxes = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + taxes) * 100) / 100;

  return { nights, base, cleaning, taxes, total };
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function toCents(amount: number): number {
  return Math.round(amount * 100);
}
