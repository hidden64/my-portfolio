import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Award } from 'lucide-react';
import { getLocalizedLabs, useLanguage } from '../i18n';

export const LabsSection: React.FC = () => {
  const { language, t } = useLanguage();
  const labs = getLocalizedLabs(language);
  const [expandedLabId, setExpandedLabId] = useState<string | null>(labs[0].id);

  return (
    <section className="flex flex-col gap-8" id="labs">
      <div className="space-y-1">
        <p className="text-sm font-medium text-[#0d9488]">{t.sections.labs}</p>
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
          Labs & CTF
        </h2>
      </div>

      <div className="relative pl-8 border-l-2 border-[#e2e8f0] flex flex-col gap-6 max-w-3xl">
        {labs.map((lab) => {
          const isExpanded = expandedLabId === lab.id;
          const isRecent = lab.statusType === 'recent';

          return (
            <div key={lab.id} className="relative">
              <div className={`absolute -left-[33px] top-2 w-3 h-3 rounded-full border-2 ${
                isRecent
                  ? 'bg-[#0d9488] border-[#0d9488]'
                  : 'bg-white border-[#cbd5e1]'
              }`} />

              <div className={`border rounded-xl p-5 transition-colors ${
                isRecent ? 'border-[#0d9488]/30 bg-[#f0fdfa]/50' : 'border-[#e2e8f0] hover:border-[#cbd5e1]'
              }`}>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                    isRecent ? 'bg-[#ccfbf1] text-[#0d9488]' : 'bg-[#f1f5f9] text-[#64748b]'
                  }`}>
                    {lab.dateTag}
                  </span>
                  <span className="text-xs font-medium text-[#6366f1]">{lab.platform}</span>
                  {lab.scoreOrCert && (
                    <span className="text-xs text-[#0d9488] flex items-center gap-1 ml-auto">
                      <Award className="w-3 h-3" />
                      {lab.scoreOrCert}
                    </span>
                  )}
                </div>

                <h3 className="font-headline text-lg font-bold text-[#0f172a] mb-1">{lab.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-3">{lab.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {lab.technologies.map((tech, i) => (
                    <span key={i} className="text-xs text-[#64748b] bg-[#f1f5f9] px-2 py-0.5 rounded-md">{tech}</span>
                  ))}
                </div>

                {lab.writeupSnippet && (
                  <div>
                    <button
                      onClick={() => setExpandedLabId(isExpanded ? null : lab.id)}
                      className="text-sm font-medium text-[#0d9488] hover:text-[#0f766e] flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      {isExpanded ? t.labs.hide : t.labs.show}
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {isExpanded && (
                      <div className="mt-3 p-4 bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-sm text-[#475569] leading-relaxed">
                        {lab.writeupSnippet}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
