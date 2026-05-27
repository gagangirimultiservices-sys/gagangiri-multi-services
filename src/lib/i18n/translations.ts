export type Locale = "mr" | "en";

export type TranslationSchema = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    whyUs: string;
    faq: string;
    contact: string;
    callNow: string;
  };
  hero: {
    invocation: string;
    tagline: string;
    subtitle: string;
    experience: string;
    since: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badges: string[];
  };
  highlights: {
    title: string;
    items: { title: string; desc: string }[];
  };
  services: {
    title: string;
    subtitle: string;
    cta: string;
    items: Record<string, { title: string; desc: string }>;
  };
  about: {
    title: string;
    p1: string;
    p2: string;
    directorLabel: string;
    stats: { label: string; value: string }[];
  };
  whyUs: {
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: { name: string; text: string; location: string }[];
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    phone: string;
    landline: string;
    address: string;
    hours: string;
    hoursValue: string;
    mapTitle: string;
    directions: string;
  };
  form: {
    title: string;
    subtitle: string;
    name: string;
    phone: string;
    service: string;
    servicePlaceholder: string;
    message: string;
    submit: string;
    whatsappNote: string;
    success: string;
  };
  footer: {
    rights: string;
    tagline: string;
  };
  floating: {
    call: string;
    whatsapp: string;
  };
  lang: {
    mr: string;
    en: string;
  };
};

const serviceItemsMr: TranslationSchema["services"]["items"] = {
  passportVisa: {
    title: "पासपोर्ट आणि व्हिसा",
    desc: "नवीन, नूतनीकरण, ई-पासपोर्ट आणि व्हिसा सल्ला — जलद व अचूक प्रक्रिया.",
  },
  panCard: {
    title: "पॅनकार्ड सेवा",
    desc: "नवीन पॅन, हरवलेले पॅन, सुधारणा — ऑनलाईन अर्ज व मार्गदर्शन.",
  },
  casteCertificate: {
    title: "जात प्रमाणपत्र",
    desc: "जात प्रमाणपत्रासाठी अर्ज, कागदपत्रे व शासकीय प्रक्रिया.",
  },
  incomeDomicile: {
    title: "उत्पन्न, अधिवास, राष्ट्रत्व",
    desc: "उत्पन्न प्रमाणपत्र, अधिवास, राष्ट्रत्व प्रमाणपत्र — पूर्ण मदत.",
  },
  ewsNcl: {
    title: "EWS / नॉन-क्रीमी लेयर",
    desc: "EWS व नॉन-क्रीमी लेयर प्रमाणपत्रासाठी अर्ज व पडताळणी.",
  },
  shopAct: {
    title: "शॉप ॲक्ट लायसन्स",
    desc: "दुकान, व्यवसाय नोंदणी व शॉप ॲक्ट परवाना — सोप्या भाषेत मार्गदर्शन.",
  },
  udyamGst: {
    title: "उद्योग आधार आणि GST",
    desc: "MSME/Udyam नोंदणी, GST नोंदणी व सुधारणा — व्यवसायासाठी एकाच ठिकाणी.",
  },
  foodLicense: {
    title: "फूड लायसन्स (FSSAI)",
    desc: "अन्न व्यवसायासाठी FSSAI परवाना — नवीन व नूतनीकरण.",
  },
  institutionProject: {
    title: "संस्था नोंदणी आणि प्रोजेक्ट रिपोर्ट",
    desc: "संस्था नोंदणी, प्रोजेक्ट रिपोर्ट, व्यवसाय कागदपत्रे.",
  },
  dsc: {
    title: "डिजिटल सिग्नेचर (DSC)",
    desc: "Class 2/3 DSC — नवीन, नूतनीकरण व तांत्रिक मदत.",
  },
  marriage: {
    title: "विवाह नोंदणी",
    desc: "विवाह नोंदणी, प्रमाणपत्र व संबंधित शासकीय कामे.",
  },
  rentNotary: {
    title: "भाडे करार आणि नोटरी",
    desc: "भाडे करार, तातडीची नोटरी व कायदेशीर कागदपत्रे.",
  },
  gazette: {
    title: "राजपत्र (गॅझेट)",
    desc: "नावात बदल, गॅझेट प्रकाशन — संपूर्ण प्रक्रिया.",
  },
  policeVerification: {
    title: "पोलिस व्हेरिफिकेशन",
    desc: "चारित्र्य पडताळणी, पोलिस खात्याशी संबंधित दाखले.",
  },
  drivingLicense: {
    title: "ड्रायव्हिंग लायसन्स",
    desc: "नवीन, नूतनीकरण, सुधारणा — RTO प्रक्रियेसह मार्गदर्शन.",
  },
  rto: {
    title: "RTO संबंधित सर्व कामे",
    desc: "वाहन नोंदणी, हस्तांतरण, परवाना — RTO कामे एकाच छताखाली.",
  },
  insurance: {
    title: "सर्व प्रकारचे विमा",
    desc: "जीवन, आरोग्य, वाहन, घर, दुकान — योग्य विमा निवडीसाठी सल्ला.",
  },
  itr: {
    title: "इन्कम टॅक्स रिटर्न (ITR)",
    desc: "ITR भरणे, कर सल्ला व संबंधित कागदपत्रे.",
  },
  airTicket: {
    title: "विमान तिकीट बुकिंग",
    desc: "घरगुती व आंतरराष्ट्रीय फ्लाइट बुकिंग — सोयीस्कर सेवा.",
  },
  electricity: {
    title: "नवीन वीज कनेक्शन",
    desc: "नवीन वीज कनेक्शन अर्ज, कागदपत्रे व शासकीय प्रक्रिया.",
  },
};

