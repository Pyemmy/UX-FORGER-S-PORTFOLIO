import React, { useMemo, useRef, useState } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { PROJECTS, ProjectItem } from '../../data/portfolioData';
import { EditorialProjectCard } from '../EditorialProjectCard';
import { SectionHeader } from '../ui/SectionHeader';
import { sounds } from '../../utils/audio';
import { EASE_OUT, SPRING_SNAPPY } from '../../utils/motion';

type Filter = 'ALL' | 'Shipped AI Build' | 'Product Case Study';

const FILTERS: { id: Filter; label: string; activeClass: string }[] = [
  { id: 'ALL', label: 'All projects', activeClass: 'bg-ink text-white' },
  { id: 'Shipped AI Build', label: '⚡ Shipped AI builds', activeClass: 'bg-rust text-white' },
  { id: 'Product Case Study', label: '📐 Product case studies', activeClass: 'bg-mint-ink text-white' },
];

/** One sticky layer of the stack. Earlier cards shrink back as later ones cover them. */
const StackItem: React.FC<{
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
}> = ({ index, total, progress, children }) => {
  const targetScale = Math.max(0.86, 1 - (total - 1 - index) * 0.03);
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const isLast = index === total - 1;
  return (
    <div
      className={`sticky ${isLast ? '' : 'pb-[14vh] sm:pb-[18vh]'}`}
      style={{ top: `calc(var(--stack-top) + ${Math.min(index, 8) * 10}px)` }}
    >
      <motion.div style={{ scale, transformOrigin: 'top center' }}>{children}</motion.div>
    </div>
  );
};

interface WorkSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onOpenProject }) => {
  const [filter, setFilter] = useState<Filter>('ALL');

  const counts = useMemo(
    () => ({
      ALL: PROJECTS.length,
      'Shipped AI Build': PROJECTS.filter((p) => p.category === 'Shipped AI Build').length,
      'Product Case Study': PROJECTS.filter((p) => p.category === 'Product Case Study').length,
    }),
    [],
  );

  const projects = filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] });

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-4 py-16 [--stack-top:76px] sm:px-6 sm:py-24 sm:[--stack-top:96px]">
      <SectionHeader
        id="work-title"
        accent="#F4BE24"
        kicker={`${PROJECTS.length} builds & case studies`}
        title={
          <>
            Selected work <span className="font-normal text-rust">↗</span>
          </>
        }
        subtitle="Award-winning hackathon builds, shipped AI products and end-to-end product design. Open any project for the full story."
      />

      <div role="group" aria-label="Filter projects" className="-mt-4 mb-12 flex flex-wrap items-center justify-center gap-2 sm:mb-16">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                if (active) return;
                sounds.playClick();
                setFilter(f.id);
              }}
              className={`relative rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                active ? 'border-transparent text-white' : 'border-line bg-white text-ink-3 hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={SPRING_SNAPPY}
                  className={`absolute inset-0 rounded-full ${f.activeClass}`}
                />
              )}
              <span className="relative">
                {f.label} <span className="font-mono text-[11px]">({counts[f.id]})</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Stacked cards: each one pins under the header and the next slides over it.
          The section only ends after the last card, so every project gets seen. */}
      <motion.div
        key={filter}
        ref={listRef}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="relative"
      >
        {projects.map((project, idx) => (
          <StackItem key={project.id} index={idx} total={projects.length} progress={scrollYProgress}>
            <EditorialProjectCard project={project} index={idx} onOpenCaseStudy={onOpenProject} />
          </StackItem>
        ))}
      </motion.div>
    </section>
  );
};
