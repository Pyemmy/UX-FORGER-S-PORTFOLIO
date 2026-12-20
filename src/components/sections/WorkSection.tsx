import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useIsPresent,
  useSpring,
  type MotionValue,
} from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_SLUGS, PROJECTS, ProjectItem } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import { readableOn } from '../../utils/color';
import { EASE_OUT, SPRING_BOUNCY } from '../../utils/motion';
import { sounds } from '../../utils/audio';

const FEATURED = FEATURED_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
  (p): p is ProjectItem => Boolean(p),
);
const TILTS = [-2, 1.5, -1, 2, -1.5, 1];
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * One project on the stage: poster first, then its walkthrough plays once and
 * hands over to the next project (like stories). Progress is reported every frame.
 */
const StageMedia: React.FC<{
  project: ProjectItem;
  playing: boolean;
  attach: boolean;
  progress: MotionValue<number>;
  onEnded: () => void;
}> = ({ project, playing, attach, progress, onEnded }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const video = project.video!;
  const title = project.displayTitle || project.title;
  // While sliding out, stop reporting progress (the next project owns the bar)
  const present = useIsPresent();
  const live = playing && present;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (live) v.play().catch(() => {});
    else if (present) v.pause();
    if (!live) return;
    let raf = 0;
    const tick = () => {
      if (v.duration) progress.set(v.currentTime / v.duration);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, present, attach, progress]);

  return (
    <motion.div
      className="absolute inset-0"
      style={{ backgroundColor: video.tint }}
      initial={{ clipPath: 'inset(0 0 0 100%)' }}
      animate={{ clipPath: 'inset(0 0 0 0%)' }}
      exit={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE_OUT }}
    >
      <img
        src={video.poster}
        alt={`${title}: prototype walkthrough`}
        width={1080}
        height={810}
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {attach && (
        <video
          ref={ref}
          src={video.src}
          muted
          playsInline
          autoPlay={playing}
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onEnded={onEnded}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </motion.div>
  );
};

/** Story-style progress: done segments full, the current one filling. */
const Segment: React.FC<{ state: 'done' | 'now' | 'next'; progress: MotionValue<number> }> = ({ state, progress }) => (
  <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-ink/15">
    <motion.span
      className="block h-full origin-left rounded-full bg-ink"
      style={{ scaleX: state === 'now' ? progress : state === 'done' ? 1 : 0 }}
    />
  </span>
);

