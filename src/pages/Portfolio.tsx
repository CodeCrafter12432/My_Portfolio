import Navigation from '@/components/Portfolio/Navigation';
import HeroSection from '@/components/Portfolio/HeroSection';
import AboutSection from '@/components/Portfolio/AboutSection';
import EducationSection from '@/components/Portfolio/EducationSection';
import ExperienceSection from '@/components/Portfolio/ExperienceSection';
import ProjectsSection from '@/components/Portfolio/ProjectsSection';
import SkillsSection from '@/components/Portfolio/SkillsSection';
import CertificationsSection from '@/components/Portfolio/CertificationsSection';
import ContactSection from '@/components/Portfolio/ContactSection';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <div id="hero">
          <HeroSection />
        </div>
        
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <p className="text-muted-foreground">
            © 2025 Satham Lahari. All rights reserved. Built with React & TypeScript.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;