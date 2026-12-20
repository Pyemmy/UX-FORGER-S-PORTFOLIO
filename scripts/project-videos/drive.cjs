// Renders each project's prototype walkthrough frame by frame, then encodes an MP4 and a poster.
// Needs Playwright (Chromium) and ffmpeg.
// Usage: node scripts/project-videos/drive.cjs <screensDir> <outDir> [project ...]
//   <screensDir>/<project>/*.png  screens exported from Figma (phones at 1x width, desktop pages 1280 wide)
//   <outDir>                      e.g. public/assets/projects/videos
// Each step: tap = where the cursor/finger taps, as fractions of the visible viewport (after scrolling);
// scrollTo = how far down a tall screen to scroll (0..1) before tapping.
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const R = path.resolve(process.argv[2] || '.');
const OUT = path.resolve(process.argv[3] || 'public/assets/projects/videos');
const only = process.argv.slice(4);
const FPS = 24;

const s = (proj, file, extra = {}) => ({ src: `file://${R}/${proj}/${file}.png`, ...extra });

const PROJECTS = {
  'maison-ozo': { device: 'browser', bg: '#EADBC8', url: 'maisonozo.com', steps: [
    s('maison-ozo', '01-home', { scrollTo: 0.33, tap: [0.17, 0.45] }),
    s('maison-ozo', '02-collection', { scrollTo: 0.22, tap: [0.2, 0.3] }),
    s('maison-ozo', '03-product', { scroll: false, tap: [0.75, 0.807] }),
    s('maison-ozo', '04-bag', { scroll: false, tap: [0.77, 0.82] }),
    s('maison-ozo', '05-checkout', { scrollTo: 1, tap: [0.17, 0.68] }),
    s('maison-ozo', '06-confirmed', { scrollTo: 0.3 }),
  ] },
  novaro: { device: 'phone', bg: '#EFD9DC', steps: [
    s('novaro', '01-splash', { hold: 0.9 }),
    s('novaro', '02-welcome', { tap: [0.5, 0.855] }),
    s('novaro', '03-home', { hold: 1.2 }),
    s('novaro', '04-home-swipe', { tap: [0.14, 0.53] }),
    s('novaro', '05-recipient', { tap: [0.5, 0.893] }),
    s('novaro', '06-amount', { tap: [0.5, 0.893] }),
    s('novaro', '07-review', { tap: [0.5, 0.888] }),
    s('novaro', '08-sent', { hold: 1.4 }),
  ] },
  habita: { device: 'phone', bg: '#E3DDEC', steps: [
    s('habita', '01-splash', { hold: 0.9 }),
    s('habita', '02-onboarding', { tap: [0.5, 0.9] }),
    s('habita', '03-home', { tap: [0.42, 0.335] }),
    s('habita', '04-search', { tap: [0.5, 0.42] }),
    s('habita', '05-listing', { tap: [0.38, 0.69] }),
    s('habita', '06-verification', { tap: [0.5, 0.94] }),
    s('habita', '07-rent-plan', { tap: [0.75, 0.94] }),
    s('habita', '08-checkout', { tap: [0.6, 0.94] }),
    s('habita', '09-success', { hold: 1.3 }),
  ] },
  orin: { device: 'browser', bg: '#EDE3D6', url: 'app.orin.ai', steps: [
    s('orin', '01-connect-whatsapp', { tap: [0.62, 0.56] }),
    s('orin', '02-teach-orin', { tap: [0.83, 0.87] }),
    s('orin', '03-go-live', { tap: [0.785, 0.845] }),
    s('orin', '04-inbox-handover', { tap: [0.695, 0.915] }),
    s('orin', '05-inbox-replying', { tap: [0.69, 0.865] }),
    s('orin', '06-inbox-handed-back', { tap: [0.05, 0.36] }),
    s('orin', '07-agent-setup', { tap: [0.05, 0.32] }),
    s('orin', '08-analytics', { hold: 1.3 }),
  ] },
  pocketa: { device: 'phone', bg: '#D6ECDF', steps: [
    s('pocketa', '01-splash', { hold: 0.9 }),
    s('pocketa', '02-onboarding', { tap: [0.85, 0.917] }),
    s('pocketa', '03-home', { tap: [0.5, 0.2] }),
    s('pocketa', '04-balance', { tap: [0.1, 0.096] }),
    s('pocketa', '05-expense-amount', { tap: [0.5, 0.94] }),
    s('pocketa', '06-expense-saved', { tap: [0.5, 0.82] }),
    s('pocketa', '07-goals', { tap: [0.9, 0.1] }),
    s('pocketa', '08-goal-created', { hold: 1.3 }),
  ] },
  cartflow: { device: 'phone', bg: '#DDEFD6', steps: [
    s('cartflow', '03-home', { tap: [0.37, 0.43] }),
    s('cartflow', '04-vegies', { tap: [0.75, 0.62] }),
    s('cartflow', '05-add-to-cart', { tap: [0.63, 0.94] }),
    s('cartflow', '06-cart', { tap: [0.5, 0.89] }),
    s('cartflow', '07-checkout', { tap: [0.5, 0.83] }),
    s('cartflow', '08-profile', { hold: 1.3 }),
  ] },
  carecell: { device: 'phone', bg: '#F4DED7', steps: [
    s('carecell', '01-splash', { hold: 0.9 }),
    s('carecell', '02-onboarding', { tap: [0.5, 0.92] }),
    s('carecell', '03-dashboard', { tap: [0.75, 0.37] }),
    s('carecell', '05-log-pain', { scrollTo: 1, tap: [0.5, 0.947] }),
    s('carecell', '06-crisis-help', { scrollTo: 0.6, tap: [0.5, 0.475] }),
    s('carecell', '07-trends', { scrollTo: 0.7 }),
    s('carecell', '08-insight', { hold: 1.3 }),
  ] },
  forge: { device: 'browser', bg: '#E6DED3', url: 'forge-ai-ebon-six.vercel.app', steps: [
    s('forge', '01-home', { scrollTo: 0.185, tap: [0.39, 0.53] }),
    s('forge', '02-page', { scrollTo: 0.25, tap: [0.52, 0.88] }),
    s('forge', '03-page', { scrollTo: 0.6 }),
  ] },
  ventics: { device: 'browser', bg: '#EEE0D0', url: 'ventics.ai', steps: [
    s('ventics', '01-landing', { scrollTo: 0.3 }),
    s('ventics', '02-login', { tap: [0.745, 0.88] }),
    s('ventics', '03-onboarding-1', { tap: [0.71, 0.81] }),
    s('ventics', '04-onboarding-2', { tap: [0.71, 0.81] }),
    s('ventics', '05-dashboard', { tap: [0.6, 0.71] }),
    s('ventics', '06-upload', { tap: [0.88, 0.965] }),
    s('ventics', '07-generating', { tap: [0.88, 0.965] }),
    s('ventics', '08-result', { hold: 1.4 }),
  ] },
  qualityhub: { device: 'browser', bg: '#D7E8E3', url: 'qas-servicom-compliance-platform.vercel.app', steps: [
    s('qualityhub', '01-qualityhub', { scrollTo: 1 }),
    s('qualityhub', '02-qualityhub-s2', { tap: [0.09, 0.363] }),
    s('qualityhub', '03-qualityhub-s3', { tap: [0.08, 0.32] }),
    s('qualityhub', '04-qualityhub-s4', { hold: 1.3 }),
  ] },
  babasika: { device: 'browser', bg: '#F3E2BF', url: 'baba-sika.vercel.app', steps: [
    s('babasika', '01-babasika', { scrollTo: 1, tap: [0.5, 0.917] }),
    s('babasika', '02-babasika-s2', { tap: [0.965, 0.947] }),
    s('babasika', '03-babasika-s3', { tap: [0.5, 0.952] }),
    s('babasika', '04-babasika-s4', { hold: 1.3 }),
  ] },
  quickbill: { device: 'browser', bg: '#DAEFE5', url: 'quickbill-m-cord.onrender.com', steps: [
    s('quickbill', '01-quickbill', { hold: 1.4, scrollTo: 1 }),
  ] },
  smartajo: { device: 'browser', bg: '#E2ECDD', url: 'smartajo-seven.vercel.app', steps: [
    s('smartajo', '01-smartajo', { hold: 1.4, scrollTo: 1 }),
  ] },
  vale: { device: 'browser', bg: '#F0DFD6', url: 'vale-h7ne.vercel.app', steps: [
    s('vale', '01-vale', { tap: [0.48, 0.483] }),
    s('vale', '02-vale-s2', { tap: [0.55, 0.483] }),
    s('vale', '03-vale-s4', { hold: 1.4 }),
  ] },
};

