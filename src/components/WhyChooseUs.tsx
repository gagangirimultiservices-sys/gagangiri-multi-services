"use client";

import {
  Clock,
  FileCheck,
  MapPin,
  PhoneCall,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const icons = [UserCheck, FileCheck, ShieldCheck, MapPin, PhoneCall, Clock];

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section id="why-us" className="bg-navy py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-bold text-3xl text-cream sm:text-4xl">
            {t.whyUs.title}
          </h2>
          <p className="mt-3 text-cream/75">{t.whyUs.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyUs.items.map((item, index) => {
            const Icon = icons[index] ?? ShieldCheck;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-gold/40"
              >
                <Icon className="h-8 w-8 text-gold" aria-hidden />
                <h3 className="mt-4 font-bold text-cream text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-cream/75 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
