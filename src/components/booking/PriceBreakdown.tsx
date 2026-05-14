import { useTranslations } from "next-intl";
import { calculatePrice, formatPrice, NIGHTLY_RATE } from "@/lib/pricing";

interface PriceBreakdownProps {
  checkIn: Date;
  checkOut: Date;
}

export default function PriceBreakdown({ checkIn, checkOut }: PriceBreakdownProps) {
  const t = useTranslations("booking.price");
  const { nights, base, cleaning, taxes, total } = calculatePrice(checkIn, checkOut);

  return (
    <div className="bg-surface border border-surface-2 p-5">
      <h3 className="text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest mb-4">
        {t("title")}
      </h3>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between text-sm font-sans">
          <span className="text-cream/60">{t("nightly", { rate: NIGHTLY_RATE, nights })}</span>
          <span className="text-cream">{formatPrice(base)}</span>
        </div>
        <div className="flex justify-between text-sm font-sans">
          <span className="text-cream/60">{t("cleaning")}</span>
          <span className="text-cream">{formatPrice(cleaning)}</span>
        </div>
        <div className="flex justify-between text-sm font-sans">
          <span className="text-cream/60">{t("taxes")}</span>
          <span className="text-cream">{formatPrice(taxes)}</span>
        </div>
        <div className="border-t border-surface-2 pt-3 flex justify-between font-sans font-bold">
          <span className="text-cream">{t("total")}</span>
          <span className="text-gold text-lg font-serif">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
