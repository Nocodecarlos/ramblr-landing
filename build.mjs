// Builds the site into docs/, which GitHub Pages serves. Run: node build.mjs
// New blog post: add a file to posts/ (title, description, date, read, then --- and the text) and run it again.
import fs from 'fs';
const SITE = 'https://nocodecarlos.github.io/ramblr-landing';   // change this once there's a domain
const L = JSON.parse(fs.readFileSync('src/logo.json', 'utf8'));
const out = (p, s) => { fs.mkdirSync('docs/' + p.replace(/[^/]*$/, ''), { recursive: true }); fs.writeFileSync('docs/' + p, s); };
const v = Date.now().toString(36);

const DARK = `color-scheme:dark;--bg1:#00111A;--bg2:#000D14;--accent-ink:#78CFFA;--surface:#082330;--tile:#163341;--card:#071E2A;--line:rgba(255,255,255,.12);
--t1:#F1F6F9;--t2:#A5B9C3;--t3:#718B98;--l1:#70F0D6;--l2:#78CFFA;--l3:#8AA8FF;--glow:.2;
--sheet:inset .4px .9px .5px rgba(255,255,255,.13),inset -.4px -1px 1px rgba(0,18,28,.6),0 1px 1px rgba(0,8,12,.7),2px 8px 24px rgba(0,8,12,.55);
--raise:inset .6px 1.1px .6px rgba(255,255,255,.62),inset -.6px -1.6px 1.6px rgba(5,71,112,.34),.4px 1.2px 1px rgba(0,8,12,.8),2px 7px 18px rgba(0,8,12,.6);
--raise-s:inset .5px 1px .5px rgba(255,255,255,.2),inset -.5px -1.4px 1.4px rgba(0,0,0,.28),.4px 1px 1px rgba(0,8,12,.8),1px 3px 8px rgba(0,8,12,.5);
--kb:#1D1E20;--key:#424345;--ks:0 1px 0 rgba(0,0,0,.45);--klabel:#fff;--kspecial:#3E3E41;--k2:rgba(255,255,255,.62);--msg:#000;--in:#26262A;--field:rgba(255,255,255,.2);`;
out('assets/style.css', fs.readFileSync('src/style.css', 'utf8').replace('/*DARK*/',
  `:root[data-theme=dark]{${DARK}}:root[data-theme=dark] .sun{display:block}:root[data-theme=dark] .moon{display:none}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${DARK}}:root:not([data-theme=light]) .sun{display:block}:root:not([data-theme=light]) .moon{display:none}}`));
out('assets/app.js', fs.readFileSync('src/app.js', 'utf8'));

// ---------- Drawing
const svg = (d, w = 1.8, box = 24) => `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  mic: `<svg viewBox="0 0 16 22" fill="currentColor" aria-hidden="true"><rect x="4.5" y="0" width="7" height="13" rx="3.5"/><path d="M1.5 9v1.2a6.5 6.5 0 0 0 13 0V9M8 17v4M4.5 21h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  x: svg('<path d="M4 4l16 16M20 4L4 20"/>', 3), check: svg('<path d="M4 13l5.5 6L20 5"/>', 3), up: svg('<path d="M12 20V4M5 11l7-7 7 7"/>', 3),
  down: svg('<path d="M12 4v16M5 13l7 7 7-7"/>', 2), plus: svg('<path d="M12 4v16M4 12h16"/>', 2),
  moon: `<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>`,
  sun: `<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>`,
  menu: svg('<path d="M4 8h16M4 16h16"/>', 2),
  shift: svg('<path d="M12 4l8 9h-4v6H8v-6H4z"/>', 1.6), del: svg('<path d="M9 5h12v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5"/>', 1.6), ret: svg('<path d="M20 6v7H5M9 9l-4 4 4 4"/>', 1.6),
  globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c6 5 6 13 0 18M12 3c-6 5-6 13 0 18"/>', 1.4),
  home: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3L2 11.5l1.3 1.4L5 11.5V20h5v-5h4v5h5v-8.5l1.7 1.4L22 11.5z"/></svg>`,
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>', 2),
};
const strokes = `<path pathLength="1" d="${L.stem}"/><path pathLength="1" d="${L.bowl}"/><path pathLength="1" d="${L.leg}"/><path class="f" pathLength="1" d="${L.knot}"/><path class="f" pathLength="1" d="${L.tail}"/><circle cx="936.3" cy="585.3" r="12"/>`;
const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="66 252 898 448" role="img" aria-label="Ramblr">${strokes}</svg>`;
const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="lg" gradientUnits="userSpaceOnUse" x1="63" y1="0" x2="880" y2="0"><stop offset=".18" style="stop-color:var(--l1)"/><stop offset=".38" style="stop-color:var(--l2)"/><stop offset=".95" style="stop-color:var(--l3)"/></linearGradient></svg>`;
const btn = (label, href, sm) => `<a class="btn${sm ? ' sm' : ''}" href="${href}"><canvas data-face aria-hidden="true"></canvas>${label}</a>`;

