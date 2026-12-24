// HotelFront: online booking page + front desk (room calendar) + invoices/accounting.
import { icon, stars, photo, avatar, barChart, page } from '../lib.mjs';

const N = '#1e3a5f';
const GOLD = '#c8963e';
const rooms = [
  ['Deluxe Sea View', '🌊', '2 adults · King bed · 32 m²', '7,500', ['#bae6fd', '#7dd3fc']],
  ['Garden Twin', '🌴', '2 adults · Twin beds · 28 m²', '5,200', ['#bbf7d0', '#86efac']],
  ['Family Suite', '🛋️', '4 guests · 2 rooms · 54 m²', '12,800', ['#fde68a', '#fcd34d']],
];

const bookingPage = page(`<div style="height:100%;background:#fbfaf7">
<div class="row between" style="padding:16px 48px;background:#fff;border-bottom:1px solid #eee">
  <div class="row g10"><span style="font-size:24px;font-family:'Segoe UI Emoji'">🐚</span><div><div class="bb lg" style="color:${N};letter-spacing:.08em">SEABREEZE</div><div class="xs" style="color:${GOLD};letter-spacing:.3em;margin-top:-2px">RESORT &amp; SPA</div></div></div>
  <div class="row g24 md b" style="color:#374151"><span>Rooms</span><span>Dining</span><span>Spa</span><span>Offers</span><span>Gallery</span><span>Contact</span><span class="btn" style="background:${N};color:#fff">Book now</span></div></div>
<div style="position:relative;height:300px;background:linear-gradient(160deg,#0c4a6e,#0369a1 55%,#f59e0b 130%);overflow:hidden">
  <div style="position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(transparent,#fbfaf7)"></div>
  <div style="position:absolute;right:120px;top:40px;width:120px;height:120px;border-radius:50%;background:#fde68a;opacity:.85"></div>
  <div style="position:absolute;right:60px;top:70px;font-size:150px;font-family:'Segoe UI Emoji'">🌴</div>
  <div style="position:absolute;left:48px;top:64px;color:#fff"><div class="sm b" style="letter-spacing:.2em;color:#fde68a">COX'S BAZAR · BEACHFRONT</div><div style="font-size:42px;font-weight:700;margin-top:8px">Wake up to the sound of the sea</div><div style="opacity:.85;margin-top:6px">Book direct for the best rate and free breakfast.</div></div>
</div>
<div class="card row g16" style="margin:-70px 48px 0;position:relative;padding:18px 20px;box-shadow:0 20px 40px -20px rgb(0 0 0/.25)">
  ${[
    ['calendar', 'Check-in', 'Fri, 26 Dec 2026'],
    ['calendar', 'Check-out', 'Mon, 29 Dec 2026'],
    ['users', 'Guests', '2 adults, 1 child'],
    ['tag', 'Promo code', 'WINTER26'],
  ]
    .map(
      ([i, l, v]) =>
        `<div class="grow row g10" style="padding:6px 14px;border-right:1px solid #eee"><span style="color:${GOLD}">${icon(i, 20)}</span><div><div class="xs muted b">${l}</div><div class="b">${v}</div></div></div>`,
    )
    .join(
      '',
    )}<span class="btn" style="background:${GOLD};color:#fff;padding:14px 26px">${icon('search', 16)} Check availability</span></div>
<div style="padding:26px 48px"><div class="row between"><div><div class="xl bb" style="color:${N}">Available rooms</div><div class="sm muted">3 nights · 26–29 Dec · prices per night, taxes included</div></div><div class="row g8 sm"><span class="pill" style="background:#ecfdf5;color:#065f46">${icon('check', 12)} Free cancellation until 24 Dec</span></div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:16px">${rooms
  .map(
    (
      [n, e, d, p, [a, b]],
      i,
    ) => `<div class="card" style="overflow:hidden">${photo(e, '100%', 150, a, b, 0.5, 0)}<div style="padding:14px 16px"><div class="row between"><span class="b lg">${n}</span>${stars(5, 11, GOLD)}</div><div class="sm muted" style="margin-top:3px">${d}</div>
    <div class="row g6 xs" style="margin-top:8px;color:#4b5563">${['Breakfast', 'Wi-Fi', 'Balcony'].map((t) => `<span class="pill" style="background:#f3f4f6;color:#374151;font-weight:500">${t}</span>`).join('')}</div>
    <div class="row between" style="margin-top:12px"><div><span class="xl bb" style="color:${N}">৳ ${p}</span><span class="xs muted"> / night</span>${i === 0 ? '<div class="xs" style="color:#dc2626;font-weight:600">Only 2 left</div>' : ''}</div><span class="btn" style="background:${N};color:#fff">Select</span></div></div></div>`,
  )
  .join('')}</div></div></div>`);

