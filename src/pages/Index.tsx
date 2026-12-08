import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import StatsSection from "@/components/landing/StatsSection";
import CategoriesSection from "@/components/landing/CategoriesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import ForRestaurantsSection from "@/components/landing/ForRestaurantsSection";
import ForSeekersSection from "@/components/landing/ForSeekersSection";
import AppPreviewSection from "@/components/landing/AppPreviewSection";
import CTASection from "@/components/landing/CTASection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";
import FloatingActionButton from "@/components/landing/FloatingActionButton";
import Seo from "@/components/seo/Seo";
import { pageSeo } from "@/config/seo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo {...pageSeo.home} />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <CategoriesSection />
      <HowItWorksSection />
      <ForRestaurantsSection />
      <ForSeekersSection />
      <AppPreviewSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default Index;
