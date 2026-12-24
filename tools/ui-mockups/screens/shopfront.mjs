// ShopFront: a brand's online store + product page + the outlet POS, sharing one stock.
import { icon, stars, photo, avatar, page } from '../lib.mjs';

const T = '#7c2d12'; // the sample brand's terracotta
const products = [
  ['🏺', 'Terracotta vase, hand-painted', '1,850', '2,200', ['#ffedd5', '#fed7aa']],
  ['🧺', 'Jute storage basket, set of 3', '1,290', '', ['#fef3c7', '#fde68a']],
  ['🕯️', 'Soy candle, jasmine', '650', '', ['#fae8ff', '#f5d0fe']],
  ['🪴', 'Ceramic planter, medium', '980', '1,150', ['#dcfce7', '#bbf7d0']],
  ['🛋️', 'Nakshi cushion cover', '750', '', ['#fee2e2', '#fecaca']],
  ['🍵', 'Clay tea set, 6 cups', '2,450', '', ['#e0f2fe', '#bae6fd']],
  ['🖼️', 'Rickshaw art print, A3', '1,100', '', ['#ede9fe', '#ddd6fe']],
  ['🧣', 'Hand-loom cotton throw', '2,950', '3,400', ['#fce7f3', '#fbcfe8']],
];
const nav = `<div class="row between" style="background:${T};color:#fde7d6;padding:7px 48px;font-size:12px"><span>Free delivery in Dhaka on orders over ৳ 2,000</span><span>Visit our outlets: Gulshan · Dhanmondi · Chattogram</span></div>
<div class="row between" style="padding:16px 48px;background:#fffaf5;border-bottom:1px solid #f1e4d8">
  <div style="font-family:Georgia,serif;font-size:26px;font-weight:700;color:${T};letter-spacing:.02em">Nokshi<span style="color:#d97706">.</span>living</div>
  <div class="row g24 md b" style="color:#44403c"><span>New in</span><span>Home décor</span><span>Kitchen</span><span>Textiles</span><span>Gifts</span><span style="color:#dc2626">Sale</span></div>
  <div class="row g16" style="color:#44403c">${icon('search', 19)}${icon('heart', 19)}${icon('user', 19)}<span class="row g4">${icon('cart', 19)}<span class="pill" style="background:${T};color:#fff;padding:1px 7px">2</span></span></div></div>`;
const tile = ([
  e,
  n,
  p,
  was,
  [a, b],
]) => `<div><div style="position:relative">${photo(e, '100%', 210, a, b, 0.42, 12)}${was ? '<span class="pill" style="position:absolute;top:10px;left:10px;background:#dc2626;color:#fff">Sale</span>' : ''}<span style="position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;background:#fff;color:#57534e" class="row"><span style="margin:auto">${icon('heart', 15)}</span></span></div>
  <div class="md" style="margin-top:10px;color:#292524">${n}</div><div class="row g8" style="margin-top:4px"><span class="bb" style="color:${T}">৳ ${p}</span>${was ? `<span class="sm faint" style="text-decoration:line-through">৳ ${was}</span>` : ''}</div></div>`;

const store = page(`<div style="height:100%;background:#fffaf5">${nav}
<div style="padding:22px 48px">
  <div class="row" style="border-radius:18px;overflow:hidden;height:300px;background:linear-gradient(120deg,#fde7d6,#fbcfa8)">
    <div style="padding:48px 52px;flex:1"><div class="sm b" style="color:#b45309;letter-spacing:.2em">WINTER COLLECTION</div><div style="font-family:Georgia,serif;font-size:44px;font-weight:700;color:${T};margin-top:10px;line-height:1.1">Made by hand,<br>made for home</div><div style="color:#78350f;margin-top:10px">Crafted by artisans across Bangladesh.</div><span class="btn" style="margin-top:20px;background:${T};color:#fff;padding:12px 22px">Shop the collection →</span></div>
    <div class="row g16" style="padding-right:56px;font-family:'Segoe UI Emoji';font-size:110px"><span>🏺</span><span style="font-size:150px">🪴</span><span>🧺</span></div></div>
  <div class="row between" style="margin-top:28px"><div style="font-family:Georgia,serif;font-size:24px;font-weight:700;color:#292524">Best sellers</div><div class="row g8">${['All', 'Décor', 'Kitchen', 'Textiles'].map((t, i) => `<span class="pill" style="padding:6px 14px;font-size:12px;${i ? 'border:1px solid #e7d8ca;color:#57534e' : `background:${T};color:#fff`}">${t}</span>`).join('')}</div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:16px">${products.slice(0, 4).map(tile).join('')}</div>
</div></div>`);

