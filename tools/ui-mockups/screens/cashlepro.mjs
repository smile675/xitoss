// CashlePro: mobile POS with basic accounting, for small retail vendors.
import { icon, photo, avatar, barChart, lineChart, page } from '../lib.mjs';

const O = '#c2410c';
const status = `<div class="row between xs b" style="padding:12px 22px 6px;color:#fff"><span>9:41</span><span class="row g4">●●● ▮</span></div>`;
const tabs = (
  active,
) => `<div class="row" style="position:absolute;bottom:0;left:0;right:0;background:#fff;border-top:1px solid #e5e7eb;padding:10px 6px 22px">
  ${[
    ['home', 'Home'],
    ['cart', 'Sell'],
    ['box', 'Stock'],
    ['wallet', 'Cash book'],
    ['bars', 'Reports'],
  ]
    .map(
      ([i, n]) =>
        `<div class="grow col" style="align-items:center;gap:3px;font-size:10px;font-weight:600;color:${n === active ? O : '#9ca3af'}">${icon(i, 20)}${n}</div>`,
    )
    .join('')}</div>`;
const header = (
  title,
  sub,
) => `<div style="background:linear-gradient(160deg,#ea580c,#9a3412);padding-bottom:18px">${status}
  <div class="row between" style="padding:8px 20px 0;color:#fff"><div><div class="xs" style="opacity:.8">${sub}</div><div class="lg bb">${title}</div></div>${avatar('RS', 36, '#fff', O)}</div></div>`;

const items = [
  ['🍚', 'Miniket rice 5 kg', '৳ 420', '#fef3c7'],
  ['🛢️', 'Soybean oil 1 L', '৳ 185', '#fde68a'],
  ['🥚', 'Eggs (12)', '৳ 150', '#ffedd5'],
  ['🍪', 'Biscuits family pack', '৳ 60', '#fee2e2'],
  ['🧼', 'Soap bar', '৳ 45', '#e0f2fe'],
  ['🍵', 'Tea leaves 400 g', '৳ 210', '#dcfce7'],
];
const pos =
  page(`<div style="position:relative;height:100%;background:#f7f7f8">${header('New sale', 'Rahim Store · Counter 1')}
<div style="padding:14px 16px">
  <div class="row g8 card" style="padding:10px 12px;color:#9ca3af">${icon('search', 16)}<span class="grow">Search or scan barcode</span><span style="color:${O}">${icon('scan', 18)}</span></div>
  <div class="row g6" style="margin-top:12px">${['All', 'Grocery', 'Drinks', 'Snacks', 'Home care'].map((t, i) => `<span class="pill" style="${i ? 'background:#fff;border:1px solid #e5e7eb;color:#4b5563' : `background:${O};color:#fff`}">${t}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:12px">${items
    .map(
      ([e, n, p, c], i) =>
        `<div class="card" style="padding:8px;position:relative">${photo(e, '100%', 58, c, '#fff', 0.6, 8)}<div class="xs b trunc" style="margin-top:6px">${n}</div><div class="xs bb" style="color:${O}">${p}</div>${
          i < 3
            ? `<span style="position:absolute;top:6px;right:6px;background:${O};color:#fff;border-radius:99px;font-size:10px;font-weight:700;padding:1px 6px">${[2, 1, 1][i]}</span>`
            : ''
        }</div>`,
    )
    .join('')}</div>
  <div class="card" style="margin-top:12px;padding:12px 14px">
    ${[
      ['Miniket rice 5 kg × 2', '840'],
      ['Soybean oil 1 L × 1', '185'],
      ['Eggs (12) × 1', '150'],
    ]
      .map(
        ([n, p]) =>
          `<div class="row between sm" style="padding:4px 0"><span>${n}</span><span class="mono">৳ ${p}</span></div>`,
      )
      .join('')}
    <div class="row between sm muted" style="padding:4px 0;border-top:1px dashed #e5e7eb;margin-top:4px">Discount<span class="mono">− ৳ 25</span></div>
    <div class="row between" style="padding-top:4px"><span class="bb">Total</span><span class="bb xl mono">৳ 1,150</span></div>
  </div>
  <div class="row g8" style="margin-top:12px"><span class="btn" style="flex:1;background:#fff;border:1px solid #e5e7eb">Credit</span><span class="btn" style="flex:2;background:${O};color:#fff;padding:13px">${icon('check', 16)} Take payment</span></div>
</div>${tabs('Sell')}</div>`);

const report =
  page(`<div style="position:relative;height:100%;background:#f7f7f8">${header('Today', 'Tuesday, 23 December')}
