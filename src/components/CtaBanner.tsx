"use client";

import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function CtaBanner() {
  const { t, locale } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navy to-navy-800 py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="font-bold text-2xl text-cream sm:text-3xl">
            {t.hero.tagline}
          </p>
          <p className="mt-3 text-cream/80">
            {locale === "mr"
              ? "सर्व प्रकारचे ऑनलाईन फॉर्म भरून मिळतील — आजच संपर्क साधा."
              : "All types of online forms filled — contact us today."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-navy shadow transition hover:bg-gold-light"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={BUSINESS.telUrl}
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3 font-semibold text-cream hover:border-gold"
            >
              <Phone className="h-5 w-5" aria-hidden />
              {BUSINESS.mobile}
            </a>
          </div>
        </div>
        <div className="hidden overflow-hidden rounded-xl border border-gold/30 lg:block">
          <Image
            src="/images/banner-services-1.png"
            alt="Services"
            width={500}
            height={280}
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
