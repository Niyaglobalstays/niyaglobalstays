import { Suspense } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import PhotoGallery from "@/components/riad/PhotoGallery";
import PropertySpecs from "@/components/riad/PropertySpecs";
import AboutSection from "@/components/riad/AboutSection";
import BedroomsSection from "@/components/riad/BedroomsSection";
import FacilitiesGrid from "@/components/riad/FacilitiesGrid";
import HouseRules from "@/components/riad/HouseRules";
import LocationSection from "@/components/riad/LocationSection";
import AvailabilityCalendar from "@/components/riad/AvailabilityCalendar";
import BookNowStickyBar from "@/components/riad/BookNowStickyBar";
import { NIGHTLY_RATE, formatPrice } from "@/lib/pricing";

function BookingSidebar() {
  const t = useTranslations("riad.bookNow");
  const locale = useLocale();

  return (
    <div className="sticky top-24 bg-surface border border-surface-2 p-6 hidden lg:block">
      <div className="mb-6">
        <p className="text-xs font-sans text-cream/40 uppercase tracking-widest mb-1">
          {t("from")}
        </p>
        <p className="font-serif text-3xl text-gold">
          {formatPrice(NIGHTLY_RATE)}
          <span className="text-base text-cream/40 font-sans ml-2">{t("perNight")}</span>
        </p>
      </div>

      <Link
        href={`/${locale}/booking`}
        className="block w-full text-center text-xs font-sans font-bold tracking-widest text-background bg-gold hover:bg-gold-light transition-colors py-4 uppercase mb-4"
      >
        {t("cta")}
      </Link>

      <Link
        href={`/${locale}/contact`}
        className="block w-full text-center text-xs font-sans font-semibold tracking-widest text-gold border border-gold/40 hover:border-gold transition-colors py-3 uppercase"
      >
        Nous contacter
      </Link>

      <div className="mt-6 pt-6 border-t border-surface-2 text-xs font-sans text-cream/40 text-center leading-relaxed">
        <p>Paiement sécurisé · Annulation flexible</p>
        <p className="mt-1">Confirmation instantanée par email</p>
      </div>
    </div>
  );
}

function RiadHero() {
  const t = useTranslations("riad");

  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero/riad-hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="relative z-10 w-full px-6 pb-12 max-w-7xl mx-auto">
        <p className="text-gold text-xs font-sans font-semibold tracking-[0.4em] uppercase mb-3">
          {t("label")}
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-cream">
          {t("title")}
        </h1>
        <p className="mt-2 text-cream/60 font-sans text-base">{t("tagline")}</p>
      </div>
    </section>
  );
}

export default function RiadPage() {
  return (
    <>
      <RiadHero />

      <div className="max-w-7xl mx-auto px-6 mt-8">
        <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-12">
          {/* Main content */}
          <div>
            <PropertySpecs />
            <Suspense fallback={<div className="h-96 bg-surface animate-pulse" />}>
              <PhotoGallery />
            </Suspense>
            <AboutSection />
            <BedroomsSection />
            <FacilitiesGrid />
            <HouseRules />
            <LocationSection />
            <Suspense fallback={<div className="h-64 bg-surface animate-pulse" />}>
              <AvailabilityCalendar />
            </Suspense>
            <div className="h-24 lg:hidden" />
          </div>

          {/* Sidebar */}
          <div>
            <BookingSidebar />
          </div>
        </div>
      </div>

      <BookNowStickyBar />
    </>
  );
}
