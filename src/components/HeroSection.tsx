import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { getLocalizedProfile, useLanguage } from '../i18n';

interface HeroSectionProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToProjects,
  onScrollToContact
}) => {
  const { language, t } = useLanguage();
  const profile = getLocalizedProfile(language);

  return (
    <section className="flex flex-col items-center text-center gap-8 pt-12 md:pt-20" id="hero">
      <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#e2e8f0] shadow-sm">
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex items-center gap-2 text-sm text-[#475569]">
        <div className="w-2 h-2 rounded-full bg-[#0d9488] status-dot" />
        <span>{t.available}</span>
        <span className="text-[#e2e8f0]">|</span>
        <MapPin className="w-3.5 h-3.5 text-[#94a3b8]" />
        <span>{profile.location}</span>
      </div>

      <div className="max-w-2xl space-y-4">
        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-[#0f172a] tracking-tight leading-[1.1]">
          {t.hero.role.split(' & ')[0]}
          <span className="text-[#0d9488]"> & {t.hero.role.split(' & ')[1]}</span>
        </h1>
        <p className="text-lg text-[#475569] leading-relaxed max-w-xl mx-auto">
          {profile.bio}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onScrollToProjects}
          className="text-sm bg-[#0f172a] text-white font-medium px-6 py-3 rounded-lg hover:bg-[#1e293b] transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
        >
          <span>{t.hero.projects}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          onClick={onScrollToContact}
          className="text-sm text-[#0f172a] font-medium px-6 py-3 rounded-lg border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-[#f8fafc] transition-colors cursor-pointer"
        >
          {t.hero.contact}
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        {['SIEM', 'SOC', 'DevSecOps', 'Cloud', 'Python', 'Docker'].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-[#475569] bg-[#f1f5f9] px-3 py-1.5 rounded-full border border-[#e2e8f0]"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
};
