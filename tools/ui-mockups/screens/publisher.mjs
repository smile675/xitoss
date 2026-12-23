// Publisher: news / magazine / books site + article page + editorial dashboard.
import { icon, photo, avatar, lineChart, page } from '../lib.mjs';

const R = '#b91c1c';
const serif = "font-family:Georgia,'Times New Roman',serif";
const mast = `<div class="row between" style="padding:10px 56px;font-size:12px;color:#6b7280;border-bottom:1px solid #eee"><span>Tuesday, 23 December 2026 · Dhaka 19°C</span><span class="row g16"><span>E-paper</span><span>Newsletter</span><span class="b" style="color:${R}">Subscribe</span><span>Sign in</span></span></div>
<div style="text-align:center;padding:16px 0 10px"><div style="${serif};font-size:44px;font-weight:700;letter-spacing:-.01em;color:#111">The Daily Ledger</div><div class="xs muted" style="letter-spacing:.3em;margin-top:2px">INDEPENDENT · SINCE 2009</div></div>
<div class="row" style="justify-content:center;gap:26px;padding:10px 0;border-top:2px solid #111;border-bottom:1px solid #ddd;font-size:13px;font-weight:600;color:#111">${['Home', 'Bangladesh', 'Business', 'World', 'Tech', 'Sport', 'Opinion', 'Lifestyle', 'Books', 'Magazine'].map((t, i) => `<span style="${i === 2 ? `color:${R}` : ''}">${t}</span>`).join('')}</div>`;
const story = (img, kicker, title, meta, h = 110, bg = ['#e5e7eb', '#d1d5db']) =>
  `<div class="row g12" style="align-items:flex-start;padding:12px 0;border-bottom:1px solid #eee">${photo(img, '120px', h * 0.7, bg[0], bg[1], 0.5, 4)}<div class="grow"><div class="xs b" style="color:${R};letter-spacing:.05em">${kicker}</div><div style="${serif};font-size:16px;font-weight:700;line-height:1.25;margin-top:3px">${title}</div><div class="xs muted" style="margin-top:5px">${meta}</div></div></div>`;

const home = page(`<div style="height:100%;background:#fff">${mast}
<div style="display:grid;grid-template-columns:2.1fr 1fr 1fr;gap:28px;padding:22px 56px">
  <div>${photo('🌾', '100%', 330, '#fde68a', '#65a30d', 0.42, 4)}<div class="xs b" style="color:${R};margin-top:12px;letter-spacing:.06em">BUSINESS · ANALYSIS</div>
  <div style="${serif};font-size:32px;font-weight:700;line-height:1.15;margin-top:6px">Boro harvest outlook lifts hopes for steady rice prices into spring</div>
  <div class="muted" style="margin-top:8px;line-height:1.55">Farmers in the north report healthy seedlings and lower fertiliser costs, but traders warn that transport bottlenecks could still squeeze margins.</div>
  <div class="row g8 xs muted" style="margin-top:10px">${avatar('SR', 22, '#374151')}<span class="b" style="color:#111">Sadia Rahman</span>· 6 min read · 2 hours ago</div></div>
  <div class="col">${story('⚡', 'ENERGY', 'Solar mini-grids reach 2,000 villages, report says', '4 min read', 110, ['#fef9c3', '#fde047'])}${story('🏏', 'SPORT', 'Tigers name uncapped pace duo for New Zealand tour', '3 min read', 110, ['#dcfce7', '#86efac'])}${story('💻', 'TECH', 'Local start-ups bet on Bangla language AI tools', '5 min read', 110, ['#e0e7ff', '#a5b4fc'])}${story('🚆', 'BANGLADESH', 'Dhaka–Cox’s Bazar trains add night service', '2 min read', 110, ['#fee2e2', '#fca5a5'])}</div>
  <div><div class="row between" style="border-bottom:2px solid #111;padding-bottom:6px"><span class="b">Most read</span>${icon('chart', 16)}</div>${['Budget 2027: what the new tax slabs mean for you', 'Five day trips from Sylhet this winter', 'Interview: the coder teaching 10,000 girls', 'Why mobile banking fees are falling', 'Review: the best new Bangla novels of 2026'].map((t, i) => `<div class="row g10" style="padding:11px 0;border-bottom:1px solid #eee;align-items:flex-start"><span style="${serif};font-size:26px;font-weight:700;color:#d1d5db;line-height:1">${i + 1}</span><span style="${serif};font-size:15px;font-weight:600;line-height:1.3">${t}</span></div>`).join('')}
  <div style="margin-top:16px;padding:16px;background:#fef2f2;border-radius:6px"><div class="b" style="${serif};font-size:17px">Get the morning briefing</div><div class="xs muted" style="margin-top:4px">The day’s top stories, at 7 am.</div><div class="row g6" style="margin-top:10px"><span class="card grow xs faint" style="padding:8px">Your email</span><span class="btn" style="background:${R};color:#fff;padding:8px 12px">Sign up</span></div></div></div>
</div></div>`);

