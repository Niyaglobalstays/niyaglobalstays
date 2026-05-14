"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/pricing";
import { ShieldCheck } from "lucide-react";
import type { GuestInfoValues } from "./GuestInfoForm";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: "#f5f0e8",
      fontFamily: "Inter, sans-serif",
      fontSize: "14px",
      "::placeholder": { color: "#6a6a6a" },
      backgroundColor: "transparent",
    },
    invalid: { color: "#ef4444" },
  },
};

interface PaymentFormInnerProps {
  clientSecret: string;
  totalPrice: number;
  guestInfo: GuestInfoValues;
  checkIn: string;
  checkOut: string;
  guests: number;
  bookingId?: string;
}

function PaymentFormInner({
  clientSecret,
  totalPrice,
  guestInfo,
  checkIn,
  checkOut,
  guests,
}: PaymentFormInnerProps) {
  const stripe = useStripe();
  const elements = useElements();
  const t = useTranslations("booking.payment");
  const te = useTranslations("booking.errors");
  const locale = useLocale();
  const router = useRouter();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: `${guestInfo.firstName} ${guestInfo.lastName}`,
            email: guestInfo.email,
            phone: guestInfo.phone,
          },
        },
      }
    );

    if (stripeError) {
      setError(stripeError.message ?? te("paymentFailed"));
      setProcessing(false);
      return;
    }

    if (paymentIntent?.status === "succeeded") {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentIntentId: paymentIntent.id,
          guestName: `${guestInfo.firstName} ${guestInfo.lastName}`,
          guestEmail: guestInfo.email,
          guestPhone: guestInfo.phone,
          checkIn,
          checkOut,
          guests,
          notes: guestInfo.notes,
        }),
      });

      if (res.ok) {
        const { bookingId } = await res.json();
        router.push(`/${locale}/booking/confirmation?bookingId=${bookingId}`);
      } else {
        setError(te("generic"));
        setProcessing(false);
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h3 className="text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest">
        {t("title")}
      </h3>

      <div className="bg-surface-2 border border-surface-2 p-4 focus-within:border-gold transition-colors">
        <CardElement options={CARD_ELEMENT_OPTIONS} />
      </div>

      {error && (
        <p className="text-sm font-sans text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={processing || !stripe}
        className="w-full bg-gold hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed text-background font-sans text-xs font-bold tracking-widest uppercase py-4 transition-colors flex items-center justify-center gap-2"
      >
        {processing ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            {t("processing")}
          </>
        ) : (
          t("submit", { amount: formatPrice(totalPrice).replace("€", "").trim() })
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-cream/30">
        <ShieldCheck size={14} />
        <span className="text-xs font-sans">{t("secure")}</span>
      </div>
    </form>
  );
}

interface StripePaymentFormProps {
  clientSecret: string;
  totalPrice: number;
  guestInfo: GuestInfoValues;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function StripePaymentForm(props: StripePaymentFormProps) {
  return (
    <Elements
      stripe={stripePromise}
      options={{
        clientSecret: props.clientSecret,
        appearance: {
          theme: "night",
          variables: {
            colorPrimary: "#c9a96e",
            colorBackground: "#1a1a1a",
            colorText: "#f5f0e8",
            fontFamily: "Inter, sans-serif",
          },
        },
      }}
    >
      <PaymentFormInner {...props} />
    </Elements>
  );
}
