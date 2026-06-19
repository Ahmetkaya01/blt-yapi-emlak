"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const qualityOptions = [
  { value: "standart", label: "Standart", min: 18000, max: 24000 },
  { value: "premium", label: "Premium", min: 26000, max: 34000 },
  { value: "luks", label: "Lüks", min: 38000, max: 52000 },
] as const;

type Quality = (typeof qualityOptions)[number]["value"];

const formatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export default function CostCalculator() {
  const [area, setArea] = useState(150);
  const [quality, setQuality] = useState<Quality>("premium");

  const estimate = useMemo(() => {
    const option = qualityOptions.find((o) => o.value === quality)!;
    const safeArea = Number.isFinite(area) && area > 0 ? area : 0;
    return {
      min: safeArea * option.min,
      max: safeArea * option.max,
    };
  }, [area, quality]);

  return (
    <section id="hesaplama" data-snap-section className="relative z-20 border-y border-border bg-background py-12 lg:py-14">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Maliyet Aracı
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
              İnşaat maliyeti{" "}
              <span className="font-script normal-case text-gradient-gold">hesaplama</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
            Tahmini bütçe aralığı. Net teklif için keşif sonrası kesin fiyatlandırma
            yapılır.
          </p>
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-border bg-background p-4 sm:grid-cols-[1.2fr_0.8fr] sm:p-5 lg:gap-5">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="area" className="text-xs font-medium text-muted">
                  İnşaat Alanı
                </label>
                <span className="text-xs font-semibold text-gold">{area} m²</span>
              </div>
              <input
                id="area"
                type="range"
                min={50}
                max={600}
                step={10}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="mt-2 w-full accent-gold"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-muted">Malzeme Kalitesi</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {qualityOptions.map((option) => {
                  const isActive = quality === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setQuality(option.value)}
                      aria-pressed={isActive}
                      className={`min-h-11 rounded-lg border px-2 py-3 text-xs font-semibold transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isActive
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-border bg-surface-light text-muted hover:border-gold/40"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-gold/20 bg-gradient-to-br from-surface to-background p-4">
            <div>
              <p className="text-xs text-muted">Tahmini Bütçe</p>
              <p className="mt-2 text-lg font-bold text-gold">
                {formatter.format(estimate.min)}
                <span className="mx-1 text-muted">—</span>
                {formatter.format(estimate.max)}
              </p>
              <p className="mt-2 text-[0.65rem] leading-relaxed text-muted">
                * Arsa, zemin etüdü ve ruhsat detaylarına göre değişebilir.
              </p>
            </div>

            <Link
              href="#iletisim"
              className="luxury-btn mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-xs font-semibold text-on-gold shadow-lg shadow-gold/20 hover:bg-gold-dark"
            >
              Net Teklif Alın
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