const article = page(`<div style="height:100%;background:#fff">${mast}
<div class="row g24" style="padding:24px 56px;align-items:flex-start"><div style="width:880px">
  <div class="xs b" style="color:${R};letter-spacing:.06em">MAGAZINE · LONG READ</div>
  <div style="${serif};font-size:40px;font-weight:700;line-height:1.12;margin-top:8px">The weavers keeping Jamdani alive, one thread at a time</div>
  <div class="lg muted" style="margin-top:10px;${serif}">In Rupganj, a new generation is learning a 2,000-year-old craft, and finding buyers online.</div>
  <div class="row between" style="margin-top:16px;padding:12px 0;border-top:1px solid #eee;border-bottom:1px solid #eee"><div class="row g10">${avatar('TA', 36, '#7f1d1d')}<div><div class="sm b">Tahsin Alam</div><div class="xs muted">Features writer · 23 Dec 2026 · 12 min read</div></div></div><div class="row g12 muted">${icon('share', 18)}${icon('heart', 18)}${icon('message', 18)} <span class="xs">48</span></div></div>
  ${photo('🧵', '100%', 330, '#fecdd3', '#9f1239', 0.4, 4)}<div class="xs muted" style="margin-top:6px">A master weaver at work in Rupganj, Narayanganj.</div>
  <div style="${serif};font-size:17px;line-height:1.75;margin-top:16px;color:#1f2937"><span style="float:left;font-size:58px;line-height:.9;font-weight:700;margin:6px 8px 0 0;color:${R}">T</span>he loom room is quiet except for the clack of the shuttle. Rokeya, 19, has been at it since dawn, counting threads under her breath. Her grandmother taught her the first motif when she was eleven.</div>
</div>
<div class="col g16" style="width:340px">
  <div class="card" style="padding:16px;border-radius:6px"><div class="row g8 b">${icon('book', 18, `color:${R}`)}From our bookshop</div>${[
    ['📕', 'Threads of Bengal', '৳ 650'],
    ['📗', 'The River People', '৳ 480'],
    ['📘', 'Dhaka After Dark', '৳ 520'],
  ]
    .map(
      ([e, n, p]) =>
        `<div class="row g10" style="margin-top:12px"><div class="ph" style="width:46px;height:62px;background:#f3f4f6;font-size:30px;border-radius:3px">${e}</div><div class="grow"><div class="sm b" style="${serif}">${n}</div><div class="xs muted">Paperback · ${p}</div></div></div>`,
    )
    .join('')}</div>
  <div class="card" style="padding:16px;border-radius:6px;background:#111;color:#fff"><div class="xs b" style="color:#fca5a5;letter-spacing:.1em">THE LEDGER MAGAZINE</div><div style="${serif};font-size:20px;font-weight:700;margin-top:6px">December issue: Made in Bangladesh</div><div class="row g10" style="margin-top:12px">${photo('📰', '90px', 120, '#7f1d1d', '#450a0a', 0.4, 4)}<div class="sm" style="opacity:.8">36 stories of makers, markets and ideas.<div class="btn" style="margin-top:10px;background:#fff;color:#111;padding:7px 12px">Read the issue</div></div></div></div>
</div></div></div>`);

