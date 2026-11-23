import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { Pin, Send } from 'lucide-react';
import { useToast } from './ui/Toast';
import { sounds } from '../utils/audio';
import { SPRING_BOUNCY } from '../utils/motion';

interface Note {
  id: string;
  name: string;
  message: string;
  color: string;
  emoji: string;
  createdAt: number;
}

const COLORS = ['#FFE27A', '#FFB3C7', '#A6E3FF', '#B9F5C8', '#D9C9FF'];
const EMOJIS = ['👋', '🔥', '💛', '🚀', '✨', '🎉', '🙌', '👀'];
const LOCAL_KEY = 'uxforger_my_notes';
const MAX = 140;

// The owner's own pinned note, so the wall is never empty
const WELCOME: Note = {
  id: 'welcome',
  name: 'Opeyemi (The UX Forger)',
  message: 'Thanks for scrolling this far! Leave a note: say hi, share feedback, or tell me what you’re building.',
  color: '#FFE27A',
  emoji: '👋',
  createdAt: 0,
};

const tilt = (id: string) => {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 7) - 3) * 0.9;
};

const ago = (t: number) => {
  if (!t) return 'pinned';
  const s = Math.max(1, Math.round((Date.now() - t) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
};

const readLocal = (): Note[] => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') as Note[];
  } catch {
    return [];
  }
};

const ERRORS: Record<string, string> = {
  too_short: 'Write a little more first ✍️',
  no_links: 'Links aren’t allowed on the wall',
  slow_down: 'Easy! Try again in a minute',
};

