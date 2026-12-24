// Softcard: portfolio profiles shared by QR code. Profiles use customisable themes;
// the dark "terminal" theme follows the live softcard.online look. Sample person only.
import { icon, qr, avatar, page } from '../lib.mjs';

const TEAL = '#14b8a6';
const action = (i, l, dark) =>
  `<div class="grow col" style="align-items:center;gap:6px;padding:12px 0;border-radius:10px;${dark ? 'background:#111827;border:1px solid #1f2937;color:#cbd5e1' : 'background:#fff;border:1px solid #e5e7eb;color:#334155'}"><span class="row" style="justify-content:center;width:34px;height:34px;border-radius:9px;${dark ? 'background:#0f172a;border:1px solid #334155;color:' + TEAL : 'background:#eff6ff;color:#1d4ed8'}">${icon(i, 17)}</span><span class="xs b">${l}</span></div>`;

const dark =
  page(`<div style="height:100%;background:#0b0f17;background-image:radial-gradient(#1e293b 1px,transparent 1px);background-size:18px 18px;padding:52px 14px 0;color:#e5e7eb" class="mono">
<div style="border:1px solid #1f2937;border-radius:14px;background:#0f141ccc;overflow:hidden">
  <div class="row g6" style="padding:10px 14px;border-bottom:1px solid #1f2937"><span style="width:10px;height:10px;border-radius:50%;background:#ef4444"></span><span style="width:10px;height:10px;border-radius:50%;background:#eab308"></span><span style="width:10px;height:10px;border-radius:50%;background:#22c55e"></span></div>
  <div style="padding:18px 18px 20px;position:relative"><div style="position:absolute;right:18px;top:16px;color:#134e4a;font-size:44px">&lt;/&gt;</div>
  <div style="width:96px;height:96px;border-radius:10px;border:2px solid ${TEAL};background:linear-gradient(160deg,#334155,#0f172a);font-size:58px;font-family:'Segoe UI Emoji'" class="row"><span style="margin:auto">🧑🏽‍💻</span></div>
  <div style="font-size:22px;font-weight:700;margin-top:14px;color:#f1f5f9">Arif Mahmud</div>
  <div style="color:${TEAL};margin-top:4px">&gt; Full-stack developer<span style="display:inline-block;width:8px;height:15px;background:${TEAL};margin-left:4px;vertical-align:-2px"></span></div>
  <div class="col g8 sm" style="margin-top:14px;align-items:flex-start">${[
    ['💼', 'Lumen Labs · Engineering'],
    ['📍', 'Dhanmondi, Dhaka'],
    ['🗣️', 'Bangla · English'],
  ]
    .map(
      ([e, t]) =>
        `<span style="border:1px solid #1f2937;background:#111827;border-radius:8px;padding:6px 10px"><span style="font-family:'Segoe UI Emoji'">${e}</span> ${t}</span>`,
    )
    .join('')}</div>
  <div class="btn" style="width:100%;margin-top:16px;background:#0d9488;color:#ecfeff;padding:13px">${icon('userPlus', 17)} Save contact</div>
  <div class="row g8" style="margin-top:10px">${action('phone', 'Call', 1)}${action('whatsapp', 'WhatsApp', 1)}${action('mail', 'Email', 1)}${action('share', 'Share', 1)}</div>
  </div></div>
<div style="border:1px solid #1f2937;border-radius:14px;background:#0f141ccc;margin-top:12px;padding:16px 18px"><div class="sm" style="color:#64748b">$ cat <span style="color:${TEAL}">contact</span></div>
${[
  ['phone', 'Mobile', '+880 1712-345678'],
  ['mail', 'Email', 'arif@lumenlabs.dev'],
  ['globe', 'Website', 'arifmahmud.dev'],
  ['message', 'GitHub', 'github.com/arif-m'],
]
  .map(
    ([i, l, v]) =>
      `<div class="row g12" style="margin-top:14px"><span class="row" style="justify-content:center;width:34px;height:34px;border-radius:8px;border:1px solid #1f2937;color:${TEAL}">${icon(i, 16)}</span><div><div class="xs" style="color:#64748b">${l}</div><div class="sm" style="color:#cbd5e1">${v}</div></div></div>`,
  )
  .join('')}</div></div>`);

