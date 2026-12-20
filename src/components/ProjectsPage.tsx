import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { useScrollLock } from '../hooks/useScrollLock';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { ProjectTile } from './ProjectTile';
import { EASE_OUT, SPRING_SNAPPY } from '../utils/motion';
import { sounds } from '../utils/audio';

type CategoryId = 'all' | 'mobile' | 'website' | 'webapp' | 'hackathon';

const CATEGORIES: { id: CategoryId; label: string; match: (p: ProjectItem) => boolean }[] = [
  { id: 'all', label: 'All projects', match: () => true },
  { id: 'mobile', label: 'Mobile apps', match: (p) => p.kind === 'Mobile app' },
  { id: 'website', label: 'Websites', match: (p) => p.kind === 'Website' },
  { id: 'webapp', label: 'Web apps', match: (p) => p.kind === 'Web app' },
  { id: 'hackathon', label: 'Hackathons', match: (p) => Boolean(p.hackathon) },
];

interface ProjectsPageProps {
  isOpen: boolean;
  /** True while a case study sits on top: this page stays mounted but inert. */
  covered: boolean;
  onClose: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

const Page: React.FC<Omit<ProjectsPageProps, 'isOpen'>> = ({ covered, onClose, onOpenProject }) => {
  const [category, setCategory] = useState<CategoryId>('all');
  const scrollRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  useScrollLock(true);
  useFocusTrap(scrollRef, true, { initialFocus: backRef, onEscape: onClose });

  const active = CATEGORIES.find((c) => c.id === category)!;
  const projects = PROJECTS.filter(active.match);

  const choose = (id: CategoryId) => {
    if (id === category) return;
    sounds.playClick();
    setCategory(id);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabs = (layoutId: string, vertical: boolean) =>
    CATEGORIES.map((c) => {
      const on = c.id === category;
      const count = PROJECTS.filter(c.match).length;
      return (
        <button
          key={c.id}
          type="button"
          aria-pressed={on}
          onClick={() => choose(c.id)}
          className={
            vertical
              ? `relative flex w-full items-center justify-between py-2 pl-4 pr-2 text-left text-[15px] transition-colors ${
                  on ? 'font-bold text-ink' : 'text-ink-3 hover:text-ink'
                }`
              : `relative shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  on ? 'text-white' : 'bg-white text-ink-3 ring-1 ring-line'
                }`
          }
        >
          {on && (
            <motion.span
              layoutId={layoutId}
              transition={SPRING_SNAPPY}
              className={vertical ? 'absolute inset-y-1 left-0 w-[3px] rounded-full bg-rust' : 'absolute inset-0 rounded-full bg-ink'}
            />
          )}
          <span className="relative">{c.label}</span>
          <span className={`relative font-mono text-xs ${vertical ? 'text-ink-3' : on ? 'text-white/70' : ''}`}>
            {vertical ? count : ` ${count}`}
          </span>
        </button>
      );
    });

  return (
    <motion.div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-projects-title"
      inert={covered || undefined}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-paper text-ink"
    >
      <header className="sticky top-0 z-[2] border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            ref={backRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line transition-transform hover:-translate-x-0.5"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </button>
          <span className="font-display text-sm font-extrabold tracking-tight">The UX Forger</span>
        </div>

        {/* Mobile: categories as a swipeable row */}
        <div role="group" aria-label="Filter projects" className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3 lg:hidden">
          {tabs('projects-chip', false)}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:grid lg:grid-cols-[200px_1fr] lg:gap-10 lg:pt-12">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <h2 id="all-projects-title" className="mb-5 font-display text-3xl font-extrabold tracking-tight">
              Projects
            </h2>
            <div role="group" aria-label="Filter projects" className="flex flex-col border-l border-line">
              {tabs('projects-bar', true)}
            </div>
          </div>
        </aside>

        <div>
          <p className="mb-5 font-display text-2xl font-extrabold tracking-tight lg:hidden" aria-hidden="true">
            {active.label}
          </p>
          <motion.div layout className="grid grid-cols-1 gap-x-3 gap-y-7 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-9">
            <AnimatePresence mode="popLayout" initial={false}>
              {projects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
                  transition={{ layout: { duration: 0.35, ease: EASE_OUT } }}
                >
                  <ProjectTile project={project} index={idx} onOpen={onOpenProject} reveal="mount" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

/** The all-projects page: categories on the left (chips on mobile), every project on the right. */
export const ProjectsPage: React.FC<ProjectsPageProps> = ({ isOpen, ...rest }) => (
  <AnimatePresence>{isOpen && <Page key="projects" {...rest} />}</AnimatePresence>
);
