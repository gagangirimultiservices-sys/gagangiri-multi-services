"use client";

import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Hero() {
  const { t, locale } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-800 to-navy pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-64 w-64 rounded-full bg-gold/40 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-2 text-center text-gold/90 text-sm tracking-widest lg:text-left">
            {t.hero.invocation}
          </p>
          <h1 className="text-center font-bold text-3xl text-cream leading-tight sm:text-4xl lg:text-left lg:text-5xl">
            {locale === "mr" ? BUSINESS.nameMr : BUSINESS.nameEn}
            <span className="mt-2 block text-gold text-xl sm:text-2xl">
              {locale === "mr"
                ? `— ${BUSINESS.locationMr}`
                : `— ${BUSINESS.locationEn}`}
            </span>
          </h1>
          <p className="mt-4 text-center text-cream/90 text-lg font-semibold lg:text-left">
            {t.hero.tagline}
          </p>
          <p className="mt-3 text-center text-cream/75 lg:text-left">
            {t.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <span className="rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-gold text-sm font-medium">
              {t.hero.experience}
            </span>
            <span className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-cream/90 text-sm">
              {t.hero.since}
            </span>
          </div>

          <ul className="mt-6 space-y-2">
            {t.hero.badges.map((badge) => (
              <li
                key={badge}
                className="flex items-start gap-2 text-cream/85 text-sm sm:text-base"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
                {badge}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-bold text-navy shadow-lg transition hover:bg-gold-light"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={BUSINESS.telUrl}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/30 px-6 py-3.5 font-semibold text-cream transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-5 w-5" aria-hidden />
              {BUSINESS.mobile}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-gold/40 px-6 py-3.5 font-medium text-gold transition hover:bg-gold/10"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="overflow-hidden rounded-2xl border-2 border-gold/30 shadow-2xl">
            <Image
              src="/images/hero-banner.png"
              alt={
                locale === "mr"
                  ? "गगनगिरी मल्टी सर्व्हिसेस — पासपोर्ट, विमा, शासकीय सेवा"
                  : "Gagangiri Multi Services — passport, insurance, government services"
              }
              width={800}
              height={600}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden rounded-xl bg-gold px-4 py-3 font-bold text-navy shadow-lg sm:block">
            {BUSINESS.experienceYears}+ {locale === "mr" ? "वर्षे" : "Years"}
          </div>
        </div>
      </div>
    </section>
  );
}
