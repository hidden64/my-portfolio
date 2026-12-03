import React, { useState } from 'react';
import { Project } from '../types';
import { X, Copy, Check, ArrowRight, Terminal } from 'lucide-react';
import { useLanguage } from '../i18n';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { t } = useLanguage();
  const [copiedRule, setCopiedRule] = useState(false);

  if (!project) return null;

  const handleCopyRule = () => {
    if (project.detectionRule) {
      navigator.clipboard.writeText(project.detectionRule.code);
      setCopiedRule(true);
      setTimeout(() => setCopiedRule(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-56 w-full overflow-hidden rounded-t-2xl bg-[#f1f5f9]">
          <img src={project.imageUrl} alt={project.imageAlt} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full shadow hover:bg-white transition-colors">
          <X className="w-4 h-4 text-[#475569]" />
        </button>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#0d9488] bg-[#f0fdfa] px-2.5 py-1 rounded-md border border-[#ccfbf1]">{project.categoryLabel}</span>
            <span className="text-xs text-[#94a3b8]">{project.date}</span>
          </div>

          <h2 className="font-headline text-2xl font-bold text-[#0f172a]">{project.title}</h2>
          <p className="text-[#475569] leading-relaxed">{project.description}</p>

          {project.metrics && (
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m, i) => (
                <div key={i} className="text-center p-3 bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
                  <div className="text-sm font-bold text-[#0f172a]">{m.value}</div>
                  <div className="text-xs text-[#94a3b8] mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {project.architecture && (
            <div className="space-y-2">
              <h3 className="font-medium text-sm text-[#0f172a]">{t.projects.architecture}</h3>
              <ul className="space-y-1.5">
                {project.architecture.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#475569]">
                    <ArrowRight className="w-3.5 h-3.5 text-[#0d9488] shrink-0 mt-0.5" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.detectionRule && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-[#0f172a]">
                  <Terminal className="w-4 h-4 text-[#6366f1]" />
                  <span>{t.projects.detection} ({project.detectionRule.type})</span>
                </div>
                <button onClick={handleCopyRule} className="text-xs text-[#0d9488] hover:text-[#0f766e] flex items-center gap-1 cursor-pointer">
                  {copiedRule ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedRule ? t.projects.copied : t.projects.copyRule}</span>
                </button>
              </div>
              <pre className="p-3.5 bg-[#0f172a] text-[#e2e8f0] rounded-lg font-mono text-xs overflow-x-auto leading-relaxed">
                {project.detectionRule.code}
              </pre>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#f1f5f9]">
            {project.tags.map((tag, i) => (
              <span key={i} className="text-xs font-medium text-[#475569] bg-[#f1f5f9] px-2.5 py-1 rounded-md border border-[#e2e8f0]">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
