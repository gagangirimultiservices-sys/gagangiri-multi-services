import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CtaBanner } from "@/components/CtaBanner";
import { FAQ } from "@/components/FAQ";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { MetadataUpdater } from "@/components/MetadataUpdater";
import { Services } from "@/components/Services";
import { StructuredData } from "@/components/StructuredData";
import { Testimonials } from "@/components/Testimonials";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";

export default function HomePage() {
  return (
    <LanguageProvider>
      <StructuredData />
      <MetadataUpdater />
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Services />
        <CtaBanner />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </LanguageProvider>
  );
}