<div style="padding:0 16px;margin-top:-6px">
  <div class="card" style="padding:16px;margin-top:14px"><div class="xs b muted" style="text-transform:uppercase">Sales today</div><div class="row between" style="align-items:flex-end"><div class="mono" style="font-size:30px;font-weight:700">৳ 18,640</div><span class="pill" style="background:#dcfce7;color:#166534">+14%</span></div>
  <div style="margin-top:10px">${lineChart([2, 5, 4, 9, 7, 12, 10, 15, 13, 18], 324, 80, O, { grid: false })}</div><div class="row between xs faint" style="margin-top:4px"><span>8 am</span><span>12 pm</span><span>4 pm</span><span>Now</span></div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px">${[
    ['Profit', '৳ 3,920', '#166534'],
    ['Expenses', '৳ 1,250', '#b91c1c'],
    ['Cash in hand', '৳ 14,210', '#1f2937'],
    ['Due to collect', '৳ 2,480', '#b45309'],
  ]
    .map(
      ([l, v, c]) =>
        `<div class="card" style="padding:12px"><div class="xs muted b">${l}</div><div class="mono lg bb" style="color:${c};margin-top:4px">${v}</div></div>`,
    )
    .join('')}</div>
  <div class="card" style="padding:14px;margin-top:10px"><div class="row between"><span class="b">This week</span><span class="xs muted">৳ 1.12 lakh</span></div><div style="margin-top:10px">${barChart([14, 16, 12, 19, 17, 21, 18.6], 320, 70, '#fed7aa', { highlight: 6, accent: O, labels: ['W', 'T', 'F', 'S', 'S', 'M', 'T'] })}</div></div>
  <div class="card" style="padding:12px 14px;margin-top:10px"><div class="b sm">Best sellers</div>${[
    ['🍚', 'Miniket rice 5 kg', '38 sold'],
    ['🥚', 'Eggs (12)', '31 sold'],
    ['🛢️', 'Soybean oil 1 L', '26 sold'],
  ]
    .map(
      ([e, n, s]) =>
        `<div class="row g10 sm" style="margin-top:8px"><span class="ph" style="width:30px;height:30px;background:#fff7ed;font-size:17px">${e}</span><span class="grow b">${n}</span><span class="muted">${s}</span></div>`,
    )
    .join('')}</div>
</div>${tabs('Reports')}</div>`);

const book =
  page(`<div style="position:relative;height:100%;background:#f7f7f8">${header('Cash book', 'December 2026')}
<div style="padding:0 16px">
  <div class="row g8" style="margin-top:14px"><div class="card grow" style="padding:12px;border-left:4px solid #16a34a"><div class="xs muted b">Cash in</div><div class="mono b lg" style="color:#166534">৳ 4,26,300</div></div><div class="card grow" style="padding:12px;border-left:4px solid #dc2626"><div class="xs muted b">Cash out</div><div class="mono b lg" style="color:#b91c1c">৳ 3,18,950</div></div></div>
  <div class="row between" style="margin-top:14px"><span class="b">Entries</span><span class="row g4 xs b" style="color:${O}">${icon('filter', 13)} Filter</span></div>
  ${[
    [
      'Today',
      [
        ['Sales, counter 1', 'Cash', '+ 18,640', 1],
        ['Electricity bill', 'Utilities', '− 1,250', 0],
        ['Karim Traders (supplier)', 'Paid due', '− 12,000', 0],
      ],
    ],
    [
      'Yesterday',
      [
        ['Sales, counter 1', 'Cash', '+ 16,320', 1],
        ['Shop helper wages', 'Salary', '− 3,500', 0],
        ['Hasan (credit customer)', 'Collected', '+ 1,800', 1],
        ['Transport, stock pickup', 'Transport', '− 600', 0],
      ],
    ],
  ]
    .map(
      ([d, rows]) =>
        `<div class="xs b muted" style="margin:12px 0 6px;text-transform:uppercase">${d}</div><div class="card">${rows
          .map(
            ([n, c, a, inc]) =>
              `<div class="row g10" style="padding:11px 12px;border-bottom:1px solid #f3f4f6"><span class="row" style="justify-content:center;width:32px;height:32px;border-radius:9px;background:${inc ? '#dcfce7' : '#fee2e2'};color:${inc ? '#166534' : '#b91c1c'}">${icon(inc ? 'plus' : 'receipt', 15)}</span><div class="grow"><div class="sm b">${n}</div><div class="xs muted">${c}</div></div><span class="mono sm b" style="color:${inc ? '#166534' : '#b91c1c'}">৳ ${a}</span></div>`,
          )
          .join('')}</div>`,
    )
    .join('')}
</div><div style="position:absolute;right:18px;bottom:90px;width:54px;height:54px;border-radius:50%;background:${O};color:#fff;box-shadow:0 8px 20px -6px ${O}" class="row" ><span style="margin:auto">${icon('plus', 24)}</span></div>${tabs('Cash book')}</div>`);

export default {
  id: 'cashlepro',
  bg: ['#fff7ed', '#ffedd5'],
  screens: {
    pos: { kind: 'mobile', html: pos },
    report: { kind: 'mobile', html: report },
    book: { kind: 'mobile', html: book },
  },
  scenes: {
    hero: { type: 'phones', screens: ['report', 'pos', 'book'] },
    '01': {
      type: 'phone-feature',
      screen: 'pos',
      color: O,
      kicker: 'SELL',
      title: 'A till in your pocket',
      points: [
        'Tap or scan products',
        'Cash, credit or mobile payment',
        'Stock updates with every sale',
      ],
    },
    '02': {
      type: 'phone-feature',
      screen: 'report',
      color: O,
      kicker: 'REPORTS',
      title: 'Know your day at a glance',
      points: ['Sales, profit and expenses', 'Cash in hand and dues', 'Best sellers this week'],
    },
    '03': {
      type: 'phone-feature',
      screen: 'book',
      color: O,
      kicker: 'ACCOUNTING',
      title: 'A cash book that keeps itself',
      points: [
        'Every sale recorded for you',
        'Add expenses in seconds',
        'Supplier and customer dues',
      ],
    },
  },
};
