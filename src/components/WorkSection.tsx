import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { KineticHeading } from './KineticHeading';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export const WorkSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative w-full overflow-hidden bg-[#151515] py-24 sm:py-32"
    >
      {/* Dramatic gold-tinted transition edge inspired by reference video's color-block shift */}
      <div className="gold-hairline w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[620px] rounded-full bg-[#B88A36]/[0.09] blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        {/* Chapter Lead — "WORK THAT SPEAKS FOR ITSELF." */}
        <div className="grid items-end gap-8 border-b border-[#E8D5A3]/[0.14] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[11px] font-medium text-[#D4AF37]">01</span>
              <span className="h-px w-8 bg-[#D4AF37]/60" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#E8D5A3]/90">
                Selected Works · Concept Portfolio
              </span>
            </div>

            <KineticHeading
              as="h2"
              className="font-display text-[clamp(3.2rem,8.4vw,7.4rem)] font-bold uppercase leading-[0.87] tracking-[-0.025em] text-[#F5F2EA]"
              lines={[
                { text: 'WORK THAT', gold: true },
                { text: 'SPEAKS FOR ITSELF.' },
              ]}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeEditorial }}
            className="space-y-4 lg:col-span-4 lg:justify-self-end"
          >
            <p
              id="work-heading"
              className="max-w-sm text-[15px] font-light leading-[1.7] text-[#F5F2EA]/85"
            >
              Every project begins with an idea. We turn that idea into visual experiences that communicate, connect, and inspire.
            </p>
            <p className="max-w-sm border-l border-[#D4AF37]/50 pl-3.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[#99958C]">
              All six projects below are fictional concept studies showcasing studio direction and craft.
            </p>
          </motion.div>
        </div>

        {/* Minimal Editorial Filter Strip */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter concept projects by category"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-300 ${
                  isActive
                    ? 'text-[#080808]'
                    : 'border border-[#E8D5A3]/20 bg-transparent text-[#99958C] hover:border-[#D4AF37]/60 hover:text-[#E8D5A3]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-[#D4AF37]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Non-Uniform Asymmetric Editorial Gallery */}
        <motion.div layout className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const spanClass = activeFilter === 'All' ? project.spanClass : 'lg:col-span-6';
              const aspectClass =
                activeFilter === 'All' ? project.aspectClass : 'aspect-[16/10]';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', y: 24 }}
                  whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.85,
                    delay: idx * 0.04,
                    ease: easeEditorial,
                  }}
                  className={`${spanClass} group`}
                >
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View ${project.title} concept project`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5A3] focus-visible:ring-offset-4 focus-visible:ring-offset-[#151515]"
                  >
                    {/* Large Editorial Artwork Plate */}
                    <div
                      className={`relative w-full overflow-hidden border border-[#E8D5A3]/[0.12] bg-[#0B0B0B] transition-colors duration-500 group-hover:border-[#D4AF37]/55 ${aspectClass}`}
                    >
                      <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.05]">
                        <ProjectArtwork
                          projectId={project.id}
                          alt={`${project.title} — ${project.subtitle} concept visual`}
                        />
                      </div>

                      {/* Subtle top editorial labels */}
                      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
                        <span className="border border-white/[0.15] bg-[#080808]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.24em] text-[#E8D5A3] backdrop-blur-md">
                          {project.category}
                        </span>
                        <span className="border border-[#D4AF37]/30 bg-[#080808]/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F2EA] backdrop-blur-md">
                          Concept
                        </span>
                      </div>

                      {/* Corner vignette */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808]/70 to-transparent opacity-65 transition-opacity duration-500 group-hover:opacity-85" />
                    </div>

                    {/* Metadata Row */}
                    <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5 transition-colors duration-300 group-hover:border-[#D4AF37]/40">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-sm font-medium text-[#B88A36] transition-colors duration-300 group-hover:text-[#F5E6BF]">
                            {project.number}
                          </span>
                          <h3 className="font-display text-3xl font-bold uppercase leading-none tracking-[0.01em] text-[#F5F2EA] transition-transform duration-500 ease-editorial group-hover:translate-x-1.5 group-hover:text-[#E8D5A3] sm:text-4xl">
                            {project.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 font-serif text-lg italic text-[#E8D5A3]/85">
                          {project.subtitle}
                        </p>
                        <p className="mt-2 max-w-lg text-sm font-light leading-relaxed text-[#99958C]">
                          {project.shortDescription}
                        </p>
                      </div>

                      <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 border border-[#E8D5A3]/25 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#E8D5A3] transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#080808]">
                        <span className="hidden sm:inline">View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelect={(next) => setSelectedProject(next)}
        allProjects={PROJECTS}
      />
    </section>
  );
};
