"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { NIGHTLY_RATE } from "@/lib/pricing";

export default function BookNowStickyBar() {
  const t = useTranslations("riad.bookNow");
  const locale = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 bg-surface border-t border-surface-2 transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs font-sans text-cream/40 uppercase tracking-widest">
            {t("from")}
          </p>
          <p className="font-serif text-xl text-gold">
            {NIGHTLY_RATE}€
            <span className="text-sm text-cream/40 font-sans ml-1">{t("perNight")}</span>
          </p>
        </div>
        <Link
          href={`/${locale}/booking`}
          className="text-xs font-sans font-bold tracking-widest text-background bg-gold hover:bg-gold-light transition-colors px-6 py-3 uppercase"
        >
          {t("cta")}
        </Link>
      </div>
    </div>
  );
}
