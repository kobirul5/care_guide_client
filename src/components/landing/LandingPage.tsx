import SiteNav from "./SiteNav";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ProjectsSection from "./ProjectsSection";
import ServicesSection from "./ServicesSection";
import ApproachSection from "./ApproachSection";
import RecognitionSection from "./RecognitionSection";
import FounderSection from "./FounderSection";
import CultureSection from "./CultureSection";
import TeamSection from "./TeamSection";
import TestimonialsSection from "./TestimonialsSection";
import FaqSection from "./FaqSection";
import JournalSection from "./JournalSection";
import ContactSection from "./ContactSection";
import SiteFooter from "./SiteFooter";

export default function LandingPage() {
  return (
    <div className="landing-page">
      <SiteNav />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <ApproachSection />
        <RecognitionSection />
        <FounderSection />
        <CultureSection />
        <TeamSection />
        <TestimonialsSection />
        <FaqSection />
        <JournalSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
