import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { KineticHeading } from './KineticHeading';
import pdroxLogo from '../assets/pdrox-logo.jpg';

const easeEditorial = [0.22, 1, 0.36, 1] as const;

const PROJECT_TYPES = [
  'Brand Identity & Logo Design',
  'Social Media Creatives',
  'Advertising Posters',
  'Product Packaging',
  'Marketing Campaigns',
  'UI/UX & Website Design',
  'Presentation Design',
  'Creative Direction',
];

const BUDGET_RANGES = [
  'Under $2,000',
  '$2,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Let’s discuss',
];

// Clearly editable contact details
export const STUDIO_CONTACT = {
  email: 'hello@pdrockscreative.studio', // Replace with your live studio email
  socials: [
    { label: 'Instagram', handle: '@pdrockscreative', href: 'https://instagram.com/' },
    { label: 'Behance', handle: 'behance.net/pdrockscreative', href: 'https://behance.net/' },
    { label: 'Dribbble', handle: 'dribbble.com/pdrockscreative', href: 'https://dribbble.com/' },
  ],
};

export const ContactSection: React.FC = () => {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_RANGES[2],
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const focusForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => nameInputRef.current?.focus(), 400);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please enter your name, email address, and project message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const inputClass =
    'w-full border-b border-white/[0.16] bg-transparent px-0 py-3.5 text-sm text-[#F5F2EA] placeholder:text-[#99958C]/60 transition-colors duration-300 focus:border-[#D4AF37] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full overflow-hidden bg-[#080808] py-24 sm:py-32"
    >
      <div className="gold-hairline w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#B88A36]/[0.09] blur-[160px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Editorial Closing Headline (echoing reference video) */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium text-[#D4AF37]">05</span>
                <span className="h-px w-8 bg-[#D4AF37]/60" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#99958C]">
                  Your Next Project
                </span>
              </div>

              <KineticHeading
                as="h2"
                className="font-display text-[clamp(3.3rem,8.4vw,7.4rem)] font-bold uppercase leading-[0.87] tracking-[-0.025em] text-[#F5F2EA]"
                lines={[
                  { text: 'SEND US' },
                  { text: 'THE BORING', gold: true },
                  { text: 'PART.' },
                ]}
              />

              <motion.p
                id="contact-heading"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: 0.14, ease: easeEditorial }}
                className="mt-7 max-w-md text-[15px] font-light leading-[1.72] text-[#99958C] sm:text-base"
              >
                Got a brand, an idea, or a project that deserves better design? Let&apos;s make something remarkable.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.22, ease: easeEditorial }}
                className="mt-8"
              >
                <button
                  type="button"
                  onClick={focusForm}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-all duration-300 hover:bg-[#E8D5A3]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.div>
            </div>

            {/* Editable Direct Contact Details + Subtle Emblem */}
            <div className="mt-14 grid items-end gap-8 border-t border-[#E8D5A3]/15 pt-8 sm:grid-cols-12">
              <div className="space-y-4 sm:col-span-8">
                <div>
                  <p className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.26em] text-[#99958C]">
                    Direct Email (Editable)
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E8D5A3] transition-colors hover:text-[#F5F2EA]"
                  >
                    <Mail className="h-4 w-4 text-[#D4AF37]" />
                    <span>{STUDIO_CONTACT.email}</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                  {STUDIO_CONTACT.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#99958C] transition-colors hover:text-[#E8D5A3]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="hidden justify-end sm:col-span-4 sm:flex">
                <img
                  src={pdroxLogo}
                  alt=""
                  aria-hidden="true"
                  className="logo-gold-blend h-20 w-20 object-contain opacity-75"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeEditorial }}
            className="lg:col-span-6"
          >
            <div className="border border-[#E8D5A3]/15 bg-[#111111]/90 p-7 sm:p-10">
              {submitted ? (
                <div className="py-12">
                  <CheckCircle2 className="mb-5 h-11 w-11 text-[#D4AF37]" />
                  <h3 className="font-display text-4xl font-bold uppercase text-[#F5F2EA]">
                    Inquiry Ready.
                  </h3>
                  <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-[#99958C]">
                    Thank you, <span className="text-[#F5F2EA]">{form.name}</span>. Your brief for{' '}
                    <span className="text-[#E8D5A3]">{form.projectType}</span> was validated locally in this preview. Connect a backend or form service (like Formspree or Resend) to deliver submissions to your inbox.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        projectType: PROJECT_TYPES[0],
                        budget: BUDGET_RANGES[2],
                        message: '',
                      });
                    }}
                    className="mt-8 rounded-full border border-[#E8D5A3]/35 px-6 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8D5A3] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080808]"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#E8D5A3]"
                      >
                        Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="c-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#E8D5A3]"
                      >
                        Email *
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@brand.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-type"
                        className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#E8D5A3]"
                      >
                        Project Type
                      </label>
                      <select
                        id="c-type"
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange}
                        className={`studio-select ${inputClass}`}
                      >
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="c-budget"
                        className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#E8D5A3]"
                      >
                        Budget Range
                      </label>
                      <select
                        id="c-budget"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className={`studio-select ${inputClass}`}
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-msg"
                      className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#E8D5A3]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your project, goals, and ideal timeline..."
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-[#F5E6BF]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#99958C]">
                      Demo mode — connect email backend live
                    </span>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F5F2EA] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-all duration-300 hover:bg-[#D4AF37]"
                    >
                      <span>Send Inquiry</span>
                      <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
