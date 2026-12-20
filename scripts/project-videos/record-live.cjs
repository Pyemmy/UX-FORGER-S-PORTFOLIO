// Records a live website being used (real animations, real clicks) with a visible cursor,
// then hands the frames to render.html so they sit in the same browser frame as the other videos.
// Usage: node scripts/project-videos/record-live.cjs <outDir> [project ...]
// Needs Playwright (Chromium) and ffmpeg. The sites must be reachable from this machine.
const path = require('path');
const fs = require('fs');
const os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const OUT = path.resolve(process.argv[2] || 'public/assets/projects/videos');
const only = process.argv.slice(3);
const FPS = 24;
const VW = 1280, VH = 800; // recorded page size; shown at 1040 × 650 in the frame

// A cursor drawn inside the page, so it appears in the recording
const CURSOR = () => {
  const add = () => {
    if (document.getElementById('__cur')) return;
    const c = document.createElement('div');
    c.id = '__cur';
    c.innerHTML = '<svg width="28" height="28" viewBox="0 0 26 26"><path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.6 22.6 L11.2 15.2 L18 15.2 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transformOrigin: '3px 2px', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.35))', transition: 'scale .12s' });
    const r = document.createElement('div');
    r.id = '__rip';
    Object.assign(r.style, { position: 'fixed', left: '0', top: '0', width: '54px', height: '54px', margin: '-27px 0 0 -27px', borderRadius: '50%', border: '3px solid rgba(255,255,255,.95)', boxShadow: '0 0 0 2px rgba(0,0,0,.18)', zIndex: 2147483646, pointerEvents: 'none', opacity: '0' });
    document.documentElement.append(r, c);
    const pos = window.__curPos || [VW_ * 0.7, VH_ * 0.75];
    c.style.transform = `translate(${pos[0] - 3}px, ${pos[1] - 2}px)`;
    addEventListener('mousemove', (e) => { window.__curPos = [e.clientX, e.clientY]; c.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 2}px)`; }, true);
    addEventListener('mousedown', (e) => {
      c.style.scale = '0.82';
      r.animate([{ opacity: 0.95, transform: `translate(${e.clientX}px, ${e.clientY}px) scale(.4)` }, { opacity: 0, transform: `translate(${e.clientX}px, ${e.clientY}px) scale(1.5)` }], { duration: 420, easing: 'ease-out' });
    }, true);
    addEventListener('mouseup', () => { c.style.scale = '1'; }, true);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', add); else add();
};

// Glide the cursor to an element (found by visible text) and click it
async function tap(page, text, { exact = false, nth = 0, wait = 600, dx = 0.5, dy = 0.5 } = {}) {
  const loc = (typeof text === 'string' ? page.getByText(text, { exact }) : text).nth(nth);
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  const box = await loc.boundingBox();
  if (!box) throw new Error(`not found: ${text}`);
  await glide(page, box.x + box.width * dx, box.y + box.height * dy);
  await page.waitForTimeout(90);
  await page.mouse.down();
  await page.waitForTimeout(110);
  await page.mouse.up();
  await page.waitForTimeout(wait);
}
async function glide(page, x, y, ms = 420) {
  const [x0, y0] = (await page.evaluate(() => window.__curPos)) || [VW * 0.7, VH * 0.75];
  const steps = Math.max(8, Math.round(ms / 16));
  for (let i = 1; i <= steps; i++) {
    const t = i / steps, e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    await page.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e);
    await page.waitForTimeout(ms / steps);
  }
}
const smoothScroll = (page, y, ms = 900) =>
  page.evaluate(({ y, ms }) => new Promise((res) => {
    const y0 = scrollY, t0 = performance.now();
    const f = (now) => { const t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; scrollTo(0, y0 + (y - y0) * e); t < 1 ? requestAnimationFrame(f) : res(); };
    requestAnimationFrame(f);
  }), { y, ms });

const SITES = {
  qualityhub: {
    url: 'https://qas-servicom-compliance-platform.vercel.app/', bg: '#DCE9E4', shownUrl: 'qas-servicom-compliance-platform.vercel.app', speed: 1.3,
    async run(p) {
      await p.waitForTimeout(1100);
      await smoothScroll(p, 460, 1100); await p.waitForTimeout(500);
      await smoothScroll(p, 0, 700); await p.waitForTimeout(200);
      await tap(p, 'Lodge SERVICOM Complaint', { wait: 1100 });
      await tap(p, 'Facility, Hall & Seating', { wait: 700 }).catch(() => {});
      await smoothScroll(p, 380, 900); await p.waitForTimeout(500);
      await smoothScroll(p, 0, 500);
      await tap(p, 'Track My Complaints', { wait: 1300 });
      await tap(p, 'Where Do I Go?', { wait: 1600 });
    },
  },
  vale: {
    url: 'https://vale-h7ne.vercel.app/', bg: '#F0E1DA', shownUrl: 'vale-h7ne.vercel.app', speed: 1.2,
    async run(p) {
      await p.waitForTimeout(700);
      const flame = () => p.locator('button[aria-label*="andle flame"]');
      const next = () => p.locator('button[aria-label^="Next scent"]');
      // The flame stays lit as the scents change, so light it once and flick through
      await tap(p, flame(), { wait: 1600 });
      await tap(p, next(), { wait: 1500 });
      await tap(p, next(), { wait: 1500 });
    },
  },
  'forge-ai': {
    url: 'https://useforgeai.vercel.app/', bg: '#F6E2D8', shownUrl: 'useforgeai.vercel.app', speed: 1.6,
    async run(p) {
      await p.waitForTimeout(1800);
      await tap(p, p.getByRole('link', { name: /Try the demo/ }).or(p.getByRole('button', { name: /Try the demo/ })), { wait: 1100 });
      await tap(p, p.getByRole('button', { name: 'Start the demo' }), { wait: 800 });
      await tap(p, p.getByRole('button', { name: 'Fill in Brightpath' }), { wait: 700 });
      await tap(p, p.getByRole('button', { name: 'Add the app' }), { wait: 1300 });
      await tap(p, p.getByRole('button', { name: 'See the promises' }), { wait: 700 });
      await tap(p, p.getByRole('button', { name: 'Draft with AI' }), { wait: 2400 });
      await tap(p, p.getByRole('button', { name: /Approve all/ }), { wait: 600 });
      await tap(p, p.getByRole('button', { name: /Run \d+ checks/ }), { wait: 300 });
      await glide(p, VW * 0.78, VH * 0.8, 500);
      await p.waitForTimeout(4200);
    },
  },
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const [name, site] of Object.entries(SITES)) {
    if (only.length && !only.includes(name)) continue;
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), `live-${name}-`));
    const ctx = await browser.newContext({ viewport: { width: VW, height: VH } });
    await ctx.addInitScript(`const VW_=${VW}, VH_=${VH}; (${CURSOR})();`);
    const page = await ctx.newPage();
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.mouse.move(VW * 0.7, VH * 0.75);
    const cdp = await ctx.newCDPSession(page);
    const frames = [];
    cdp.on('Page.screencastFrame', async (f) => {
      const file = path.join(dir, `f${String(frames.length).padStart(5, '0')}.jpg`);
      fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
      frames.push({ t: f.metadata.timestamp, file });
      await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
    const t0 = Date.now() / 1000;
    await page.waitForTimeout(300);
    await site.run(page);
    const t1 = Date.now() / 1000;
    await cdp.send('Page.stopScreencast');
    await ctx.close();
    // Resample to a constant frame rate (hold the last frame between paints),
    // played back a little faster than real time so the loop stays punchy
    const speed = site.speed || 1;
    const start = frames[0].t;
    const dur = Math.max(t1 - t0 - 0.3, frames[frames.length - 1].t - start + 0.5);
    const seq = [];
    for (let i = 0, k = 0; i < Math.round((dur / speed) * FPS); i++) {
      const at = start + (i / FPS) * speed;
      while (k + 1 < frames.length && frames[k + 1].t <= at) k++;
      seq.push(frames[k].file);
    }
    // Composite each frame into the browser chrome
    const rp = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await rp.goto(`file://${__dirname}/render.html`);
    await rp.evaluate((c) => window.setupLive(c), { bg: site.bg, url: site.shownUrl });
    const fdir = path.join(dir, 'out');
    fs.mkdirSync(fdir);
    for (let i = 0; i < seq.length; i++) {
      await rp.evaluate((src) => window.liveFrame(src), `file://${seq[i]}`);
      await rp.screenshot({ path: path.join(fdir, `${String(i).padStart(5, '0')}.png`) });
    }
    await rp.close();
    const base = path.join(OUT, name);
    const vf = 'scale=1080:-2:flags=lanczos';
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${fdir}/%05d.png`, '-vf', vf,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${base}.mp4`]);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${fdir}/${String(Math.min(seq.length - 1, 30)).padStart(5, '0')}.png`,
      '-vf', vf, '-quality', '80', `${base}-poster.webp`]);
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`${name}: ${(seq.length / FPS).toFixed(1)}s from ${frames.length} painted frames, ${Math.round(fs.statSync(base + '.mp4').size / 1024)}KB`);
  }
  await browser.close();
})();
