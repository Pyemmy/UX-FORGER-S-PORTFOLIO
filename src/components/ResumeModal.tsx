import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, BadgeCheck, Briefcase, Copy, Download, ExternalLink, GraduationCap, Mail, MapPin, Phone, Sparkles, X } from 'lucide-react';
import {
  AWARDS_LIST,
  CERTIFICATES,
  EDUCATION_LIST,
  EXPERIENCES,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { useScrollLock } from '../hooks/useScrollLock';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useToast } from './ui/Toast';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Section: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <section>
    <h3 className="mb-3 flex items-center gap-2 border-b border-line pb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
      {icon}
      {title}
    </h3>
    {children}
  </section>
);

const Dialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { copy } = useToast();

  useScrollLock(true);
  useFocusTrap(panelRef, true, { initialFocus: closeRef, onEscape: onClose });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[80] flex items-stretch justify-center bg-ink/40 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30, transition: { duration: 0.18 } }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-paper-2 text-ink shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-3xl sm:border-2 sm:border-ink sm:shadow-[8px_8px_0_#141618]"
      >
        {/* Top bar */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-paper-2/95 px-4 py-3 sm:px-6">
          <h2 id="resume-title" className="font-display text-lg font-extrabold text-ink">
            Résumé
          </h2>
          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.cvPdfUrl}
              download={PERSONAL_INFO.cvFileName}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-cobalt"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              PDF
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close résumé"
              className="rounded-full p-1.5 text-ink-3 transition-colors hover:bg-black/5 hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8 sm:py-8">
          {/* Profile */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src="/assets/photos/avatar.webp"
              alt=""
              width={72}
              height={72}
              className="h-16 w-16 rounded-2xl border-2 border-ink object-cover sm:h-[72px] sm:w-[72px]"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">{PERSONAL_INFO.fullName}</p>
              <p className="mt-0.5 text-sm font-semibold text-coral-ink">{PERSONAL_INFO.roleTitle} · The UX Forger</p>
            </div>
          </header>

          <p className="text-[15px] leading-relaxed text-ink-2">
            Product Designer and Engineer with 2+ years of experience designing web and mobile products and building them
            with AI-assisted development. 2× hackathon award winner, Senior Product Designer at EcoVest, and founder of
            Forge Academy.
          </p>

          <ul className="grid gap-2 text-sm sm:grid-cols-3">
            <li>
              <button
                type="button"
                onClick={() => copy(PERSONAL_INFO.email, 'Email copied')}
                className="flex w-full items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 text-left transition-colors hover:border-ink/30"
              >
                <Mail className="h-4 w-4 shrink-0 text-coral-ink" aria-hidden="true" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
                <Copy className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-3" aria-hidden="true" />
              </button>
            </li>
            <li>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-ink/30"
              >
                <Phone className="h-4 w-4 shrink-0 text-mint-ink" aria-hidden="true" />
                {PERSONAL_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-cobalt-ink" aria-hidden="true" />
              Lagos · open to remote
            </li>
          </ul>

          <Section icon={<Briefcase className="h-4 w-4 text-coral-ink" />} title="Experience">
            <ol className="relative space-y-5 border-l-2 border-line pl-5">
              {EXPERIENCES.map((exp) => (
                <li key={exp.id} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-paper-2 bg-coral" aria-hidden="true" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h4 className="font-display text-base font-bold text-ink">
                      {exp.role} · <span className="text-coral-ink">{exp.company}</span>
                    </h4>
                    <span className="font-mono text-[11px] text-ink-3">{exp.period}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{exp.description}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section icon={<Award className="h-4 w-4 text-rust" />} title="Awards">
            <ul className="grid gap-3 sm:grid-cols-2">
              {AWARDS_LIST.map((a) => (
                <li key={a.id} className="rounded-2xl border border-line bg-white p-4">
                  <span className="inline-block rounded-full bg-sun/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink">{a.badgeTag}</span>
                  <h4 className="mt-2 font-display text-sm font-bold text-ink">{a.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-ink-3">{a.description}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section icon={<BadgeCheck className="h-4 w-4 text-mint-ink" />} title="Certificates">
            <ul className="grid gap-3 sm:grid-cols-2">
              {CERTIFICATES.map((c) => {
                const inner = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint/15 text-mint-ink">
                      <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold text-ink">{c.title}</span>
                      <span className="block text-xs text-ink-3">
                        {c.issuer} · {c.date}
                      </span>
                    </span>
                    {c.link && <ExternalLink className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-3" aria-label="opens in a new tab" />}
                  </>
                );
                return (
                  <li key={c.title}>
                    {c.link ? (
                      <a href={c.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 transition-colors hover:border-ink/30">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section icon={<GraduationCap className="h-4 w-4 text-cobalt-ink" />} title="Education">
            {EDUCATION_LIST.map((e) => (
              <div key={e.degree} className="rounded-2xl border border-line bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h4 className="font-display text-sm font-bold text-ink">{e.degree}</h4>
                  <span className="font-mono text-[11px] text-ink-3">{e.period}</span>
                </div>
                <p className="text-sm text-cobalt-ink">{e.institution}</p>
              </div>
            ))}
          </Section>

          <Section icon={<Sparkles className="h-4 w-4 text-lavender-ink" />} title="Skills">
            <div className="grid gap-4 sm:grid-cols-3">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.title}>
                  <h4 className="mb-2 text-xs font-bold text-ink">{cat.title}</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <li key={s} className="rounded-md bg-white px-2 py-1 text-[11px] text-ink-2 ring-1 ring-line">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-paper-2 px-4 py-3 font-mono text-xs text-ink-3 sm:px-6">
          <span>Updated Nov 2026</span>
          <a
            href={PERSONAL_INFO.cvPdfUrl}
            download={PERSONAL_INFO.cvFileName}
            className="inline-flex items-center gap-1.5 font-bold text-ink underline-offset-4 hover:underline"
          >
            Download PDF
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => (
  <AnimatePresence>{isOpen && <Dialog key="resume" onClose={onClose} />}</AnimatePresence>
);
