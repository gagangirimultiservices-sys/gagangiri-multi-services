"use client";

import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Highlights() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-slate-200 bg-cream py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="sr-only">{t.highlights.title}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {t.highlights.items.map((item) => (
            <article
              key={item.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-gold/40 hover:shadow-md"
            >
              <CheckCircle2
                className="h-8 w-8 shrink-0 text-gold"
                aria-hidden
              />
              <div>
                <h3 className="font-bold text-navy text-lg">{item.title}</h3>
                <p className="mt-1 text-slate-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
