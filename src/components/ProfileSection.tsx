import React from 'react';
import { ShieldCheck, MapPin, Award, Terminal, UserCheck } from 'lucide-react';
import { getLocalizedProfile, useLanguage } from '../i18n';

export const ProfileSection: React.FC = () => {
  const { language, t } = useLanguage();
  const profile = getLocalizedProfile(language);

  const pillars = [
    { icon: <ShieldCheck className="w-5 h-5 text-[#0d9488]" />, title: 'Administration Systèmes', desc: 'Windows Server, Linux, Active Directory, VMware, GLPI et gestion de parc.' },
    { icon: <Terminal className="w-5 h-5 text-[#6366f1]" />, title: 'Réseau & Sécurité', desc: 'VLAN, VPN IKEv2/IPsec, pfSense, Fortigate et analyse Wireshark.' },
    { icon: <Award className="w-5 h-5 text-[#f59e0b]" />, title: 'Cybersécurité & Gouvernance', desc: 'EBIOS RM, ISO 27001, OWASP, SIEM, audit de sécurité et conformité RGPD.' },
    { icon: <UserCheck className="w-5 h-5 text-[#0d9488]" />, title: 'Automatisation & Scripting', desc: 'Python, Bash, PowerShell, Docker et pipelines CI/CD.' },
  ];

  return (
    <section className="flex flex-col gap-10" id="profil">
      <div className="space-y-1">
        <p className="text-sm font-medium text-[#0d9488]">{t.sections.profile}</p>
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
          Qui suis-je
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-5 text-[#475569] leading-relaxed">
          <p>{profile.operationalProfile}</p>
          <p>
            Passionné par la sécurité informatique, je m'entraîne régulièrement sur des plateformes comme Hack The Box et Root-Me, et j'ai participé au DefHack 2026 du COMCYBER. Mon objectif : mettre cette polyvalence systèmes, réseaux et cybersécurité au service d'une équipe à taille humaine.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {profile.certifications.map((cert, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0d9488] bg-[#f0fdfa] px-3 py-1.5 rounded-full border border-[#ccfbf1]">
                <Award className="w-3.5 h-3.5" />
                {cert.name}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#e2e8f0]">
                <img src={profile.avatarUrl} alt={profile.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-headline font-bold text-[#0f172a]">{profile.name}</div>
                <div className="text-sm text-[#64748b]">{profile.specialisation}</div>
              </div>
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">Formation</span>
                <span className="text-[#0f172a] font-medium text-right">{profile.formation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">Niveau</span>
                <span className="text-[#0f172a] font-medium">{profile.clearance}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#94a3b8]">Statut</span>
                <span className="text-[#0d9488] font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0d9488] status-dot" />
                  {profile.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {pillars.map((p, i) => (
          <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-[#f8fafc] transition-colors">
            <div className="mt-0.5 shrink-0">{p.icon}</div>
            <div>
              <div className="font-medium text-[#0f172a] text-sm">{p.title}</div>
              <div className="text-sm text-[#64748b] mt-0.5">{p.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
