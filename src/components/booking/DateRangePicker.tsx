"use client";

import { DayPicker, type DateRange as DayPickerRange } from "react-day-picker";
import { fr, es, enUS } from "date-fns/locale";
import { useLocale, useTranslations } from "next-intl";
import { isDateUnavailable } from "@/lib/dates";
import { useUnavailableDates } from "@/hooks/useUnavailableDates";
import type { Locale } from "date-fns";

const dateFnsLocales: Record<string, Locale> = { fr, es, en: enUS };

interface DateRangePickerProps {
  range: DayPickerRange | undefined;
  onChange: (range: DayPickerRange | undefined) => void;
}

export default function DateRangePicker({ range, onChange }: DateRangePickerProps) {
  const t = useTranslations("booking.dates");
  const locale = useLocale();
  const { ranges: unavailableRanges, loading } = useUnavailableDates();

  const isDisabled = (date: Date) =>
    isDateUnavailable(date, unavailableRanges) || date < new Date();

  if (loading) {
    return (
      <div className="h-64 bg-surface-2 animate-pulse rounded-sm flex items-center justify-center">
        <span className="text-cream/30 font-sans text-sm">Chargement du calendrier...</span>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-surface-2 p-4">
      <DayPicker
        mode="range"
        selected={range}
        onSelect={onChange}
        numberOfMonths={2}
        disabled={isDisabled}
        locale={dateFnsLocales[locale] ?? fr}
        fromDate={new Date()}
        modifiersClassNames={{
          selected: "rdp-day_selected",
          range_start: "rdp-day_range_start",
          range_end: "rdp-day_range_end",
          range_middle: "rdp-day_range_middle",
          disabled: "rdp-day_disabled",
        }}
      />
    </div>
  );
}
