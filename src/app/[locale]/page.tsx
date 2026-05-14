import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import FeaturedAmenities from "@/components/home/FeaturedAmenities";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { NIGHTLY_RATE } from "@/lib/pricing";

function FinalCTA() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative py-32 text-center overflow-hidden bg-surface">
      <div className="absolute inset-0 arabesque-bg pointer-events-none" />
      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <p className="text-gold text-xs font-sans font-semibold tracking-[0.5em] uppercase mb-6">
          Riad Dar Zitoun
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-cream leading-tight mb-6">
          Votre séjour de rêve<br />vous attend
        </h2>
        <div className="w-16 h-px bg-gold mx-auto mb-8" />
        <p className="text-cream/50 font-sans text-sm mb-4">
          À partir de <span className="text-gold font-bold text-lg">{NIGHTLY_RATE}€</span> / nuit
        </p>
        <Link
          href={`/${locale}/booking`}
          className="inline-block text-sm font-sans font-bold tracking-widest text-background bg-gold hover:bg-gold-light transition-colors px-10 py-5 uppercase"
        >
          {t("book")}
        </Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <FeaturedAmenities />
      <GalleryTeaser />
      <FinalCTA />
    </>
  );
}
