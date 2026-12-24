// KebunTrade: B2B agro and poultry marketplace between Suppliers and Traders (Malaysia).
import { icon, stars, photo, avatar, lineChart, page } from '../lib.mjs';

const K = '#15803d';
const listings = [
  [
    '🐔',
    'Live broiler chicken',
    '2.0–2.4 kg avg · 3,000 birds',
    'RM 7.20',
    '/ kg',
    'Ladang Ayam Sri Muda',
    'Selangor',
    ['#fef3c7', '#fde68a'],
    'Verified',
  ],
  [
    '🥚',
    'Grade A eggs (30 trays)',
    'Fresh daily · 900 eggs',
    'RM 13.50',
    '/ tray',
    'Telur Segar Bhd',
    'Johor',
    ['#ffedd5', '#fed7aa'],
    'Verified',
  ],
  [
    '🍍',
    'MD2 pineapple',
    'Size A · 1.4–1.8 kg',
    'RM 3.10',
    '/ kg',
    'Kebun Nanas Pontian',
    'Johor',
    ['#fef9c3', '#fde047'],
    '',
  ],
  [
    '🌶️',
    'Red chilli (cili merah)',
    'Grade 1 · 500 kg weekly',
    'RM 9.80',
    '/ kg',
    'Agro Cameron',
    'Pahang',
    ['#fee2e2', '#fca5a5'],
    'Verified',
  ],
  [
    '🍌',
    'Pisang berangan',
    '15 kg box · ripe in 3 days',
    'RM 42.00',
    '/ box',
    'Kebun Pak Mat',
    'Perak',
    ['#ecfccb', '#bef264'],
    '',
  ],
  [
    '🌽',
    'Sweet corn',
    'Fresh harvest · 2 tonnes',
    'RM 1.90',
    '/ kg',
    'Ladang Jagung Kedah',
    'Kedah',
    ['#fef3c7', '#facc15'],
    'Verified',
  ],
  [
    '🥬',
    'Sawi (choy sum)',
    'Hydroponic · 300 kg weekly',
    'RM 4.60',
    '/ kg',
    'GreenLeaf Hydro',
    'Selangor',
    ['#dcfce7', '#86efac'],
    '',
  ],
  [
    '🐐',
    'Goats, Boer cross',
    '25–35 kg · 40 heads',
    'RM 1,150',
    '/ head',
    'Ternakan Bukit Hijau',
    'Negeri Sembilan',
    ['#f5f5f4', '#d6d3d1'],
    'Verified',
  ],
];
const nav = `<div class="row between" style="padding:14px 44px;background:#fff;border-bottom:1px solid #e5e7eb">
  <div class="row g8"><span class="row" style="justify-content:center;width:34px;height:34px;border-radius:9px;background:${K};font-family:'Segoe UI Emoji';font-size:18px">🌱</span><span class="bb" style="font-size:20px;color:#14532d">Kebun<span style="color:#ca8a04">Trade</span></span></div>
  <div class="row g8" style="width:470px;border:1.5px solid ${K};border-radius:10px;padding:8px 8px 8px 14px;color:#9ca3af">${icon('search', 16)}<span class="grow">Search produce, poultry, livestock…</span><span class="btn" style="background:${K};color:#fff;padding:6px 14px">Search</span></div>
  <div class="row g20 md b" style="color:#374151"><span>Browse</span><span>Suppliers</span><span>Prices</span><span class="row g6">${icon('message', 16)} Enquiries</span><span class="btn" style="border:1.5px solid ${K};color:${K}">Post a listing</span></div></div>`;
const card = ([
  e,
  n,
  d,
  p,
  u,
  s,
  st,
  [a, b],
  v,
]) => `<div class="card" style="overflow:hidden">${photo(e, '100%', 128, a, b, 0.5, 0)}<div style="padding:12px 14px"><div class="b md trunc">${n}</div><div class="xs muted" style="margin-top:2px">${d}</div>
  <div style="margin-top:8px"><span class="bb lg" style="color:${K}">${p}</span><span class="xs muted"> ${u}</span></div>
  <div class="row g6 xs" style="margin-top:8px;padding-top:8px;border-top:1px solid #f3f4f6;color:#4b5563">${icon('pin', 12)}<span class="trunc grow">${s} · ${st}</span>${v ? `<span style="color:${K}">${icon('check', 13)}</span>` : ''}</div></div></div>`;

