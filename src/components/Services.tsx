"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/Reveal";

const services = [
  {
    title: "Konut Alım & Satım",
    description:
      "Daire, villa ve müstakil ev alım-satım süreçlerinde profesyonel danışmanlık.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    alt: "Tokat satılık konut danışmanlığı - BLT Yapı & Emlak",
  },
  {
    title: "Kiralama",
    description:
      "Konut ve iş yeri kiralama süreçlerinde güvenilir aracılık ve tapu desteği.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    alt: "Tokat kiralık konut hizmetleri - BLT Yapı & Emlak",
  },
  {
    title: "Arsa & Arazi",
    description:
      "İmarlı ve imarsız arsa, tarla ve bahçe alım-satımında bölgesel uzmanlık.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
    alt: "Tokat arsa ve arazi yatırım danışmanlığı - BLT Yapı & Emlak",
  },
  {
    title: "Yapı & İnşaat",
    description:
      "Anahtar teslim villa, köy evi, hobi bahçesi ve tadilat-güçlendirme projeleri.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    alt: "Tokat anahtar teslim villa inşaatı - BLT Yapı & Emlak",
    href: "#yapi-hizmetleri",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="hizmetler"
      data-snap-section
      className="section-overlay relative z-[2] min-h-screen border-y border-border bg-background py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Hizmetlerimiz
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-foreground sm:text-5xl">
            Kapsamlı{" "}
            <span className="font-premium text-gradient-gold font-semibold uppercase tracking-[0.12em]">
              hizmet yelpazesi
            </span>
          </h2>
          <p className="mx-auto mt-5 text-muted">
            Tokat ve çevresinde emlak danışmanlığından inşaat uygulamasına uçtan
            uca profesyonel çözümler.
          </p>
        </Reveal>

        <div className="expand-cards mt-14 hidden h-[28rem] gap-3 lg:flex">
          {services.map((service, index) => {
            const isActive = active === index;
            const inner = (
              <>
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="expand-cards__image object-cover"
                  sizes="(max-width: 1280px) 50vw, 25vw"
                />
                <div className="expand-cards__overlay" />
                <div className="expand-cards__content">
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-xs text-sm leading-relaxed text-white/80 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                      isActive ? "opacity-100" : "opacity-0 lg:opacity-0"
                    }`}
                  >
                    {service.description}
                  </p>
                  {"href" in service && service.href && isActive && (
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold">
                      Detayları Gör
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  )}
                </div>
              </>
            );

            const className = `expand-cards__item ${isActive ? "is-active" : ""}`;

            return "href" in service && service.href ? (
              <Link
                key={service.title}
                href={service.href}
                className={className}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                {inner}
              </Link>
            ) : (
              <div
                key={service.title}
                className={className}
                onMouseEnter={() => setActive(index)}
              >
                {inner}
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 80}>
              <div className="service-card group min-h-[18rem]">
                <div className="service-card__media">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="service-card__image object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div className="service-card__overlay" />
                </div>
                <div className="service-card__content">
                  <h3 className="font-display text-lg font-semibold uppercase text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{service.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
