import React from 'react';
import { PROFILE_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-10 border-t border-[#e2e8f0] mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center px-5 md:px-8 max-w-[1100px] mx-auto gap-6">
        <span className="font-headline text-sm font-semibold text-[#0f172a]">
          Junias Kouti
        </span>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#64748b]">
          <a href={PROFILE_DATA.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#0f172a] transition-colors">GitHub</a>
          <a href={PROFILE_DATA.tryhackme} target="_blank" rel="noopener noreferrer" className="hover:text-[#0f172a] transition-colors">TryHackMe</a>
          <a href={PROFILE_DATA.rootme} target="_blank" rel="noopener noreferrer" className="hover:text-[#0f172a] transition-colors">Root-Me</a>
          <a href={PROFILE_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#0f172a] transition-colors">LinkedIn</a>
        </div>

        <span className="text-xs text-[#94a3b8]">
          &copy; {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
};
