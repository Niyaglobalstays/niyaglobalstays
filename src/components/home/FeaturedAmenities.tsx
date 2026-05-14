import { useTranslations } from "next-intl";
import {
  Waves, Mountain, Flame, Wifi, Coffee, BellRing, ChefHat, Wind, Sparkles, Leaf,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const iconMap: Record<string, React.ReactNode> = {
  pool: <Waves size={28} />,
  terrace: <Mountain size={28} />,
  hammam: <Flame size={28} />,
  wifi: <Wifi size={28} />,
  breakfast: <Coffee size={28} />,
  concierge: <BellRing size={28} />,
  kitchen: <ChefHat size={28} />,
  ac: <Wind size={28} />,
  fireplace: <Sparkles size={28} />,
  garden: <Leaf size={28} />,
};

const featuredAmenities = ["pool", "terrace", "hammam", "wifi", "breakfast", "concierge"];

export default function FeaturedAmenities() {
  const t = useTranslations("amenities");

  return (
    <section className="bg-surface py-24 relative overflow-hidden">
      {/* Arabesque background */}
      <div className="absolute inset-0 arabesque-bg pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionTitle
            label={t("label")}
            title={t("title")}
            centered
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-surface-2">
          {featuredAmenities.map((key) => (
            <div
              key={key}
              className="bg-surface group flex flex-col items-center text-center py-10 px-6 hover:bg-surface-3 transition-colors duration-300"
            >
              <div className="text-gold mb-4 group-hover:scale-110 transition-transform duration-300">
                {iconMap[key]}
              </div>
              <span className="text-sm font-sans text-cream/70 group-hover:text-cream transition-colors">
                {t(key as keyof typeof t)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