// ---------- Phone scenes, drawn from the app's own screens
const status = `<div class="island"></div><div class="status"><span>9:41</span><svg viewBox="0 0 66 13" fill="currentColor"><rect x="0" y="8" width="3" height="5" rx="1"/><rect x="4.7" y="5.5" width="3" height="7.5" rx="1"/><rect x="9.4" y="3" width="3" height="10" rx="1"/><rect x="14.1" y="0" width="3" height="13" rx="1"/><path d="M29.5 13l3-3.7a4.4 4.4 0 0 0-6 0zM22 4.5l1.8 2.1a8.6 8.6 0 0 1 11.4 0L37 4.5a11.5 11.5 0 0 0-15 0z"/><rect x="42.5" y=".5" width="20" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="44" y="2" width="17" height="9" rx="2.2"/><rect x="64" y="4.5" width="1.5" height="4" rx=".7" opacity=".5"/></svg></div>`;
const k = s => [...s].map(c => `<i>${c}</i>`).join('');
const keyboard = es => `<div class="kb"><div class="bar">
<div class="idle row"><span class="langs">${es ? '<span>EN</span><b>ES</b>' : '<b>EN</b><span>ES</span>'}</span><span class="speak">${I.mic}${es ? 'Hablar' : 'Speak'}</span></div>
<div class="fin row"><span class="langs">${es ? '<span>EN</span><b>ES</b>' : '<b>EN</b><span>ES</span>'}</span><span class="speak">${I.check}${es ? 'Insertado' : 'Inserted'}</span></div>
<div class="busy">${es ? 'Recortando…' : 'Shortening…'}</div>
<div class="hear"><p class="stat"><span data-clock>${es ? 'Español' : 'English'} · 0:00</span><canvas data-wave></canvas></p><div class="live"><span class="x">${I.x}</span><p><span data-live></span></p><span class="ok">${I.check}</span></div></div>
</div><div class="keys"><div>${k('qwertyuiop')}</div><div>${k('asdfghjkl')}</div><div><i class="w">${I.shift}</i>${k('zxcvbnm')}<i class="w">${I.del}</i></div><div><i class="n">123</i><i class="sp"></i><i class="n">${I.ret}</i></div></div><div class="sys">${I.globe}${I.mic}</div></div>`;
const chat = (id, { who, bubs, es, s = 'idle', text = '', ph = 'Message' }) => `<div class="scene chat" data-scene="${id}" data-s="${s}">${status}
<div class="who"><b>${who[0]}</b>${who}</div><div class="thread">${bubs}</div>
<div class="compose${text ? ' full' : ''}"><i>+</i><div class="input"><span data-field data-ph="${ph}">${text}</span><b class="send">${I.up}</b></div></div>${keyboard(es)}</div>`;

