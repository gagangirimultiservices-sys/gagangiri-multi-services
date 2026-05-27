"use client";

import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function FloatingActions() {
  const { t } = useLanguage();

  return (
    <div
      className="fixed right-4 bottom-4 z-50 flex flex-col gap-3 sm:right-6 sm:bottom-6"
      aria-label="Quick contact"
    >
      <a
        href={BUSINESS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">{t.floating.whatsapp}</span>
      </a>
      <a
        href={BUSINESS.telUrl}
        className="flex items-center gap-2 rounded-full bg-gold px-4 py-3 font-bold text-navy shadow-lg transition hover:scale-105 hover:shadow-xl"
      >
        <Phone className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">{t.floating.call}</span>
      </a>
    </div>
  );
}