const market = page(`<div style="height:100%;background:#f6f8f6">${nav}
<div class="row g8" style="padding:12px 44px;background:#f0fdf4;border-bottom:1px solid #dcfce7;font-size:12px">${['🐔 Poultry', '🥚 Eggs', '🥬 Vegetables', '🍍 Fruits', '🐐 Livestock', '🌴 Palm oil', '🐟 Aquaculture', '🌾 Feed & inputs'].map((c, i) => `<span class="pill" style="padding:6px 12px;font-size:12px;${i === 0 ? `background:${K};color:#fff` : 'background:#fff;border:1px solid #d1fae5;color:#166534'}"><span style="font-family:'Segoe UI Emoji'">${c.split(' ')[0]}</span>${c.slice(c.indexOf(' '))}</span>`).join('')}</div>
<div class="row g20" style="padding:18px 44px;align-items:flex-start">
  <div class="card" style="width:230px;padding:16px">${[
    ['Category', ['Poultry', 'Eggs', 'Vegetables', 'Fruits']],
    ['State', ['Selangor', 'Johor', 'Perak', 'Pahang', 'Kedah']],
  ]
    .map(
      ([h, opts]) =>
        `<div class="b sm" style="margin-bottom:8px">${h}</div>${opts.map((o, i) => `<div class="row g8 sm" style="padding:4px 0"><span style="width:15px;height:15px;border-radius:4px;border:1.5px solid ${i < 2 ? K : '#d1d5db'};background:${i < 2 ? K : '#fff'}"></span>${o}</div>`).join('')}<div style="height:14px"></div>`,
    )
    .join('')}
  <div class="b sm">Supplier</div><div class="row g8 sm" style="padding:6px 0"><span style="width:15px;height:15px;border-radius:4px;background:${K}"></span>Verified only</div>
  <div style="margin-top:12px;padding:12px;border-radius:10px;background:#fefce8;border:1px solid #fef08a" class="xs"><div class="b sm" style="color:#854d0e">Today’s guide price</div><div class="row between" style="margin-top:6px"><span>Broiler, live</span><span class="b">RM 7.10/kg</span></div><div class="row between"><span>Eggs, grade A</span><span class="b">RM 13.20/tray</span></div></div></div>
  <div class="grow"><div class="row between" style="margin-bottom:12px"><div><div class="xl bb">Fresh listings</div><div class="sm muted">1,248 listings from 312 suppliers</div></div><span class="card row g6 sm" style="padding:7px 12px">Newest ${icon('down', 14)}</span></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">${listings.map(card).join('')}</div></div>
</div></div>`);

const detail = page(`<div style="height:100%;background:#f6f8f6">${nav}
<div style="padding:16px 44px"><div class="sm muted">Browse / Poultry / <span style="color:#111">Live broiler chicken</span></div>
<div class="row g24" style="margin-top:14px;align-items:flex-start">
  <div style="width:560px">${photo('🐔', '100%', 360, '#fef3c7', '#f59e0b', 0.45, 14)}<div class="row g10" style="margin-top:10px">${['🐔', '🏠', '🚚', '📋'].map((e) => photo(e, '100px', 74, '#fef9c3', '#fde68a', 0.5, 8)).join('')}</div></div>
  <div class="grow">
    <div class="row g8"><span class="pill" style="background:#dcfce7;color:#166534">${icon('check', 12)} Verified supplier</span><span class="pill" style="background:#fef3c7;color:#92400e">Ready 28 Dec</span></div>
    <div style="font-size:30px;font-weight:700;margin-top:10px">Live broiler chicken, 3,000 birds</div>
    <div class="row g8 sm muted" style="margin-top:4px">${icon('pin', 14)} Kuala Selangor, Selangor · Listed 2 hours ago</div>
    <div class="row g12" style="margin-top:14px;align-items:baseline"><span style="font-size:32px;font-weight:800;color:${K}">RM 7.20</span><span class="muted">per kg live weight</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px">${[
      ['Average weight', '2.0–2.4 kg'],
      ['Minimum order', '500 birds'],
      ['Age', '35 days'],
      ['Feed', 'Halal certified'],
      ['Delivery', 'Supplier lorry'],
      ['Payment', 'Bank transfer'],
    ]
      .map(
        ([l, v]) =>
          `<div class="card" style="padding:10px 12px"><div class="xs muted">${l}</div><div class="sm b">${v}</div></div>`,
      )
      .join('')}</div>
    <div class="row g10" style="margin-top:16px"><span class="btn grow" style="background:${K};color:#fff;padding:13px">${icon('message', 16)} Send enquiry</span><span class="btn" style="background:#22c55e;color:#fff;padding:13px">${icon('whatsapp', 16)} WhatsApp</span><span class="btn" style="border:1px solid #e5e7eb;background:#fff;padding:13px">${icon('heart', 16)}</span></div>
    <div class="card row g12" style="margin-top:16px;padding:14px">${avatar('SM', 44, '#14532d')}<div class="grow"><div class="b">Ladang Ayam Sri Muda</div><div class="row g6 xs muted">${stars(5, 11)} 4.8 · 64 deals · member since 2025</div></div><span class="sm b" style="color:${K}">View supplier →</span></div>
  </div></div></div></div>`);

