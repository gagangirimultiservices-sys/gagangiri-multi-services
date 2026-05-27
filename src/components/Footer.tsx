"use client";

import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Footer() {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy py-10 text-cream/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-bold text-gold text-lg">
              {locale === "mr" ? BUSINESS.nameMr : BUSINESS.nameEn}
            </p>
            <p className="mt-1 text-cream/70 text-sm">{t.footer.tagline}</p>
            <p className="mt-2 text-cream/60 text-xs">
              © {year} {locale === "mr" ? BUSINESS.nameMr : BUSINESS.nameEn}.{" "}
              {t.footer.rights}
            </p>
          </div>
          <div className="text-center text-sm sm:text-right">
            <p>
              {locale === "mr"
                ? BUSINESS.directorMr
                : BUSINESS.directorEn}
            </p>
            <a
              href={BUSINESS.telUrl}
              className="mt-1 inline-block font-bold text-gold hover:underline"
            >
              {BUSINESS.mobile}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
