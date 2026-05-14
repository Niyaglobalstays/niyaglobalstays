"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import DateRangePicker from "@/components/booking/DateRangePicker";
import GuestCountSelector from "@/components/booking/GuestCountSelector";
import GuestInfoForm, { type GuestInfoValues } from "@/components/booking/GuestInfoForm";
import PriceBreakdown from "@/components/booking/PriceBreakdown";
import StripePaymentForm from "@/components/booking/StripePaymentForm";
import { calculatePrice, MIN_STAY_NIGHTS } from "@/lib/pricing";
import { differenceInDays } from "date-fns";
import Image from "next/image";

type Step = "dates" | "info" | "payment";

export default function BookingPage() {
  const t = useTranslations("booking");
  const locale = useLocale();

  const [step, setStep] = useState<Step>("dates");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);
  const [guestInfo, setGuestInfo] = useState<GuestInfoValues | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loadingPayment, setLoadingPayment] = useState(false);

  const nights =
    dateRange?.from && dateRange?.to
      ? differenceInDays(dateRange.to, dateRange.from)
      : 0;

  const canProceedFromDates =
    dateRange?.from && dateRange?.to && nights >= MIN_STAY_NIGHTS;

  async function handleGuestInfoSubmit(data: GuestInfoValues) {
    setGuestInfo(data);
    setError(null);
    setLoadingPayment(true);

    try {
      const res = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkIn: dateRange!.from!.toISOString(),
          checkOut: dateRange!.to!.toISOString(),
          guests,
        }),
      });

      if (!res.ok) {
        const { error: msg } = await res.json();
        setError(msg ?? t("errors.generic"));
        setStep("dates");
        return;
      }

      const { clientSecret: cs, totalPrice: tp } = await res.json();
      setClientSecret(cs);
      setTotalPrice(tp);
      setStep("payment");
    } catch {
      setError(t("errors.generic"));
    } finally {
      setLoadingPayment(false);
    }
  }

  const steps: { key: Step; label: string }[] = [
    { key: "dates", label: t("steps.dates") },
    { key: "info", label: t("steps.info") },
    { key: "payment", label: t("steps.payment") },
  ];

  const stepOrder: Step[] = ["dates", "info", "payment"];
  const currentStepIndex = stepOrder.indexOf(step);

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-gold text-xs font-sans font-semibold tracking-[0.4em] uppercase mb-2">
            {t("subtitle")}
          </p>
          <h1 className="font-serif text-4xl text-cream">{t("title")}</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-colors ${
                    i <= currentStepIndex
                      ? "bg-gold text-background"
                      : "bg-surface-2 text-cream/30"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-xs font-sans uppercase tracking-widest hidden md:block transition-colors ${
                    i <= currentStepIndex ? "text-cream" : "text-cream/30"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`w-8 h-px transition-colors ${
                    i < currentStepIndex ? "bg-gold" : "bg-surface-2"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm font-sans text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
          {/* Main */}
          <div className="flex flex-col gap-6">
            {/* Step: Dates & Guests */}
            {step === "dates" && (
              <>
                <div>
                  <h2 className="text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest mb-4">
                    {t("dates.title")}
                  </h2>
                  <DateRangePicker range={dateRange} onChange={setDateRange} />
                  {nights > 0 && nights < MIN_STAY_NIGHTS && (
                    <p className="mt-2 text-xs font-sans text-amber-400">
                      {t("dates.minStay")}
                    </p>
                  )}
                  {nights >= MIN_STAY_NIGHTS && (
                    <p className="mt-2 text-xs font-sans text-gold">
                      {t("dates.nights", { count: nights })}
                    </p>
                  )}
                </div>
                <GuestCountSelector value={guests} onChange={setGuests} />
                <button
                  disabled={!canProceedFromDates}
                  onClick={() => setStep("info")}
                  className="w-full bg-gold hover:bg-gold-light disabled:opacity-40 disabled:cursor-not-allowed text-background font-sans text-xs font-bold tracking-widest uppercase py-4 transition-colors"
                >
                  {t("proceed")}
                </button>
              </>
            )}

            {/* Step: Guest info */}
            {step === "info" && (
              <>
                <GuestInfoForm
                  onSubmit={handleGuestInfoSubmit}
                  defaultValues={guestInfo ?? undefined}
                />
                {loadingPayment && (
                  <div className="flex items-center gap-3 text-cream/40 font-sans text-sm">
                    <span className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                    Préparation du paiement...
                  </div>
                )}
                <button
                  onClick={() => setStep("dates")}
                  className="text-cream/40 font-sans text-xs uppercase tracking-widest hover:text-cream transition-colors text-left"
                >
                  ← {t("back")}
                </button>
              </>
            )}

            {/* Step: Payment */}
            {step === "payment" && clientSecret && guestInfo && (
              <>
                <StripePaymentForm
                  clientSecret={clientSecret}
                  totalPrice={totalPrice}
                  guestInfo={guestInfo}
                  checkIn={dateRange!.from!.toISOString()}
                  checkOut={dateRange!.to!.toISOString()}
                  guests={guests}
                />
                <button
                  onClick={() => setStep("info")}
                  className="text-cream/40 font-sans text-xs uppercase tracking-widest hover:text-cream transition-colors text-left"
                >
                  ← {t("back")}
                </button>
              </>
            )}
          </div>

          {/* Summary sidebar */}
          <div className="flex flex-col gap-4">
            {/* Riad card */}
            <div className="bg-surface border border-surface-2 overflow-hidden">
              <div className="relative h-40">
                <Image
                  src="/images/hero/riad-hero.jpg"
                  alt="Riad Dar Zitoun"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg text-cream">Riad Dar Zitoun</h3>
                <p className="text-xs font-sans text-cream/40">Médina de Marrakech</p>
              </div>
            </div>

            {/* Dates summary */}
            {dateRange?.from && dateRange?.to && (
              <div className="bg-surface border border-surface-2 p-4">
                <div className="grid grid-cols-2 gap-4 text-sm font-sans">
                  <div>
                    <p className="text-xs text-cream/40 uppercase tracking-widest mb-1">
                      {t("dates.checkIn")}
                    </p>
                    <p className="text-cream">
                      {format(dateRange.from, "dd MMM yyyy", { locale: fr })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-cream/40 uppercase tracking-widest mb-1">
                      {t("dates.checkOut")}
                    </p>
                    <p className="text-cream">
                      {format(dateRange.to, "dd MMM yyyy", { locale: fr })}
                    </p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-surface-2 text-sm font-sans text-cream/60">
                  {guests} voyageur(s) · {nights} nuit(s)
                </div>
              </div>
            )}

            {/* Price breakdown */}
            {dateRange?.from && dateRange?.to && nights >= MIN_STAY_NIGHTS && (
              <PriceBreakdown checkIn={dateRange.from} checkOut={dateRange.to} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
