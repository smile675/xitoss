// Xitoss Distributor: public product website + staff panel (modelled on the owner's build).
import { icon, stars, photo, avatar, lineChart, barChart, donut, page } from '../lib.mjs';

const G = '#0f5d4e'; // the client's brand green (customisable per client)
const products = [
  ['🕶️', 'Specs', 'NovaVision Slim Frame', 'Min. order 10', '#f1f5f9', '#e2e8f0'],
  ['🎾', 'Sports', 'Tennis Racket Pro 270', 'Min. order 5', '#fef3c7', '#fde68a'],
  ['🏋️', 'Gym equipment', 'Olympic Plate Set 20 kg', 'Min. order 2', '#e0f2fe', '#bae6fd'],
  ['👓', 'Specs', 'PrecisionLite Eyeglasses', 'Min. order 20', '#fce7f3', '#fbcfe8'],
  ['👟', 'Shoes', 'StrideRun Trainers', 'Min. order 12', '#ecfccb', '#d9f99d'],
  ['🧴', 'Perfume', 'Oud Royale 100 ml', 'Min. order 24', '#ede9fe', '#ddd6fe'],
  ['👕', 'T-shirt', 'Cotton Crew Tee (pack of 6)', 'Min. order 10', '#ffedd5', '#fed7aa'],
  ['⌚', 'Accessories', 'Pulse Smart Watch S2', 'Min. order 6', '#e0e7ff', '#c7d2fe'],
];
const prices = ['20.00', '185.00', '240.00', '32.50', '96.00', '58.00', '45.00', '149.00'];

const topbar = `<div class="row between" style="background:${G};color:#d1fae5;padding:7px 40px;font-size:12px">
  <span class="row g12">${icon('phone', 13)} +60 3-2201 4410 <span>·</span> ${icon('mail', 13)} sales@marigold-dist.com</span>
  <span class="row g6">${icon('user', 13)} Staff panel</span></div>`;
const nav = `<div class="row between" style="background:#fff;padding:16px 40px;border-bottom:1px solid #e5e7eb">
  <div class="row g10"><div class="row" style="justify-content:center;width:34px;height:34px;border-radius:9px;background:${G};color:#fff;font-weight:800">M</div><span class="bb" style="font-size:19px;color:${G};letter-spacing:.02em">MARIGOLD</span></div>
  <div class="row g8" style="width:420px;border:1px solid #e5e7eb;border-radius:999px;padding:9px 16px;color:#9ca3af">${icon('search', 16)} Search products…</div>
  <div class="row g24 b md" style="color:#374151"><span style="color:${G}">Products</span><span>Blogs</span><span>Gallery</span><span>Team</span><span>Contact</span><span class="row g6">${icon('cart', 16)} Cart <span class="pill" style="background:${G};color:#fff;padding:1px 7px">3</span></span></div></div>`;

const card = (p, i) => `<div class="card" style="overflow:hidden">
  ${photo(p[0], '100%', 150, p[4], p[5], 0.42, 0)}
  <div style="padding:12px 14px 14px"><div class="xs b" style="color:${G};text-transform:uppercase;letter-spacing:.06em">${p[1]}</div>
  <div class="b md trunc" style="margin-top:4px">${p[2]}</div><div style="margin-top:6px">${stars(5 - (i % 3 === 2 ? 1 : 0))}</div>
  <div class="row between" style="margin-top:8px"><span class="bb lg" style="color:${G}">MYR ${prices[i]}</span><span class="xs muted">${p[3]}</span></div></div></div>`;

const storefront = page(`${topbar}${nav}
<div class="row" style="align-items:flex-start;gap:24px;padding:24px 40px">
  <div class="card" style="width:230px;padding:16px">
    <div class="row g8 b sm" style="color:${G};text-transform:uppercase;letter-spacing:.05em">${icon('filter', 14)} Filter by category</div>
    ${[
      ['All categories', '🗂️', 148],
      ['Specs', '🕶️', 36],
      ['Gym equipment', '🏋️', 18],
      ['T-shirt', '👕', 22],
      ['Perfume', '🧴', 14],
      ['Sports', '🎾', 27],
      ['Shoes', '👟', 31],
    ]
      .map(
        ([n, e, c], i) =>
          `<div class="row between" style="margin-top:8px;padding:9px 10px;border-radius:8px;${i === 0 ? `background:#ecfdf5;color:${G};font-weight:600` : ''}"><span class="row g8"><span class="ph" style="width:26px;height:26px;background:#f3f4f6;font-size:15px;border-radius:6px">${e}</span>${n}</span><span class="xs faint">${c}</span></div>`,
      )
      .join('')}
    <div style="margin-top:18px;padding:14px;border-radius:10px;background:${G};color:#fff"><div class="b">Bulk order?</div><div class="xs" style="opacity:.8;margin-top:4px">Send a request and our sales team will quote within the day.</div><div class="btn" style="margin-top:10px;background:#fff;color:${G};padding:7px 12px">Request a quote</div></div>
  </div>
  <div class="grow"><div class="row between" style="margin-bottom:14px"><div><div class="xl bb">All products</div><div class="sm muted">Showing 8 of 148 products</div></div><div class="row g8 sm muted">Sort by <span class="card row g6" style="padding:6px 10px;color:#111">Newest ${icon('down', 14)}</span></div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${products.map(card).join('')}</div></div>
</div>`);

