"use client";

import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function About() {
  const { t, locale } = useLanguage();

  return (
    <section id="about" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
              <Image
                src="/images/banner-services-4.png"
                alt={
                  locale === "mr"
                    ? "गगनगिरी मल्टी सर्व्हिसेस जाहिरात"
                    : "Gagangiri Multi Services advertisement"
                }
                width={600}
                height={400}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
              <Image
                src="/images/banner-services-2.png"
                alt="Services"
                width={300}
                height={200}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
              <Image
                src="/images/banner-services-3.png"
                alt="Passport PAN center"
                width={300}
                height={200}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="font-bold text-3xl text-navy sm:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">{t.about.p1}</p>
            <p className="mt-4 text-slate-700 leading-relaxed">{t.about.p2}</p>
            <p className="mt-6 rounded-xl border-l-4 border-gold bg-white px-4 py-3 shadow-sm">
              <span className="font-semibold text-navy">
                {t.about.directorLabel}:{" "}
              </span>
              <span className="text-slate-700">
                {locale === "mr"
                  ? BUSINESS.directorMr
                  : BUSINESS.directorEn}
              </span>
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {t.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-white p-4 text-center shadow-sm"
                >
                  <dt className="text-slate-500 text-xs">{stat.label}</dt>
                  <dd className="mt-1 font-bold text-gold text-xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