const productPage = page(`<div style="height:100%;background:#fffaf5">${nav}
<div style="padding:18px 48px"><div class="sm muted">Home / Home décor / <span style="color:#292524">Terracotta vase, hand-painted</span></div>
<div class="row g24" style="align-items:flex-start;margin-top:16px">
  <div class="row g12" style="align-items:flex-start"><div class="col g10">${['🏺', '🌸', '📏', '🎁'].map((e, i) => `<div class="ph" style="width:72px;height:72px;background:#fde7d6;font-size:34px;${i ? '' : `outline:2px solid ${T}`}">${e}</div>`).join('')}</div>${photo('🏺', '520px', 520, '#ffedd5', '#fdba74', 0.5, 16)}</div>
  <div class="grow" style="padding-left:12px"><div class="xs b" style="color:#b45309;letter-spacing:.15em">NOKSHI ARTISAN SERIES</div><div style="font-family:Georgia,serif;font-size:34px;font-weight:700;color:#292524;margin-top:6px">Terracotta vase, hand-painted</div>
  <div class="row g8 sm" style="margin-top:8px">${stars(5, 14)}<span class="muted">4.9 · 128 reviews</span></div>
  <div class="row g12" style="margin-top:16px;align-items:baseline"><span style="font-size:30px;font-weight:700;color:${T}">৳ 1,850</span><span class="lg faint" style="text-decoration:line-through">৳ 2,200</span><span class="pill" style="background:#fee2e2;color:#b91c1c">Save 16%</span></div>
  <div class="muted" style="margin-top:14px;line-height:1.6;max-width:520px">Thrown on the wheel and painted by hand in Bijoypur, each vase is one of a kind. Sealed inside, so it holds fresh flowers.</div>
  <div class="b sm" style="margin-top:18px">Size</div><div class="row g8" style="margin-top:6px">${['Small · 20 cm', 'Medium · 30 cm', 'Large · 40 cm'].map((s, i) => `<span class="card sm" style="padding:8px 14px;${i === 1 ? `border:2px solid ${T};font-weight:600` : ''}">${s}</span>`).join('')}</div>
  <div class="row g10" style="margin-top:20px"><span class="card row g16 b" style="padding:11px 16px">−<span>1</span>+</span><span class="btn grow" style="background:${T};color:#fff;padding:13px">${icon('cart', 16)} Add to cart</span><span class="card row" style="padding:11px">${icon('heart', 18)}</span></div>
  <div class="card col g10 sm" style="margin-top:20px;padding:14px 16px;background:#fff">${[
    ['truck', 'Delivery in 2–3 days across Bangladesh'],
    ['home', 'In stock at Gulshan and Dhanmondi outlets'],
    ['receipt', 'Cash on delivery, bKash, Nagad or card'],
  ]
    .map(
      ([i, t]) => `<div class="row g10"><span style="color:${T}">${icon(i, 17)}</span>${t}</div>`,
    )
    .join('')}</div>
  </div></div></div></div>`);

const cart = [
  ['🏺', 'Terracotta vase, M', 1, '1,850'],
  ['🕯️', 'Soy candle, jasmine', 2, '1,300'],
  ['🧺', 'Jute basket, set of 3', 1, '1,290'],
];
const pos = page(`<div class="row" style="height:100%;align-items:stretch;background:#f5f5f4">
<div class="grow col" style="padding:18px 20px">
  <div class="row between"><div class="row g10"><div style="font-family:Georgia,serif;font-size:20px;font-weight:700;color:${T}">Nokshi.living</div><span class="pill" style="background:#fff;border:1px solid #e7e5e4;color:#57534e">${icon('pin', 12)} Gulshan outlet · Till 2</span></div>
  <div class="row g8">${avatar('SN', 30, T)}<span class="sm b">Sumaiya N.</span></div></div>
  <div class="row g8 card" style="padding:10px 14px;margin-top:14px;color:#a8a29e">${icon('scan', 18, `color:${T}`)}<span class="grow">Scan barcode or search product</span><span class="xs">F2</span></div>
  <div class="row g8" style="margin-top:12px">${['All', 'Décor', 'Kitchen', 'Textiles', 'Candles', 'Gifts'].map((t, i) => `<span class="pill" style="padding:7px 14px;font-size:12px;${i ? 'background:#fff;color:#57534e;border:1px solid #e7e5e4' : `background:${T};color:#fff`}">${t}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px">${products
    .map(
      ([e, n, p, , [a, b]], i) =>
        `<div class="card" style="padding:10px">${photo(e, '100%', 96, a, b, 0.55, 8)}<div class="sm b trunc" style="margin-top:8px">${n}</div><div class="row between"><span class="sm bb" style="color:${T}">৳ ${p}</span><span class="xs muted">${[12, 30, 44, 8, 19, 6, 25, 4][i]} in stock</span></div></div>`,
    )
    .join('')}</div>
