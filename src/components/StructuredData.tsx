import { BUSINESS } from "@/lib/constants";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.nameEn,
    alternateName: BUSINESS.nameMr,
    image: "https://gagangiri-multi-services.vercel.app/images/hero-banner.png",
    telephone: `+91${BUSINESS.mobile}`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Pund Complex, Opp. ICICI Bank, Nashik-Pune Highway, Ganeshnagar",
      addressLocality: "Sangamner",
      postalCode: "422605",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.5678,
      longitude: 74.2115,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: BUSINESS.directorEn,
    },
    description:
      "Passport, PAN, government certificates, insurance, GST, RTO and online form services in Sangamner since 2005.",
    areaServed: "Sangamner",
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
