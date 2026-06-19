import Image from "next/image";
import Reveal from "@/components/Reveal";
import { LISTINGS_LINK_REL, LISTINGS_URL } from "@/lib/site";

const categories = [
  {
    title: "Köy Evleri",
    description:
      "Doğayla iç içe, taş ve ahşap dokulu, huzur veren müstakil köy evleri. Tokat'ın serin yaylalarında dört mevsim yaşanabilir yapılar.",
    image:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80",
    alt: "Tokat doğasında taş köy evi - BLT Emlak Tokat",
    tags: ["Müstakil", "Bahçeli", "Doğa İçinde"],
  },
  {
    title: "Hobi Bahçeleri",
    description:
      "Yeşil, bakımlı parseller; tiny house ve modüler yapılarla hafta sonu kaçamağınız için ideal. Şehrin stresinden uzak kendi köşeniz.",
    image:
      "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=1200&q=80",
    alt: "Tokat hobi bahçesi ve serası - BLT Emlak Tokat",
    tags: ["Tiny House", "Sera", "Yatırımlık"],
  },
];

export default function FeaturedCategories() {
  return (
    <section id="projeler" data-snap-section className="relative z-20 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Uzmanlık Alanlarımız
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Öne çıkan <span className="text-gradient-gold italic">kategoriler</span>
          </h2>
          <p className="mx-auto mt-4 text-muted">
            Tokat ve çevresinde özellikle köy evleri ve hobi bahçeleri konusunda
            uzmanlaşmış bir ekibiz.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {categories.map((cat, index) => (
            <Reveal key={cat.title} delay={index * 120}>
              <a
                href={LISTINGS_URL}
                rel={LISTINGS_LINK_REL}
                className="group relative block h-[26rem] overflow-hidden rounded-3xl shadow-soft ring-1 ring-border"
              >
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-overlay via-overlay/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-8">
                  <div className="flex flex-wrap gap-2">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                    {cat.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-on-gold transition-all group-hover:gap-3">
                    Sahibinden&apos;de Gör
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={LISTINGS_URL}
            rel={LISTINGS_LINK_REL}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-8 py-4 text-sm font-bold text-gold transition-all hover:bg-gold hover:text-on-gold"
          >
            Tüm İlanlarımızı Sahibinden.com&apos;da İnceleyin
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
