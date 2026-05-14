"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { GALLERY_IMAGES } from "@/lib/riad-data";

export default function PhotoGallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const slides = GALLERY_IMAGES.map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  return (
    <div id="gallery">
      {/* Grid layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
        {GALLERY_IMAGES.map((img, i) => (
          <button
            key={i}
            onClick={() => { setIndex(i); setOpen(true); }}
            className={`relative overflow-hidden group cursor-pointer ${
              i === 0 ? "col-span-2 md:col-span-2 row-span-2" : ""
            }`}
            style={{ aspectRatio: i === 0 ? "16/10" : "4/3" }}
            aria-label={`Voir la photo: ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes={i === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          </button>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
        styles={{
          container: { backgroundColor: "rgba(0,0,0,0.97)" },
        }}
      />
    </div>
  );
}
