export const BUSINESS = {
  nameMr: "गगनगिरी मल्टी सर्व्हिसेस",
  nameEn: "Gagangiri Multi Services",
  locationMr: "संगमनेर",
  locationEn: "Sangamner",
  directorMr: "सुदर्शन सोमनाथ पुंड",
  directorEn: "Sudarshan Somnath Pund",
  mobile: "9890889608",
  mobileIntl: "919890889608",
  landline: "02425-220608",
  addressMr:
    "पुंड कॉम्प्लेक्स, ICICI बँकेसमोर, नाशिक-पुणे हायवे, गणेशनगर, संगमनेर - ४२२६०५",
  addressEn:
    "Pund Complex, Opp. ICICI Bank, Nashik-Pune Highway, Ganeshnagar, Sangamner - 422605",
  experienceYears: 19,
  sinceYear: 2005,
  whatsappUrl: "https://wa.me/919890889608",
  telUrl: "tel:+919890889608",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Pund+Complex+ICICI+Bank+Ganeshnagar+Sangamner+422605&hl=mr&z=16&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Pund+Complex+ICICI+Bank+Ganeshnagar+Sangamner+422605",
} as const;

export type ServiceIconKey =
  | "passport"
  | "pan"
  | "certificate"
  | "shop"
  | "business"
  | "food"
  | "institution"
  | "signature"
  | "marriage"
  | "legal"
  | "gazette"
  | "police"
  | "driving"
  | "rto"
  | "insurance"
  | "tax"
  | "flight"
  | "electricity";

export type ServiceItem = {
  id: string;
  icon: ServiceIconKey;
};

export const SERVICE_ITEMS: ServiceItem[] = [
  { id: "passportVisa", icon: "passport" },
  { id: "panCard", icon: "pan" },
  { id: "casteCertificate", icon: "certificate" },
  { id: "incomeDomicile", icon: "certificate" },
  { id: "ewsNcl", icon: "certificate" },
  { id: "shopAct", icon: "shop" },
  { id: "udyamGst", icon: "business" },
  { id: "foodLicense", icon: "food" },
  { id: "institutionProject", icon: "institution" },
  { id: "dsc", icon: "signature" },
  { id: "marriage", icon: "marriage" },
  { id: "rentNotary", icon: "legal" },
  { id: "gazette", icon: "gazette" },
  { id: "policeVerification", icon: "police" },
  { id: "drivingLicense", icon: "driving" },
  { id: "rto", icon: "rto" },
  { id: "insurance", icon: "insurance" },
  { id: "itr", icon: "tax" },
  { id: "airTicket", icon: "flight" },
  { id: "electricity", icon: "electricity" },
];