interface WorkSectionProps {
  onOpenProject: (project: ProjectItem) => void;
  onViewAll: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ onOpenProject, onViewAll }) => {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const near = useInView(stageRef, { once: true, margin: '300px 0px' });
  const visible = useInView(stageRef, { amount: 0.35 });
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const project = FEATURED[active];
  const title = project.displayTitle || project.title;
  const accent = project.folderBg;

  // Custom "open" cursor on the stage (mouse only)
  const [hover, setHover] = useState(false);
  const cx = useSpring(useMotionValue(0), { stiffness: 500, damping: 40 });
  const cy = useSpring(useMotionValue(0), { stiffness: 500, damping: 40 });

  const go = useCallback(
    (i: number, viaUser = false) => {
      const next = (i + FEATURED.length) % FEATURED.length;
      progress.set(0);
      setActive(next);
      if (viaUser) sounds.playClick();
    },
    [progress],
  );

  // Keep the current track in view in the swipeable row (phones), without moving the page
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.querySelectorAll<HTMLElement>('[role=tab]')[active];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const target = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, target), behavior: reduce ? 'auto' : 'smooth' });
  }, [active, reduce]);

  // Swipe the stage on touch screens
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);

  const onTabKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(e.key in keys) && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const i = e.key === 'Home' ? 0 : e.key === 'End' ? FEATURED.length - 1 : active + keys[e.key];
    go(i, true);
    const tabs = tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]');
    tabs?.[(i + FEATURED.length) % FEATURED.length]?.focus();
  };

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeader
        id="work-title"
        title={
          <>
            Fresh from the{' '}
            <span className="inline-block -rotate-2 rounded-2xl bg-coral px-3 pb-1 text-white shadow-brutal-sm">forge</span>
          </>
        }
        subtitle="Six favourites, playing for real. Tap the screen for the full story."
      />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
        {/* Stage */}
        <div>
          <div
            ref={stageRef}
            id="work-stage"
            role="tabpanel"
            aria-label={`${title}, project ${active + 1} of ${FEATURED.length}`}
            className="relative"
          >
            <motion.div
              animate={{ rotate: reduce ? 0 : TILTS[active] * 0.35 }}
              transition={SPRING_BOUNCY}
              className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-[3px] border-ink shadow-[8px_8px_0_#141618] sm:rounded-[2.25rem]"
              style={{ backgroundColor: project.video?.tint ?? accent }}
            >
              <button
                type="button"
                onClick={() => {
                  if (swipe.current?.moved) return;
                  onOpenProject(project);
                }}
                onPointerDown={(e) => {
                  swipe.current = { x: e.clientX, moved: false };
                }}
                onPointerUp={(e) => {
                  const s = swipe.current;
                  if (!s || e.pointerType === 'mouse') return;
                  const dx = e.clientX - s.x;
                  if (Math.abs(dx) > 40) {
                    s.moved = true;
                    go(active + (dx < 0 ? 1 : -1), true);
                  }
                }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  cx.set(e.clientX - r.left);
                  cy.set(e.clientY - r.top);
                }}
                aria-label={`Open the ${title} case study`}
                className="group absolute inset-0 block h-full w-full touch-pan-y pointer-fine:cursor-none"
              >
                <AnimatePresence initial={false}>
                  {project.video && (
                    <StageMedia
                      key={project.id}
                      project={project}
                      attach={near && !reduce}
                      playing={visible && !reduce}
                      progress={progress}
                      onEnded={() => go(active + 1)}
                    />
                  )}
                </AnimatePresence>

                {/* Progress, like stories */}
                {!reduce && (
                  <span aria-hidden="true" className="absolute inset-x-4 top-3.5 z-10 flex gap-1.5 sm:inset-x-6 sm:top-5">
                    {FEATURED.map((p, i) => (
                      <Segment key={p.id} state={i < active ? 'done' : i === active ? 'now' : 'next'} progress={progress} />
                    ))}
                  </span>
                )}

                {/* Custom cursor */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-20 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[2.5px] border-ink bg-sun text-center font-display text-sm font-extrabold leading-tight text-ink shadow-brutal-sm pointer-fine:grid"
                  style={{ x: cx, y: cy }}
                  animate={{ scale: hover ? 1 : 0, rotate: hover ? -8 : -40 }}
                  transition={SPRING_BOUNCY}
                >
                  <span>
                    Open
                    <br />
                    case study
                  </span>
                </motion.span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Now showing + track list */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <div className="min-h-[9.5rem] sm:min-h-[10rem]">
            <p className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-3">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ backgroundColor: accent }} />
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
              </span>
              Now showing · {pad(active + 1)}/{pad(FEATURED.length)}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
              >
                <h3 className="font-display text-4xl font-black leading-none tracking-tight text-ink sm:text-5xl">{title}</h3>
                <p className="mt-2 font-mono text-xs font-semibold text-ink-3">{project.displayCategory || project.kind}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-2 sm:text-[15px]">
                  {project.editorialSummary || project.shortDescription}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="btn-brutal inline-flex items-center gap-2 rounded-xl bg-sun px-5 py-3 font-display text-sm font-extrabold text-ink"
            >
              Open case study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl px-3 py-3 font-mono text-xs font-bold text-ink underline-offset-4 hover:underline"
              >
                Live site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>

          {/* Track list: chunky blocks, like the hero */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Featured projects"
            onKeyDown={onTabKey}
            className="no-scrollbar relative order-first -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-3 pt-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:order-none lg:grid lg:grid-cols-2"
          >
            {FEATURED.map((p, i) => {
              const on = i === active;
              const name = p.displayTitle || p.title;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="work-stage"
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i, true)}
                  animate={{ rotate: on ? TILTS[i] : 0, y: on ? -3 : 0 }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={SPRING_BOUNCY}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border-[2.5px] border-ink px-3.5 py-2.5 text-left font-display text-sm font-bold transition-[background-color,color,box-shadow] duration-200 ${
                    on ? 'shadow-brutal-sm' : 'bg-paper-2 text-ink'
                  }`}
                  style={on ? { backgroundColor: p.folderBg, color: readableOn(p.folderBg) } : undefined}
                >
                  <span className={`font-mono text-[11px] ${on ? '' : 'opacity-70'}`}>{pad(i + 1)}</span>
                  <span className="truncate">{name}</span>
                </motion.button>
              );
            })}
          </div>

          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onViewAll();
            }}
            className="group inline-flex w-fit items-center gap-2 font-display text-[15px] font-extrabold text-ink underline decoration-coral decoration-[3px] underline-offset-[6px]"
          >
            See all {PROJECTS.length} projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
