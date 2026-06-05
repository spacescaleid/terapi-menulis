import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutTherapySection from "@/components/sections/AboutTherapySection";
import DifferenceSection from "@/components/sections/DifferenceSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import FounderSection from "@/components/sections/FounderSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <HeroSection />
        <AboutTherapySection />
        <DifferenceSection />
        <BenefitsSection />
        <ProgramsSection />
        <WhyChooseSection />
        <FounderSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}