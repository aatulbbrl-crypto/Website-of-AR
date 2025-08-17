import { useState } from "react";
import HeroSection from "@/components/hero-section";
import AudioComparison from "@/components/audio-comparison";
import ReleasedTracks from "@/components/released-tracks";
import PricingSection from "@/components/pricing-section";
import WhatsAppSection from "@/components/whatsapp-section";
import ContactSection from "@/components/contact-section";

export default function Home() {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <main className="min-h-screen bg-dark text-white font-montserrat">
      <HeroSection />
      <AudioComparison />
      <ReleasedTracks />
      <PricingSection onServiceSelect={setSelectedService} />
      <WhatsAppSection />
      <ContactSection selectedService={selectedService} />
    </main>
  );
}
