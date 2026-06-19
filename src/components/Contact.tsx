"use client";

import { useState } from "react";
import ValuationForm from "@/components/ValuationForm";
import {
  MAP_EMBED_URL,
  MAP_LINK_URL,
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_HOURS,
  SITE_PHONE,
  SITE_PHONE_TEL,
  SITE_WHATSAPP,
} from "@/lib/site";

const contactInfo = [
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Adres",
    value: SITE_ADDRESS.full,
    href: MAP_LINK_URL,
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Telefon",
    value: SITE_PHONE,
    href: SITE_PHONE_TEL,
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "E-posta",
    value: SITE_EMAIL,
    href: `mailto:${SITE_EMAIL}`,
  },
  {
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Çalışma Saatleri",
    value: SITE_HOURS,
  },
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Gönderim başarısız oldu.");
      }
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Bir hata oluştu.");
    }
  };

  return (
    <section id="iletisim" data-snap-section className="relative z-20 border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              İletişim
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Bizimle <span className="text-gradient-gold italic">iletişime</span> geçin
            </h2>
            <p className="mt-4 max-w-md text-muted">
              Projeniz veya danışmanlık ihtiyacınız için uzman ekibimiz size
              yardımcı olmaya hazır. Formu doldurun veya doğrudan arayın.
            </p>

            <div className="mt-10 space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block text-foreground transition-colors hover:text-gold"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={SITE_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a
                href={SITE_PHONE_TEL}
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-on-gold shadow-lg shadow-gold/20 transition-colors hover:bg-gold-dark"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Hemen Ara
              </a>
            </div>

            <div className="map-embed mt-8">
              <iframe
                src={MAP_EMBED_URL}
                title={`BLT Yapı & Emlak konum haritası - ${SITE_ADDRESS.full}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="map-embed__overlay" />
              <a
                href={MAP_LINK_URL}
                target="_self"
                rel="nofollow noopener noreferrer"
                className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-border/60 bg-background/80 px-4 py-3 text-sm font-semibold text-gold backdrop-blur-sm transition-colors hover:text-gold-soft"
              >
                <span>Google Maps&apos;te Görüntüle</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <div className="mt-12">
              <h3 className="text-lg font-semibold text-foreground">
                Ücretsiz Gayrimenkul Değerleme
              </h3>
              <p className="mt-1 text-sm text-muted">
                Evinizi veya arsanızı mı satmak istiyorsunuz? Birkaç adımda talep
                bırakın.
              </p>
              <div className="mt-5">
                <ValuationForm />
              </div>
            </div>
          </div>

          <form
            className="h-fit rounded-2xl border border-border bg-background p-8 lg:sticky lg:top-28"
            onSubmit={handleSubmit}
          >
            <h3 className="text-xl font-semibold text-foreground">Mesaj Gönderin</h3>
            <p className="mt-2 text-sm text-muted">
              En kısa sürede size dönüş yapacağız.
            </p>

            <div className="mt-8 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-muted">
                    Ad Soyad
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Adınız Soyadınız"
                    className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-muted">
                    Telefon
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="05XX XXX XX XX"
                    className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-muted">
                  E-posta (opsiyonel)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ornek@eposta.com"
                  className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-muted">
                  Konu
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
                  defaultValue="villa"
                >
                  <option value="koy-evi">Köy Evi</option>
                  <option value="hobi-bahce">Hobi Bahçesi</option>
                  <option value="satilik">Satılık Konut / Arsa</option>
                  <option value="kiralik">Kiralık</option>
                  <option value="villa">Anahtar Teslim Villa</option>
                  <option value="degerleme">Gayrimenkul Değerleme</option>
                  <option value="diger">Diğer</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-muted">
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Mesajınızı buraya yazın..."
                  className="resize-none rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
                />
              </div>

              {status === "success" && (
                <p className="rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-gold">
                  Mesajınız alındı, teşekkürler! En kısa sürede dönüş yapacağız.
                </p>
              )}
              {status === "error" && (
                <p className="rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-on-gold shadow-lg shadow-gold/20 transition-all hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Gönderiliyor..." : "Gönder"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
