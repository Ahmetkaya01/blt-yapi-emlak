"use client";

import CountUp from "@/components/CountUp";
import { useCallback, useEffect, useRef, useState } from "react";

const statWidths: Record<string, string> = {
  "Mutlu Müşteri": "min-w-[5.5rem]",
  "Yıl Tecrübe": "min-w-[2.75rem]",
  Memnuniyet: "min-w-[4.5rem]",
};

const stats = [
  { end: 1200, suffix: "+", label: "Mutlu Müşteri" },
  { end: 15, suffix: "+", label: "Yıl Tecrübe" },
  { end: 98, prefix: "%", label: "Memnuniyet" },
] as const;

const testimonials = [
  {
    name: "Mehmet A.",
    role: "Anahtar Teslim Villa",
    quote:
      "Arsa alımından anahtar teslimine kadar her aşamada yanımızdaydılar. Söz verdikleri takvimde, eksiksiz teslim ettiler. Tokat'ta gönül rahatlığıyla önerebileceğim tek firma.",
  },
  {
    name: "Ayşe K.",
    role: "Deprem Güçlendirme",
    quote:
      "Binamızın güçlendirme sürecini mühendislik raporuyla şeffaf şekilde yönettiler. Artık evimizde çok daha güvende hissediyoruz. Profesyonel ve ilgili bir ekip.",
  },
  {
    name: "Hasan D.",
    role: "Köy Evi Projesi",
    quote:
      "Hayalini kurduğumuz köy evini tam istediğimiz gibi buldular. İlgi ve samimiyetleri için teşekkürler BLT Emlak Tokat.",
  },
  {
    name: "Zeynep T.",
    role: "Satılık Daire Danışmanlığı",
    quote:
      "Daire satış sürecimizde doğru fiyatlandırma ve hızlı alıcı bulma konusunda çok yardımcı oldular. Güvenilir ve dürüst bir hizmet aldık.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (next: number) => setIndex((next + testimonials.length) % testimonials.length),
    []
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative z-20 border-y border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div ref={statsRef}>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              Sosyal Kanıt
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              <span className="inline-block min-w-[5.5rem]">
                <CountUp
                  end={1200}
                  suffix="+"
                  active={statsVisible}
                  className="text-gradient-gold"
                />
              </span>{" "}
              mutlu müşteri
            </h2>
            <p className="mt-4 text-muted">
              15 yılı aşkın süredir Tokat ve çevresinde güvenle hizmet veriyoruz.
              Müşterilerimizin deneyimleri en büyük referansımız.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className={`text-2xl font-bold text-gold ${statWidths[stat.label]}`}>
                    <CountUp
                      end={stat.end}
                      prefix={"prefix" in stat ? stat.prefix : undefined}
                      suffix={"suffix" in stat ? stat.suffix : undefined}
                      active={statsVisible}
                    />
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="w-full shrink-0 px-1"
                  aria-hidden={testimonials[index].name !== t.name}
                >
                  <div className="rounded-2xl border border-border bg-background p-8 lg:p-10">
                    <div className="flex gap-1 text-gold">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.586 9.8c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69l1.519-4.674z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="mt-5 text-lg leading-relaxed text-foreground">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-sm font-bold text-gold">
                        {t.name.charAt(0)}
                      </span>
                      <span>
                        <p className="font-semibold text-foreground">{t.name}</p>
                        <p className="text-sm text-muted">{t.role}</p>
                      </span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Önceki yorum"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Sonraki yorum"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-gold hover:text-gold"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <div className="ml-2 flex gap-1">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`${i + 1}. yoruma git`}
                    aria-current={i === index ? "true" : undefined}
                    className="flex min-h-11 min-w-11 items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all ${
                        i === index ? "h-2 w-6 bg-gold" : "h-2 w-2 bg-border hover:bg-gold/50"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
