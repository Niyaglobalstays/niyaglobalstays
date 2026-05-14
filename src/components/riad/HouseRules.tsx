import { useTranslations } from "next-intl";
import { Shield } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

export default function HouseRules() {
  const t = useTranslations("riad.rules");
  const rules: string[] = t.raw("list") as string[];

  return (
    <section className="py-16 border-b border-surface-2">
      <SectionTitle label={t("label")} title={t("title")} />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl">
        {rules.map((rule, i) => (
          <div key={i} className="flex items-start gap-3">
            <Shield size={14} className="text-gold flex-shrink-0 mt-1" />
            <span className="text-sm font-sans text-cream/65 leading-relaxed">{rule}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
