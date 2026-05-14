import { useTranslations } from "next-intl";
import { Users, BedDouble, Bath, Maximize2, LogIn, LogOut } from "lucide-react";
import { RIAD } from "@/lib/riad-data";

export default function PropertySpecs() {
  const t = useTranslations("riad.specs");

  const specs = [
    { icon: <LogIn size={18} />, label: t("checkin") },
    { icon: <LogOut size={18} />, label: t("checkout") },
    { icon: <Users size={18} />, label: t("guests", { count: RIAD.maxGuests }) },
    { icon: <BedDouble size={18} />, label: t("bedrooms", { count: RIAD.bedrooms }) },
    { icon: <Bath size={18} />, label: t("bathrooms", { count: RIAD.bathrooms }) },
    { icon: <Maximize2 size={18} />, label: t("size", { size: RIAD.size }) },
  ];

  return (
    <div className="border-y border-surface-2 py-6">
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        {specs.map((spec, i) => (
          <div key={i} className="flex items-center gap-2.5 text-sm font-sans">
            <span className="text-gold">{spec.icon}</span>
            <span className="text-cream/70">{spec.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
