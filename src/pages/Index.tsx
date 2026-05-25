import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortfolioSection from "@/components/PortfolioSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PortfolioSection />
      <SkillsSection />
      <ContactSection />
      <footer className="py-10 text-center border-t border-border">
        <p className="text-xs text-muted-foreground tracking-wider">
          © 2025 Mcmarsh Dzwimbu. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;
