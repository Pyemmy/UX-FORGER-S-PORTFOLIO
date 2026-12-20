// Renders the link-preview image: node scripts/og/render.cjs  →  public/og-image.jpg (1200 × 630)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + path.join(__dirname, 'og.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'og.png') });
  require('child_process').execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(__dirname, 'og.png'), '-q:v', '3', path.join(__dirname, '..', '..', 'public', 'og-image.jpg')]);
  require('fs').rmSync(path.join(__dirname, 'og.png'));
  await b.close();
})();
