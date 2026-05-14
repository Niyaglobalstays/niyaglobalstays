"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutSection() {
  const t = useTranslations("riad.about");
  const [expanded, setExpanded] = useState(false);

  const paragraphs = t("description").split("\n\n").filter(Boolean);
  const visibleParagraphs = expanded ? paragraphs : paragraphs.slice(0, 1);

  return (
    <section className="py-16 border-b border-surface-2">
      <SectionTitle label={t("label")} title={t("title")} />
      <div className="mt-8 max-w-3xl">
        {visibleParagraphs.map((para, i) => (
          <p
            key={i}
            className={`text-cream/65 font-sans text-base leading-relaxed mb-4 ${i === 0 ? "drop-cap" : ""}`}
          >
            {para}
          </p>
        ))}
        {paragraphs.length > 1 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 flex items-center gap-3 text-gold text-xs font-sans font-semibold tracking-widest uppercase hover:gap-4 transition-all duration-200"
          >
            {expanded ? t("readLess") : t("readMore")}
            <span className="w-6 h-px bg-gold" />
          </button>
        )}
      </div>
    </section>
  );
}