const LONG = 'So um, I was thinking, like, can we maybe move the, uh, the call to Thursday instead? Because Wednesday is kinda packed for me, you know?';
const SHORT = 'Can we move the call to Thursday? Wednesday is packed for me.';
const ask = '<p class="bub">Still good for the call Wednesday?</p>';
const home = `<div class="scene home" data-scene="learn">${status}<canvas data-corner></canvas><div class="mk">${mark()}</div><div class="cards">
<div class="hc"><h4>Personal dictionary <span>See all 12</span></h4>Say a name or word once, then fix how it’s spelled. Ramblr gets it right from then on.<div class="say">${I.mic}Say a name or word</div><div class="chips"><span>Canino</span><span>Wednesday</span><span>Mónica</span><span>salmon</span><span>mountain</span></div></div>
<div class="hc"><h4>History <span>See all 8</span></h4>Can we move the call to Thursday?</div><div class="hc"><h4>Your voice <span>Retrain</span></h4>Trained Dec 22.</div></div>
<div class="tabs"><b>${I.home}Home</b><span>${I.gear}Settings</span></div></div>`;
const scenes = {
  hero: chat('hero', { who: 'Jess', bubs: ask, s: 'done', text: SHORT }),
  problem: chat('problem', { who: 'Jess', bubs: `${ask}<p class="bub me">${LONG}</p><p class="bub pop">Wait, so which day?</p>` }),
  speak: chat('speak', { who: 'Jess', bubs: ask }),
  short: chat('short', { who: 'Jess', bubs: ask, s: 'done', text: SHORT }),
  es: chat('es', { who: 'Leo', bubs: '<p class="bub">¿Quién llama a Mónica?</p>', es: true, s: 'done', text: 'Yo llamo a Mónica el jueves a las 10 por lo del presupuesto.', ph: 'Mensaje' }),
  learn: home,
};
const phone = inner => `<div class="phone"><div class="screen">${inner}</div></div>`;
const chapter = (id, copy, attr = '') => `<section class="chapter" data-chapter="${id}"${attr}><div class="copy">${copy}</div><div class="crop${id === 'learn' ? ' top' : ''}" role="img" aria-label="${ALT[id]}">${phone(scenes[id])}</div></section>`;
const ALT = {
  hero: 'Ramblr keyboard turning a spoken ramble into a short text message', problem: 'A long dictated message in a chat, and a confused reply',
  speak: 'Ramblr keyboard listening, with live words and a moving wave', short: 'The short version sitting in the message field, not sent yet',
  es: 'Ramblr keyboard in Spanish', learn: 'Ramblr home screen with a personal dictionary',
};

let n = 0; const s = t => `<s style="--n:${n++}">${t}</s>`;
const struck = `So ${s('um,')} I was thinking, ${s('like,')} can we ${s('maybe')} move the, ${s('uh, the')} call to Thursday ${s('instead')}? ${s('Because')} Wednesday is ${s('kinda')} packed for me${s(', you know')}?`;

const FAQ = [
  ['When can I get it?', 'Ramblr is in testing now, on iPhone with iOS 26 or later. <a href="contact.html?about=launch">Leave me your email</a> and I’ll write you when it’s out.'],
  ['Which apps does it work in?', 'Ramblr is a keyboard, so it works in the apps you already type in, like Messages and WhatsApp. iPhones don’t allow other keyboards in password fields, and some apps block them.'],
  ['Will it understand my accent?', 'That’s why I built it. My accent is strong, and most dictation apps have a hard time with me. With Ramblr you read a few lines out loud, and it keeps the words it got wrong in your own dictionary. It won’t be perfect, but you can teach it a word any time.'],
  ['Can I mix English and Spanish?', 'One language per message for now. You switch with a tap on the keyboard, and Ramblr writes back in the language you spoke. It never translates.'],
  ['Does it send the message for me?', 'Never. The short version lands in the message field. You read it, change what you want, then you send it.'],
  ['Could it change what I meant?', 'It’s told to keep names, numbers, dates and addresses the way you said them. It’s still AI, so give it a quick read before you send.'],
  ['Why does Ramblr open when I tap Speak?', 'iPhones don’t let keyboards use the microphone, so the Ramblr app has to listen for it. The first time, it opens for a moment and you go back to your message. After that the mic stays ready for a while, 30 minutes unless you change it.'],
  ['Do I need an account?', 'No. No account, no login, no password.'],
];
const strip = h => h.replace(/<[^>]+>/g, '');