const home = page(`${topbar}${nav}
<div class="row" style="align-items:flex-start;gap:24px;padding:24px 40px">
  <div class="card" style="width:230px;padding:10px">${['Specs', 'T-shirt', 'Perfume', 'Shoes', 'Sports', 'Gym equipment', 'Accessories'].map((n) => `<div class="row between md" style="padding:10px">${n}${icon('chevron', 14, 'color:#9ca3af')}</div>`).join('')}</div>
  <div class="grow col g20">
    <div style="position:relative;overflow:hidden;border-radius:16px;background:linear-gradient(120deg,#ecfdf5,#d1fae5);padding:44px 48px;height:270px">
      <div style="position:absolute;right:-40px;top:-60px;width:260px;height:260px;border-radius:50%;background:#a7f3d0;opacity:.5"></div>
      <div style="position:absolute;right:120px;bottom:-80px;width:200px;height:200px;border-radius:50%;background:#fde68a;opacity:.45"></div>
      <div class="pill" style="background:#fff;color:${G}">New season stock</div>
      <div style="font-size:36px;font-weight:800;color:#064e3b;margin-top:14px">Ready to start?</div>
      <div class="muted" style="margin-top:8px;max-width:420px">Discover our range of quality products and start your profitable journey with Marigold.</div>
      <div class="row g10" style="margin-top:20px"><span class="btn" style="background:${G};color:#fff">${icon('box', 15)} View products</span><span class="btn" style="border:1.5px solid ${G};color:${G}">${icon('mail', 15)} Contact us</span></div>
      <div style="position:absolute;right:70px;top:50px;font-size:120px;font-family:'Segoe UI Emoji'">🕶️</div>
    </div>
    <div class="row between"><div class="lg bb" style="border-left:4px solid ${G};padding-left:10px">New arrivals</div><span class="sm b" style="color:${G}">See all →</span></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${products.slice(0, 4).map(card).join('')}</div>
  </div></div>`);

const side = (
  active,
) => `<div class="col" style="width:220px;background:#0b1f1a;color:#a7c4bc;padding:18px 12px;height:100%">
  <div class="row g10" style="padding:0 8px 18px;color:#fff"><div class="row" style="justify-content:center;width:30px;height:30px;border-radius:8px;background:#10b981;font-weight:800">M</div><span class="bb">Staff panel</span></div>
  ${[
    ['home', 'Dashboard'],
    ['cart', 'Sales operations'],
    ['box', 'Products'],
    ['users', 'Customers'],
    ['user', 'Employees'],
    ['wallet', 'Financial settings'],
    ['bars', 'Reports'],
    ['settings', 'System control'],
  ]
    .map(
      ([i, n]) =>
        `<div class="row g10 md" style="padding:10px;border-radius:8px;${n === active ? 'background:#10b98122;color:#6ee7b7;font-weight:600' : ''}">${icon(i, 16)}${n}</div>`,
    )
    .join('')}
  <div style="margin-top:auto;padding:12px;border-radius:10px;background:#ffffff0d" class="row g10">${avatar('AR', 30, '#10b981')}<div><div class="sm b" style="color:#fff">Aisyah Rahim</div><div class="xs">Sales manager</div></div></div></div>`;
const head = (
  title,
  sub,
) => `<div class="row between" style="padding:18px 28px;background:#fff;border-bottom:1px solid #e5e7eb">
  <div><div class="xl bb">${title}</div><div class="sm muted">${sub}</div></div>
  <div class="row g12"><div class="row g8 card" style="padding:8px 12px;width:240px;color:#9ca3af">${icon('search', 15)} Search…</div><div class="card row" style="padding:8px;position:relative">${icon('bell', 17)}<span style="position:absolute;top:5px;right:6px;width:7px;height:7px;border-radius:50%;background:#ef4444"></span></div><span class="btn" style="background:${G};color:#fff">${icon('plus', 15)} New order</span></div></div>`;

