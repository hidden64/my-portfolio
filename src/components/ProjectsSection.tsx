import React, { useState } from 'react';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';
import { getLocalizedProjects, useLanguage } from '../i18n';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const { language, t } = useLanguage();
  const projects = getLocalizedProjects(language);
  const [filter, setFilter] = useState<string>('all');

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const filters = [
    { id: 'all', label: t.projects.all },
    { id: 'siem', label: 'SIEM & SOC' },
    { id: 'governance', label: t.projects.governance },
    { id: 'network', label: t.projects.network },
    { id: 'devsecops', label: 'DevSecOps' },
    { id: 'web', label: 'Web' },
    { id: 'data', label: 'Data & BI' },
    { id: 'dev', label: 'Dev & Jeux' },
    { id: 'infra', label: 'Infra & DevOps' },
    { id: 'security', label: t.projects.security || 'Cybersécurité' }
  ];

  return (
    <section className="flex flex-col gap-8" id="projets">
      <div className="space-y-1">
        <p className="text-sm font-medium text-[#0d9488]">{t.sections.projects}</p>
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
          Projets
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`text-sm px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-medium ${
              filter === tab.id
                ? 'bg-[#0f172a] text-white'
                : 'text-[#64748b] hover:bg-[#f1f5f9] border border-[#e2e8f0]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group border border-[#e2e8f0] rounded-xl overflow-hidden hover:border-[#cbd5e1] hover:shadow-md transition-all cursor-pointer bg-white"
          >
            <div className="h-48 w-full overflow-hidden bg-[#f1f5f9]">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#0d9488] bg-[#f0fdfa] px-2 py-0.5 rounded-md border border-[#ccfbf1]">
                  {project.categoryLabel}
                </span>
                <span className="text-xs text-[#94a3b8]">{project.date}</span>
              </div>

              <h3 className="font-headline text-lg font-bold text-[#0f172a] group-hover:text-[#0d9488] transition-colors leading-snug">
                {project.title}
              </h3>

              <p className="text-sm text-[#64748b] leading-relaxed line-clamp-2">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag, idx) => (
                  <span key={idx} className="text-xs text-[#64748b] bg-[#f1f5f9] px-2 py-0.5 rounded-md">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="text-xs text-[#94a3b8]">+{project.tags.length - 4}</span>
                )}
              </div>

              <div className="flex items-center justify-end pt-2 border-t border-[#f1f5f9]">
                <span className="text-sm font-medium text-[#0d9488] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  {t.projects.details}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
