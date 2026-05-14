"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { RIAD } from "@/lib/riad-data";

interface GuestCountSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

export default function GuestCountSelector({ value, onChange }: GuestCountSelectorProps) {
  const t = useTranslations("booking.guests");

  return (
    <div className="bg-surface border border-surface-2 p-4">
      <h3 className="text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest mb-4">
        {t("title")}
      </h3>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-sans text-cream">{t("label")}</p>
          <p className="text-xs font-sans text-cream/40">{t("max", { max: RIAD.maxGuests })}</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => onChange(Math.max(1, value - 1))}
            className="w-9 h-9 border border-surface-2 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-colors"
            aria-label="Diminuer"
          >
            <Minus size={16} />
          </button>
          <span className="font-serif text-xl text-cream w-6 text-center">{value}</span>
          <button
            onClick={() => onChange(Math.min(RIAD.maxGuests, value + 1))}
            className="w-9 h-9 border border-surface-2 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-colors"
            aria-label="Augmenter"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
