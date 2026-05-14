import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { GALLERY_IMAGES } from "@/lib/riad-data";

export default function GalleryTeaser() {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const teaserImages = GALLERY_IMAGES.slice(0, 3);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-gold text-xs font-sans font-semibold tracking-[0.3em] uppercase mb-2">
            {t("label")}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-cream">
            {t("title")}
          </h2>
        </div>
        <Link
          href={`/${locale}/riad#gallery`}
          className="hidden md:flex items-center gap-3 text-gold text-xs font-sans font-semibold tracking-widest uppercase hover:gap-4 transition-all duration-200"
        >
          {t("viewAll")}
          <span className="w-8 h-px bg-gold" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {teaserImages.map((img, i) => (
          <Link
            key={i}
            href={`/${locale}/riad#gallery`}
            className={`relative overflow-hidden group ${i === 0 ? "md:row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-[4/3]"}`}
            style={i === 0 ? { gridRow: "span 2" } : {}}
          >
            <div className="w-full h-full min-h-[250px] bg-surface-2 relative">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center md:hidden">
        <Link
          href={`/${locale}/riad#gallery`}
          className="text-gold text-xs font-sans font-semibold tracking-widest uppercase"
        >
          {t("viewAll")} →
        </Link>
      </div>
    </section>
  );
}
