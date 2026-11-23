import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { sounds } from '../utils/audio';

const COLORS = ['#EE5828', '#3062F7', '#2FA06A', '#9B8AF5', '#FF758F', '#4FD1C5', '#FFFFFF', '#141618'];
const CONFETTI = ['#EE5828', '#3062F7', '#2FA06A', '#9B8AF5', '#FF758F', '#141618'];

interface Balloon {
  id: number;
  x: number; // % from left
  size: number;
  color: string;
  delay: number;
  duration: number;
  sway: number;
}

let nextId = 1;
const makeBatch = (n: number): Balloon[] =>
  Array.from({ length: n }, (_, i) => ({
    id: nextId++,
    // Spread across the card, avoiding perfect overlap
    x: 6 + ((i * 97) % 88) + Math.random() * 4,
    size: 42 + Math.round(Math.random() * 22),
    color: COLORS[(i + nextId) % COLORS.length],
    delay: i * 0.35 + Math.random() * 0.5,
    duration: 8 + Math.random() * 5,
    sway: 10 + Math.random() * 18,
  }));

const BalloonShape: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <svg width={size} height={size * 1.75} viewBox="0 0 40 70" aria-hidden="true">
    <path d="M20 44 C 19 50, 23 54, 19 60 C 16 64, 21 66, 20 70" stroke="#141618" strokeWidth="1.4" fill="none" />
    <ellipse cx="20" cy="22" rx="17" ry="21" fill={color} stroke="#141618" strokeWidth="2.5" />
    <path d="M17 42 L23 42 L20 47 Z" fill={color} stroke="#141618" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="13" cy="14" rx="4" ry="6.5" fill="#FFFFFF" opacity="0.55" transform="rotate(-20 13 14)" />
  </svg>
);

/** Little confetti burst + "POP!" where a balloon was. */
const Burst: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <span className="pointer-events-none absolute z-30" style={{ left: x, top: y }} aria-hidden="true">
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const dist = 40 + Math.random() * 30;
      return (
        <motion.span
          key={i}
          className="absolute block h-2 w-1.5 rounded-[2px]"
          style={{ backgroundColor: CONFETTI[i % CONFETTI.length] }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist + 30, rotate: 360, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.3, 1] }}
        />
      );
    })}
    <motion.span
      className="absolute -translate-x-1/2 -translate-y-1/2 font-display text-lg font-black text-ink"
      initial={{ scale: 0.4, opacity: 1 }}
      animate={{ scale: 1.4, opacity: 0, y: -16 }}
      transition={{ duration: 0.6 }}
    >
      POP!
    </motion.span>
  </span>
);

/** Balloons that drift up through the footer card. Tap to pop; pop them all for a surprise. */
export const FooterBalloons: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [popped, setPopped] = useState(0);
  const [released, setReleased] = useState(0);
  const [height, setHeight] = useState(600);

  const release = useCallback(() => {
    const batch = makeBatch(9);
    setBalloons((b) => [...b, ...batch]);
    setReleased((r) => r + batch.length);
  }, []);

  useEffect(() => {
    if (ref.current) setHeight(ref.current.offsetHeight);
    if (inView) release();
  }, [inView, release]);

  const pop = (b: Balloon, e: React.MouseEvent<HTMLButtonElement>) => {
    const host = ref.current?.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    if (host) {
      const burst = { id: b.id, x: r.left - host.left + r.width / 2, y: r.top - host.top + r.width * 0.55 };
      setBursts((list) => [...list, burst]);
      window.setTimeout(() => setBursts((list) => list.filter((x) => x.id !== burst.id)), 1000);
    }
    sounds.playPop(0.8 + Math.random() * 0.6);
    setBalloons((list) => list.filter((x) => x.id !== b.id));
    setPopped((n) => n + 1);
  };

  const allPopped = released > 0 && popped >= released;
  useEffect(() => {
    if (allPopped) sounds.playChime();
  }, [allPopped]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]">
      {balloons.map((b) => (
        <motion.button
          key={b.id}
          type="button"
          aria-label="Pop a balloon"
          onClick={(e) => pop(b, e)}
          className="pointer-events-auto absolute bottom-0 cursor-pointer focus-visible:outline-offset-2"
          style={{ left: `${b.x}%` }}
          initial={reduce ? { y: -height * 0.15 } : { y: b.size * 2 }}
          animate={
            reduce
              ? { y: -height * 0.15 }
              : { y: -(height + b.size * 2.2), x: [0, b.sway, -b.sway, b.sway * 0.5, 0], rotate: [0, 4, -4, 2, 0] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  y: { duration: b.duration, delay: b.delay, ease: 'linear' },
                  x: { duration: b.duration, delay: b.delay, ease: 'easeInOut' },
                  rotate: { duration: b.duration, delay: b.delay, ease: 'easeInOut' },
                }
          }
          onAnimationComplete={() => {
            if (!reduce) setBalloons((list) => list.filter((x) => x.id !== b.id));
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
        >
          <BalloonShape color={b.color} size={b.size} />
        </motion.button>
      ))}

      {bursts.map((b) => (
        <Burst key={b.id} x={b.x} y={b.y} />
      ))}

      {/* Score + celebration */}
      <div className="absolute left-1/2 top-3 -translate-x-1/2 sm:top-4">
        <AnimatePresence mode="wait">
          {allPopped ? (
            <motion.div
              key="done"
              initial={{ y: -10, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-auto flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#141618]"
            >
              <span>You popped them all 🎉</span>
              <button type="button" onClick={release} className="rounded-full bg-ink px-2 py-0.5 text-white">
                More 🎈
              </button>
            </motion.div>
          ) : popped > 0 ? (
            <motion.div
              key="score"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-live="polite"
              className="whitespace-nowrap rounded-full border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-bold text-ink"
            >
              🎈 {popped} / {released} popped
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {inView && balloons.length === 0 && !allPopped && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={release}
          className="pointer-events-auto absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-bold text-ink shadow-[2px_2px_0_#141618]"
        >
          Release more balloons 🎈
        </motion.button>
      )}
    </div>
  );
};
