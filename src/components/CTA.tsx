import Link from "next/link";
import Reveal from "@/components/Reveal";
import { LISTINGS_LINK_REL, LISTINGS_URL, SITE_PHONE, SITE_PHONE_TEL } from "@/lib/site";

export default function CTA() {
  return (
    <section className="relative z-20 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-surface px-8 py-16 text-center shadow-soft sm:px-16 lg:py-24">
            <div className="absolute inset-0 bg-[radial-gradient(40rem_40rem_at_80%_-20%,rgba(212,168,74,0.08),transparent)]" />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

            <div className="relative">
              <p className="text-base font-semibold uppercase tracking-[0.2em] text-gold">
                Aradığınız Yer Burada
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl font-serif text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
                Geleceğinizi Bizimle İnşa Edin
                <span className="mt-2 block text-gradient-gold italic">
                  Doğru Yatırımı Bulun
                </span>
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Elinizdeki mülkü en doğru değerle satmak, hayalinizdeki evi kiralamak ya da
                doğanın içinde size özel bir köy evi ve hobi bahçesi projesi hayata geçirmek
                istiyorsanız; her adımda yanınızdayız. Süreçleri mühendislik güvencesiyle
                planlamak ve en doğru bilgiyi almak için hemen bizimle iletişime geçin.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="#iletisim"
                  className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-on-gold shadow-lg shadow-gold/20 transition-all hover:bg-gold-dark hover:shadow-gold/30"
                >
                  Hemen İletişime Geçin
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <a
                  href={LISTINGS_URL}
                  rel={LISTINGS_LINK_REL}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-8 py-4 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-on-gold"
                >
                  Tüm İlanları İncele
                </a>
                <a
                  href={SITE_PHONE_TEL}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {SITE_PHONE}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