const kpi = (
  label,
  value,
  delta,
  color,
  ic,
) => `<div class="card" style="padding:16px 18px"><div class="row between"><span class="xs b muted" style="text-transform:uppercase;letter-spacing:.05em">${label}</span><span class="row" style="justify-content:center;width:30px;height:30px;border-radius:8px;background:${color}1a;color:${color}">${icon(ic, 16)}</span></div>
  <div class="mono" style="font-size:26px;font-weight:700;margin-top:6px">${value}</div><div class="xs" style="margin-top:4px;color:${delta.startsWith('-') ? '#dc2626' : '#059669'}">${delta} vs last month</div></div>`;

const statusPill = (s) =>
  ({
    Delivered: '<span class="pill" style="background:#d1fae5;color:#065f46">Delivered</span>',
    'In transit': '<span class="pill" style="background:#dbeafe;color:#1e40af">In transit</span>',
    Pending: '<span class="pill" style="background:#fef3c7;color:#92400e">Pending</span>',
    Packed: '<span class="pill" style="background:#ede9fe;color:#5b21b6">Packed</span>',
    Returned: '<span class="pill" style="background:#fee2e2;color:#991b1b">Returned</span>',
  })[s];

const orders = [
  ['SO-24081', 'Kedai Optik Jaya', 'NovaVision Slim Frame ×40', '800.00', 'Delivered', 'Hafiz'],
  [
    'SO-24080',
    'SportZone Shah Alam',
    'Tennis Racket Pro 270 ×10',
    '1,850.00',
    'In transit',
    'Mei Ling',
  ],
  ['SO-24079', 'FitHub Gym Supplies', 'Olympic Plate Set ×6', '1,440.00', 'Packed', 'Hafiz'],
  ['SO-24078', 'Wangian Murni', 'Oud Royale 100 ml ×48', '2,784.00', 'Pending', 'Arun'],
  ['SO-24077', 'Kasut Gemilang', 'StrideRun Trainers ×24', '2,304.00', 'Delivered', 'Mei Ling'],
  ['SO-24076', 'Optik Vision Plus', 'PrecisionLite ×20', '650.00', 'Returned', 'Arun'],
];

const dashboard =
  page(`<div class="row" style="height:100%;align-items:stretch">${side('Dashboard')}
<div class="grow col" style="background:#f5f7f6">${head('Good morning, Aisyah', 'Here is what is happening with sales today, 23 Dec')}
<div class="col g16" style="padding:22px 28px">
  <div class="card row g10 sm" style="padding:10px 14px;border-color:#fde68a;background:#fffbeb"><span class="b" style="color:#92400e">Needs attention</span><span class="pill" style="background:#fff;color:#b45309;border:1px solid #fcd34d">4 low-stock items</span><span class="pill" style="background:#fff;color:#1d4ed8;border:1px solid #bfdbfe">2 credit limits reached</span><span class="pill" style="background:#fff;color:#b91c1c;border:1px solid #fecaca">1 return to inspect</span></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${kpi('Sales this month', 'MYR 84,435', '+12.4%', '#059669', 'chart')}${kpi('Orders', '312', '+8.1%', '#2563eb', 'cart')}${kpi('Returns', 'MYR 1,245', '-2.3%', '#dc2626', 'receipt')}${kpi('Quote requests', '18', '+5 new', '#d97706', 'message')}</div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px">
    <div class="card" style="padding:18px"><div class="row between"><div><div class="b">Sales trajectory</div><div class="xs muted">Last 12 months, MYR</div></div><div class="row g6 xs"><span class="pill" style="background:#ecfdf5;color:${G}">Monthly</span><span class="pill" style="color:#6b7280">Weekly</span></div></div>
    <div style="margin-top:14px">${lineChart([42, 48, 45, 53, 51, 58, 62, 60, 68, 72, 79, 84], 640, 190, '#059669', { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] })}</div></div>
    <div class="card" style="padding:18px"><div class="b">Sales by category</div><div class="row g16" style="margin-top:16px">${donut(
      [
        { value: 34, color: '#059669' },
        { value: 22, color: '#2563eb' },
        { value: 18, color: '#f59e0b' },
        { value: 14, color: '#8b5cf6' },
        { value: 12, color: '#cbd5e1' },
      ],
      130,
      18,
    )}<div class="col g8 sm">${[
      ['Specs', '#059669', '34%'],
      ['Sports', '#2563eb', '22%'],
      ['Shoes', '#f59e0b', '18%'],
      ['Perfume', '#8b5cf6', '14%'],
      ['Other', '#cbd5e1', '12%'],
    ]
      .map(
        ([n, c, v]) =>
          `<div class="row g8"><span style="width:9px;height:9px;border-radius:3px;background:${c}"></span><span class="grow">${n}</span><span class="b">${v}</span></div>`,
      )
      .join('')}</div></div>
    <div class="row between sm" style="margin-top:16px;padding-top:12px;border-top:1px solid #f0f2f5"><span class="muted">Top seller</span><span class="b">NovaVision Slim Frame</span></div></div>
  </div>
  <div class="card"><div class="row between" style="padding:14px 16px"><span class="b">Recent orders</span><span class="sm b" style="color:${G}">View all</span></div>
  <table><tr><th>Order</th><th>Customer</th><th>Items</th><th>Amount (MYR)</th><th>Status</th><th>Sales rep</th></tr>${orders
    .slice(0, 4)
    .map(
      (o) =>
        `<tr><td class="mono b">${o[0]}</td><td class="b">${o[1]}</td><td class="muted">${o[2]}</td><td class="mono">${o[3]}</td><td>${statusPill(o[4])}</td><td>${o[5]}</td></tr>`,
    )
    .join('')}</table></div>
</div></div></div>`);

