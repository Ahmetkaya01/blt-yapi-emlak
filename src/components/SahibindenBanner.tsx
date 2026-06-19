import { LISTINGS_LINK_REL, LISTINGS_URL } from "@/lib/site";

interface SahibindenBannerProps {
  variant?: "hero" | "inline";
}

export default function SahibindenBanner({
  variant = "inline",
}: SahibindenBannerProps) {
  if (variant === "hero") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 via-surface to-surface-light p-6 shadow-soft ring-1 ring-gold/20 sm:p-8">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/10 blur-2xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold">
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Resmi İlan Mağazamız
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-foreground sm:text-2xl">
                Tüm ilanlarımız Sahibinden.com&apos;da
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                Köy evleri, hobi bahçeleri, satılık-kiralık konut ve arsa
                ilanlarının tamamına güncel portföyümüzden ulaşın.
              </p>
            </div>
          </div>
          <a
            href={LISTINGS_URL}
            rel={LISTINGS_LINK_REL}
            className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-bold text-on-gold shadow-lg shadow-gold/25 transition-all hover:bg-gold-soft hover:shadow-gold/40"
          >
            Sahibinden&apos;de Tüm İlanları Gör
            <svg
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    );
  }

  return (
    <a
      href={LISTINGS_URL}
      rel={LISTINGS_LINK_REL}
      className="group inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-on-gold"
    >
      Sahibinden.com Mağazamız
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  );
}