const posts = [
  ['The weavers keeping Jamdani alive', 'Tahsin Alam', 'Magazine', 'Published', '18.4k'],
  ['Boro harvest outlook lifts hopes', 'Sadia Rahman', 'Business', 'Published', '42.1k'],
  ['Budget 2027: new tax slabs explained', 'Imtiaz Hasan', 'Business', 'In review', '—'],
  ['Tigers name uncapped pace duo', 'Rafi Ahmed', 'Sport', 'Scheduled 6 pm', '—'],
  ['Bangla language AI tools', 'Nabila Chowdhury', 'Tech', 'Draft', '—'],
  ['Five day trips from Sylhet', 'Mehjabin K.', 'Lifestyle', 'Published', '27.9k'],
  ['Review: best Bangla novels of 2026', 'Tahsin Alam', 'Books', 'In review', '—'],
];
const pill = (s) => {
  const [bg, c] = s.startsWith('Pub')
    ? ['#dcfce7', '#166534']
    : s.startsWith('In')
      ? ['#fef3c7', '#92400e']
      : s.startsWith('Sch')
        ? ['#dbeafe', '#1e40af']
        : ['#f3f4f6', '#374151'];
  return `<span class="pill" style="background:${bg};color:${c}">${s}</span>`;
};
const dash = page(`<div class="row" style="height:100%;align-items:stretch">
<div class="col" style="width:220px;background:#111;color:#a3a3a3;padding:18px 12px">
  <div style="${serif};color:#fff;font-size:18px;font-weight:700;padding:0 8px 20px">The Daily Ledger</div>
  ${[
    ['home', 'Overview'],
    ['file', 'Articles'],
    ['book', 'Books'],
    ['layers', 'Magazine issues'],
    ['users', 'Readers'],
    ['mail', 'Newsletters'],
    ['message', 'Comments'],
    ['settings', 'Site design'],
  ]
    .map(
      ([i, n]) =>
        `<div class="row g10 md" style="padding:10px;border-radius:8px;${n === 'Articles' ? 'background:#ffffff14;color:#fff;font-weight:600' : ''}">${icon(i, 16)}${n}</div>`,
    )
    .join('')}</div>
<div class="grow" style="background:#fafafa;padding:20px 26px">
  <div class="row between"><div><div class="xl bb">Articles</div><div class="sm muted">Writers, editors and publishing, all in one place</div></div><span class="btn" style="background:${R};color:#fff">${icon('edit', 15)} Write article</span></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px">${[
    ['Readers today', '186,240', '+9%'],
    ['Subscribers', '24,918', '+312 this week'],
    ['Newsletter open rate', '48.6%', '+2.1 pts'],
    ['Avg. time on story', '3m 42s', '+18s'],
  ]
    .map(
      ([l, v, d]) =>
        `<div class="card" style="padding:14px 16px"><div class="xs b muted">${l}</div><div class="xxl bb mono" style="margin-top:4px">${v}</div><div class="xs" style="color:#059669">${d}</div></div>`,
    )
    .join('')}</div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-top:16px">
    <div class="card"><div class="row g8" style="padding:12px 14px">${['All 1,284', 'Published', 'Scheduled 3', 'In review 6', 'Drafts 14'].map((t, i) => `<span class="pill" style="padding:6px 12px;font-size:12px;${i ? 'color:#4b5563;border:1px solid #e5e7eb' : 'background:#111;color:#fff'}">${t}</span>`).join('')}</div>
    <table><tr><th>Title</th><th>Author</th><th>Section</th><th>Status</th><th style="text-align:right">Views</th></tr>${posts
      .map(
        (p) =>
          `<tr><td class="b" style="${serif};font-size:14px">${p[0]}</td><td class="row g6">${avatar(
            p[1]
              .split(' ')
              .map((w) => w[0])
              .join(''),
            22,
            '#525252',
          )}${p[1]}</td><td class="muted">${p[2]}</td><td>${pill(p[3])}</td><td class="mono" style="text-align:right">${p[4]}</td></tr>`,
      )
      .join('')}</table></div>
    <div class="col g16"><div class="card" style="padding:16px"><div class="b">Readers, last 30 days</div><div style="margin-top:12px">${lineChart([120, 132, 128, 140, 151, 149, 160, 158, 171, 168, 175, 186], 300, 110, R, { grid: true })}</div></div>
    <div class="card" style="padding:16px"><div class="b">Editorial queue</div>${[
      ['Budget 2027 explainer', 'Needs editor', '#d97706'],
      ['Novels of 2026', 'Needs fact-check', '#2563eb'],
      ['Sylhet day trips', 'Photo approval', '#059669'],
    ]
      .map(
        ([t, s, c]) =>
          `<div class="row g10" style="margin-top:10px"><span style="width:8px;height:8px;border-radius:50%;background:${c}"></span><div class="grow"><div class="sm b">${t}</div><div class="xs muted">${s}</div></div></div>`,
      )
      .join('')}</div></div>
  </div>
</div></div>`);

const mobile =
  page(`<div style="height:100%;background:#fff;padding-top:44px"><div class="row between" style="padding:10px 16px">${icon('menu', 22)}<span style="${serif};font-size:22px;font-weight:700">The Daily Ledger</span>${icon('search', 20)}</div>
<div class="row g16 sm b" style="padding:8px 16px;border-top:2px solid #111;border-bottom:1px solid #eee;white-space:nowrap;overflow:hidden">${['Top', 'Bangladesh', 'Business', 'Sport', 'Tech', 'Opinion'].map((t, i) => `<span style="${i ? '' : `color:${R}`}">${t}</span>`).join('')}</div>
<div style="padding:14px 16px">${photo('🌾', '100%', 190, '#fde68a', '#65a30d', 0.45, 4)}<div class="xs b" style="color:${R};margin-top:10px">BUSINESS</div><div style="${serif};font-size:22px;font-weight:700;line-height:1.2;margin-top:4px">Boro harvest outlook lifts hopes for steady rice prices</div><div class="xs muted" style="margin-top:6px">Sadia Rahman · 6 min read</div>
${story('⚡', 'ENERGY', 'Solar mini-grids reach 2,000 villages', '4 min read', 100, ['#fef9c3', '#fde047'])}${story('🏏', 'SPORT', 'Tigers name uncapped pace duo', '3 min read', 100, ['#dcfce7', '#86efac'])}${story('💻', 'TECH', 'Start-ups bet on Bangla AI tools', '5 min read', 100, ['#e0e7ff', '#a5b4fc'])}</div></div>`);

export default {
  id: 'publisher',
  bg: ['#f5f5f4', '#fee2e2'],
  screens: {
    home: { kind: 'desktop', html: home },
    article: { kind: 'desktop', html: article },
    dash: { kind: 'desktop', html: dash },
    mobile: { kind: 'mobile', html: mobile },
  },
  scenes: {
    hero: { type: 'devices', laptop: 'home', back: 'dash', phone: 'mobile' },
    '01': { type: 'desktop', screen: 'home' },
    '02': { type: 'desktop', screen: 'article' },
    '03': { type: 'desktop', screen: 'dash' },
  },
};