// [room, start, nights, guest, source]
const bookings = [
  [0, 0, 3, 'Tanvir Ahmed', 'web'],
  [0, 4, 3, 'Lee Family', 'desk'],
  [1, 1, 2, 'Sara Karim', 'phone'],
  [1, 4, 4, 'Corporate: Delta Ltd', 'web'],
  [2, 0, 1, 'M. Hossain', 'desk'],
  [2, 2, 3, 'Nusrat J.', 'web'],
  [3, 0, 5, 'Group: Eco Tours (5)', 'agent'],
  [4, 1, 3, 'Imran Chowdhury', 'web'],
  [4, 5, 2, 'Rafiq & Mina', 'phone'],
  [5, 0, 2, 'Arif Rahman', 'desk'],
  [5, 3, 4, 'Kumar Family', 'web'],
  [6, 2, 2, 'Out of order', 'block'],
  [7, 0, 4, 'Hannah Wells', 'web'],
  [7, 5, 2, 'Tahmid S.', 'desk'],
  [8, 1, 3, 'Rezaul Karim', 'agent'],
  [8, 5, 3, 'Ayesha B.', 'web'],
  [9, 0, 2, 'Nadia & Omar', 'web'],
  [9, 3, 2, 'Walk-in: J. Das', 'desk'],
  [10, 2, 5, 'Wedding party', 'phone'],
  [11, 0, 1, 'Late checkout', 'desk'],
  [11, 4, 3, 'Sabrina T.', 'web'],
];
const colors = { web: '#2563eb', desk: '#0f766e', phone: '#7c3aed', agent: GOLD, block: '#9ca3af' };
const days = ['Fri 26', 'Sat 27', 'Sun 28', 'Mon 29', 'Tue 30', 'Wed 31', 'Thu 1', 'Fri 2'];
const roomNames = [
  '101 Deluxe Sea',
  '102 Deluxe Sea',
  '103 Deluxe Sea',
  '201 Family Suite',
  '202 Garden Twin',
  '203 Garden Twin',
  '204 Garden Twin',
  '301 Penthouse',
  '302 Deluxe Sea',
  '303 Deluxe Sea',
  '304 Garden Twin',
  '305 Family Suite',
];
const side = (
  active,
) => `<div class="col" style="width:210px;background:${N};color:#cbd5e1;padding:18px 12px;height:100%">
  <div class="row g8" style="padding:0 8px 20px;color:#fff"><span style="font-family:'Segoe UI Emoji';font-size:20px">🐚</span><span class="bb">HotelFront</span></div>
  ${[
    ['home', 'Dashboard'],
    ['calendar', 'Room calendar'],
    ['bed', 'Bookings'],
    ['users', 'Guests'],
    ['receipt', 'Invoices'],
    ['wallet', 'Accounts'],
    ['bars', 'Reports'],
    ['settings', 'Settings'],
  ]
    .map(
      ([i, n]) =>
        `<div class="row g10 md" style="padding:10px;border-radius:8px;${n === active ? `background:#ffffff1a;color:#fff;font-weight:600` : ''}">${icon(i, 16)}${n}</div>`,
    )
    .join(
      '',
    )}<div style="margin-top:auto" class="row g10">${avatar('FK', 30, GOLD)}<div><div class="sm b" style="color:#fff">Farzana K.</div><div class="xs">Front desk</div></div></div></div>`;
