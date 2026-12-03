import React, { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { useLanguage } from '../i18n';

interface NavbarProps {
  activeSection: string;
  onOpenCV: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenCV }) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'profil', label: t.nav.profile },
    { id: 'competences', label: t.nav.skills },
    { id: 'projets', label: t.nav.projects },
    { id: 'labs', label: t.nav.labs },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-[#e2e8f0]">
      <div className="flex justify-between items-center px-5 md:px-8 max-w-[1100px] mx-auto h-16">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-headline text-lg font-bold text-[#0f172a] hover:text-[#0d9488] transition-colors tracking-tight"
        >
          Junias Kouti
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`transition-colors py-1 cursor-pointer font-medium ${
                activeSection === item.id
                  ? 'text-[#0d9488]'
                  : 'text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center border border-[#e2e8f0] rounded-lg overflow-hidden text-xs">
            {(['fr', 'en'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer font-medium ${
                  language === lang
                    ? 'bg-[#0d9488] text-white'
                    : 'text-[#94a3b8] hover:text-[#0f172a] bg-white'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenCV}
            className="hidden sm:flex text-sm bg-[#0f172a] text-white font-medium px-4 py-2 hover:bg-[#1e293b] transition-colors items-center gap-2 rounded-lg cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.cv}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#0f172a] p-1.5"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#e2e8f0] px-5 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`text-left text-sm py-2.5 px-3 rounded-lg transition-colors font-medium ${
                activeSection === item.id
                  ? 'text-[#0d9488] bg-[#f0fdfa]'
                  : 'text-[#475569] hover:bg-[#f8fafc]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenCV(); }}
            className="mt-2 w-full py-2.5 bg-[#0f172a] text-white text-sm font-medium rounded-lg flex justify-center items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            <span>{t.cv}</span>
          </button>
        </div>
      )}
    </header>
  );
};
