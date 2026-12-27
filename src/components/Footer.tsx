import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { STUDIO_CONTACT } from './ContactSection';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080808]">
      <div className="gold-hairline w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-4 max-w-xs font-serif text-lg italic text-[#E8D5A3]/90">
              &ldquo;We Make Ideas Impossible to Ignore.&rdquo;
            </p>
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="mt-5 inline-block font-mono text-xs text-[#99958C] transition-colors hover:text-[#E8D5A3]"
            >
              {STUDIO_CONTACT.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-light text-[#F5F2EA]/80 transition-colors hover:text-[#E8D5A3]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
              Socials
            </p>
            <ul className="space-y-2.5">
              {STUDIO_CONTACT.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-light text-[#F5F2EA]/80 transition-colors hover:text-[#E8D5A3]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#99958C]">
            &copy; {year} PD ROCKS Creative. All rights reserved. Fictional concept work shown.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[#E8D5A3]/30 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.24em] text-[#E8D5A3] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080808]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
