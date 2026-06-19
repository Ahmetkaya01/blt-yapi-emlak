import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Keşif & Değerlendirme",
    description:
      "Arazi veya mevcut yapı yerinde incelenir; ihtiyaçlarınız ve bütçeniz netleştirilir.",
  },
  {
    number: "02",
    title: "Tasarım & Statik Analiz",
    description:
      "Mimari proje veya güçlendirme raporu mühendislik ekibimizce hazırlanır.",
  },
  {
    number: "03",
    title: "Uygulama",
    description:
      "Şeffaf fiyatlandırma ve net takvimle inşaat veya güçlendirme süreci yürütülür.",
  },
  {
    number: "04",
    title: "Teslim & Garanti",
    description:
      "Anahtar teslim edilir; garanti ve destek süreci başlar.",
  },
];

export default function Process() {
  return (
    <section id="surec" data-snap-section className="relative z-20 border-y border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Çalışma Sürecimiz
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Keşiften teslime, <span className="text-gradient-gold italic">dört aşama</span>
          </h2>
          <p className="mx-auto mt-4 text-muted">
            Her projede aynı disiplinle ilerler; sizi her adımda bilgilendiririz.
          </p>
        </div>

        <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 90}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-dark transition-transform duration-500 group-hover:scale-x-100" />
                <span className="font-serif text-5xl font-semibold text-gradient-gold opacity-40 transition-opacity group-hover:opacity-100">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-muted">
          Tüm projelerimiz, Türkiye Bina Deprem Yönetmeliği (TBDY 2018) standartlarına
          ve geçerli yapı ruhsatı süreçlerine uygun şekilde yürütülür.
        </p>
      </div>
    </section>
  );
}
