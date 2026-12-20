import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { readableOn } from '../utils/color';
import { EASE_OUT } from '../utils/motion';
import { ProjectVideo } from './ProjectVideo';

interface ProjectTileProps {
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
}

/** One project in the work grid: name row, a playing prototype, and a one-line summary. */
export const ProjectTile: React.FC<ProjectTileProps> = ({ project, index, onOpen }) => {
  const title = project.displayTitle || project.title;
  const category = project.displayCategory || project.subtitle;
  const badge = project.awardOrBadge;

  return (
    <motion.article
      aria-labelledby={`project-${project.id}-title`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: (index % 2) * 0.08 }}
      className="group/tile flex flex-col"
    >
      {/* Name row */}
      <div className="mb-3 flex items-center gap-2.5 sm:mb-4">
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] font-display text-[11px] font-extrabold tracking-tight shadow-2xs"
          style={{ backgroundColor: project.folderBg, color: readableOn(project.folderBg) }}
        >
          {project.monogram}
        </span>
        <h3 id={`project-${project.id}-title`} className="min-w-0 text-[15px] leading-snug text-ink sm:truncate sm:text-base">
          <span className="font-display font-bold">{title}</span>
          <span className="text-ink-3"> — {category}</span>
        </h3>
      </div>

      {/* Prototype */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open the ${title} case study`}
        className="relative block w-full overflow-hidden rounded-[22px] ring-1 ring-black/[0.06] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_26px_50px_-24px_rgba(40,30,20,0.4)] focus-visible:-translate-y-1 sm:rounded-[28px]"
      >
        {project.video ? (
          <ProjectVideo video={project.video} title={title} />
        ) : (
          <div className="aspect-[4/3] w-full" style={{ backgroundColor: project.folderBg }} />
        )}

        {badge && (
          <span className="pointer-events-none absolute left-3 top-3 max-w-[85%] truncate rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink shadow-2xs backdrop-blur-sm sm:left-4 sm:top-4 sm:text-[11px]">
            {badge}
          </span>
        )}

        <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11px] font-bold sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs text-white shadow-lg transition-[opacity,transform] duration-300 sm:bottom-4 sm:right-4 sm:translate-y-2 sm:opacity-0 sm:group-hover/tile:translate-y-0 sm:group-hover/tile:opacity-100 sm:group-focus-within/tile:translate-y-0 sm:group-focus-within/tile:opacity-100">
          View case study
          <ArrowUpRight className="h-3.5 w-3.5 text-sun" aria-hidden="true" />
        </span>
      </button>

      {/* Summary */}
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-2 sm:mt-4 sm:text-[15px]">
        {project.editorialSummary || project.shortDescription}
      </p>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-1 font-mono text-xs font-semibold text-cobalt-ink underline-offset-4 hover:underline"
        >
          Visit live site
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </motion.article>
  );
};
