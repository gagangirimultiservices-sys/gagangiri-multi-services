"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS, SERVICE_ITEMS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { ServiceIcon } from "./ServiceIcon";

export function Services() {
  const { t, locale } = useLanguage();

  const whatsappForService = (serviceTitle: string) => {
    const text =
      locale === "mr"
        ? `नमस्कार, मला "${serviceTitle}" सेवेबद्दल माहिती हवी आहे.`
        : `Hello, I need information about "${serviceTitle}".`;
    return `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-bold text-3xl text-navy sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-slate-600">{t.services.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICE_ITEMS.map(({ id, icon }) => {
            const service = t.services.items[id];
            if (!service) return null;
            return (
              <article
                key={id}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-cream/50 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
                  <ServiceIcon name={icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-bold text-navy">{service.title}</h3>
                <p className="mt-2 flex-1 text-slate-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
                <a
                  href={whatsappForService(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-navy text-sm transition group-hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {t.services.cta}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
