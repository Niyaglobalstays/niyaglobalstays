import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero/riad-hero.jpg')" }}
      />

      {/* Multi-layer overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Arabesque pattern overlay */}
      <div className="absolute inset-0 arabesque-bg pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-gold text-xs font-sans font-semibold tracking-[0.5em] uppercase mb-6 animate-fade-in">
          Marrakech · Médina
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream leading-none mb-6 animate-slide-up">
          {t("tagline")}
        </h1>
        <div className="w-20 h-px bg-gold mx-auto mb-8" />
        <p className="text-cream/70 font-sans text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          {t("subtitle")}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={`/${locale}/riad`}
            className="text-xs font-sans font-bold tracking-widest text-background bg-gold hover:bg-gold-light transition-colors px-8 py-4 uppercase"
          >
            {t("cta")}
          </Link>
          <Link
            href={`/${locale}/booking`}
            className="text-xs font-sans font-bold tracking-widest text-cream border border-cream/40 hover:border-cream hover:text-cream transition-all px-8 py-4 uppercase"
          >
            {t("book")}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-cream/30 text-xs font-sans tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="text-cream/30" />
      </div>
    </section>
  );
}
