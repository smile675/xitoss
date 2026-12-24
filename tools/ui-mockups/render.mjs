// Renders the sample UI screens to public/images/products/<id>-hero.webp and <id>-01..03.webp.
// Usage: node tools/ui-mockups/render.mjs [product-id ...]   (needs Google Chrome installed)
import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const out = join(here, '.out');
const dest = join(root, 'public/images/products');
mkdirSync(out, { recursive: true });

const CHROME =
  process.env.CHROME_PATH ??
  (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : 'google-chrome');

// ---------------------------------------------------------------- scenes
const shadow = 'box-shadow:0 30px 60px -20px rgb(15 23 42/.35),0 12px 24px -12px rgb(15 23 42/.25)';
const laptop = (
  src,
  x,
  y,
  w,
) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px">
  <div style="background:#111827;border-radius:18px 18px 4px 4px;padding:${w * 0.018}px;${shadow}"><img src="${src}" style="display:block;width:100%;border-radius:4px"></div>
  <div style="height:${w * 0.028}px;margin:0 -${w * 0.06}px;background:linear-gradient(#d1d5db,#9ca3af);border-radius:0 0 18px 18px"></div>
  <div style="width:18%;height:${w * 0.008}px;margin:-${w * 0.028}px auto 0;background:#6b7280;border-radius:0 0 8px 8px"></div></div>`;
const tablet = (src, x, y, w) =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#0f172a;border-radius:${w * 0.04}px;padding:${w * 0.03}px;${shadow}"><img src="${src}" style="display:block;width:100%;border-radius:6px"></div>`;
const monitor = (src, x, y, w) =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#1f2937;border-radius:16px;padding:${w * 0.02}px;${shadow}"><img src="${src}" style="display:block;width:100%;border-radius:4px"></div>`;
const phone = (src, x, y, w, rot = 0) =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg);background:#0b1220;border-radius:${w * 0.16}px;padding:${w * 0.035}px;${shadow}"><img src="${src}" style="display:block;width:100%;border-radius:${w * 0.13}px"><div style="position:absolute;top:${w * 0.065}px;left:50%;translate:-50% 0;width:28%;height:${w * 0.075}px;border-radius:99px;background:#0b1220"></div></div>`;

function sceneHtml(product, scene, png) {
  const [from, to] = product.bg;
  const bg = `background:radial-gradient(circle at 15% 10%,${from},transparent 60%),radial-gradient(circle at 90% 90%,${to},transparent 55%),linear-gradient(135deg,${from},${to})`;
  let body = '';
  if (scene.type === 'desktop')
    body = `<img src="${png(scene.screen)}" style="width:1600px;height:1000px;display:block">`;
  if (scene.type === 'devices') {
    const { laptop: l, tablet: t, back: b, phone: p } = scene;
    if (b) body += monitor(png(b), 40, 50, 760);
    if (l) {
      const [x, y, w] = b ? [680, 250, 860] : t ? [560, 120, 980] : [330, 110, 1000];
      body += laptop(png(l), x, y, w);
    }
    if (t) body += tablet(png(t), 70, b ? 430 : 330, 640);
    if (p) body += phone(png(p), l && !t ? 120 : 1260, l && !t ? 300 : 420, 270, l && !t ? -4 : 3);
  }
  if (scene.type === 'phones') {
    const s = scene.screens.map(png);
    if (s.length === 1) body += phone(s[0], 620, 60, 360, 0);
    if (s.length === 2) body += phone(s[0], 430, 90, 340, -4) + phone(s[1], 830, 90, 340, 4);
    if (s.length === 3)
      body +=
        phone(s[0], 330, 170, 330, -6) +
        phone(s[2], 940, 170, 330, 6) +
        phone(s[1], 625, 70, 360, 0);
  }
  if (scene.type === 'phone-feature') {
    // a large phone on the left, a short caption on the right
    const c = scene.color ?? '#0b1220';
    body += phone(png(scene.screen), 230, 70, 420, -3);
    body += `<div style="position:absolute;left:820px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;font-family:'Segoe UI',sans-serif;color:#0b1220">
      <div style="font-size:22px;font-weight:700;letter-spacing:.14em;color:${c}">${scene.kicker ?? ''}</div>
      <div style="font-size:64px;font-weight:700;line-height:1.08;margin-top:16px">${scene.title}</div>
      <div style="margin-top:30px;display:flex;flex-direction:column;gap:18px">${(
        scene.points ?? []
      )
        .map(
          (t) =>
            `<div style="display:flex;gap:16px;align-items:center;font-size:28px;color:#334155"><span style="flex:none;width:36px;height:36px;border-radius:50%;background:${c};color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px">✓</span>${t}</div>`,
        )
        .join('')}</div></div>`;
  }
  if (scene.type === 'phone+desktop') {
    body += tablet(png(scene.desktop), 70, 120, 1080);
    body += phone(png(scene.phone), 1180, 170, 340, 2);
  }
  return `<!doctype html><html><body style="margin:0;width:1600px;height:1000px;position:relative;overflow:hidden;${bg}">${body}</body></html>`;
}

// ---------------------------------------------------------------- chrome
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = join(tmpdir(), 'xitoss-ui-mockups-chrome');
const port = 9341;
const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  'about:blank',
]);
let targets;
for (let i = 0; i < 50 && !targets; i++) {
  await sleep(200);
  targets = await fetch(`http://127.0.0.1:${port}/json`)
    .then((r) => r.json())
    .catch(() => undefined);
}
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, (m) =>
      m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result),
    );
    ws.send(JSON.stringify({ id, method, params }));
  });

async function shoot(htmlFile, width, height, scale, format, file) {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: scale,
    mobile: false,
  });
  await send('Page.navigate', { url: pathToFileURL(htmlFile).href });
  await sleep(700);
  const { data } = await send('Page.captureScreenshot', {
    format,
    ...(format === 'webp' ? { quality: 84 } : {}),
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });
  writeFileSync(file, Buffer.from(data, 'base64'));
}

// ---------------------------------------------------------------- run
const only = process.argv.slice(2);
const modules = readdirSync(join(here, 'screens')).filter((f) => f.endsWith('.mjs'));
try {
  for (const f of modules) {
    const product = (await import(pathToFileURL(join(here, 'screens', f)).href)).default;
    if (only.length && !only.includes(product.id)) continue;
    const png = (name) => `${product.id}--${name}.png`;
    for (const [name, screen] of Object.entries(product.screens)) {
      const html = join(out, `${product.id}--${name}.html`);
      writeFileSync(html, screen.html);
      if (screen.kind === 'mobile') await shoot(html, 390, 844, 2, 'png', join(out, png(name)));
      else await shoot(html, 1440, 900, 1600 / 1440, 'png', join(out, png(name)));
    }
    for (const [name, scene] of Object.entries(product.scenes)) {
      const html = join(out, `${product.id}--scene-${name}.html`);
      writeFileSync(html, sceneHtml(product, scene, png));
      const file = join(dest, `${product.id}-${name}.webp`);
      await shoot(html, 1600, 1000, 1, 'webp', file);
      console.log('wrote', file.slice(root.length + 1));
    }
  }
} finally {
  ws.close();
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
}
