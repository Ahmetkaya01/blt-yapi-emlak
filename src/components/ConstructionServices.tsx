import Image from "next/image";
import Link from "next/link";

const constructionAreas = [
  {
    id: "anahtar-teslim-villa",
    title: "Anahtar Teslim Villa",
    subtitle: "Projeden teslime eksiksiz villa inşaatı",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
    description:
      "Arsa seçiminden mimari projeye, ruhsat işlemlerinden inşaat ve iç mekan bitirmesine kadar tüm süreci tek elden yönetiyoruz. Anahtar teslim villa projelerimizde kaliteli malzeme, şeffaf maliyet ve zamanında teslimat önceliğimizdir.",
    features: [
      "Özel mimari proje & 3D görselleştirme",
      "Ruhsat ve belediye işlemleri takibi",
      "Kaba & ince inşaat uygulaması",
      "Peyzaj ve dış mekân düzenlemesi",
    ],
    tags: ["Lüks Villa", "Anahtar Teslim", "Özel Proje"],
  },
  {
    id: "koy-evleri",
    title: "Köy Evleri",
    subtitle: "Doğayla iç içe, huzurlu yaşam alanları",
    image:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=900&q=80",
    description:
      "Tokat ve çevre köylerde geleneksel dokuyu koruyan veya modern çizgilerle tasarlanan köy evleri inşa ediyoruz. Geniş bahçeli, doğal malzemeli ve dört mevsim yaşanabilir yapılar sunuyoruz.",
    features: [
      "Geleneksel & modern köy evi tasarımı",
      "Geniş bahçe ve tarla entegrasyonu",
      "Şömine, veranda ve ahır düzenlemeleri",
      "Su, elektrik ve altyapı çözümleri",
    ],
    tags: ["Köy Evi", "Bahçeli", "Doğa İçinde"],
  },
  {
    id: "hobi-bahceleri",
    title: "Hobi Bahçeleri",
    subtitle: "Hafta sonu kaçamağınız için özel alanlar",
    image:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=900&q=80",
    description:
      "Şehir stresinden uzaklaşmak isteyenler için hobi bahçesi projeleri tasarlıyor ve uyguluyoruz. Sera, küçük konaklama birimi, barbekü alanı ve organik tarım bölümleriyle kişiye özel bahçeler kuruyoruz.",
    features: [
      "Parsel düzenleme ve çit/çevre sistemi",
      "Sera, kulübe ve dinlenme alanları",
      "Sulama ve drenaj altyapısı",
      "Meyve ağacı ve sebze bahçesi planlaması",
    ],
    tags: ["Hobi Bahçesi", "Sera", "Organik Tarım"],
  },
  {
    id: "tamirat-tadilat",
    title: "Tamirat, Tadilat & Güçlendirme",
    subtitle: "Yapınızı yenileyin, güvenle yaşayın",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80",
    description:
      "Mevcut yapılarınız için kapsamlı tamirat ve tadilat hizmetleri sunuyoruz. Mutfak-banyo renovasyonundan deprem güçlendirmesine, çatı onarımından cephe yenilemesine kadar tüm ihtiyaçlarınızı karşılıyoruz.",
    features: [
      "Deprem güçlendirme & betonarme onarım",
      "Mutfak, banyo ve iç mekân renovasyonu",
      "Çatı, izolasyon ve su yalıtımı",
      "Boya, badana ve dış cephe kaplama",
    ],
    tags: ["Güçlendirme", "Renovasyon", "Tamirat"],
  },
];

export default function ConstructionServices() {
  return (
    <section id="yapi-hizmetleri" data-snap-section className="relative z-20 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-base font-bold uppercase tracking-[0.24em] text-gold lg:text-lg">
            Yapı Hizmetleri
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            İnşaat & <span className="text-gradient-gold italic">uygulama</span> çözümleri
          </h2>
          <p className="mx-auto mt-4 text-muted">
            Emlak danışmanlığının ötesinde; anahtar teslim villa, köy evi, hobi
            bahçesi ve tadilat-güçlendirme projelerinizi BLT Yapı güvencesiyle
            hayata geçiriyoruz.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {constructionAreas.map((area, index) => (
            <article
              key={area.id}
              id={area.id}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-overlay/40 via-transparent to-transparent" />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gold">
                  {area.subtitle}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                  {area.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">
                  {area.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {area.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20">
                        <svg
                          className="h-3 w-3 text-gold"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gold/20 bg-gold/5 px-3 py-1 text-xs font-medium text-gold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="#iletisim"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-on-gold shadow-lg shadow-gold/20 transition-all hover:bg-gold-dark hover:shadow-gold/30"
                >
                  Teklif Alın
                  <svg
                    className="h-4 w-4"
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
