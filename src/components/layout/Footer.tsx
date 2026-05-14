import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-surface-2 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl text-gold tracking-[0.3em] uppercase mb-4">
              Riad Dar Zitoun
            </h3>
            <p className="text-cream/50 font-sans text-sm leading-relaxed">
              {t("tagline")}
            </p>
            <p className="text-cream/40 font-sans text-xs mt-4 leading-relaxed">
              Derb Sidi Bouamar, Médina<br />
              Marrakech 40000, Maroc
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-sans font-bold tracking-widest text-cream/40 uppercase mb-4">
              {t("links.title")}
            </h4>
            <nav className="flex flex-col gap-3">
              {(["home", "riad", "booking", "contact"] as const).map((key) => (
                <Link
                  key={key}
                  href={`/${locale}${key === "home" ? "" : `/${key}`}`}
                  className="text-sm font-sans text-cream/60 hover:text-cream transition-colors"
                >
                  {t(`links.${key}`)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-sans font-bold tracking-widest text-cream/40 uppercase mb-4">
              Contact
            </h4>
            <div className="flex flex-col gap-2 text-sm font-sans text-cream/60">
              <a href="tel:+212600000000" className="hover:text-cream transition-colors">
                +212 6 00 00 00 00
              </a>
              <a href="mailto:contact@riadDarZitoun.com" className="hover:text-cream transition-colors">
                contact@riadDarZitoun.com
              </a>
            </div>
            <div className="mt-6 flex items-center gap-2 text-cream/30">
              <span className="text-xs font-sans">{t("poweredBy")}</span>
              <span className="text-xs font-bold text-cream/50">Stripe</span>
            </div>
          </div>
        </div>

        <div className="border-t border-surface-2 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 font-sans text-xs">
            {t("copyright", { year })}
          </p>
          <nav className="flex gap-6">
            <Link href="#" className="text-cream/30 hover:text-cream/60 font-sans text-xs transition-colors">
              {t("legal.privacy")}
            </Link>
            <Link href="#" className="text-cream/30 hover:text-cream/60 font-sans text-xs transition-colors">
              {t("legal.terms")}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
