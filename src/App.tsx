import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LabsSection } from './components/LabsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CVModal } from './components/CVModal';
import { Project } from './types';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from './i18n';

export default function App() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState('profil');
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      setShowScrollTop(window.scrollY > 400);

      const sections = ['hero', 'profil', 'competences', 'projets', 'labs', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId === 'hero' ? 'profil' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0f172a] font-body antialiased flex flex-col selection:bg-[#ccfbf1] selection:text-[#0d9488]">
      <Navbar
        activeSection={activeSection}
        onOpenCV={() => setIsCVOpen(true)}
      />

      <main className="max-w-[1100px] mx-auto px-5 md:px-8 pt-24 pb-16 flex flex-col gap-20 md:gap-28 flex-1 w-full">
        <HeroSection
          onScrollToProjects={() => scrollToSection('projets')}
          onScrollToContact={() => scrollToSection('contact')}
        />
        <ProfileSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <LabsSection />
        <ContactSection />
      </main>

      <Footer />

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.backToTop}
          className="fixed bottom-6 right-6 z-40 p-2.5 bg-white text-[#0d9488] border border-[#e2e8f0] rounded-full shadow-lg hover:shadow-xl hover:border-[#0d9488] transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CVModal
        isOpen={isCVOpen}
        onClose={() => setIsCVOpen(false)}
      />
    </div>
  );
}