module.exports = PROJECTS;
if (require.main === module) (async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const [name, cfg] of Object.entries(PROJECTS)) {
    if (only.length && !only.includes(name)) continue;
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
    await page.goto(`file://${__dirname}/render.html`);
    const total = await page.evaluate((c) => window.setup(c), cfg);
    const frames = Math.round(total * FPS);
    const fdir = `${R}/_frames/${name}`;
    fs.rmSync(fdir, { recursive: true, force: true });
    fs.mkdirSync(fdir, { recursive: true });
    for (let f = 0; f < frames; f++) {
      await page.evaluate((t) => window.render(t), f / FPS);
      await page.screenshot({ path: `${fdir}/${String(f).padStart(5, '0')}.png` });
    }
    await page.close();
    const base = path.join(OUT, name);
    const vf = 'scale=1080:-2:flags=lanczos';
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${fdir}/%05d.png`, '-vf', vf,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${base}.mp4`]);
    // Poster: a frame from the first screen's resting state
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${fdir}/${String(Math.min(frames - 1, 12)).padStart(5, '0')}.png`,
      '-vf', vf, '-quality', '80', `${base}-poster.webp`]);
    fs.rmSync(fdir, { recursive: true, force: true });
    const sz = (f) => Math.round(fs.statSync(f).size / 1024);
    console.log(`${name}: ${total.toFixed(1)}s, ${frames} frames, mp4 ${sz(base + '.mp4')}KB`);
  }
  await browser.close();
})();
