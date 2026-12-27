import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
  allProjects: ProjectItem[];
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelect,
  allProjects,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      }
    } else if (dialog.open) {
      dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  const idx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    idx >= 0 ? allProjects[(idx - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject = idx >= 0 ? allProjects[(idx + 1) % allProjects.length] : null;

  const handleBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  const handleStartSimilar = () => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdrop}
      aria-labelledby="project-modal-title"
      className="project-dialog m-auto max-h-[92vh] w-[min(96vw,1120px)] overflow-y-auto border border-[#E8D5A3]/20 bg-[#0B0B0B] p-0 text-[#F5F2EA] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)]"
    >
      {project && (
        <div>
          {/* Sticky Editorial Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E8D5A3]/15 bg-[#0B0B0B]/92 px-6 py-4 backdrop-blur-xl sm:px-9">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-[#D4AF37]">{project.number}</span>
              <span className="h-3 w-px bg-[#E8D5A3]/25" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#99958C]">
                {project.category} · {project.year}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project detail"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5A3]/25 bg-[#151515] text-[#F5F2EA] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Hero Artwork */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080808]">
            <ProjectArtwork projectId={project.id} alt={`${project.title} — ${project.subtitle}`} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0B0B] to-transparent" />
          </div>

          {/* Editorial Presentation Body */}
          <div className="px-6 pb-10 pt-6 sm:px-10">
            {/* Title Block */}
            <div className="flex flex-col gap-5 border-b border-[#E8D5A3]/15 pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 border border-[#D4AF37]/35 bg-[#D4AF37]/[0.08] px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8D5A3]">
                    {project.conceptLabel}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5F2EA] sm:text-7xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 font-serif text-xl italic text-[#E8D5A3] sm:text-2xl">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={handleStartSimilar}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] transition-colors hover:bg-[#E8D5A3]"
              >
                <span>Commission Similar Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Structured Brand Presentation Grid */}
            <div className="grid gap-10 py-10 md:grid-cols-12">
              <div className="space-y-8 md:col-span-7">
                <div>
                  <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    01 / Project Overview
                  </h3>
                  <p className="text-[15px] font-light leading-[1.78] text-[#F5F2EA]/90 sm:text-base">
                    {project.overview}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    02 / Logo Design Direction
                  </h3>
                  <p className="text-[15px] font-light leading-[1.78] text-[#99958C]">
                    {project.logoConcept}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    03 / Advertising Visuals
                  </h3>
                  <p className="text-[15px] font-light leading-[1.78] text-[#99958C]">
                    {project.advertisingNote}
                  </p>
                </div>

                {/* Packaging & Mockups Strip */}
                <div className="border-t border-white/[0.08] pt-6">
                  <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    04 / Mockup Applications
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {project.mockups.map((item) => (
                      <div
                        key={item}
                        className="border border-[#E8D5A3]/15 bg-[#121212] p-3.5 text-xs leading-snug text-[#F5F2EA]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Spec Sheet: Brand Colors, Typography & Deliverables */}
              <div className="space-y-8 md:col-span-5">
                {/* Brand Colors */}
                <div className="border border-[#E8D5A3]/15 bg-[#111111] p-6">
                  <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    Brand Colors
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {project.palette.map((swatch) => (
                      <div key={swatch.hex} className="flex items-center gap-3">
                        <span
                          className="h-10 w-10 shrink-0 rounded-full border border-white/[0.18]"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div>
                          <p className="text-xs font-medium text-[#F5F2EA]">{swatch.name}</p>
                          <p className="font-mono text-[10px] text-[#99958C]">{swatch.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography Specimen */}
                <div className="border border-[#E8D5A3]/15 bg-[#111111] p-6">
                  <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    Typography
                  </h3>
                  <p className="font-serif text-3xl text-[#F5F2EA]">{project.typography.display}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8D5A3]">
                    Display + {project.typography.body}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#99958C]">
                    {project.typography.note}
                  </p>
                </div>

                {/* Final Deliverables */}
                <div>
                  <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]">
                    Final Presentation Deliverables
                  </h3>
                  <ul className="space-y-2">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-b border-white/[0.06] pb-2 text-sm text-[#F5F2EA]/85"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Prev / Next Editorial Navigation */}
            <div className="flex items-center justify-between border-t border-[#E8D5A3]/15 pt-6">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelect(prevProject)}
                  className="group inline-flex items-center gap-2.5 text-sm text-[#99958C] transition-colors hover:text-[#E8D5A3]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em]">
                    <span className="mr-2 text-[#D4AF37]">{prevProject.number}</span>
                    {prevProject.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelect(nextProject)}
                  className="group inline-flex items-center gap-2.5 text-sm text-[#99958C] transition-colors hover:text-[#E8D5A3]"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.2em]">
                    <span className="mr-2 text-[#D4AF37]">{nextProject.number}</span>
                    {nextProject.title}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
