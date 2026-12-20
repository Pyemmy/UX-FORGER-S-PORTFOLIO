import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { EASE_OUT } from '../utils/motion';
import { ProjectVideo } from './ProjectVideo';

interface ProjectTileProps {
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
  /** Animate in when scrolled into view (home) or straight away (projects page). */
  reveal?: 'scroll' | 'mount';
}

/**
 * One project: a flat tinted tile with the prototype playing inside, and a single
 * caption line underneath. Everything else lives in the case study.
 */
export const ProjectTile: React.FC<ProjectTileProps> = ({ project, index, onOpen, reveal = 'scroll' }) => {
  const title = project.displayTitle || project.title;
  const category = project.displayCategory || project.kind;
  const enter = { opacity: 1, y: 0, scale: 1 };

  return (
    <motion.article
      aria-labelledby={`project-${project.id}-title`}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      {...(reveal === 'scroll'
        ? { whileInView: enter, viewport: { once: true, margin: '0px 0px -8% 0px' } }
        : { animate: enter })}
      transition={{
        duration: 0.45,
        ease: EASE_OUT,
        delay: reveal === 'scroll' ? (index % 2) * 0.07 : Math.min(index, 8) * 0.04,
      }}
      className="group/tile"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open the ${title} case study`}
        className="relative block w-full overflow-hidden rounded-[10px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985]"
      >
        {project.video ? (
          <ProjectVideo
            video={project.video}
            title={title}
            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:scale-[1.03]"
          />
        ) : (
          <div className="aspect-[4/3] w-full" style={{ backgroundColor: project.folderBg }} />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 grid h-10 w-10 scale-50 -rotate-45 place-items-center rounded-full bg-ink text-white opacity-0 shadow-lg transition-[opacity,scale,rotate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:scale-100 group-hover/tile:rotate-0 group-hover/tile:opacity-100 group-focus-within/tile:scale-100 group-focus-within/tile:rotate-0 group-focus-within/tile:opacity-100"
        >
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </button>

      <h3 id={`project-${project.id}-title`} className="mt-2.5 truncate px-0.5 text-sm text-ink sm:text-[15px]">
        <span className="font-display font-bold">{title}</span>
        <span className="text-ink-3"> · {category}</span>
      </h3>
    </motion.article>
  );
};
