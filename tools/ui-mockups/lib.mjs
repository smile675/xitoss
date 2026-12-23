// Shared building blocks for the sample UI screens: base CSS, icons, charts, photo tiles.
// Everything here is invented sample content (see README.md).

export const css = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%}
body{font-family:"Segoe UI",Inter,system-ui,sans-serif;font-size:14px;color:#1f2937;background:#f5f7fa;-webkit-font-smoothing:antialiased;overflow:hidden}
.mono{font-family:Consolas,"Cascadia Mono",monospace}
.row{display:flex;align-items:center}
.col{display:flex;flex-direction:column}
.between{justify-content:space-between}
.wrap{flex-wrap:wrap}
.g4{gap:4px}.g6{gap:6px}.g8{gap:8px}.g10{gap:10px}.g12{gap:12px}.g16{gap:16px}.g20{gap:20px}.g24{gap:24px}
.grow{flex:1;min-width:0}
.b{font-weight:600}.bb{font-weight:700}
.muted{color:#6b7280}.faint{color:#9ca3af}
.xs{font-size:11px}.sm{font-size:12px}.md{font-size:13px}.lg{font-size:16px}.xl{font-size:20px}.xxl{font-size:26px}
.card{background:#fff;border:1px solid #e5e7eb;border-radius:12px}
.pill{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:600}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px;padding:9px 16px;font-weight:600;font-size:13px}
.ico{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ph{display:flex;align-items:center;justify-content:center;border-radius:10px;overflow:hidden;font-family:"Segoe UI Emoji","Apple Color Emoji",sans-serif}
table{border-collapse:collapse;width:100%}
th{font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:#6b7280;font-weight:600;text-align:left;padding:10px 12px;border-bottom:1px solid #e5e7eb}
td{padding:11px 12px;border-bottom:1px solid #f0f2f5;font-size:13px}
.trunc{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`;

const paths = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L22 7H5.1"/>',
  home: '<path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  bars: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-9"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  users:
    '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  userPlus:
    '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M19 8v6M16 11h6"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  heart:
    '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  wallet:
    '<path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  truck:
    '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.7a1 1 0 0 0-.2-.6l-3.5-4.4A1 1 0 0 0 17.5 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  tag: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  whatsapp:
    '<path d="M3 21l1.7-5A9 9 0 1 1 8 19.4z"/><path d="M9 10a1 1 0 0 0 1 1 5 5 0 0 0 3 3 1 1 0 0 0 1 1"/>',
  receipt:
    '<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
};

/** an inline Lucide-style line icon */
export const icon = (name, size = 18, style = '') =>
  `<svg class="ico" viewBox="0 0 24 24" style="width:${size}px;height:${size}px;${style}">${paths[name] ?? ''}</svg>`;

/** five stars, `n` filled */
export const stars = (n = 5, size = 12, color = '#f59e0b') =>
  `<span class="row" style="gap:1px">${Array.from(
    { length: 5 },
    (_, i) =>
      `<svg viewBox="0 0 24 24" style="width:${size}px;height:${size}px;fill:${i < n ? color : '#e5e7eb'}"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>`,
  ).join('')}</span>`;

const px = (v) => (typeof v === 'number' ? `${v}px` : v);

/** a "photo": an emoji on a soft gradient (stand-in for product pictures) */
export const photo = (emoji, w, h, from = '#eef2f6', to = '#dde5ee', size = 0.5, radius = 10) =>
  `<div class="ph" style="width:${px(w)};height:${px(h)};flex:none;border-radius:${radius}px;background:linear-gradient(145deg,${from},${to});font-size:${
    typeof h === 'number' ? Math.round(h * size) : 48
  }px">${emoji}</div>`;

/** a round avatar with initials */
export const avatar = (initials, size = 32, bg = '#156a87', fg = '#fff') =>
  `<div class="row" style="justify-content:center;flex:none;width:${size}px;height:${size}px;border-radius:50%;background:${bg};color:${fg};font-weight:700;font-size:${Math.round(
    size * 0.38,
  )}px">${initials}</div>`;

/** a smooth area/line chart as SVG */
export function lineChart(values, w, h, color, { fill = true, grid = true, labels = [] } = {}) {
  const max = Math.max(...values) * 1.15;
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [i * step, h - (v / max) * h]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const gridLines = grid
    ? [0.25, 0.5, 0.75]
        .map((f) => `<line x1="0" x2="${w}" y1="${h * f}" y2="${h * f}" stroke="#eef0f3"/>`)
        .join('')
    : '';
  const lab = labels
    .map(
      (l, i) =>
        `<text x="${i * step}" y="${h + 16}" font-size="10" fill="#9ca3af" text-anchor="middle">${l}</text>`,
    )
    .join('');
  const id = `g${Math.round(values[0] * 7 + w)}`;
  return `<svg width="${w}" height="${h + (labels.length ? 20 : 0)}" style="overflow:visible"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".25"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>${gridLines}${
    fill ? `<path d="${d} L${w},${h} L0,${h} Z" fill="url(#${id})"/>` : ''
  }<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${pts
    .filter((_, i) => i === pts.length - 1)
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`,
    )
    .join('')}${lab}</svg>`;
}

/** vertical bar chart as SVG */
export function barChart(
  values,
  w,
  h,
  color,
  { highlight = -1, accent = '#f59e0b', labels = [] } = {},
) {
  const max = Math.max(...values) * 1.1;
  const gap = 0.35;
  const bw = w / values.length;
  const bars = values
    .map((v, i) => {
      const bh = (v / max) * h;
      return `<rect x="${i * bw + (bw * gap) / 2}" y="${h - bh}" width="${bw * (1 - gap)}" height="${bh}" rx="4" fill="${
        i === highlight ? accent : color
      }"/>`;
    })
    .join('');
  const lab = labels
    .map(
      (l, i) =>
        `<text x="${i * bw + bw / 2}" y="${h + 15}" font-size="10" fill="#9ca3af" text-anchor="middle">${l}</text>`,
    )
    .join('');
  return `<svg width="${w}" height="${h + (labels.length ? 20 : 0)}">${bars}${lab}</svg>`;
}

/** a donut chart as SVG */
export function donut(parts, size, thickness = 14) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let offset = 0;
  const arcs = parts
    .map((p) => {
      const len = (p.value / total) * c;
      const arc = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${thickness}" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`;
      offset += len;
      return arc;
    })
    .join('');
  return `<svg width="${size}" height="${size}">${arcs}</svg>`;
}

/** a deterministic QR-like code */
export function qr(size, color = '#0b1220') {
  const n = 25;
  const q = size / n;
  const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  let cells = '';
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (!finder(x, y) && (x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0)
        cells += `<rect x="${x * q}" y="${y * q}" width="${q}" height="${q}"/>`;
  const f = (x, y) =>
    `<rect x="${x * q + q / 2}" y="${y * q + q / 2}" width="${q * 6}" height="${q * 6}" fill="none" stroke="${color}" stroke-width="${q}"/><rect x="${(x + 2) * q}" y="${(y + 2) * q}" width="${q * 3}" height="${q * 3}"/>`;
  return `<svg width="${size}" height="${size}" fill="${color}">${cells}${f(0, 0)}${f(n - 7, 0)}${f(0, n - 7)}</svg>`;
}

/** wrap a screen body in a full HTML document */
export const page = (body, extraCss = '') =>
  `<!doctype html><html><head><meta charset="utf-8"><style>${css}${extraCss}</style></head><body>${body}</body></html>`;