const col = 128;
const calendar =
  page(`<div class="row" style="height:100%;align-items:stretch">${side('Room calendar')}
<div class="grow" style="background:#f6f7f9;padding:20px 24px">
  <div class="row between"><div><div class="xl bb">Room calendar</div><div class="sm muted">26 Dec 2026 – 2 Jan 2027 · 31 rooms · occupancy 86%</div></div>
  <div class="row g8"><span class="card row g6 sm" style="padding:8px 12px">${icon('calendar', 14)} This week ${icon('down', 14)}</span><span class="btn" style="background:${N};color:#fff">${icon('plus', 15)} New booking</span></div></div>
  <div class="row g16" style="margin:14px 0">${[
    ['Arrivals today', '9'],
    ['Departures', '6'],
    ['In house', '27 guests'],
    ['Available tonight', '4 rooms'],
  ]
    .map(
      ([l, v]) =>
        `<div class="card grow" style="padding:12px 14px"><div class="xs muted b">${l}</div><div class="lg bb">${v}</div></div>`,
    )
    .join('')}</div>
  <div class="card" style="overflow:hidden">
    <div class="row" style="border-bottom:1px solid #e5e7eb;background:#fafafa"><div style="width:150px;padding:10px 14px" class="xs b muted">ROOM</div>${days.map((d, i) => `<div style="width:${col}px;padding:10px;text-align:center;border-left:1px solid #f0f0f0" class="xs b ${i === 0 ? '' : 'muted'}">${i === 0 ? `<span style="color:${N}">${d} · Today</span>` : d}</div>`).join('')}</div>
    ${roomNames
      .map(
        (
          r,
          ri,
        ) => `<div class="row" style="position:relative;height:48px;border-bottom:1px solid #f3f4f6"><div style="width:150px;padding:0 14px" class="sm b">${r}</div>${days.map(() => `<div style="width:${col}px;height:100%;border-left:1px solid #f3f4f6"></div>`).join('')}
        ${bookings
          .filter((b) => b[0] === ri)
          .map(
            ([, s, n, g, src]) =>
              `<div class="row g6 xs b trunc" style="position:absolute;left:${150 + s * col + 4}px;width:${n * col - 8}px;top:8px;height:32px;padding:0 10px;border-radius:7px;color:#fff;background:${colors[src]}${src === 'block' ? ';background:repeating-linear-gradient(45deg,#d1d5db,#d1d5db 6px,#e5e7eb 6px,#e5e7eb 12px);color:#4b5563' : ''}">${src === 'web' ? icon('globe', 12) : src === 'phone' ? icon('phone', 12) : src === 'desk' ? icon('user', 12) : ''}${g}</div>`,
          )
          .join('')}</div>`,
      )
      .join('')}
  </div>
  <div class="row g16 xs muted" style="margin-top:12px">${[
    ['Online booking', 'web'],
    ['Front desk', 'desk'],
    ['Phone', 'phone'],
    ['Travel agent', 'agent'],
    ['Blocked', 'block'],
  ]
    .map(
      ([l, k]) =>
        `<span class="row g6"><span style="width:12px;height:12px;border-radius:3px;background:${colors[k]}"></span>${l}</span>`,
    )
    .join('')}</div>
</div></div>`);

const folio = page(`<div class="row" style="height:100%;align-items:stretch">${side('Invoices')}
<div class="grow row g20" style="background:#f6f7f9;padding:20px 24px;align-items:flex-start">
  <div class="card grow" style="padding:28px 32px">
    <div class="row between"><div><div class="row g8"><span style="font-family:'Segoe UI Emoji';font-size:22px">🐚</span><span class="bb lg" style="color:${N};letter-spacing:.08em">SEABREEZE RESORT</span></div><div class="xs muted" style="margin-top:4px">Marine Drive, Kolatoli, Cox's Bazar · +880 1711-000000</div></div>
    <div style="text-align:right"><div class="xl bb">Invoice</div><div class="sm muted mono">INV-2026-1184</div><span class="pill" style="background:#d1fae5;color:#065f46;margin-top:6px">Paid</span></div></div>
    <div class="row g24" style="margin-top:22px;padding:14px 16px;background:#f9fafb;border-radius:10px">${[
      ['Guest', 'Tanvir Ahmed'],
      ['Room', '101 Deluxe Sea View'],
      ['Stay', '26–29 Dec · 3 nights'],
      ['Booked via', 'Website'],
    ]
      .map(([l, v]) => `<div><div class="xs muted b">${l}</div><div class="sm b">${v}</div></div>`)
      .join('')}</div>
    <table style="margin-top:18px"><tr><th>Description</th><th>Qty</th><th style="text-align:right">Rate</th><th style="text-align:right">Amount</th></tr>
    ${[
      ['Deluxe Sea View, room night', '3', '7,500', '22,500'],
      ['Airport pick-up', '1', '1,200', '1,200'],
      ['Seafood dinner for two', '1', '3,400', '3,400'],
      ['Spa: couples massage', '1', '4,800', '4,800'],
      ['Laundry', '1', '450', '450'],
    ]
      .map(
        ([d, q, r, a]) =>
          `<tr><td>${d}</td><td>${q}</td><td class="mono" style="text-align:right">${r}</td><td class="mono" style="text-align:right">${a}</td></tr>`,
      )
      .join('')}</table>
    <div style="margin-left:auto;width:300px;margin-top:14px" class="col g6 sm">${[
      ['Subtotal', '32,350'],
      ['Service charge 10%', '3,235'],
      ['VAT 15%', '5,338'],
      ['Advance paid (online)', '− 22,500'],
    ]
      .map(
        ([l, v]) =>
          `<div class="row between"><span class="muted">${l}</span><span class="mono">${v}</span></div>`,
      )
      .join(
        '',
      )}<div class="row between lg bb" style="border-top:1px solid #e5e7eb;padding-top:8px"><span>Paid at checkout</span><span class="mono">৳ 18,423</span></div></div>
  </div>
  <div class="col g16" style="width:330px">
    <div class="card" style="padding:16px"><div class="b">December revenue</div><div class="mono" style="font-size:26px;font-weight:700;margin-top:4px">৳ 48.6 lakh</div><div class="xs" style="color:#059669">+18% vs November</div><div style="margin-top:12px">${barChart([22, 26, 24, 31, 36, 42, 48.6], 290, 100, '#cbd5e1', { highlight: 6, accent: N, labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] })}</div></div>
    <div class="card" style="padding:16px"><div class="b">Revenue by source</div>${[
      ['Rooms', 68, N],
      ['Restaurant', 18, GOLD],
      ['Spa', 9, '#0f766e'],
      ['Other', 5, '#9ca3af'],
    ]
      .map(
        ([l, v, c]) =>
          `<div style="margin-top:10px"><div class="row between sm"><span>${l}</span><span class="b">${v}%</span></div><div style="height:7px;border-radius:9px;background:#f1f5f9;margin-top:4px"><div style="height:100%;width:${v}%;border-radius:9px;background:${c}"></div></div></div>`,
      )
      .join('')}</div>
    <div class="card" style="padding:16px"><div class="b">Payments today</div>${[
      ['bKash', '৳ 64,200'],
      ['Card', '৳ 1,12,900'],
      ['Cash', '৳ 38,450'],
    ]
      .map(
        ([l, v]) =>
          `<div class="row between sm" style="margin-top:8px"><span class="muted">${l}</span><span class="mono b">${v}</span></div>`,
      )
      .join('')}</div>
  </div>
</div></div>`);

