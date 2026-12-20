import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_SLUGS, PROJECTS, ProjectItem } from '../../data/portfolioData';
import { ProjectTile } from '../ProjectTile';
import { SectionHeader } from '../ui/SectionHeader';
import { EASE_OUT } from '../../utils/motion';

const FEATURED = FEATURED_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
  (p): p is ProjectItem => Boolean(p),
);

interface WorkSectionProps {
  onOpenProject: (project: ProjectItem) => void;
  onViewAll: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onOpenProject, onViewAll }) => (
  <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
    <SectionHeader
      id="work-title"
      title={
        <>
          Selected work <span className="font-normal text-rust">↗</span>
        </>
      }
      subtitle="Real prototypes, playing. Tap one for the full story."
    />

    <div className="grid grid-cols-1 gap-x-3 gap-y-7 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-9">
      {FEATURED.map((project, idx) => (
        <ProjectTile key={project.id} project={project} index={idx} onOpen={onOpenProject} />
      ))}
    </div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: EASE_OUT }}
      className="mt-12 flex justify-center sm:mt-14"
    >
      <a
        href="#projects"
        onClick={(e) => {
          e.preventDefault();
          onViewAll();
        }}
        className="group inline-flex items-center gap-2 rounded-full bg-ink py-3.5 pl-6 pr-5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(20,20,20,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.97] sm:text-[15px]"
      >
        View all projects
        <span className="font-mono text-xs text-white/60">({PROJECTS.length})</span>
        <ArrowRight className="h-4 w-4 text-sun transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </a>
    </motion.div>
  </section>
);
