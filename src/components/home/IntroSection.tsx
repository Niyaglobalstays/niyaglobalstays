import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { RIAD } from "@/lib/riad-data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function IntroSection() {
  const t = useTranslations("intro");
  const locale = useLocale();

  const stats = [
    { value: RIAD.maxGuests, label: t("guests") },
    { value: RIAD.bedrooms, label: t("bedrooms") },
    { value: RIAD.bathrooms, label: t("bathrooms") },
    { value: `${RIAD.size}`, label: t("size") },
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <SectionTitle label={t("label")} title={t("title")} />
          <p className="mt-8 text-cream/60 font-sans text-base leading-relaxed">
            {t("description")}
          </p>
          <Link
            href={`/${locale}/riad`}
            className="mt-8 inline-flex items-center gap-3 text-gold text-xs font-sans font-semibold tracking-widest uppercase hover:gap-4 transition-all duration-200"
          >
            Découvrir
            <span className="w-8 h-px bg-gold" />
          </Link>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-px bg-surface-2">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-surface flex flex-col items-center justify-center py-10 px-6"
            >
              <span className="font-serif text-4xl md:text-5xl text-gold leading-none">
                {stat.value}
              </span>
              <span className="mt-2 text-xs font-sans font-semibold text-cream/40 uppercase tracking-widest text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