const light = page(`<div style="height:100%;background:#f1f5f9">
<div style="height:170px;background:linear-gradient(135deg,#1e3a8a,#2563eb 60%,#38bdf8);position:relative"><div style="position:absolute;right:20px;top:54px;color:#fff;opacity:.9" class="row g6 xs b">${icon('share', 14)} Share</div></div>
<div style="margin:-62px 16px 0;position:relative" class="card"><div style="padding:0 18px 18px;text-align:center">
  <div style="width:112px;height:112px;margin:-56px auto 0;border-radius:50%;border:4px solid #fff;background:linear-gradient(160deg,#fde68a,#f59e0b);font-size:64px;font-family:'Segoe UI Emoji';box-shadow:0 8px 20px -10px #0006" class="row"><span style="margin:auto">👩🏽‍💼</span></div>
  <div style="font-size:22px;font-weight:700;margin-top:10px;color:#0f172a">Dr. Nusrat Jahan</div><div class="sm" style="color:#2563eb;font-weight:600">Consultant Dermatologist</div><div class="xs muted" style="margin-top:2px">Green Life Clinic · BMDC Reg. A-48210</div>
  <div class="row g8" style="margin-top:14px">${action('phone', 'Call')}${action('whatsapp', 'WhatsApp')}${action('mail', 'Email')}${action('pin', 'Map')}</div>
  <div class="btn" style="width:100%;margin-top:12px;background:#1d4ed8;color:#fff;padding:12px">${icon('userPlus', 16)} Save contact</div></div></div>
<div class="card" style="margin:12px 16px 0;padding:14px 16px"><div class="b sm">About</div><div class="sm muted" style="margin-top:6px;line-height:1.5">12 years treating skin, hair and nail conditions. Evening chambers Saturday to Thursday.</div></div>
<div class="card" style="margin:12px 16px 0;padding:6px 16px">${[
  ['calendar', 'Chamber hours', 'Sat–Thu, 5 pm – 9 pm'],
  ['pin', 'Address', 'House 32, Road 7, Dhanmondi'],
  ['globe', 'Book online', 'greenlife.clinic/book'],
]
  .map(
    ([i, l, v]) =>
      `<div class="row g12" style="padding:10px 0;border-bottom:1px solid #f1f5f9"><span style="color:#2563eb">${icon(i, 17)}</span><div><div class="xs muted">${l}</div><div class="sm b">${v}</div></div></div>`,
  )
  .join('')}</div></div>`);

const share = page(`<div style="height:100%;background:#fff;padding:52px 20px 0">
<div class="row between"><span class="lg bb">Share your card</span>${icon('settings', 20, 'color:#64748b')}</div>
<div class="card" style="margin-top:18px;padding:22px;text-align:center;background:linear-gradient(180deg,#f0fdfa,#fff)">
  <div class="row g10" style="justify-content:center">${avatar('AM', 38, '#0d9488')}<div style="text-align:left"><div class="b">Arif Mahmud</div><div class="xs muted">softcard.online/p/arif-mahmud</div></div></div>
  <div style="display:inline-block;margin-top:18px;padding:14px;background:#fff;border-radius:14px;border:1px solid #e5e7eb">${qr(200)}</div>
  <div class="xs muted" style="margin-top:10px">Scan to open my profile and save my contact</div></div>
<div class="row g8" style="margin-top:14px">${[
  ['file', 'Download PNG'],
  ['share', 'Share link'],
  ['receipt', 'Print card'],
]
  .map(
    ([i, l]) =>
      `<div class="grow col card" style="align-items:center;gap:6px;padding:12px 0;color:#0f766e">${icon(i, 18)}<span class="xs b" style="color:#334155">${l}</span></div>`,
  )
  .join('')}</div>
<div class="card" style="margin-top:14px;padding:14px 16px"><div class="row between"><span class="b sm">Profile views</span><span class="pill" style="background:#ccfbf1;color:#115e59">Premium</span></div><div class="row g20" style="margin-top:10px">${[
  ['This week', '146'],
  ['Contacts saved', '38'],
  ['QR scans', '91'],
]
  .map(([l, v]) => `<div><div class="xl bb">${v}</div><div class="xs muted">${l}</div></div>`)
  .join('')}</div></div>
<div class="card row g10" style="margin-top:12px;padding:12px 14px">${icon('layers', 18, 'color:#0f766e')}<div class="grow"><div class="sm b">Theme: Terminal (dark)</div><div class="xs muted">12 themes · change any time</div></div>${icon('chevron', 16, 'color:#94a3b8')}</div></div>`);

export default {
  id: 'softcard',
  bg: ['#eef5f9', '#dcebf3'],
  screens: {
    dark: { kind: 'mobile', html: dark },
    light: { kind: 'mobile', html: light },
    share: { kind: 'mobile', html: share },
  },
  scenes: {
    hero: { type: 'phones', screens: ['light', 'dark', 'share'] },
    '01': {
      type: 'phone-feature',
      screen: 'dark',
      color: '#0d9488',
      kicker: 'YOUR PROFILE',
      title: 'One link for everything about you',
      points: ['Save contact in one tap', 'Call, WhatsApp or email', 'Themes to match your style'],
    },
    '02': {
      type: 'phone-feature',
      screen: 'light',
      color: '#1d4ed8',
      kicker: 'FOR EVERY PROFESSION',
      title: 'Doctors, lawyers, sellers, makers',
      points: ['Hours, address and booking links', 'Light and dark themes', 'Update it any time'],
    },
    '03': {
      type: 'phone-feature',
      screen: 'share',
      color: '#0d9488',
      kicker: 'SHARE',
      title: 'Print the QR, share the card',
      points: [
        'QR for business cards and flyers',
        'Views, scans and saved contacts',
        'Free static QR, no account needed',
      ],
    },
  },
};
