"use client";

import { useEffect, useState } from "react";
import { LISTINGS_LINK_REL, LISTINGS_URL } from "@/lib/site";

export default function ListingsFloatingButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={LISTINGS_URL}
      rel={LISTINGS_LINK_REL}
      className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-gold px-5 py-3.5 text-sm font-bold text-on-gold shadow-xl shadow-gold/30 transition-all duration-300 hover:bg-gold-soft sm:bottom-8 sm:left-8 ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <span className="hidden sm:inline">Tüm İlanlarımızı Sahibinden&apos;de İnceleyin</span>
      <span className="sm:hidden">İlanları Gör</span>
    </a>
  );
}