// ---------- Pages
const posts = fs.readdirSync('posts').filter(f => f.endsWith('.html')).map(f => {
  const [head, body] = fs.readFileSync('posts/' + f, 'utf8').split(/\n---\n/);
  return { ...Object.fromEntries(head.split('\n').map(l => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()])), body, file: f };
}).sort((a, b) => b.date.localeCompare(a.date));
const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const card = (p, up) => `<a class="post-card" href="${up}blog/${p.file}"><h3>${p.title}</h3><time datetime="${p.date}">${day(p.date)}</time><p>${p.description}</p></a>`;

function page({ path, title, desc, body, up = '', here = '', ld, type = 'website' }) {
  const url = SITE + '/' + path.replace(/index\.html$/, ''), home = up || './';
  const links = `<a href="${home}#how">How it works</a><a href="${home}#faq">Questions</a><a href="${up}blog/"${here === 'blog' ? ' aria-current="page"' : ''}>Blog</a><a href="${up}contact.html"${here === 'contact' ? ' aria-current="page"' : ''}>Contact</a>`;
  out(path, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
<meta property="og:type" content="${type}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/og.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F5FAFD" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#00111A" media="(prefers-color-scheme:dark)">
<link rel="icon" type="image/png" href="${up}assets/icon-180.png"><link rel="apple-touch-icon" href="${up}assets/icon-180.png">
<link rel="preload" as="font" type="font/woff2" crossorigin href="${up}assets/castoro.woff2">
<script>document.documentElement.classList.add('js');try{var m=localStorage.getItem('ramblr-theme');if(m)document.documentElement.dataset.theme=m}catch(e){}</script>
<link rel="stylesheet" href="${up}assets/style.css?${v}"><script defer src="${up}assets/app.js?${v}"></script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}</head><body>
<a class="skip" href="#main">Skip to content</a>${defs}<canvas id="dust" aria-hidden="true"></canvas>
<header class="nav"><a class="brand" href="${home}" aria-label="Ramblr, home">${mark()}</a><nav aria-label="Main">${links}</nav>
<button class="icon-btn" id="theme" type="button" aria-label="Switch between light and dark">${I.moon}${I.sun}</button>
${btn('Coming soon', up + 'contact.html?about=launch', true)}
<details class="menu"><summary class="icon-btn" aria-label="Menu">${I.menu}</summary><div>${links}</div></details></header>
<main id="main">${body}</main>
<footer><div><span>Ramblr is made by the same person as <a href="https://try-pause.com/?utm_source=ramblr&amp;utm_medium=footer">Pause</a>.</span><a href="${up}blog/">Blog</a><a href="${up}contact.html">Contact</a></div></footer>
</body></html>`);
}

page({
  path: 'index.html', title: 'Ramblr: talk the way you talk, send the short version', here: 'home',
  desc: 'Ramblr is an iPhone keyboard that turns your rambling into a short, clear message, right where you’re typing. English and Spanish. Coming soon.',
  ld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', name: 'Ramblr', url: SITE + '/' }, { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) }] },
  body: `<div class="story"><div>
${chapter('hero', `<h1>Ramble in. Clarity out<i>.</i></h1><p>Talk the way you talk. Ramblr writes it short and clear, right where you’re typing, in English or Spanish.</p>${btn('Tell me when it’s out', 'contact.html?about=launch')}<p class="small">Coming soon to iPhone.</p>`)}
${chapter('problem', `<h2>You ramble. They get all of it.</h2><p>Dictation usually writes down every “um”, every second thought and every detour. A voice note is worse, because now they’re on the hook to listen.</p>`, ' id="how"')}
${chapter('speak', `<h2>Tap Speak and just talk.</h2><p>Switch to the Ramblr keyboard in the app you’re already in. Think out loud, change your mind, circle back. You’ll see your words as it hears them.</p>`)}
${chapter('short', `<h2>Only the point lands.</h2><p>Tap the check and the short version is in your message. You read it, then you send it.</p><div class="ba"><div>${struck}</div>${I.down}<div>${SHORT}</div></div>`)}
${chapter('es', `<h2>Y en español también.</h2><p>Tap ES and the whole keyboard switches with you. Speak Spanish, get Spanish. It never translates.</p>`)}
${chapter('learn', `<h2>It learns how you sound.</h2><p>My accent is strong and dictation apps struggle with me. So Ramblr has you read a few lines out loud and remembers the words it got wrong. You can teach it a name any time.</p>`)}
</div><div aria-hidden="true"><div class="stage">${phone('')}</div></div></div>
<section class="band facts"><h2>Your voice stays on your phone.</h2><dl>
<div><dt>No recordings</dt><dd>Your phone turns your voice into text. Ramblr never saves or sends the audio.</dd></div>
<div><dt>Only text goes out</dt><dd>Your words and your dictionary pass through my server to Claude, Anthropic’s AI, to be shortened. I don’t keep them. Anthropic normally deletes them within 30 days.</dd></div>
<div><dt>Your history lives with you</dt><dd>It’s stored on your phone, with no account. Delete Ramblr and it’s gone from that phone.</dd></div></dl></section>
<section class="band faq" id="faq"><h2>Good questions.</h2><div>${FAQ.map(([q, a]) => `<details><summary>${q}${I.plus}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="band"><h2>From the blog</h2><div class="posts">${posts.slice(0, 3).map(p => card(p, '')).join('')}</div></section>
<section class="end">${mark('write')}<h2>Say less by saying it all.</h2><p>Ramblr is in testing now. Leave your email and I’ll write you when it’s on the App Store.</p>${btn('Tell me when it’s out', 'contact.html?about=launch')}</section>`,
});

const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf5LnVperTjdmjqNhAAQSdM580TCB5fWtUuZcGuzjEDptcvPg/viewform?embedded=true&amp;entry.839337160=';
page({
  path: 'contact.html', title: 'Contact Ramblr', here: 'contact', desc: 'Ask about Ramblr, share feedback, or leave your email to hear when it’s out.',
  body: `<section class="page"><h1>Say hi. Rambling is fine.</h1><p class="lead">Questions, feedback, or your email so I can tell you when Ramblr is out. It all comes to me.</p><div class="form"><iframe id="form" title="Contact form" src="${FORM}Ramblr%3A%20"></iframe></div></section>`,
});
page({
  path: 'blog/index.html', up: '../', here: 'blog', title: 'Blog: dictation and shorter messages | Ramblr', desc: 'Short, practical posts about dictation, accents, and saying things in fewer words.',
  body: `<section class="page wide"><h1>Fewer words, better messages.</h1><p class="lead">Practical notes on dictation, accents and getting to the point.</p><div class="posts">${posts.map(p => card(p, '../')).join('')}</div></section>`,
});
for (const p of posts) page({
  path: 'blog/' + p.file, up: '../', here: 'blog', type: 'article', title: p.title + ' | Ramblr', desc: p.description,
  ld: { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, url: `${SITE}/blog/${p.file}`, publisher: { '@type': 'Organization', name: 'Ramblr' } },
  body: `<article class="page article"><a class="back" href="./">All posts</a><h1>${p.title}</h1><time datetime="${p.date}">${day(p.date)} · ${p.read}</time>${p.body}<div class="after"><p>Ramblr is coming soon to iPhone. Want to know when?</p>${btn('Tell me when it’s out', '../contact.html?about=launch')}</div></article>`,
});
page({ path: '404.html', title: 'Page not found | Ramblr', desc: 'This page isn’t here.', up: '/ramblr-landing/', body: `<section class="page"><h1>I lost my train of thought.</h1><p class="lead">This page isn’t here. <a href="/ramblr-landing/">Back to the start</a></p></section>` });
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'contact.html', 'blog/', ...posts.map(p => 'blog/' + p.file)].map(u => `<url><loc>${SITE}/${u}</loc></url>`).join('')}</urlset>`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
out('.nojekyll', '');
console.log('built', posts.length, 'post(s)');
