"use client";

import { useState, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import { fr } from "date-fns/locale";
import { useLocale, useTranslations } from "next-intl";
import { isDateUnavailable, type DateRange } from "@/lib/dates";
import SectionTitle from "@/components/ui/SectionTitle";
import type { Locale } from "date-fns";

const dateFnsLocales: Record<string, Locale> = {
  fr,
};

export default function AvailabilityCalendar() {
  const t = useTranslations("riad.availability");
  const locale = useLocale();
  const [unavailableRanges, setUnavailableRanges] = useState<DateRange[]>([]);

  useEffect(() => {
    fetch("/api/bookings/unavailable-dates")
      .then((r) => r.json())
      .then((data) => setUnavailableRanges(data))
      .catch(() => {});
  }, []);

  const isDisabled = (date: Date) =>
    isDateUnavailable(date, unavailableRanges) || date < new Date();

  return (
    <section className="py-16 border-b border-surface-2">
      <SectionTitle label={t("label")} title={t("title")} />
      <div className="mt-8 flex flex-col md:flex-row gap-8 items-start">
        <div className="bg-surface border border-surface-2 p-4 rounded-sm">
          <DayPicker
            mode="range"
            numberOfMonths={2}
            disabled={isDisabled}
            locale={dateFnsLocales[locale] ?? fr}
            modifiersClassNames={{
              selected: "rdp-day_selected",
              range_start: "rdp-day_range_start",
              range_end: "rdp-day_range_end",
              range_middle: "rdp-day_range_middle",
              disabled: "rdp-day_disabled",
            }}
          />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-gold rounded-sm" />
            <span className="text-sm font-sans text-cream/60">{t("unavailable")}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-surface-2 border border-surface-2 rounded-sm" />
            <span className="text-sm font-sans text-cream/60">{t("available")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