/** A shared wall where visitors pin a sticky note for everyone to see. */
export const NotesWall: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '200px' });
  const { toast } = useToast();
  const [notes, setNotes] = useState<Note[]>([]);
  const [shared, setShared] = useState<boolean | null>(null); // null = loading
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let alive = true;
    fetch('/api/notes')
      .then(async (r) => {
        if (!r.ok || !r.headers.get('content-type')?.includes('json')) throw new Error('no api');
        const data = (await r.json()) as { notes: Note[] };
        if (alive) {
          setNotes(data.notes);
          setShared(true);
        }
      })
      .catch(() => {
        // No backend yet (e.g. local preview): keep this visitor's notes in their browser
        if (alive) {
          setNotes(readLocal());
          setShared(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [inView]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim();
    if (text.length < 2) return toast(ERRORS.too_short);
    if (/(https?:\/\/|www\.)/i.test(text)) return toast(ERRORS.no_links);
    setSending(true);
    const draft: Note = {
      id: `local-${Date.now()}`,
      name: name.trim().slice(0, 24) || 'Anonymous',
      message: text.slice(0, MAX),
      color,
      emoji,
      createdAt: Date.now(),
    };
    try {
      if (shared) {
        const r = await fetch('/api/notes', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(draft),
        });
        const data = (await r.json()) as { note?: Note; error?: string };
        if (!r.ok || !data.note) throw new Error(data.error || 'failed');
        setNotes((n) => [data.note!, ...n]);
      } else {
        const mine = [draft, ...readLocal()].slice(0, 30);
        try {
          localStorage.setItem(LOCAL_KEY, JSON.stringify(mine));
        } catch {
          // storage unavailable
        }
        setNotes(mine);
      }
      sounds.playChime();
      toast('Pinned to the wall! 📌');
      setMessage('');
    } catch (err) {
      toast(ERRORS[(err as Error).message] ?? 'Couldn’t pin that. Try again?');
    } finally {
      setSending(false);
    }
  };

  const all = [WELCOME, ...notes];

  return (
    <div ref={ref} className="grid gap-8 lg:grid-cols-[360px_1fr] lg:items-start">
      {/* Composer: a live preview of the note you're writing */}
      <form onSubmit={submit} className="rounded-3xl border-2 border-ink bg-white p-5 shadow-brutal lg:sticky lg:top-28">
        <p className="mb-3 font-display text-lg font-extrabold text-ink">Write your note</p>
        <motion.div
          layout
          className="mb-4 rounded-md p-4 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.35)]"
          style={{ backgroundColor: color, rotate: -1.5 }}
        >
          <div className="mb-1 text-2xl" aria-hidden="true">
            {emoji}
          </div>
          <label htmlFor="note-message" className="sr-only">
            Your message
          </label>
          <textarea
            id="note-message"
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, MAX))}
            placeholder="Say hi, leave feedback, share what you're building…"
            rows={3}
            className="w-full resize-none bg-transparent font-serif text-base leading-snug text-ink placeholder:text-ink/50 focus:outline-none"
          />
          <div className="flex items-center justify-between gap-2 border-t border-ink/10 pt-2">
            <label htmlFor="note-name" className="sr-only">
              Your name
            </label>
            <input
              id="note-name"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 24))}
              placeholder="Your name (optional)"
              className="min-w-0 flex-1 bg-transparent font-mono text-xs text-ink placeholder:text-ink/50 focus:outline-none"
            />
            <span className="font-mono text-[10px] text-ink/80">{MAX - message.length}</span>
          </div>
        </motion.div>

        <fieldset className="mb-3">
          <legend className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">Colour</legend>
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                aria-label={`Note colour ${c}`}
                aria-pressed={color === c}
                className={`h-8 w-8 rounded-full border-2 transition-transform ${color === c ? 'scale-110 border-ink' : 'border-black/10'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </fieldset>
        <fieldset className="mb-4">
          <legend className="mb-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-3">Sticker</legend>
          <div className="flex flex-wrap gap-1.5">
            {EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setEmoji(em)}
                aria-label={`Sticker ${em}`}
                aria-pressed={emoji === em}
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg transition-colors ${
                  emoji === em ? 'bg-ink/10 ring-2 ring-ink' : 'hover:bg-ink/5'
                }`}
              >
                {em}
              </button>
            ))}
          </div>
        </fieldset>
        <button
          type="submit"
          disabled={sending || message.trim().length < 2}
          className="btn-brutal flex w-full items-center justify-center gap-2 rounded-xl bg-sun px-4 py-3 font-display text-sm font-bold text-ink disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sending ? 'Pinning…' : 'Pin it to the wall'}
          <Send className="h-4 w-4" />
        </button>
        {shared === false && (
          <p className="mt-3 text-center font-mono text-[10px] leading-relaxed text-ink-3">
            Preview mode: your notes are saved on this device for now.
          </p>
        )}
      </form>

      {/* The wall */}
      <div className="dot-grid relative min-h-[320px] rounded-3xl border-2 border-dashed border-line bg-paper-2/60 p-4 sm:p-6">
        <p className="mb-4 flex items-center gap-2 font-mono text-xs font-bold text-ink-3" aria-live="polite">
          <Pin className="h-3.5 w-3.5 text-coral-ink" aria-hidden="true" />
          {shared === null ? 'Loading the wall…' : `${all.length} ${all.length === 1 ? 'note' : 'notes'} on the wall`}
        </p>
        <ul className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          <AnimatePresence initial={false}>
            {all.map((n) => (
              <motion.li
                key={n.id}
                layout
                initial={{ opacity: 0, y: -40, scale: 0.8, rotate: tilt(n.id) * 3 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: tilt(n.id) }}
                whileHover={{ rotate: 0, scale: 1.03, zIndex: 5 }}
                transition={SPRING_BOUNCY}
                className="relative mb-4 break-inside-avoid rounded-md p-4 pt-5 shadow-[0_12px_22px_-12px_rgba(0,0,0,0.4)]"
                style={{ backgroundColor: n.color }}
              >
                <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-2 rounded-sm bg-white/70 shadow-xs" />
                <p className="font-serif text-[15px] leading-snug text-ink">
                  <span className="mr-1.5" aria-hidden="true">
                    {n.emoji}
                  </span>
                  {n.message}
                </p>
                <p className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] text-ink/80">
                  <span className="truncate font-bold">— {n.name}</span>
                  <span className="shrink-0">{ago(n.createdAt)}</span>
                </p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
};
