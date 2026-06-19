"use client";

import { useState } from "react";
import { SITE_WHATSAPP } from "@/lib/site";

type FormState = {
  propertyType: string;
  rooms: string;
  area: string;
  district: string;
  name: string;
  phone: string;
};

const initialState: FormState = {
  propertyType: "daire",
  rooms: "3+1",
  area: "",
  district: "Merkez",
  name: "",
  phone: "",
};

const districts = [
  "Merkez",
  "Erbaa",
  "Niksar",
  "Turhal",
  "Zile",
  "Reşadiye",
  "Diğer",
];

const steps = ["Gayrimenkul", "Konum & Ölçü", "İletişim"];

export default function ValuationForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const isLast = step === steps.length - 1;
  const canProceed =
    step === 0
      ? Boolean(form.propertyType)
      : step === 1
        ? Boolean(form.area && form.district)
        : Boolean(form.name && form.phone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLast) {
      next();
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    const message = encodeURIComponent(
      `Merhaba, gayrimenkul değerleme talebim:\n` +
        `Tür: ${form.propertyType}\n` +
        `Oda: ${form.rooms}\n` +
        `Alan: ${form.area} m²\n` +
        `Bölge: Tokat / ${form.district}\n` +
        `Ad: ${form.name}\n` +
        `Telefon: ${form.phone}`
    );

    return (
      <div className="rounded-2xl border border-gold/30 bg-surface p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-5 text-xl font-semibold text-foreground">
          Talebiniz Alındı
        </h3>
        <p className="mt-2 text-sm text-muted">
          Gayrimenkulünüz için en kısa sürede ücretsiz değerleme dönüşü
          yapacağız. Hızlı iletişim için WhatsApp&apos;tan da yazabilirsiniz.
        </p>
        <a
          href={`${SITE_WHATSAPP}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          WhatsApp ile Gönder
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-8"
    >
      <div className="flex items-center gap-2">
        {steps.map((label, index) => (
          <div key={label} className="flex flex-1 flex-col gap-2">
            <div
              className={`h-1.5 rounded-full transition-colors ${
                index <= step ? "bg-gold" : "bg-border"
              }`}
            />
            <span
              className={`text-xs font-medium ${
                index <= step ? "text-gold" : "text-muted"
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        {step === 0 && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted">
                Gayrimenkul Türü
              </label>
              <select
                value={form.propertyType}
                onChange={(e) => update("propertyType", e.target.value)}
                className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
              >
                <option value="daire">Daire</option>
                <option value="villa">Villa / Müstakil</option>
                <option value="arsa">Arsa / Arazi</option>
                <option value="isyeri">İş Yeri</option>
              </select>
            </div>
            {form.propertyType !== "arsa" && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted">Oda Sayısı</label>
                <select
                  value={form.rooms}
                  onChange={(e) => update("rooms", e.target.value)}
                  className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
                >
                  <option>1+1</option>
                  <option>2+1</option>
                  <option>3+1</option>
                  <option>4+1</option>
                  <option>5+1 ve üzeri</option>
                </select>
              </div>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted">
                Metrekare (m²)
              </label>
              <input
                type="number"
                min={1}
                value={form.area}
                onChange={(e) => update("area", e.target.value)}
                placeholder="Örn: 145"
                className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted">Bölge (Tokat)</label>
              <select
                value={form.district}
                onChange={(e) => update("district", e.target.value)}
                className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold"
              >
                {districts.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted">Ad Soyad</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Adınız Soyadınız"
                className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-muted">Telefon</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="05XX XXX XX XX"
                className="rounded-xl border border-border bg-surface-light px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-gold"
              />
            </div>
          </>
        )}
      </div>

      <div className="mt-8 flex items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-gold/40 hover:text-gold"
          >
            Geri
          </button>
        )}
        <button
          type="submit"
          disabled={!canProceed}
          className="flex-1 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-on-gold shadow-lg shadow-gold/20 transition-all hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLast ? "Değerleme Talebi Gönder" : "Devam Et"}
        </button>
      </div>
    </form>
  );
}
