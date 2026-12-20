import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PROJECTS, ProjectItem } from './data/portfolioData';
import { ToastProvider } from './components/ui/Toast';
import { SectionHeader } from './components/ui/SectionHeader';
import { SiteHeader } from './components/layout/SiteHeader';
import { Hero } from './components/sections/Hero';
import { WorkSection } from './components/sections/WorkSection';
import { CapabilitiesSection } from './components/sections/CapabilitiesSection';
import { AboutSection } from './components/sections/AboutSection';
import { PlaygroundSection } from './components/sections/PlaygroundSection';
import { ContactFooter } from './components/sections/ContactFooter';
import { CompanyBricks } from './components/CompanyBricks';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { InteractiveChatPhone } from './components/InteractiveChatPhone';

// Overlays are code-split: they load in the background after first paint.
const loadCaseStudy = () => import('./components/FullScreenCaseStudy');
const loadResume = () => import('./components/ResumeModal');
const loadProjects = () => import('./components/ProjectsPage');
const FullScreenCaseStudy = lazy(() => loadCaseStudy().then((m) => ({ default: m.FullScreenCaseStudy })));
const ResumeModal = lazy(() => loadResume().then((m) => ({ default: m.ResumeModal })));
const ProjectsPage = lazy(() => loadProjects().then((m) => ({ default: m.ProjectsPage })));

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const projectFromHash = (hash: string) => {
  if (!hash.startsWith('#work/')) return null;
  const slug = decodeURIComponent(hash.slice('#work/'.length)).toLowerCase();
  return PROJECTS.find((p) => p.slug === slug || p.id === slug) ?? null;
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  // Keep each overlay mounted after its first use so exit animations can play
  const [mounted, setMounted] = useState({ caseStudy: false, resume: false, projects: false });
  const pushedHash = useRef(false);
  const pushedProjects = useRef(false);
  const overlayOpen = Boolean(selectedProject) || isResumeOpen || projectsOpen;

  useEffect(() => {
    if (selectedProject) setMounted((m) => (m.caseStudy ? m : { ...m, caseStudy: true }));
    if (isResumeOpen) setMounted((m) => (m.resume ? m : { ...m, resume: true }));
    if (projectsOpen) setMounted((m) => (m.projects ? m : { ...m, projects: true }));
  }, [selectedProject, isResumeOpen, projectsOpen]);

  // Warm the overlay chunks once the page is idle so they open instantly
  useEffect(() => {
    const warm = () => {
      loadCaseStudy();
      loadResume();
      loadProjects();
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm);
    else window.setTimeout(warm, 1500);
  }, []);

  // Deep links: #projects opens the projects page, #work/<slug> a case study (on top of the
  // projects page when opened from there); browser back closes them in turn
  useEffect(() => {
    // Read the hash after hydration so the pre-rendered HTML always matches
    const initial = projectFromHash(window.location.hash);
    if (initial) setSelectedProject(initial);
    if (window.location.hash === '#projects') setProjectsOpen(true);
    const onHash = () => {
      const hash = window.location.hash;
      const project = projectFromHash(hash);
      setSelectedProject(project);
      if (!project) pushedHash.current = false;
      if (hash === '#projects') setProjectsOpen(true);
      else if (!project) {
        setProjectsOpen(false);
        pushedProjects.current = false;
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Off-screen sections use content-visibility (estimated heights until rendered), so a long
  // jump can stop short as sections expand mid-scroll. After each scroll settles, correct
  // course until the target sits under the header (max 4 passes).
  const navToken = useRef(0);
  const navigate = useCallback((id: string) => {
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior });
      history.replaceState(null, '', window.location.pathname + window.location.search);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const token = ++navToken.current;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 96;

    const go = (pass: number) => {
      el.scrollIntoView({ behavior, block: 'start' });
      let timer = 0;
      const check = () => {
        window.removeEventListener('scrollend', check);
        window.clearTimeout(timer);
        if (token !== navToken.current) return; // a newer navigation took over
        const delta = el.getBoundingClientRect().top - offset;
        // Only give up early if the target is still below us and the page can't scroll further
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const stuck = delta > 0 && atBottom;
        if (Math.abs(delta) > 6 && !stuck && pass < 4) go(pass + 1);
      };
      window.addEventListener('scrollend', check, { once: true });
      // Fallback for browsers without `scrollend`, or when no scroll was needed
      timer = window.setTimeout(check, behavior === 'smooth' ? 1400 : 120);
    };
    go(1);
    history.replaceState(null, '', `#${id}`);
  }, []);

  const openProject = useCallback((project: ProjectItem) => {
    const hash = `#work/${project.slug}`;
    if (projectFromHash(window.location.hash)) {
      // Switching between case studies: don't stack history entries
      history.replaceState(null, '', hash);
    } else {
      history.pushState(null, '', hash);
      pushedHash.current = true;
    }
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    if (pushedHash.current) {
      pushedHash.current = false;
      history.back(); // fires hashchange → clears the selection
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.search);
      setSelectedProject(null);
    }
  }, []);

  const openProjects = useCallback(() => {
    history.pushState(null, '', '#projects');
    pushedProjects.current = true;
    setProjectsOpen(true);
  }, []);

  const closeProjects = useCallback(() => {
    if (pushedProjects.current) {
      pushedProjects.current = false;
      history.back();
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.search);
      setProjectsOpen(false);
    }
  }, []);

  // "Start a project" from a case study: close every overlay, then scroll to the form
  const inquire = useCallback(() => {
    const steps = (pushedHash.current ? 1 : 0) + (pushedProjects.current ? 1 : 0);
    pushedHash.current = false;
    pushedProjects.current = false;
    if (steps > 0) history.go(-steps);
    else history.replaceState(null, '', window.location.pathname + window.location.search);
    setSelectedProject(null);
    setProjectsOpen(false);
    window.setTimeout(() => navigate('contact'), 380);
  }, [navigate]);

  const openProjectBySlug = useCallback(
    (slug: string) => {
      const project = PROJECTS.find((p) => p.slug === slug || p.id === slug);
      if (project) openProject(project);
    },
    [openProject],
  );

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <a href="#main" className="skip-link rounded-full bg-ink px-4 py-2 font-mono text-xs font-bold text-white">
          Skip to content
        </a>

        {/* Background is inert while an overlay is open: no focus or screen-reader access behind dialogs */}
        <div className="min-h-screen bg-paper text-ink" inert={overlayOpen || undefined}>
          <SiteHeader onNavigate={navigate} />

          <main id="main" tabIndex={-1} className="outline-none">
            <Hero onNavigate={navigate} />
            <WorkSection onOpenProject={openProject} onViewAll={openProjects} />
            <CapabilitiesSection />
            <AboutSection onNavigate={navigate} />

            <section id="experience" aria-labelledby="experience-title" className="cv-auto mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
              <SectionHeader
                id="experience-title"
                title="Where I've been"
                subtitle="A stack of the teams and communities I've built with. Tap a brick to see my role, impact and tools."
              />
              <CompanyBricks />
            </section>

            <section id="testimonials" aria-labelledby="testimonials-title" className="cv-auto mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
              <TestimonialCarousel />
            </section>

            <PlaygroundSection />

            <section id="ask" aria-labelledby="ask-title" className="cv-auto mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
              <SectionHeader
                id="ask-title"
                title="Ask The UX Forger"
                subtitle="A playful chat to check availability, explore project decisions or grab my CV. Tap a suggestion or type a question."
              />
              <InteractiveChatPhone
                onOpenResumeModal={() => setIsResumeOpen(true)}
                onOpenContactForm={() => navigate('contact')}
                onSelectProject={openProjectBySlug}
              />
            </section>
          </main>

          <ContactFooter onOpenResume={() => setIsResumeOpen(true)} onNavigate={navigate} />
        </div>

        <Suspense fallback={null}>
          {mounted.projects && (
            <ProjectsPage
              isOpen={projectsOpen}
              covered={Boolean(selectedProject)}
              onClose={closeProjects}
              onOpenProject={openProject}
            />
          )}
          {mounted.caseStudy && (
            <FullScreenCaseStudy
              project={selectedProject}
              onClose={closeProject}
              onNavigateProject={openProject}
              onInquire={inquire}
            />
          )}
          {mounted.resume && <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />}
        </Suspense>
      </ToastProvider>
    </MotionConfig>
  );
}
