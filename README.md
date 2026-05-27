# गगनगिरी मल्टी सर्व्हिसेस | Gagangiri Multi Services — Sangamner

Production-ready bilingual (Marathi / English) website for **Gagangiri Multi Services**, Sangamner.

Built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

## Features

- Marathi-first UI with **मराठी / English** toggle (saved in browser)
- Responsive layout for mobile and desktop
- Hero, services grid, about, why choose us, testimonials, FAQ, contact + enquiry form
- Floating **Call** and **WhatsApp** buttons
- Google Maps embed for office location
- SEO meta tags, Open Graph, and LocalBusiness JSON-LD
- Enquiry form opens **WhatsApp** with a pre-filled message (no backend required)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy on Vercel (recommended)

1. Push this folder to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Framework: **Next.js** (auto-detected).
4. Click **Deploy**.

No extra environment variables are required for the default WhatsApp enquiry flow.

## Deploy on Netlify

1. Push to GitHub and connect the repo in Netlify.
2. Build command: `npm run build`
3. Install the **Next.js** runtime plugin (`@netlify/plugin-nextjs`) when prompted.

## Project structure

```
public/images/          # Business banners and hero image
src/app/                # Next.js App Router (layout, page, styles)
src/components/         # UI sections (Header, Hero, Services, etc.)
src/lib/constants.ts    # Phone, address, service list
src/lib/i18n/           # Marathi & English translations
```

## Customize

| Item | File |
|------|------|
| Phone, address, maps URL | `src/lib/constants.ts` |
| Marathi / English text | `src/lib/i18n/translations.ts` |
| Site URL for SEO | `src/app/layout.tsx` → `metadataBase` |
| Colors | `src/app/globals.css` → `@theme` |

## Contact (business)

- **Director:** Sudarshan Somnath Pund / सुदर्शन सोमनाथ पुंड  
- **Mobile:** 9890889608  
- **Landline:** 02425-220608  
- **Address:** Pund Complex, Opp. ICICI Bank, Nashik-Pune Highway, Ganeshnagar, Sangamner - 422605

---

© Gagangiri Multi Services. All rights reserved.
