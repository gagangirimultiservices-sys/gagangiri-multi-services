"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { EnquiryForm } from "./EnquiryForm";

export function Contact() {
  const { t, locale } = useLanguage();

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-bold text-3xl text-navy sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-slate-600">{t.contact.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-cream/50 p-6">
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <Phone className="h-6 w-6 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy text-sm">
                      {t.contact.phone}
                    </p>
                    <a
                      href={BUSINESS.telUrl}
                      className="font-bold text-navy text-lg hover:text-gold"
                    >
                      {BUSINESS.mobile}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="h-6 w-6 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy text-sm">
                      {t.contact.landline}
                    </p>
                    <a
                      href={`tel:+91${BUSINESS.landline.replace(/-/g, "")}`}
                      className="text-navy hover:text-gold"
                    >
                      {BUSINESS.landline}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <MapPin className="h-6 w-6 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy text-sm">
                      {t.contact.address}
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {locale === "mr"
                        ? BUSINESS.addressMr
                        : BUSINESS.addressEn}
                    </p>
                    <a
                      href={BUSINESS.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-semibold text-gold text-sm hover:underline"
                    >
                      {t.contact.directions} →
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="h-6 w-6 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy text-sm">
                      {t.contact.hours}
                    </p>
                    <p className="text-slate-700">{t.contact.hoursValue}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="h-6 w-6 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy text-sm">
                      WhatsApp
                    </p>
                    <a
                      href={BUSINESS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-navy hover:text-gold"
                    >
                      {BUSINESS.mobile}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-bold text-navy text-lg">
                {t.contact.mapTitle}
              </h3>
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <iframe
                  title={t.contact.mapTitle}
                  src={BUSINESS.mapsEmbedUrl}
                  className="h-64 w-full sm:h-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
