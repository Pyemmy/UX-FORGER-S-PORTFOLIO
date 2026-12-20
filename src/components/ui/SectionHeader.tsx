import React from 'react';
import { Reveal, RevealItem } from './Reveal';

interface SectionHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'center' | 'left';
  /** Optional element shown on the right on wide screens (e.g. carousel controls). */
  aside?: React.ReactNode;
  id?: string;
  className?: string;
}

/** The one header pattern every section uses: display title and a short subtitle. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  align = 'center',
  aside,
  id,
  className = '',
}) => {
  const centered = align === 'center';
  return (
    <Reveal
      className={`mb-10 sm:mb-14 ${
        aside ? 'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between' : ''
      } ${centered && !aside ? 'text-center' : ''} ${className}`}
    >
      <div className={centered && !aside ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        <RevealItem>
          <h2
            id={id}
            className="font-display text-[2.15rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            {title}
          </h2>
        </RevealItem>
        {subtitle && (
          <RevealItem>
            <p className="mt-3 text-sm leading-relaxed text-ink-3 sm:text-base">{subtitle}</p>
          </RevealItem>
        )}
      </div>
      {aside && <RevealItem className="shrink-0">{aside}</RevealItem>}
    </Reveal>
  );
};
