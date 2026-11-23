import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';
import { sizeOf } from '../data/imageSizes';
import { EASE_OUT } from '../utils/motion';

type Preview = NonNullable<ProjectItem['preview']>;

/** Minimal browser chrome drawn around raw screen captures. */
const BrowserFrame: React.FC<{ url?: string; children: React.ReactNode }> = ({ url, children }) => (
  <span className="block overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_20px_45px_rgba(20,15,10,0.16)] sm:rounded-2xl">
    <span className="flex items-center gap-2 border-b border-black/[0.07] bg-[#F6F3EE] px-3 py-2">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </span>
      {url && (
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-black/[0.05] px-3 py-0.5 font-mono text-[10px] text-ink-3">
          {url}
        </span>
      )}
    </span>
    {children}
  </span>
);

/** A tall full-page screenshot that scrolls itself (CSS, compositor-only). */
const AutoScroll: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const size = sizeOf(src);
  // Longer pages scroll for longer so the speed feels the same everywhere
  const pages = size ? size.h / (size.w * 0.625) : 3;
  const duration = Math.max(10, Math.min(36, pages * 4.5));
  return (
    <span className="preview-viewport relative block aspect-[16/10] overflow-hidden bg-white">
      <img
        src={src}
        alt={alt}
        width={size?.w}
        height={size?.h}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="preview-scroll block w-full"
        style={{ '--dur': `${duration}s` } as React.CSSProperties}
      />
    </span>
  );
};

/** Screens that advance by themselves while on screen; paused on hover. */
const Slides: React.FC<{ frames: { src: string; alt: string }[]; framed: boolean; paused: boolean }> = ({
  frames,
  framed,
  paused,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  // Warm the next screen once this preview is visible, so each swap is instant
  useEffect(() => {
    if (!inView || frames.length < 2) return;
    const img = new Image();
    img.src = frames[(index + 1) % frames.length].src;
  }, [inView, index, frames]);

  useEffect(() => {
    if (!inView || paused || reduce || frames.length < 2) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % frames.length), 3200);
    return () => window.clearInterval(t);
  }, [inView, paused, reduce, frames.length]);

  const first = sizeOf(frames[0].src);
  const ratio = first ? `${first.w} / ${first.h}` : framed ? '16 / 10' : '4 / 3';

  return (
    <span ref={ref} className="relative block overflow-hidden" style={{ aspectRatio: ratio }}>
      <AnimatePresence initial={false}>
        <motion.img
          key={frames[index].src}
          src={frames[index].src}
          alt={frames[index].alt}
          width={sizeOf(frames[index].src)?.w}
          height={sizeOf(frames[index].src)?.h}
          loading="lazy"
          decoding="async"
          draggable={false}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className={`absolute inset-0 h-full w-full ${framed ? 'object-cover object-top' : 'object-contain'}`}
        />
      </AnimatePresence>
      {frames.length > 1 && (
        <span className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/45 px-2 py-1 backdrop-blur-sm" aria-hidden="true">
          {frames.map((f, i) => (
            <span
              key={f.src}
              className={`h-1.5 rounded-full bg-white transition-all duration-500 ${i === index ? 'w-4 opacity-100' : 'w-1.5 opacity-50'}`}
            />
          ))}
        </span>
      )}
    </span>
  );
};

interface ProjectPreviewProps {
  preview: Preview;
  title: string;
  paused?: boolean;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = (props) => {
  const ref = useRef<HTMLSpanElement>(null);
  // Don't download any screens until the card is close to the viewport (keeps first load light)
  const near = useInView(ref, { once: true, margin: '600px 0px' });
  const { preview } = props;
  const first = preview.kind === 'scroll' ? undefined : sizeOf(preview.frames[0].src);
  const ratio = preview.kind === 'scroll' || preview.framed ? '16 / 10' : first ? `${first.w} / ${first.h}` : '4 / 3';
  return (
    <span ref={ref} className="block">
      {near ? (
        <PreviewMedia {...props} />
      ) : (
        <span
          className="block overflow-hidden rounded-xl border border-black/10 bg-[#EFE8DC] sm:rounded-2xl"
          style={{ aspectRatio: preview.kind === 'scroll' || preview.framed ? undefined : ratio }}
        >
          {(preview.kind === 'scroll' || preview.framed) && (
            <>
              <span className="block h-[33px] border-b border-black/[0.07] bg-[#F6F3EE]" />
              <span className="block" style={{ aspectRatio: ratio }} />
            </>
          )}
        </span>
      )}
    </span>
  );
};

const PreviewMedia: React.FC<ProjectPreviewProps> = ({ preview, title, paused = false }) => {
  if (preview.kind === 'scroll') {
    return (
      <BrowserFrame url={preview.url}>
        <AutoScroll src={preview.src} alt={`${title}, full page`} />
      </BrowserFrame>
    );
  }
  const slides = <Slides frames={preview.frames} framed={Boolean(preview.framed)} paused={paused} />;
  return preview.framed ? (
    <BrowserFrame url={preview.url}>{slides}</BrowserFrame>
  ) : (
    <span className="block overflow-hidden rounded-2xl shadow-[0_20px_45px_rgba(20,15,10,0.16)] sm:rounded-[22px]">
      {slides}
    </span>
  );
};
