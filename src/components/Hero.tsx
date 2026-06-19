import Link from "next/link";

import HeroBackgroundSlideshow from "./HeroBackgroundSlideshow";

export default function Hero() {
  return (
    <div className="hero-sticky-shell">
      <section
        id="hero"
        data-snap-section
        className="hero-sticky-panel flex items-center overflow-hidden pt-20"
      >
      <div aria-hidden className="hero-sticky-panel__media">
        <HeroBackgroundSlideshow />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/94 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/30" />
      </div>

      <div className="hero-sticky-panel__content relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-8 lg:py-36">
        <div className="max-w-4xl animate-fade-up">
          <p className="font-hero mb-8 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold backdrop-blur-sm sm:text-xs sm:tracking-[0.28em]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            Tokat&apos;ta Güvenilir Emlak Partneri
          </p>

          <h1 className="hero-headline">
            <span className="hero-headline__main block text-2xl uppercase leading-[1.08] text-foreground sm:text-3xl lg:text-4xl xl:text-5xl">
              BLT Yapı &amp; Emlak
            </span>
            <span className="hero-headline__sub mt-5 block text-base leading-snug text-foreground/90 sm:text-lg lg:text-xl xl:text-2xl">
              Tokat&apos;ta güvenilir, hızlı ve karlı fırsatlar sunar.
            </span>
            <span className="hero-headline__accent font-hero mt-4 block text-lg font-bold uppercase leading-tight tracking-[0.12em] text-gradient-gold sm:text-xl lg:text-2xl">
              Doğru yatırım, doğru zaman.
            </span>
          </h1>

          <p className="hero-headline__desc mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Konut, arsa, villa ve yapı projelerinde Tokat genelinde şeffaf süreç,
            hızlı sonuç ve mühendislik standardında danışmanlık.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#iletisim"
              className="luxury-btn group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-background shadow-lg shadow-gold/20 hover:bg-gold-dark hover:shadow-xl hover:shadow-gold/30"
            >
              Ücretsiz Keşif Talep Edin
              <svg
                className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link
              href="#hesaplama"
              className="luxury-btn inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/30 px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-md hover:border-gold/50 hover:text-gold"
            >
              Maliyet Hesapla
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#hizmetler"
        aria-label="Hizmetler bölümüne geç"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 lg:flex"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border/80 bg-background/40 p-1.5 backdrop-blur-sm transition-colors hover:border-gold/50">
          <span
            className="h-1.5 w-1 rounded-full bg-gold"
            style={{
              animation:
                "blt-scroll-dot 1.8s cubic-bezier(0.25, 1, 0.5, 1) infinite",
            }}
          />
        </div>
      </a>
      </section>
    </div>
  );
}
