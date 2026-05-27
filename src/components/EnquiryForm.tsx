"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { BUSINESS, SERVICE_ITEMS } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function EnquiryForm() {
  const { t, locale } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [message, setMessage] = useState("");

  const serviceOptions = SERVICE_ITEMS.map(({ id }) => ({
    id,
    label: t.services.items[id]?.title ?? id,
  }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const serviceLabel =
      t.services.items[serviceId]?.title ?? (serviceId || "—");
    const lines =
      locale === "mr"
        ? [
            "नमस्कार, मला खालील सेवेबद्दल माहिती हवी आहे:",
            "",
            `नाव: ${name}`,
            `मोबाईल: ${phone}`,
            `सेवा: ${serviceLabel}`,
            message ? `संदेश: ${message}` : "",
          ]
        : [
            "Hello, I would like information about:",
            "",
            `Name: ${name}`,
            `Mobile: ${phone}`,
            `Service: ${serviceLabel}`,
            message ? `Message: ${message}` : "",
          ];
    const text = encodeURIComponent(lines.filter(Boolean).join("\n"));
    window.open(`${BUSINESS.whatsappUrl}?text=${text}`, "_blank", "noopener");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8"
      noValidate
    >
      <h3 className="font-bold text-navy text-xl">{t.form.title}</h3>
      <p className="mt-1 text-slate-600 text-sm">{t.form.subtitle}</p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block font-medium text-navy text-sm">
            {t.form.name} <span className="text-red-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block font-medium text-navy text-sm">
            {t.form.phone} <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            pattern="[0-9+\s-]{10,}"
            autoComplete="tel"
            placeholder="9890889608"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
        </div>

        <div>
          <label htmlFor="service" className="mb-1 block font-medium text-navy text-sm">
            {t.form.service}
          </label>
          <select
            id="service"
            name="service"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
          >
            <option value="">{t.form.servicePlaceholder}</option>
            {serviceOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block font-medium text-navy text-sm">
            {t.form.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
        </div>
      </div>

      <p className="mt-3 text-slate-500 text-xs">{t.form.whatsappNote}</p>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-bold text-navy shadow transition hover:bg-gold-light sm:w-auto"
      >
        <Send className="h-5 w-5" aria-hidden />
        {t.form.submit}
      </button>
    </form>
  );
}
