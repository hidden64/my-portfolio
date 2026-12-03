import React, { useState } from 'react';
import { PROFILE_DATA, PROJECTS_DATA } from '../data/portfolioData';
import { X, Printer, Copy, Check, FileText } from 'lucide-react';
import { getLocalizedProfile, getLocalizedProjects, useLanguage } from '../i18n';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const profile = getLocalizedProfile(language);
  const projects = getLocalizedProjects(language);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => window.print();

  const handleCopyText = () => {
    const textCV = `
JUNIAS KOUTI - SYSTÈMES, RÉSEAUX & CYBERSÉCURITÉ
Statut: ${PROFILE_DATA.status}
Email: ${PROFILE_DATA.email} | Localisation: ${PROFILE_DATA.location}

FORMATION:
• ${PROFILE_DATA.formation}
Spécialisation : ${PROFILE_DATA.specialisation}

PLATEFORMES & CTF:
${PROFILE_DATA.certifications.map(c => `• ${c.name} (${c.status})`).join('\n')}

COMPÉTENCES CLÉS:
• Systèmes: Windows Server, Linux, Active Directory, VMware, GLPI
• Réseau: VLAN, VPN IKEv2/IPsec, pfSense, Fortigate, Wireshark
• Cybersécurité: SIEM, EBIOS RM, ISO 27001, OWASP, SonarQube
• Dev & Automatisation: Python, Bash, PowerShell, Docker, CI/CD

PROJETS MAJEURS:
${PROJECTS_DATA.map(p => `• [${p.date}] ${p.title}\n  ${p.summary}`).join('\n')}
    `.trim();
    navigator.clipboard.writeText(textCV);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e2e8f0]">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#0d9488]" />
            <span className="font-medium text-sm text-[#0f172a]">Curriculum Vitae</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleCopyText} className="text-xs px-3 py-1.5 border border-[#e2e8f0] rounded-lg text-[#475569] hover:bg-[#f8fafc] flex items-center gap-1.5 cursor-pointer transition-colors">
              {copied ? <Check className="w-3.5 h-3.5 text-[#0d9488]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t.modal.copiedText : t.modal.copyText}</span>
            </button>
            <button onClick={handlePrint} className="text-xs px-3 py-1.5 bg-[#0f172a] text-white rounded-lg hover:bg-[#1e293b] flex items-center gap-1.5 cursor-pointer transition-colors">
              <Printer className="w-3.5 h-3.5" />
              <span>{t.modal.print}</span>
            </button>
            <button onClick={onClose} className="p-1.5 text-[#94a3b8] hover:text-[#0f172a] rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          <div className="border-b border-[#e2e8f0] pb-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h1 className="font-headline text-3xl font-bold text-[#0f172a]">Junias Kouti</h1>
              <div className="text-sm text-[#0d9488] font-medium mt-1">Admin Systèmes & Réseaux | Cybersécurité (Alternance)</div>
              <p className="text-sm text-[#64748b] mt-2 max-w-lg leading-relaxed">{PROFILE_DATA.bio}</p>
            </div>
            <div className="text-sm text-[#64748b] space-y-1 bg-[#f8fafc] border border-[#e2e8f0] p-3 rounded-lg shrink-0">
              <div><span className="font-medium text-[#0f172a]">Email:</span> {PROFILE_DATA.email}</div>
              <div><span className="font-medium text-[#0f172a]">{t.modal.location}:</span> {profile.location}</div>
              <div className="text-[#0d9488] font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#0d9488]" />
                {PROFILE_DATA.status}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold text-[#0d9488] uppercase tracking-wider">Formation</h2>
              <div className="bg-[#f8fafc] border border-[#e2e8f0] p-3 rounded-lg space-y-1">
                <div className="text-sm font-medium text-[#0f172a]">{PROFILE_DATA.formation}</div>
                <div className="text-sm text-[#6366f1]">{PROFILE_DATA.specialisation}</div>
              </div>
            </div>
            <div className="space-y-3">
              <h2 className="text-xs font-semibold text-[#0d9488] uppercase tracking-wider">{t.modal.certifications}</h2>
              <div className="space-y-2">
                {PROFILE_DATA.certifications.map((cert, idx) => (
                  <div key={idx} className="bg-[#f8fafc] border border-[#e2e8f0] p-2.5 rounded-lg flex items-center justify-between">
                    <span className="text-sm text-[#0f172a]">{cert.name}</span>
                    <span className="text-xs text-[#0d9488] font-medium">{cert.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-[#0d9488] uppercase tracking-wider">{t.modal.skills}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-[#f8fafc] border border-[#e2e8f0] p-3 rounded-lg">
                <div className="text-sm font-medium text-[#0f172a] mb-1">Systèmes & Réseau</div>
                <div className="text-sm text-[#64748b]">Windows Server, Linux, Active Directory, VMware, GLPI, VLAN, VPN, pfSense, Fortigate, Wireshark.</div>
              </div>
              <div className="bg-[#f8fafc] border border-[#e2e8f0] p-3 rounded-lg">
                <div className="text-sm font-medium text-[#0f172a] mb-1">Cybersécurité & Dev</div>
                <div className="text-sm text-[#64748b]">SIEM, ELK, Snort, EBIOS RM, ISO 27001, OWASP, Python, Bash, Docker, CI/CD.</div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-[#0d9488] uppercase tracking-wider">{t.modal.projects}</h2>
            <div className="space-y-2">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-[#f8fafc] border border-[#e2e8f0] p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-[#0f172a]">{proj.title}</span>
                    <span className="text-xs text-[#94a3b8]">{proj.date}</span>
                  </div>
                  <p className="text-sm text-[#64748b]">{proj.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
