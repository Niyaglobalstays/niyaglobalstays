import { useTranslations } from "next-intl";
import { BedDouble, Bath, Maximize2, CheckCircle2, Circle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

interface Bedroom {
  name: string;
  description: string;
  beds: string;
  ensuite: boolean;
  size: string;
}

export default function BedroomsSection() {
  const t = useTranslations("riad.bedrooms");
  const bedrooms: Bedroom[] = t.raw("list") as Bedroom[];

  return (
    <section className="py-16 border-b border-surface-2">
      <SectionTitle label={t("label")} title={t("title")} />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {bedrooms.map((room, i) => (
          <div
            key={i}
            className="bg-surface border border-surface-2 p-6 hover:border-gold/30 transition-colors duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-serif text-lg text-cream">{room.name}</h3>
              <span className="text-xs font-sans text-gold bg-gold/10 px-2 py-1 rounded-sm">
                {room.size}
              </span>
            </div>
            <p className="text-cream/55 font-sans text-sm leading-relaxed mb-4">
              {room.description}
            </p>
            <div className="flex flex-col gap-2 pt-4 border-t border-surface-2">
              <div className="flex items-center gap-2 text-sm font-sans text-cream/60">
                <BedDouble size={14} className="text-gold flex-shrink-0" />
                <span>{room.beds}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-sans text-cream/60">
                {room.ensuite ? (
                  <CheckCircle2 size={14} className="text-gold flex-shrink-0" />
                ) : (
                  <Circle size={14} className="text-cream/30 flex-shrink-0" />
                )}
                <span>{room.ensuite ? t("ensuite") : t("shared")}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
