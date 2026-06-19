"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const ROTATION_MS = 2500;

const HERO_SLIDES = [
  {
    id: "villa-night",
    title: "Anahtar Teslim Villa",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
  },
  {
    id: "villa-pool",
    title: "Konut Alım & Satım",
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
  },
  {
    id: "interior",
    title: "Kiralama",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80",
  },
  {
    id: "land",
    title: "Arsa & Arazi",
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80",
  },
  {
    id: "country",
    title: "Köy Evi & Hobi Bahçesi",
    src: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1920&q=80",
  },
] as const;

export default function HeroBackgroundSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, ROTATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {HERO_SLIDES.map((slide, slideIndex) => {
        const active = slideIndex === index;

        return (
          <div
            key={slide.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={slideIndex === 0}
              className={`object-cover ${active ? "hero-ken-burns" : ""}`}
              sizes="100vw"
            />
          </div>
        );
      })}
    </>
  );
}