const mobile = page(`<div style="height:100%;background:#fbfaf7">
<div style="height:250px;background:linear-gradient(160deg,#0c4a6e,#0369a1 60%,#f59e0b 140%);position:relative;color:#fff;padding:52px 20px 0">
<div class="row between"><div><div class="bb" style="letter-spacing:.08em">SEABREEZE</div><div class="xs" style="color:#fde68a;letter-spacing:.3em">RESORT &amp; SPA</div></div>${icon('menu', 22)}</div>
<div style="font-size:26px;font-weight:700;margin-top:26px;line-height:1.2">Wake up to the<br>sound of the sea</div><div style="position:absolute;right:16px;bottom:10px;font-size:80px;font-family:'Segoe UI Emoji'">🌴</div></div>
<div class="card" style="margin:-26px 16px 0;position:relative;padding:14px"><div class="row g10"><div class="grow"><div class="xs muted b">Check-in</div><div class="sm b">Fri, 26 Dec</div></div><div class="grow"><div class="xs muted b">Check-out</div><div class="sm b">Mon, 29 Dec</div></div></div><div class="xs muted b" style="margin-top:10px">Guests</div><div class="sm b">2 adults, 1 child</div><div class="btn" style="width:100%;margin-top:12px;background:${GOLD};color:#fff">Check availability</div></div>
<div style="padding:16px"><div class="b">Available rooms</div>${rooms
  .slice(0, 2)
  .map(
    ([n, e, d, p, [a, b]]) =>
      `<div class="card row g12" style="margin-top:10px;padding:10px">${photo(e, '84px', 84, a, b, 0.5, 8)}<div class="grow"><div class="b">${n}</div><div class="xs muted">${d}</div><div class="row between" style="margin-top:8px"><span class="bb" style="color:${N}">৳ ${p}<span class="xs muted"> /night</span></span><span class="btn" style="background:${N};color:#fff;padding:6px 12px">Select</span></div></div></div>`,
  )
  .join('')}</div></div>`);

export default {
  id: 'hotelfront',
  bg: ['#eef5f9', '#dcebf3'],
  screens: {
    booking: { kind: 'desktop', html: bookingPage },
    calendar: { kind: 'desktop', html: calendar },
    folio: { kind: 'desktop', html: folio },
    mobile: { kind: 'mobile', html: mobile },
  },
  scenes: {
    hero: { type: 'devices', laptop: 'booking', back: 'calendar', phone: 'mobile' },
    '01': { type: 'desktop', screen: 'booking' },
    '02': { type: 'desktop', screen: 'calendar' },
    '03': { type: 'desktop', screen: 'folio' },
  },
};
