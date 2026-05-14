import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

export default function LocationSection() {
  const t = useTranslations("riad.location");

  return (
    <section className="py-16 border-b border-surface-2">
      <SectionTitle label={t("label")} title={t("title")} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="flex items-start gap-3 mb-4">
            <MapPin size={16} className="text-gold flex-shrink-0 mt-1" />
            <div>
              <p className="text-sm font-sans font-semibold text-cream mb-1">
                {t("address")}
              </p>
              <p className="text-sm font-sans text-cream/55 leading-relaxed">
                {t("description")}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="relative w-full h-72 rounded-sm overflow-hidden border border-surface-2">
            <iframe
              title={t("mapTitle")}
              src="https://www.openstreetmap.org/export/embed.html?bbox=-7.9940%2C31.6200%2C-7.9700%2C31.6400&layer=mapnik&marker=31.6295%2C-7.9811"
              className="w-full h-full grayscale opacity-80 hover:opacity-100 transition-opacity"
              loading="lazy"
            />
            <div className="absolute bottom-3 right-3">
              <a
                href="https://www.openstreetmap.org/?mlat=31.6295&mlon=-7.9811&zoom=16"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-sans bg-background/90 text-gold px-3 py-1.5 hover:bg-background transition-colors"
              >
                Voir sur la carte ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
