import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ValueSection } from "@/components/ValueSection";
import { VisualSection } from "@/components/VisualSection";
import { ProcessSection } from "@/components/ProcessSection";
import { TeamSection } from "@/components/TeamSection";
import { HoursSection } from "@/components/HoursSection";
import { Footer } from "@/components/Footer";

export default function BrighterLandingPage() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ValueSection />
      <VisualSection />
      <ProcessSection />
      <TeamSection />
      <HoursSection />
      <Footer />
    </div>
  );
}
