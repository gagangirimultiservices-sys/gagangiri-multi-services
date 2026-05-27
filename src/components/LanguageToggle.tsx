"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Locale } from "@/lib/i18n/translations";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  const switchTo = (next: Locale) => {
    if (locale !== next) setLocale(next);
  };

  return (
    <div
      className={`inline-flex rounded-full border border-gold/40 bg-navy/80 p-0.5 text-sm font-medium shadow-sm backdrop-blur ${className}`}
      role="group"
      aria-label="Language"
    >
      {(["mr", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => switchTo(code)}
          className={`rounded-full px-3 py-1.5 transition-colors ${
            locale === code
              ? "bg-gold text-navy shadow"
              : "text-cream/90 hover:bg-white/10"
          }`}
          aria-pressed={locale === code}
        >
          {t.lang[code]}
        </button>
      ))}
    </div>
  );
}
