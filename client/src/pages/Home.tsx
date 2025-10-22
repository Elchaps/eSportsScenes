import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MissionVisionSection from "@/components/MissionVisionSection";
import CoreValuesSection from "@/components/CoreValuesSection";
import PartnersSection from "@/components/PartnersSection";
import WaitlistForm from "@/components/WaitlistForm";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection onJoinWaitlist={scrollToWaitlist} />
      <AboutSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <PartnersSection />
      <WaitlistForm />
      <Footer />
    </div>
  );
}
