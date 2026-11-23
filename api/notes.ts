// Visitor notes wall — Vercel Function backed by Upstash Redis (REST API, no SDK needed).
//
// Setup (one time): in Vercel → Storage → add "Upstash for Redis" to this project. That injects
// KV_REST_API_URL and KV_REST_API_TOKEN. Optionally add NOTES_ADMIN_TOKEN to delete notes:
//   curl -X DELETE https://<site>/api/notes -H "x-admin-token: <token>" -d '{"id":"..."}'
//
// GET    /api/notes   → latest 60 notes
// POST   /api/notes   → { name?, message, color, emoji } (rate limited, no links, 140 chars max)
// DELETE /api/notes   → { id } with x-admin-token header

const KEY = 'notes:v1';
const MAX_STORED = 300;
const COLORS = ['#FFE27A', '#FFB3C7', '#A6E3FF', '#B9F5C8', '#D9C9FF'];
const EMOJIS = ['👋', '🔥', '💛', '🚀', '✨', '🎉', '🙌', '👀'];

interface Note {
  id: string;
  name: string;
  message: string;
  color: string;
  emoji: string;
  createdAt: number;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const redisUrl = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis<T = unknown>(...command: (string | number)[]): Promise<T> {
  const res = await fetch(redisUrl()!, {
    method: 'POST',
    headers: { authorization: `Bearer ${redisToken()}`, 'content-type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  const body = (await res.json()) as { result: T; error?: string };
  if (body.error) throw new Error(body.error);
  return body.result;
}

const clean = (s: unknown, max: number) =>
  String(s ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

const BLOCKED = /(https?:\/\/|www\.|\.com\b|\.ng\b|\.io\b|<|>)/i;

export async function GET() {
  if (!redisUrl() || !redisToken()) return json({ error: 'not_configured' }, 503);
  try {
    const raw = await redis<string[]>('LRANGE', KEY, 0, 59);
    return json({ notes: raw.map((r) => JSON.parse(r) as Note) });
  } catch {
    return json({ error: 'unavailable' }, 502);
  }
}

export async function POST(request: Request) {
  if (!redisUrl() || !redisToken()) return json({ error: 'not_configured' }, 503);
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: 'bad_json' }, 400);
  }
  const message = clean(body.message, 140);
  const name = clean(body.name, 24) || 'Anonymous';
  if (message.length < 2) return json({ error: 'too_short' }, 400);
  if (BLOCKED.test(message) || BLOCKED.test(name)) return json({ error: 'no_links' }, 400);

  // 3 notes per minute per visitor
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  try {
    const count = await redis<number>('INCR', `notes:rl:${ip}`);
    if (count === 1) await redis('EXPIRE', `notes:rl:${ip}`, 60);
    if (count > 3) return json({ error: 'slow_down' }, 429);

    const note: Note = {
      id: crypto.randomUUID(),
      name,
      message,
      color: COLORS.includes(String(body.color)) ? String(body.color) : COLORS[0],
      emoji: EMOJIS.includes(String(body.emoji)) ? String(body.emoji) : EMOJIS[0],
      createdAt: Date.now(),
    };
    await redis('LPUSH', KEY, JSON.stringify(note));
    await redis('LTRIM', KEY, 0, MAX_STORED - 1);
    return json({ note }, 201);
  } catch {
    return json({ error: 'unavailable' }, 502);
  }
}

export async function DELETE(request: Request) {
  const admin = process.env.NOTES_ADMIN_TOKEN;
  if (!admin || request.headers.get('x-admin-token') !== admin) return json({ error: 'forbidden' }, 403);
  const { id } = (await request.json().catch(() => ({}))) as { id?: string };
  if (!id) return json({ error: 'missing_id' }, 400);
  const raw = await redis<string[]>('LRANGE', KEY, 0, MAX_STORED - 1);
  const match = raw.find((r) => (JSON.parse(r) as Note).id === id);
  if (!match) return json({ removed: 0 });
  const removed = await redis<number>('LREM', KEY, 1, match);
  return json({ removed });
}
