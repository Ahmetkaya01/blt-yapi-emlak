"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

const navLinks = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#yapi-hizmetleri", label: "Yapı" },
  { href: "#hesaplama", label: "Maliyet" },
  { href: "#projeler", label: "Projeler" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
        scrolled
          ? "border-b border-border/60 bg-background/90 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-background/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <Logo className="h-12 w-12 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" />
          <div className="leading-tight">
            <p className="text-lg font-bold tracking-wide text-foreground">BLT</p>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold">
              Yapı & Emlak
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="luxury-link group relative text-sm font-medium text-muted hover:text-gold"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-gold transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="#iletisim"
            className="luxury-btn inline-flex items-center rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-background hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/20"
          >
            İletişime Geç
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-border lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menüyü aç"
        >
          <svg className="h-5 w-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base font-medium text-muted transition-colors hover:text-gold"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#iletisim"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-background"
              onClick={() => setOpen(false)}
            >
              İletişime Geç
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