</div>
<div class="col" style="width:400px;background:#fff;border-left:1px solid #e7e5e4;padding:18px 20px">
  <div class="row between"><span class="lg bb">Current sale</span><span class="xs muted mono">#G2-04418</span></div>
  <div class="row g8 card sm" style="padding:9px 12px;margin-top:12px">${icon('user', 15)}<span class="grow">Farhana Islam · Loyalty member</span><span class="pill" style="background:#fef3c7;color:#92400e">320 pts</span></div>
  <div class="col" style="margin-top:12px">${cart.map(([e, n, q, p]) => `<div class="row g10" style="padding:10px 0;border-bottom:1px solid #f5f5f4"><span class="ph" style="width:42px;height:42px;background:#fff7ed;font-size:22px">${e}</span><div class="grow"><div class="sm b">${n}</div><div class="xs muted">Qty ${q}</div></div><span class="mono sm b">৳ ${p}</span></div>`).join('')}</div>
  <div class="col g6 sm" style="margin-top:auto">${[
    ['Subtotal', '4,440'],
    ['Member discount 5%', '− 222'],
    ['VAT', '0'],
  ]
    .map(
      ([l, v]) =>
        `<div class="row between"><span class="muted">${l}</span><span class="mono">${v}</span></div>`,
    )
    .join('')}
  <div class="row between" style="border-top:1px solid #e7e5e4;padding-top:10px;margin-top:4px"><span class="lg bb">Total</span><span class="mono bb" style="font-size:26px">৳ 4,218</span></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">${['Cash', 'Card', 'bKash'].map((m, i) => `<span class="btn" style="${i === 2 ? 'background:#fce7f3;color:#9d174d;border:1.5px solid #f9a8d4' : 'background:#fafaf9;border:1px solid #e7e5e4'}">${m}</span>`).join('')}</div>
  <span class="btn" style="margin-top:8px;background:${T};color:#fff;padding:15px;font-size:15px">Charge ৳ 4,218</span></div>
</div></div>`);

const mobile =
  page(`<div style="height:100%;background:#fffaf5"><div style="padding:52px 18px 12px" class="row between"><span style="font-family:Georgia,serif;font-size:21px;font-weight:700;color:${T}">Nokshi.living</span><span class="row g12">${icon('search', 20)}${icon('cart', 20)}</span></div>
<div style="margin:0 16px;border-radius:16px;padding:20px;background:linear-gradient(120deg,#fde7d6,#fbcfa8);position:relative;overflow:hidden;height:150px"><div class="xs b" style="color:#b45309;letter-spacing:.15em">WINTER SALE</div><div style="font-family:Georgia,serif;font-size:24px;font-weight:700;color:${T};margin-top:6px">Up to 30% off</div><span class="btn" style="margin-top:12px;background:${T};color:#fff;padding:7px 14px">Shop now</span><span style="position:absolute;right:10px;bottom:-6px;font-size:84px;font-family:'Segoe UI Emoji'">🪴</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:16px">${products.slice(0, 4).map(tile).join('')}</div></div>`);

export default {
  id: 'shopfront',
  bg: ['#eef5f9', '#dcebf3'],
  screens: {
    store: { kind: 'desktop', html: store },
    product: { kind: 'desktop', html: productPage },
    pos: { kind: 'desktop', html: pos },
    mobile: { kind: 'mobile', html: mobile },
  },
  scenes: {
    hero: { type: 'devices', laptop: 'store', tablet: 'pos', phone: 'mobile' },
    '01': { type: 'desktop', screen: 'store' },
    '02': { type: 'desktop', screen: 'product' },
    '03': { type: 'desktop', screen: 'pos' },
  },
};
