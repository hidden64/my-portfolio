import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { Mail, Copy, Check, Send } from 'lucide-react';
import { useLanguage } from '../i18n';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => { setName(''); setEmail(''); setMessage(''); setStatus('idle'); }, 3000);
    }, 1000);
  };

  return (
    <section className="flex flex-col gap-8" id="contact">
      <div className="space-y-1">
        <p className="text-sm font-medium text-[#0d9488]">{t.sections.contact}</p>
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
          Contact
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <p className="text-[#475569] leading-relaxed">
            {t.contact.direct === 'DIRECT COMMUNICATION CHANNEL'
              ? 'Currently looking for a work-study opportunity (Systems & Network Administrator, SOC Analyst or Cybersecurity Engineer). Feel free to contact me.'
              : "Actuellement à la recherche d'une opportunité en alternance (Administrateur Systèmes & Réseaux, Analyste SOC ou Ingénieur Cybersécurité). N'hésitez pas à me contacter."}
          </p>

          <div className="flex items-center gap-3 p-4 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl">
            <Mail className="w-5 h-5 text-[#0d9488] shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-xs text-[#94a3b8] mb-0.5">Email</div>
              <div className="text-sm font-medium text-[#0f172a] truncate">{PROFILE_DATA.email}</div>
            </div>
            <button onClick={copyEmail} className="p-2 text-[#94a3b8] hover:text-[#0d9488] transition-colors rounded-lg hover:bg-[#f0fdfa]">
              {copiedEmail ? <Check className="w-4 h-4 text-[#0d9488]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="p-4 border border-[#0d9488]/20 bg-[#f0fdfa] rounded-xl">
            <div className="flex items-center gap-2 text-[#0d9488] font-medium text-sm mb-1">
              <span className="w-2 h-2 rounded-full bg-[#0d9488] status-dot" />
              {t.contact.availability}
            </div>
            <p className="text-sm text-[#475569]">
              {t.contact.direct === 'DIRECT COMMUNICATION CHANNEL'
                ? 'Work-study schedule: 6 weeks company / 2 weeks school. Available immediately.'
                : 'Rythme alternance : 6 semaines entreprise / 2 semaines école. Disponible immédiatement.'}
            </p>
          </div>
        </div>

        <div className="lg:col-span-3">
          {status === 'sent' ? (
            <div className="border border-[#e2e8f0] rounded-xl p-12 flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#f0fdfa] border border-[#ccfbf1] flex items-center justify-center">
                <Check className="w-6 h-6 text-[#0d9488]" />
              </div>
              <h3 className="font-headline text-xl font-bold text-[#0f172a]">{t.contact.sent}</h3>
              <p className="text-sm text-[#64748b]">{t.contact.sentDescription}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="border border-[#e2e8f0] rounded-xl p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#475569] font-medium mb-1.5 block">{t.contact.identity} *</label>
                  <input
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="w-full border border-[#e2e8f0] rounded-lg px-3.5 py-2.5 text-sm text-[#0f172a] outline-none focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488]/20 transition-colors bg-white placeholder:text-[#cbd5e1]"
                  />
                </div>
                <div>
                  <label className="text-sm text-[#475569] font-medium mb-1.5 block">{t.contact.email} *</label>
                  <input
                    type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full border border-[#e2e8f0] rounded-lg px-3.5 py-2.5 text-sm text-[#0f172a] outline-none focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488]/20 transition-colors bg-white placeholder:text-[#cbd5e1]"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-[#475569] font-medium mb-1.5 block">{t.contact.message} *</label>
                <textarea
                  required rows={4} value={message} onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.direct === 'DIRECT COMMUNICATION CHANNEL' ? 'Your message...' : 'Votre message...'}
                  className="w-full border border-[#e2e8f0] rounded-lg px-3.5 py-2.5 text-sm text-[#0f172a] outline-none focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488]/20 transition-colors resize-none bg-white placeholder:text-[#cbd5e1]"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit" disabled={status === 'sending'}
                  className="text-sm bg-[#0f172a] text-white font-medium px-6 py-2.5 rounded-lg hover:bg-[#1e293b] transition-colors cursor-pointer flex items-center gap-2 disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{t.contact.send}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