const operations =
  page(`<div class="row" style="height:100%;align-items:stretch">${side('Sales operations')}
<div class="grow col" style="background:#f5f7f6">${head('Sales operations', 'Orders, deliveries and returns')}
<div class="col g16" style="padding:22px 28px">
  <div class="row g8">${['All 312', 'Pending 14', 'Packed 9', 'In transit 21', 'Delivered 262', 'Returned 6'].map((t, i) => `<span class="pill" style="padding:7px 14px;font-size:12px;${i === 0 ? `background:${G};color:#fff` : 'background:#fff;border:1px solid #e5e7eb;color:#374151'}">${t}</span>`).join('')}<span class="grow"></span><span class="card row g6 sm" style="padding:7px 12px">${icon('calendar', 14)} 1 Dec – 23 Dec</span><span class="card row g6 sm" style="padding:7px 12px">${icon('file', 14)} Export</span></div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px">
    <div class="card"><table><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th><th>Rep</th></tr>${orders.map((o) => `<tr><td><div class="mono b">${o[0]}</div><div class="xs muted">${o[2]}</div></td><td class="b">${o[1]}</td><td class="mono">MYR ${o[3]}</td><td>${statusPill(o[4])}</td><td class="row g6">${avatar(o[5].slice(0, 2).toUpperCase(), 24, '#334155')}${o[5]}</td></tr>`).join('')}</table></div>
    <div class="col g16">
      <div class="card" style="padding:16px"><div class="row between"><span class="b">SO-24080</span>${statusPill('In transit')}</div><div class="sm muted" style="margin-top:4px">SportZone Shah Alam · MYR 1,850.00</div>
      <div class="col g10" style="margin-top:14px">${[
        ['Order confirmed', '20 Dec, 10:12', 1],
        ['Packed at warehouse', '21 Dec, 15:40', 1],
        ['Out for delivery', '23 Dec, 09:05', 1],
        ['Delivered', 'Expected today', 0],
      ]
        .map(
          ([t, d, done]) =>
            `<div class="row g10"><span class="row" style="justify-content:center;width:22px;height:22px;border-radius:50%;background:${done ? '#059669' : '#e5e7eb'};color:#fff">${done ? icon('check', 13) : ''}</span><div class="grow"><div class="sm b">${t}</div><div class="xs muted">${d}</div></div></div>`,
        )
        .join('')}</div></div>
      <div class="card" style="padding:16px"><div class="b">Sales by rep, December</div><div style="margin-top:12px">${barChart([28, 22, 19, 15], 300, 110, '#a7f3d0', { highlight: 0, accent: '#059669', labels: ['Mei Ling', 'Hafiz', 'Arun', 'Siti'] })}</div></div>
    </div>
  </div>
</div></div></div>`);

export default {
  id: 'xitoss-distributor',
  bg: ['#eef5f9', '#dcebf3'],
  screens: {
    storefront: { kind: 'desktop', html: storefront },
    home: { kind: 'desktop', html: home },
    dashboard: { kind: 'desktop', html: dashboard },
    operations: { kind: 'desktop', html: operations },
  },
  scenes: {
    hero: { type: 'devices', laptop: 'storefront', tablet: 'home', back: 'dashboard' },
    '01': { type: 'desktop', screen: 'storefront' },
    '02': { type: 'desktop', screen: 'dashboard' },
    '03': { type: 'desktop', screen: 'operations' },
  },
};
