"use client";

import { Quote } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="testimonials-heading"
            className="font-bold text-3xl text-navy sm:text-4xl"
          >
            {t.testimonials.title}
          </h2>
          <p className="mt-3 text-slate-600">{t.testimonials.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item) => (
            <blockquote
              key={item.name}
              className="relative rounded-2xl border border-slate-200 bg-cream/60 p-6 shadow-sm"
            >
              <Quote
                className="absolute top-4 right-4 h-8 w-8 text-gold/30"
                aria-hidden
              />
              <p className="text-slate-700 text-sm leading-relaxed italic">
                &ldquo;{item.text}&rdquo;
              </p>
              <footer className="mt-4 border-t border-slate-200 pt-4">
                <cite className="not-italic font-bold text-navy">
                  {item.name}
                </cite>
                <p className="text-slate-500 text-xs">{item.location}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