const serviceItemsEn: TranslationSchema["services"]["items"] = {
  passportVisa: {
    title: "Passport & Visa",
    desc: "New, renewal, e-passport and visa guidance — fast, accurate processing.",
  },
  panCard: {
    title: "PAN Card Services",
    desc: "New PAN, lost PAN, corrections — online applications and guidance.",
  },
  casteCertificate: {
    title: "Caste Certificate",
    desc: "Applications, documents and government process support.",
  },
  incomeDomicile: {
    title: "Income, Domicile, Nationality",
    desc: "Income certificate, domicile and nationality certificates — end-to-end help.",
  },
  ewsNcl: {
    title: "EWS / Non-Creamy Layer",
    desc: "EWS and non-creamy layer certificate applications and verification.",
  },
  shopAct: {
    title: "Shop Act License",
    desc: "Shop and business registration with clear, step-by-step guidance.",
  },
  udyamGst: {
    title: "Udyam & GST Registration",
    desc: "MSME/Udyam registration, GST registration and amendments in one place.",
  },
  foodLicense: {
    title: "Food License (FSSAI)",
    desc: "FSSAI licenses for food businesses — new and renewal.",
  },
  institutionProject: {
    title: "Institution & Project Report",
    desc: "Institution registration, project reports and business documentation.",
  },
  dsc: {
    title: "Digital Signature (DSC)",
    desc: "Class 2/3 DSC — new, renewal and technical support.",
  },
  marriage: {
    title: "Marriage Registration",
    desc: "Marriage registration, certificates and related government work.",
  },
  rentNotary: {
    title: "Rent Agreement & Notary",
    desc: "Rent agreements, urgent notarization and legal documents.",
  },
  gazette: {
    title: "Gazette (Name Change)",
    desc: "Name change and gazette publication — complete process handled.",
  },
  policeVerification: {
    title: "Police Verification",
    desc: "Character verification and police-related certificates.",
  },
  drivingLicense: {
    title: "Driving License",
    desc: "New, renewal and corrections with RTO process guidance.",
  },
  rto: {
    title: "All RTO Work",
    desc: "Vehicle registration, transfer, permits — all RTO services under one roof.",
  },
  insurance: {
    title: "All Types of Insurance",
    desc: "Life, health, vehicle, home and shop — expert policy guidance.",
  },
  itr: {
    title: "Income Tax Return (ITR)",
    desc: "ITR filing, tax advice and related documentation.",
  },
  airTicket: {
    title: "Air Ticket Booking",
    desc: "Domestic and international flight booking with reliable support.",
  },
  electricity: {
    title: "New Electricity Connection",
    desc: "New electricity connection applications and government process help.",
  },
};

