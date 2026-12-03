import React, { useState } from 'react';
import { Shield, Cloud, Terminal, Swords, Cpu } from 'lucide-react';
import { getLocalizedSkills, useLanguage } from '../i18n';

export const SkillsSection: React.FC = () => {
  const { language, t } = useLanguage();
  const skillsCategories = getLocalizedSkills(language);
  const [activeTab, setActiveTab] = useState<'all' | 'blue' | 'red'>('all');

  const getCategoryIcon = (iconName: string) => {
    const cls = "w-5 h-5";
    switch (iconName) {
      case 'shield': return <Shield className={`${cls} text-[#0d9488]`} />;
      case 'cloud': return <Cloud className={`${cls} text-[#6366f1]`} />;
      case 'terminal': return <Terminal className={`${cls} text-[#0d9488]`} />;
      case 'swords': return <Swords className={`${cls} text-[#ef4444]`} />;
      default: return <Cpu className={`${cls} text-[#0d9488]`} />;
    }
  };

  const filteredCategories = skillsCategories.filter((cat) => {
    if (activeTab === 'blue') return cat.type === 'blue' || cat.type === 'infra' || cat.type === 'gov';
    if (activeTab === 'red') return cat.type === 'devsec' || cat.type === 'gov' || cat.id.includes('offensif');
    return true;
  });

  return (
    <section className="flex flex-col gap-8" id="competences">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[#0d9488]">{t.sections.skills}</p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
            Compétences techniques
          </h2>
        </div>

        <div className="flex items-center gap-2 text-sm">
          {[
            { id: 'all' as const, label: t.skills.all },
            { id: 'blue' as const, label: t.skills.blue, icon: <Shield className="w-3.5 h-3.5" /> },
            { id: 'red' as const, label: t.skills.red, icon: <Swords className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? 'bg-[#0f172a] text-white'
                  : 'text-[#64748b] hover:bg-[#f1f5f9] border border-[#e2e8f0]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="border border-[#e2e8f0] rounded-xl p-5 hover:border-[#cbd5e1] hover:shadow-sm transition-all flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-sm text-[#0f172a]">{category.title}</h3>
              {getCategoryIcon(category.iconName)}
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#f1f5f9] text-[#475569] border border-[#e2e8f0] hover:border-[#0d9488] hover:text-[#0d9488] hover:bg-[#f0fdfa] transition-colors cursor-default"
                >
                  {skill.name}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-[#f1f5f9] flex items-center justify-between text-xs text-[#94a3b8]">
              <span>{category.skills.length} {t.skills.technologies}</span>
              <span className="font-medium text-[#0d9488] uppercase text-[10px] tracking-wider">{category.type}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
