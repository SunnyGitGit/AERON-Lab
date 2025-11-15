import { Button } from "@/components/ui/button";
import { ArrowRight, Users, FlaskRound } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="text-center z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-float">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-navy-900 dark:text-white mb-6">
            AERON <span className="text-navy-600 dark:text-navy-400">Lab</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-inter font-light text-slate-600 dark:text-slate-300 mb-8">
            Autonomy & Evolution Robotic Networks Lab
          </h2>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Pioneering the future of AI, robotics (unmanned vehicles), and communications through innovative research and cutting-edge technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection("research")}
              className="inline-flex items-center px-8 py-4 text-lg font-medium rounded-full bg-navy-600 hover:bg-navy-700 text-white transition-all duration-300 animate-glow"
            >
              <FlaskRound className="mr-2 h-5 w-5" />
              Explore Our Research
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection("join")}
              className="inline-flex items-center px-8 py-4 text-lg font-medium rounded-full border-2 border-navy-600 text-navy-600 dark:text-navy-400 hover:bg-navy-600 hover:text-white transition-all duration-300"
            >
              <Users className="mr-2 h-5 w-5" />
              Join Our Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
