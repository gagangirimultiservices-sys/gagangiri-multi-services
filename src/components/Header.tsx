"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

const navIds = [
  { href: "#home", key: "home" as const },
  { href: "#services", key: "services" as const },
  { href: "#about", key: "about" as const },
  { href: "#why-us", key: "whyUs" as const },
  { href: "#faq", key: "faq" as const },
  { href: "#contact", key: "contact" as const },
];

export function Header() {
  const { t, locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const businessTitle =
    locale === "mr"
      ? `${BUSINESS.nameMr} - ${BUSINESS.locationMr}`
      : `${BUSINESS.nameEn} - ${BUSINESS.locationEn}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy/95 shadow-lg backdrop-blur-md" : "bg-navy/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="#home"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-gold/60 bg-white">
            <Image
              src="/images/hero-banner.png"
              alt={businessTitle}
              fill
              className="object-cover object-left-top scale-150"
              sizes="44px"
              priority
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate font-bold text-gold text-sm sm:text-base">
              {locale === "mr" ? BUSINESS.nameMr : BUSINESS.nameEn}
            </p>
            <p className="truncate text-cream/80 text-xs">
              {locale === "mr" ? BUSINESS.locationMr : BUSINESS.locationEn}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {navIds.map(({ href, key }) => (
            <a
              key={href}
              href={href}
              className="text-cream/90 text-sm font-medium transition hover:text-gold"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <a
            href={BUSINESS.telUrl}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 font-semibold text-navy text-sm shadow transition hover:bg-gold-light"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {t.nav.callNow}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            className="rounded-lg p-2 text-cream hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4" aria-label="Mobile">
            {navIds.map(({ href, key }) => (
              <a
                key={href}
                href={href}
                className="rounded-lg px-3 py-3 font-medium text-cream hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {t.nav[key]}
              </a>
            ))}
            <a
              href={BUSINESS.telUrl}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 font-semibold text-navy"
              onClick={() => setOpen(false)}
            >
              <Phone className="h-4 w-4" />
              {t.nav.callNow}: {BUSINESS.mobile}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