export const translations: Record<Locale, TranslationSchema> = {
  mr: {
    meta: {
      title:
        "गगनगिरी मल्टी सर्व्हिसेस | संगमनेर — पासपोर्ट, पॅन, शासकीय व RTO सेवा",
      description:
        "संगमनेरमधील गगनगिरी मल्टी सर्व्हिसेस — पासपोर्ट, व्हिसा, पॅन, शासकीय प्रमाणपत्रे, विमा, GST, RTO आणि सर्व ऑनलाईन फॉर्म. १९ वर्षांचा अनुभव. संपर्क: ९८९०८८९६०८.",
    },
    nav: {
      home: "मुख्यपृष्ठ",
      services: "सेवा",
      about: "आमच्याबद्दल",
      whyUs: "का आम्ही",
      faq: "प्रश्नोत्तरे",
      contact: "संपर्क",
      callNow: "कॉल करा",
    },
    hero: {
      invocation: "॥ श्री ॥",
      tagline: "एकाच छताखाली सर्व सेवा",
      subtitle:
        "पासपोर्ट, पॅन, शासकीय प्रमाणपत्रे, विमा, कर, RTO आणि सर्व ऑनलाईन फॉर्म — खात्रीशीर मार्गदर्शनासह.",
      experience: "१९ वर्षांचा अनुभव",
      since: "२००५ पासून संगमनेरमध्ये सेवेत",
      ctaPrimary: "आजच संपर्क साधा",
      ctaSecondary: "सेवा पहा",
      badges: [
        "खात्रीशीर आणि वेळेत काम",
        "योग्य मार्गदर्शन आणि तत्पर सेवा",
        "तुमच्या कागदपत्रांची सर्व जबाबदारी आमच्याकडे",
      ],
    },
    highlights: {
      title: "आमची ताकद",
      items: [
        {
          title: "एकाच छताखाली सर्व सेवा",
          desc: "शासकीय, कायदेशीर, व्यवसाय आणि आर्थिक कामे एकाच ठिकाणी.",
        },
        {
          title: "खात्रीशीर आणि वेळेत काम",
          desc: "१९ वर्षांचा अनुभव — संगमनेरमधील हजारो ग्राहकांचा विश्वास.",
        },
        {
          title: "योग्य मार्गदर्शन",
          desc: "प्रत्येक अर्जासाठी स्पष्ट सूचना आणि त्रुटीमुक्त काम.",
        },
      ],
    },
    services: {
      title: "आमच्या सेवा",
      subtitle:
        "सर्व प्रकारचे ऑनलाईन फॉर्म भरून मिळतील — पासपोर्टपासून RTO पर्यंत.",
      cta: "या सेवेसाठी चौकशी करा",
      items: serviceItemsMr,
    },
    about: {
      title: "आमच्याबद्दल",
      p1:
        "गगनगिरी मल्टी सर्व्हिसेस हे संगमनेरमधील विश्वासार्ह मल्टी सर्व्हिसेस केंद्र आहे. आम्ही पासपोर्ट, पॅन, शासकीय प्रमाणपत्रे, व्यवसाय नोंदणी, विमा, कर आणि RTO संबंधित सर्व कामे एकाच छताखाली पार पाडतो.",
      p2:
        "२००५ पासून सुदर्शन सोमनाथ पुंड यांच्या मार्गदर्शनाखाली आम्ही ग्राहकांना सोप्या भाषेत, पारदर्शक पद्धतीने आणि वेळेत सेवा देत आहोत. तुमच्या कागदपत्रांची सर्व जबाबदारी आमच्याकडे — तुम्ही फक्त योग्य माहिती द्या, उर्वरित काम आम्ही पाहू.",
      directorLabel: "संचालक",
      stats: [
        { label: "वर्षांचा अनुभव", value: "१९+" },
        { label: "सेवेत आहोत", value: "२००५ पासून" },
        { label: "सेवा प्रकार", value: "२०+" },
        { label: "स्थान", value: "संगमनेर" },
      ],
    },
    whyUs: {
      title: "आम्हालाच का निवडावे?",
      subtitle: "स्थानिक विश्वास, व्यावसायिक काम आणि वेळेत निकाल.",
      items: [
        {
          title: "अनुभवी संचालक",
          desc: "सुदर्शन सोमनाथ पुंड — १९+ वर्षांचा प्रत्यक्ष अनुभव आणि स्थानिक प्रतिष्ठा.",
        },
        {
          title: "सर्व ऑनलाईन फॉर्म",
          desc: "शासकीय पोर्टलवरील अर्ज, कागदपत्रे आणि फॉलो-अप — आम्ही हाताळतो.",
        },
        {
          title: "पारदर्शक सेवा",
          desc: "काम सुरू करण्यापूर्वी आवश्यक कागदपत्रे आणि शुल्काबद्दल स्पष्ट माहिती.",
        },
        {
          title: "संगमनेरमध्ये सोयीस्कर ठिकाण",
          desc: "ICICI बँकेसमोर, नाशिक-पुणे हायवेवर — सहज पोहोच.",
        },
        {
          title: "तत्पर संपर्क",
          desc: "फोन, WhatsApp किंवा थेट भेट — तुमच्या सोयीनुसार.",
        },
        {
          title: "त्रुटीमुक्त कामाची हमी",
          desc: "प्रत्येक अर्जाची काळजीपूर्वक तपासणी — चुकीचे अर्ज टाळण्यासाठी.",
        },
      ],
    },
    testimonials: {
      title: "ग्राहकांचे अभिप्राय",
      subtitle: "संगमनेर आणि परिसरातील ग्राहकांचा विश्वास.",
      items: [
        {
          name: "राहुल शिंदे",
          text: "पासपोर्ट आणि पॅन दोन्ही कामे वेळेत पूर्ण झाली. मार्गदर्शन अतिशय स्पष्ट होते.",
          location: "संगमनेर",
        },
        {
          name: "स्मिता देशमुख",
          text: "GST आणि उद्योग आधार एकाच दिवशी सुरू केले. खूप सोयीस्कर सेवा.",
          location: "अकोले",
        },
        {
          name: "विकास पवार",
          text: "विमा आणि ITR साठी योग्य सल्ला मिळाला. शिफारस करतो.",
          location: "संगमनेर",
        },
      ],
    },
    faq: {
      title: "वारंवार विचारले जाणारे प्रश्न",
      items: [
        {
          q: "कोणती कागदपत्रे आणावी?",
          a: "सेवेनुसार कागदपत्रे बदलतात. फोन किंवा WhatsApp वर सेवा सांगा — आम्ही यादी पाठवू.",
        },
        {
          q: "काम पूर्ण होण्यास किती वेळ लागतो?",
          a: "शासकीय प्रक्रियेनुसार वेळ बदलते. अर्ज सुरू करताना अंदाजे कालावधी सांगतो.",
        },
        {
          q: "ऑनलाईन अर्ज भरता का?",
          a: "होय. सर्व प्रकारचे ऑनलाईन फॉर्म भरून मिळतील — पासपोर्ट, पॅन, GST, विमा इत्यादी.",
        },
        {
          q: "शुल्क कसे ठरते?",
          a: "शासकीय शुल्क व सेवा शुल्क वेगळे असते. काम सुरू करण्यापूर्वी स्पष्ट सांगतो.",
        },
        {
          q: "संगमनेरबाहेरूनही सेवा मिळते का?",
          a: "होय. जवळपासचे गावे व शहरे — फोन/WhatsApp वर मार्गदर्शन; कागदपत्रे ऑफिसमध्ये देऊ शकता.",
        },
      ],
    },
    contact: {
      title: "संपर्क साधा",
      subtitle: "आजच कॉल करा किंवा WhatsApp वर चौकशी पाठवा.",
      phone: "मोबाईल",
      landline: "लँडलाईन",
      address: "पत्ता",
      hours: "वेळ",
      hoursValue: "सोमवार ते शनिवार: सकाळी ९:३० — संध्याकाळी ७:००",
      mapTitle: "आमचे स्थान — संगमनेर",
      directions: "दिशा मिळवा",
    },
    form: {
      title: "चौकशी फॉर्म",
      subtitle: "तुमची माहिती भरा — आम्ही लगेच संपर्क करू.",
      name: "पूर्ण नाव",
      phone: "मोबाईल नंबर",
      service: "सेवा प्रकार",
      servicePlaceholder: "सेवा निवडा",
      message: "संदेश",
      submit: "WhatsApp वर पाठवा",
      whatsappNote:
        "सबमिट केल्यावर WhatsApp उघडेल — तुम्ही थेट संदेश पाठवू शकता.",
      success: "WhatsApp साठी संदेश तयार झाला.",
    },
    footer: {
      rights: "सर्व हक्क राखीव.",
      tagline: "तुमच्या प्रत्येक कामाचा विश्वासू सोबती.",
    },
    floating: {
      call: "कॉल",
      whatsapp: "WhatsApp",
    },
    lang: {
      mr: "मराठी",
      en: "English",
    },
  },
  en: {
    meta: {
      title:
        "Gagangiri Multi Services | Sangamner — Passport, PAN, Government & RTO",
      description:
        "Gagangiri Multi Services, Sangamner — passport, visa, PAN, government certificates, insurance, GST, RTO and all online forms. 19 years of experience. Call 9890889608.",
    },
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      whyUs: "Why Us",
      faq: "FAQ",
      contact: "Contact",
      callNow: "Call Now",
    },
    hero: {
      invocation: "|| Shri ||",
      tagline: "All services under one roof",
      subtitle:
        "Passport, PAN, government certificates, insurance, tax, RTO and every online form — with trusted guidance.",
      experience: "19 years of experience",
      since: "Serving Sangamner since 2005",
      ctaPrimary: "Contact us today",
      ctaSecondary: "View services",
      badges: [
        "Reliable, on-time work",
        "Expert guidance and prompt service",
        "Your documents — our responsibility",
      ],
    },
    highlights: {
      title: "Our strengths",
      items: [
        {
          title: "All services under one roof",
          desc: "Government, legal, business and financial work in one place.",
        },
        {
          title: "Reliable and on time",
          desc: "19 years of experience — trusted by thousands in Sangamner.",
        },
        {
          title: "Clear guidance",
          desc: "Step-by-step instructions and careful handling for every application.",
        },
      ],
    },
    services: {
      title: "Our services",
      subtitle:
        "All types of online forms filled — from passport to RTO and beyond.",
      cta: "Enquire about this service",
      items: serviceItemsEn,
    },
    about: {
      title: "About us",
      p1:
        "Gagangiri Multi Services is a trusted multi-service centre in Sangamner. We handle passport, PAN, government certificates, business registration, insurance, tax and all RTO-related work under one roof.",
      p2:
        "Since 2005, under the guidance of Sudarshan Somnath Pund, we serve customers in simple language, with transparency and on time. Your documents are our responsibility — you provide the right information, we handle the rest.",
      directorLabel: "Director",
      stats: [
        { label: "Years of experience", value: "19+" },
        { label: "Serving since", value: "2005" },
        { label: "Service types", value: "20+" },
        { label: "Location", value: "Sangamner" },
      ],
    },
    whyUs: {
      title: "Why choose us?",
      subtitle: "Local trust, professional work and timely results.",
      items: [
        {
          title: "Experienced director",
          desc: "Sudarshan Somnath Pund — 19+ years of hands-on experience and local reputation.",
        },
        {
          title: "All online forms",
          desc: "Government portal applications, documents and follow-up — we manage it.",
        },
        {
          title: "Transparent service",
          desc: "Clear information on required documents and fees before work begins.",
        },
        {
          title: "Convenient Sangamner location",
          desc: "Opposite ICICI Bank on Nashik-Pune Highway — easy to reach.",
        },
        {
          title: "Quick contact",
          desc: "Phone, WhatsApp or in-person visit — as you prefer.",
        },
        {
          title: "Careful, error-free work",
          desc: "Every application checked carefully to avoid costly mistakes.",
        },
      ],
    },
    testimonials: {
      title: "What customers say",
      subtitle: "Trusted by families in Sangamner and nearby areas.",
      items: [
        {
          name: "Rahul Shinde",
          text: "Passport and PAN both completed on time. Guidance was very clear.",
          location: "Sangamner",
        },
        {
          name: "Smita Deshmukh",
          text: "GST and Udyam started the same day. Very convenient service.",
          location: "Akole",
        },
        {
          name: "Vikas Pawar",
          text: "Got the right advice for insurance and ITR. Highly recommended.",
          location: "Sangamner",
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Which documents should I bring?",
          a: "Documents vary by service. Call or WhatsApp us the service name — we will send the list.",
        },
        {
          q: "How long does the work take?",
          a: "Timing depends on government processing. We give an estimate when starting your application.",
        },
        {
          q: "Do you fill online applications?",
          a: "Yes. All types of online forms — passport, PAN, GST, insurance and more.",
        },
        {
          q: "How are fees decided?",
          a: "Government fees and service charges are separate. We explain both clearly before starting.",
        },
        {
          q: "Do you serve clients outside Sangamner?",
          a: "Yes. Nearby towns and cities — guidance by phone/WhatsApp; documents can be submitted at our office.",
        },
      ],
    },
    contact: {
      title: "Get in touch",
      subtitle: "Call today or send your enquiry on WhatsApp.",
      phone: "Mobile",
      landline: "Landline",
      address: "Address",
      hours: "Hours",
      hoursValue: "Monday to Saturday: 9:30 AM — 7:00 PM",
      mapTitle: "Our location — Sangamner",
      directions: "Get directions",
    },
    form: {
      title: "Enquiry form",
      subtitle: "Fill in your details — we will contact you soon.",
      name: "Full name",
      phone: "Mobile number",
      service: "Service type",
      servicePlaceholder: "Select a service",
      message: "Message",
      submit: "Send on WhatsApp",
      whatsappNote:
        "Submit opens WhatsApp with your message ready to send.",
      success: "WhatsApp message prepared.",
    },
    footer: {
      rights: "All rights reserved.",
      tagline: "Your trusted partner for every task.",
    },
    floating: {
      call: "Call",
      whatsapp: "WhatsApp",
    },
    lang: {
      mr: "मराठी",
      en: "English",
    },
  },
};
