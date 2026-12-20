import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight, Award, Check, ExternalLink, Share2, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { sizeOf } from '../data/imageSizes';
import { useScrollLock } from '../hooks/useScrollLock';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useToast } from './ui/Toast';
import { SmartImage } from './ui/SmartImage';
import { ProjectVideo } from './ProjectVideo';
import { EASE_OUT, REVEAL_VIEWPORT } from '../utils/motion';

interface FullScreenCaseStudyProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigateProject: (project: ProjectItem) => void;
  onInquire: () => void;
}

/** Scroll-revealed block inside the overlay. */
const Block: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className, id }) => (
  <motion.section
    id={id}
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={REVEAL_VIEWPORT}
    transition={{ duration: 0.6, ease: EASE_OUT }}
  >
    {children}
  </motion.section>
);

/** Numbered chapter heading used for every section of the story. */
const Chapter: React.FC<{ n: string; title: string; kicker?: string }> = ({ n, title, kicker }) => (
  <div className="mb-6 flex items-baseline gap-4 border-b border-line pb-4">
    <span className="font-serif text-2xl font-black text-rust sm:text-3xl">{n}</span>
    <div>
      {kicker && <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">{kicker}</p>}
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h2>
    </div>
  </div>
);

const Overlay: React.FC<Omit<FullScreenCaseStudyProps, 'project'> & { project: ProjectItem }> = ({
  project,
  onClose,
  onNavigateProject,
  onInquire,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { copy } = useToast();

  useScrollLock(true);
  useFocusTrap(scrollRef, true, { initialFocus: closeRef, onEscape: onClose });

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const progress = useSpring(scrollYProgress, { stiffness: 240, damping: 34, restDelta: 0.001 });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const title = project.displayTitle || project.title;
  const heroSize = sizeOf(project.mockupImage);
  const screens = project.gallery ?? [];
  // Phone screens sit in a grid of phones; desktop pages stay full width
  const isPhone = (src: string) => (sizeOf(src)?.w ?? 9999) <= 500;
  const phoneScreens = screens.filter((s) => isPhone(s.src));
  const wideScreens = screens.filter((s) => !isPhone(s.src));
  const award = project.awardOrBadge?.replace(/^[^\w₦]+/u, '');

  const firstPara = (text: string) => text.split(/(?<=\.)\s+/).slice(0, 2).join(' ');
  let chapter = 0;
  const nextN = () => String(++chapter).padStart(2, '0');

  return (
    <motion.div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30, transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      className="fixed inset-0 z-[80] flex flex-col overflow-y-auto overscroll-contain bg-paper text-ink"
    >
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[85] h-1 origin-left bg-gradient-to-r from-sun via-coral to-cobalt"
        style={{ scaleX: progress }}
      />

      <header className="sticky top-0 z-[82] flex items-center justify-between gap-3 border-b border-line bg-paper/90 px-3 py-2.5 backdrop-blur-md sm:px-8 sm:py-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-xs font-semibold text-ink-3 transition-colors hover:bg-black/5 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>
            Back<span className="hidden sm:inline"> to portfolio</span>
          </span>
        </button>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => copy(`${window.location.origin}/#work/${project.slug}`, 'Link to this case study copied')}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-mono text-xs text-ink-3 transition-colors hover:text-ink"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Share</span>
            <span className="sr-only sm:hidden">Copy link to this case study</span>
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-cobalt"
            >
              Live<span className="hidden sm:inline"> site</span>
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-full p-1.5 text-ink-3 transition-colors hover:bg-black/5 hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={project.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 pt-8 sm:px-8 sm:pt-14"
        >
          {/* ---------- Hero ---------- */}
          <section className="mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              {project.category} · {project.year}
            </p>
            <h1 id="case-study-title" className="mt-3 font-serif text-5xl font-black leading-[1.02] tracking-tight text-[#1E1915] sm:text-7xl">
              {title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-xl">
              {project.editorialSummary || project.subtitle}
            </p>
            {award && (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-sun/60 bg-sun/20 px-3.5 py-1.5 font-mono text-xs font-bold text-ink">
                <Award className="h-3.5 w-3.5 text-rust" aria-hidden="true" />
                {award}
              </p>
            )}
          </section>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 }}
            className="mx-auto mt-10 max-w-4xl"
          >
            {project.video ? (
              <ProjectVideo
                video={project.video}
                title={title}
                eager
                className="rounded-2xl shadow-[0_24px_50px_-20px_rgba(40,30,20,0.35)] sm:rounded-[28px]"
              />
            ) : project.mockupImage ? (
              <SmartImage
                src={project.mockupImage}
                alt={`${title} interface`}
                loading="eager"
                width={heroSize?.w}
                height={heroSize?.h}
                className="h-auto w-full rounded-2xl shadow-[0_24px_50px_-20px_rgba(40,30,20,0.35)]"
              />
            ) : null}
          </motion.div>

          {/* Meta strip */}
          <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm sm:grid-cols-4">
            {[
              ['Role', project.role],
              ['Timeline', project.buildDuration || project.year],
              ['Context', project.clientOrOrg],
              ['Tools', project.technologies.slice(0, 3).join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="bg-white p-4">
                <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-3">{label}</dt>
                <dd className="mt-1 font-medium leading-snug text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-16 max-w-4xl space-y-16 sm:mt-20 sm:space-y-24">
            {/* ---------- At a glance ---------- */}
            <Block>
              <h2 className="sr-only">At a glance</h2>
              <div className={`grid gap-4 ${project.metrics.length > 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                {[
                  { label: 'The problem', text: firstPara(project.problem), color: '#B2421E' },
                  { label: 'What I did', text: firstPara(project.solution), color: '#2D5DEA' },
                  {
                    label: 'The outcome',
                    text: project.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(' · '),
                    color: '#23784F',
                  },
                ]
                  .filter((c) => c.text)
                  .map((c) => (
                  <div key={c.label} className="rounded-2xl border border-line bg-white p-5">
                    <p className="mb-2 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: c.color }}>
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} aria-hidden="true" />
                      {c.label}
                    </p>
                    <p className="text-[15px] leading-relaxed text-ink-2">{c.text}</p>
                  </div>
                ))}
              </div>
            </Block>

            {/* ---------- The problem ---------- */}
            <Block>
              <Chapter n={nextN()} kicker="Why this mattered" title="The problem" />
              <p className="max-w-3xl text-lg leading-relaxed text-ink-2">{project.problem}</p>
              {project.constraints && project.constraints.length > 0 && (
                <div className="mt-6">
                  <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">Constraints</h3>
                  <ul className="flex flex-wrap gap-2">
                    {project.constraints.map((c) => (
                      <li key={c} className="rounded-xl border border-line bg-white px-3.5 py-2 text-sm text-ink-2">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Block>

            {/* ---------- Approach ---------- */}
            <Block>
              <Chapter n={nextN()} kicker="Process" title="How I approached it" />
              <p className="max-w-3xl text-lg leading-relaxed text-ink-2">{project.solution}</p>
              {project.caseStudySections && project.caseStudySections.length > 0 && (
                <ol className="mt-8 space-y-6">
                  {project.caseStudySections.map((sec, i) => (
                    <li key={sec.title} className="grid gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[120px_1fr] sm:p-7">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-rust">Step {i + 1}</span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-ink">{sec.title.replace(/^\d+\.\s*/, '')}</h3>
                        {sec.subtitle && <p className="mt-0.5 text-sm font-medium text-ink-3">{sec.subtitle}</p>}
                        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-2">
                          {sec.content.map((p) => (
                            <p key={p.slice(0, 40)}>{p}</p>
                          ))}
                        </div>
                        {sec.takeaways && sec.takeaways.length > 0 && (
                          <ul className="mt-4 space-y-1.5 rounded-xl bg-paper-2 p-4">
                            {sec.takeaways.map((t) => (
                              <li key={t} className="flex items-start gap-2 text-sm text-ink-2">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint-ink" strokeWidth={3} aria-hidden="true" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </Block>

            {/* ---------- Decisions ---------- */}
            {project.tradeoffs && project.tradeoffs.length > 0 && (
              <Block>
                <Chapter n={nextN()} kicker="Trade-offs" title="Key decisions" />
                <ul className="grid gap-4 sm:grid-cols-2">
                  {project.tradeoffs.map((t, i) => (
                    <li key={t} className="rounded-2xl border-2 border-ink bg-white p-5 shadow-brutal-sm">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-rust">Decision {i + 1}</p>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink">{t}</p>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {/* ---------- Screens: images only ---------- */}
            {screens.length > 0 && (
              <Block>
                <Chapter n={nextN()} kicker="See it" title="The screens" />
                {phoneScreens.length > 0 && (
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
                    {phoneScreens.map((img) => {
                      const size = sizeOf(img.src);
                      return (
                        <li key={img.src}>
                          <figure>
                            <div className="aspect-[402/874] overflow-y-auto overscroll-contain rounded-[22px] border border-line bg-white shadow-[0_18px_40px_-22px_rgba(40,30,20,0.4)] sm:rounded-[30px]">
                              <SmartImage src={img.src} alt={img.alt} width={size?.w} height={size?.h} className="block h-auto w-full" />
                            </div>
                            <figcaption className="mt-2.5 text-center text-xs leading-snug text-ink-3 sm:text-sm">{img.alt}</figcaption>
                          </figure>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {wideScreens.length > 0 && (
                  <div className={`space-y-8 ${phoneScreens.length > 0 ? 'mt-12' : ''}`}>
                    {wideScreens.map((img) => {
                      const size = sizeOf(img.src);
                      const tall = size ? size.h > size.w * 1.4 : false;
                      return (
                        <figure key={img.src}>
                          <div
                            className={`overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_50px_-24px_rgba(40,30,20,0.35)] ${
                              tall ? 'max-h-[80vh] overflow-y-auto overscroll-contain' : ''
                            }`}
                          >
                            <SmartImage src={img.src} alt={img.alt} width={size?.w} height={size?.h} className="h-auto w-full" />
                          </div>
                          <figcaption className="mt-3 text-center text-sm text-ink-3">{img.alt}</figcaption>
                        </figure>
                      );
                    })}
                  </div>
                )}
              </Block>
            )}

            {/* ---------- Outcome ---------- */}
            <Block>
              <Chapter n={nextN()} kicker="Results" title="Outcome" />
              {project.metrics.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                      <div className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{m.value}</div>
                      <div className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-3">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">What I delivered</h3>
                  <ul className="space-y-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[15px] text-ink-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-mint-ink" strokeWidth={3} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">Interface details</h3>
                  <ul className="space-y-2">
                    {project.wireframeHighlights.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-[15px] text-ink-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Block>

            {/* ---------- CTA ---------- */}
            <Block className="flex flex-col items-start justify-between gap-5 rounded-3xl border-[3px] border-ink bg-[#FFCC33] p-6 shadow-[6px_6px_0_#141618] sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink">Building something similar?</h2>
                <p className="mt-1 text-sm text-ink-2">Let&apos;s talk strategy, UX flows and engineering execution.</p>
              </div>
              <button
                type="button"
                onClick={onInquire}
                className="btn-brutal inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 font-display text-sm font-bold text-ink"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </button>
            </Block>

            {/* ---------- Prev / next ---------- */}
            <nav aria-label="More case studies" className="grid grid-cols-2 gap-3 border-t border-line pt-8 sm:gap-4">
              {[
                { p: prev, label: 'Previous', dir: -1 },
                { p: next, label: 'Next', dir: 1 },
              ].map(({ p, label, dir }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigateProject(p)}
                  className={`lift group flex flex-col gap-1 rounded-2xl border border-line bg-white p-4 hover:border-ink/25 sm:p-5 ${
                    dir > 0 ? 'items-end text-right' : 'items-start text-left'
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    {dir < 0 && <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />}
                    {label}
                    {dir > 0 && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />}
                  </span>
                  <span className="font-serif text-lg font-black text-[#1E1915] sm:text-2xl">{p.displayTitle || p.title}</span>
                  <span className="hidden text-xs text-ink-3 sm:block">{p.displayCategory || p.subtitle}</span>
                </button>
              ))}
            </nav>
          </div>
        </motion.main>
      </AnimatePresence>
    </motion.div>
  );
};

export const FullScreenCaseStudy: React.FC<FullScreenCaseStudyProps> = ({ project, ...rest }) => (
  <AnimatePresence>{project && <Overlay key="case-study" project={project} {...rest} />}</AnimatePresence>
);
