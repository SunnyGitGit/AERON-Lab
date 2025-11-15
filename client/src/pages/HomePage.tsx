import { ThreeBackground } from "@/components/ThreeBackground";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ResearchSection } from "@/components/ResearchSection";
import { PeopleSection } from "@/components/PeopleSection";
import { PublicationsSection } from "@/components/PublicationsSection";
import { JoinUsSection } from "@/components/JoinUsSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <ThreeBackground />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <PeopleSection />
      <PublicationsSection />  
      <JoinUsSection />
      <Footer />
    </div>
  );
}
