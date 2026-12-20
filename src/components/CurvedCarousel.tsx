import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

/**
 * Every project on a curved wall that drifts past. Cards bend towards you at the
 * edges (like standing inside a glass cylinder), the wall speeds up as you scroll
 * and slowly settles again, and you can drag or fling it.
 * Positions are written straight to the DOM each frame, so React never re-renders.
 */
const ITEMS = PROJECTS.filter((p) => p.video);

export const CurvedCarousel: React.FC<{ onOpenProject: (p: ProjectItem) => void }> = ({ onOpenProject }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const dragged = useRef(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let W = el.clientWidth;
    let cardW = W < 640 ? 210 : 380;
    const gap = () => (W < 640 ? 8 : 12);
    let offset = 0;
    let extra = 0; // extra velocity (px/s) from scrolling or flinging; decays like a liquid settling
    const base = reduce ? 0 : 38;
    let last = performance.now();
    let raf = 0;
    let visible = false;
    let lastScroll = window.scrollY;
    let drag: { x: number; t: number; v: number } | null = null;

    const layout = () => {
      const step = cardW + gap();
      const total = step * ITEMS.length;
      const half = W / 2;
      cards.current.forEach((card, i) => {
        if (!card) return;
        // Position of this card's centre, wrapped around the loop, relative to the middle
        let x = (((i * step - offset) % total) + total) % total;
        if (x > total / 2) x -= total;
        const u = Math.max(-1.6, Math.min(1.6, x / half));
        const rot = -u * 42; // edges turn to face the middle
        // The middle sits further back than the edges: a concave wall around you.
        // (Kept at or behind z = 0 so cards are never scaled up, and stay sharp.)
        const z = (Math.min(1, u * u) - 1) * (W < 640 ? 110 : 240);
        card.style.transform = `translate3d(${x - cardW / 2}px, -50%, ${z}px) rotateY(${rot}deg)`;
        card.style.setProperty('--sheen', `${50 + u * 40}%`);
        card.style.zIndex = String(100 - Math.round(Math.abs(u) * 10));
        card.style.visibility = Math.abs(x) > half + cardW * 1.5 ? 'hidden' : 'visible';
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!drag) {
        offset += (base + extra) * dt;
        extra *= Math.pow(0.18, dt); // ease back to the resting speed
      }
      layout();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(el);

    // Cards spend most of their time off-wall (visibility: hidden), which stops native lazy
    // loading from ever fetching them. Once the wall is close, fetch every thumbnail.
    const warm = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
        warm.disconnect();
      },
      { rootMargin: '1200px 0px' },
    );
    warm.observe(el);

    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!visible || reduce) return;
      extra = Math.max(-900, Math.min(900, extra + dy * 4));
    };
    const onResize = () => {
      W = el.clientWidth;
      cardW = W < 640 ? 210 : 380;
      el.style.setProperty('--card-w', `${cardW}px`);
      layout();
    };

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, t: performance.now(), v: 0 };
      dragged.current = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const now = performance.now();
      if (Math.abs(dx) > 2) dragged.current = dragged.current || Math.abs(dx) > 6;
      drag.v = (-dx / Math.max(1, now - drag.t)) * 1000;
      drag.x = e.clientX;
      drag.t = now;
      offset -= dx;
      if (!raf) layout();
    };
    const onUp = () => {
      if (!drag) return;
      extra = Math.max(-1600, Math.min(1600, drag.v - base));
      drag = null;
    };

    onResize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      stop();
      io.disconnect();
      warm.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [reduce]);

  return (
    <div
      ref={wrap}
      role="region"
      aria-label="All projects"
      className="curved-wall relative h-[230px] touch-pan-y select-none overflow-hidden sm:h-[380px]"
      style={{ perspective: '1100px' }}
    >
      <div className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
        {ITEMS.map((p, i) => {
          const title = p.displayTitle || p.title;
          return (
            <button
              key={p.id}
              ref={(n) => {
                cards.current[i] = n;
              }}
              type="button"
              onClick={() => {
                if (!dragged.current) onOpenProject(p);
              }}
              aria-label={`Open the ${title} case study`}
              className="group absolute left-0 top-0 block w-[var(--card-w,380px)] cursor-grab will-change-transform active:cursor-grabbing"
              style={{ transform: 'translate3d(-9999px,-50%,0)' }}
            >
              <span
                className="glass-card relative block aspect-[4/3] overflow-hidden rounded-[18px] shadow-[0_24px_50px_-24px_rgba(20,20,20,0.55)] ring-1 ring-black/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] sm:rounded-[22px]"
                style={{ backgroundColor: p.video!.tint }}
              >
                <img
                  src={p.video!.poster.replace('-poster.webp', '-thumb.webp')}
                  alt=""
                  width={720}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                {/* Glass sheen that slides across as the card travels */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent calc(var(--sheen, 50%) - 22%), rgba(255,255,255,0.38) var(--sheen, 50%), transparent calc(var(--sheen, 50%) + 22%))',
                  }}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/40" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
