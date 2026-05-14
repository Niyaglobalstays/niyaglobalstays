import { useTranslations } from "next-intl";
import {
  Waves, Mountain, Flame, Wifi, Coffee, BellRing, ChefHat, Wind, Sparkles, Leaf,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { AMENITIES } from "@/lib/riad-data";

const iconMap: Record<string, React.ReactNode> = {
  pool: <Waves size={20} />,
  terrace: <Mountain size={20} />,
  hammam: <Flame size={20} />,
  wifi: <Wifi size={20} />,
  breakfast: <Coffee size={20} />,
  concierge: <BellRing size={20} />,
  kitchen: <ChefHat size={20} />,
  ac: <Wind size={20} />,
  fireplace: <Sparkles size={20} />,
  garden: <Leaf size={20} />,
};

export default function FacilitiesGrid() {
  const t = useTranslations("amenities");
  const tf = useTranslations("riad.facilities");

  return (
    <section className="py-16 border-b border-surface-2">
      <SectionTitle label={tf("label")} title={tf("title")} />
      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {AMENITIES.map((key) => (
          <div
            key={key}
            className="flex items-center gap-3 bg-surface p-4 border border-surface-2 hover:border-gold/30 transition-colors group"
          >
            <span className="text-gold group-hover:scale-110 transition-transform flex-shrink-0">
              {iconMap[key]}
            </span>
            <span className="text-sm font-sans text-cream/70 group-hover:text-cream transition-colors">
              {t(key as Parameters<typeof t>[0])}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