const supplier = page(`<div class="row" style="height:100%;align-items:stretch">
<div class="col" style="width:220px;background:#052e16;color:#a7f3d0;padding:18px 12px">
  <div class="row g8" style="padding:0 8px 20px;color:#fff"><span style="font-family:'Segoe UI Emoji'">🌱</span><span class="bb">KebunTrade</span></div>
  ${[
    ['home', 'Overview'],
    ['box', 'My listings'],
    ['message', 'Enquiries'],
    ['truck', 'Deals'],
    ['bars', 'Market prices'],
    ['star', 'Supporter plan'],
    ['settings', 'Business profile'],
  ]
    .map(
      ([i, n]) =>
        `<div class="row g10 md" style="padding:10px;border-radius:8px;${n === 'Overview' ? 'background:#ffffff14;color:#fff;font-weight:600' : ''}">${icon(i, 16)}${n}</div>`,
    )
    .join('')}
  <div style="margin-top:auto" class="row g10">${avatar('SM', 30, '#16a34a')}<div><div class="sm b" style="color:#fff">Sri Muda Farm</div><div class="xs">Supplier</div></div></div></div>
<div class="grow" style="background:#f6f8f6;padding:20px 26px">
  <div class="row between"><div><div class="xl bb">Selamat pagi, Sri Muda Farm</div><div class="sm muted">Your listings and enquiries this week</div></div><span class="btn" style="background:${K};color:#fff">${icon('plus', 15)} New listing</span></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px">${[
    ['Active listings', '6'],
    ['Listing views', '2,418'],
    ['New enquiries', '14'],
    ['Deals this month', 'RM 86,300'],
  ]
    .map(
      ([l, v]) =>
        `<div class="card" style="padding:14px 16px"><div class="xs b muted">${l}</div><div class="xxl bb" style="margin-top:4px">${v}</div></div>`,
    )
    .join('')}</div>
  <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:16px;margin-top:16px">
    <div class="card"><div class="b" style="padding:14px 16px 4px">Latest enquiries</div>
    <table><tr><th>Trader</th><th>Listing</th><th>Quantity</th><th>Status</th></tr>${[
      ['Restoran Nasi Kandar Ali', 'Live broiler', '800 birds', 'New'],
      ['Pasar Borong Selayang', 'Live broiler', '1,500 birds', 'Negotiating'],
      ['Hotel Seri Pacific', 'Grade A eggs', '120 trays', 'New'],
      ['Kedai Ayam Hj. Musa', 'Live broiler', '500 birds', 'Agreed'],
      ['Catering Mawar', 'Live broiler', '300 birds', 'Declined'],
    ]
      .map(
        ([t, l, q, s]) =>
          `<tr><td class="b">${t}</td><td class="muted">${l}</td><td>${q}</td><td><span class="pill" style="${{ New: 'background:#dbeafe;color:#1e40af', Negotiating: 'background:#fef3c7;color:#92400e', Agreed: 'background:#dcfce7;color:#166534', Declined: 'background:#f3f4f6;color:#6b7280' }[s]}">${s}</span></td></tr>`,
      )
      .join('')}</table></div>
    <div class="card" style="padding:16px"><div class="row between"><span class="b">Broiler guide price</span><span class="xs muted">RM / kg, 12 weeks</span></div><div style="margin-top:14px">${lineChart([6.4, 6.6, 6.5, 6.8, 6.9, 6.7, 7.0, 7.1, 6.9, 7.2, 7.1, 7.2], 420, 170, K)}</div>
    <div class="row between sm" style="margin-top:10px;padding-top:10px;border-top:1px solid #f3f4f6"><span class="muted">Your price</span><span class="b" style="color:${K}">RM 7.20 · on the market rate</span></div></div>
  </div>
</div></div>`);

const mobile =
  page(`<div style="height:100%;background:#f6f8f6;padding-top:46px"><div class="row between" style="padding:8px 16px"><span class="bb lg" style="color:#14532d">Kebun<span style="color:#ca8a04">Trade</span></span><span class="row g12">${icon('message', 20)}${icon('user', 20)}</span></div>
<div class="row g8 card" style="margin:6px 16px;padding:10px 12px;color:#9ca3af">${icon('search', 16)} Search produce, poultry…</div>
<div class="row g8" style="padding:8px 16px;overflow:hidden">${['🐔', '🥚', '🥬', '🍍', '🐐'].map((e, i) => `<span class="ph" style="flex:none;width:58px;height:58px;font-size:28px;background:${i ? '#fff' : '#dcfce7'};border:1px solid ${i ? '#e5e7eb' : K}">${e}</span>`).join('')}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:8px 16px">${listings.slice(0, 4).map(card).join('')}</div></div>`);

export default {
  id: 'kebuntrade',
  bg: ['#eef5f9', '#dcebf3'],
  screens: {
    market: { kind: 'desktop', html: market },
    detail: { kind: 'desktop', html: detail },
    supplier: { kind: 'desktop', html: supplier },
    mobile: { kind: 'mobile', html: mobile },
  },
  scenes: {
    hero: { type: 'devices', laptop: 'market', back: 'supplier', phone: 'mobile' },
    '01': { type: 'desktop', screen: 'market' },
    '02': { type: 'desktop', screen: 'detail' },
    '03': { type: 'desktop', screen: 'supplier' },
  },
};
