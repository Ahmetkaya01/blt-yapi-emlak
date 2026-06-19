import Image from "next/image";
import Reveal from "@/components/Reveal";

const values = [
  "Şeffaf ve dürüst iletişim",
  "Yerel pazar uzmanlığı",
  "Hızlı ve güvenilir süreç yönetimi",
  "Müşteri odaklı danışmanlık",
];

export default function About() {
  return (
    <section id="hakkimizda" data-snap-section className="relative z-20 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-3xl border-l-2 border-t-2 border-gold/40" />
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-br-3xl border-b-2 border-r-2 border-gold/40" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
                alt="Tokat BLT Emlak Tokat ekibi ve ofisi"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-overlay/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-background/95 p-6 shadow-soft backdrop-blur-md lg:block">
              <p className="font-serif text-4xl font-semibold text-gradient-gold">15+</p>
              <p className="mt-1 text-sm text-muted">Yıllık Tecrübe</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-base font-semibold uppercase tracking-[0.2em] text-gold lg:text-lg">
              Hakkımızda
            </p>
            <h2 className="mt-3 font-serif text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Tokat&apos;ta <span className="text-gradient-gold italic">güvenin</span> adı
            </h2>
            <p className="mt-6 leading-relaxed text-muted">
              BLT Emlak Tokat, Tokat ve çevre ilçelerde yılların deneyimiyle
              emlak ve inşaat sektöründe faaliyet göstermektedir. Müşterilerimize
              sadece bir hizmet değil; güven, şeffaflık ve uzun vadeli bir iş
              ortaklığı sunuyoruz.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Anahtar teslim villa ve köy evlerinden hobi bahçelerine, tadilat ve
              deprem güçlendirmesine kadar her projede aynı titizlikle çalışıyor;
              emlak danışmanlığında da bölgesel uzmanlığımızla yanınızdayız.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <li key={value} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20">
                    <svg className="h-3.5 w-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm text-foreground">{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
