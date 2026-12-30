// Builds the site into docs/, which GitHub Pages serves. Run: node build.mjs
// New blog post: add a file to posts/ (title, description, date, read, then --- and the text) and run it again.
import fs from 'fs';
const SITE = 'https://nocodecarlos.github.io/ramblr-landing';   // change this once there's a domain
const L = JSON.parse(fs.readFileSync('src/logo.json', 'utf8'));
const ICONS = JSON.parse(fs.readFileSync('src/icons.json', 'utf8'));   // drawn with the logo's line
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
const icon = k => `<svg class="icon" viewBox="0 0 96 96" aria-hidden="true">${ICONS[k].p.map((d, i, l) => `<path pathLength="1"${ICONS[k].blur && i === l.length - 1 ? ' filter="url(#blur)"' : ''} d="${d}"/>`).join('')}${ICONS[k].dot ? `<circle cx="${ICONS[k].dot[0]}" cy="${ICONS[k].dot[1]}" r="2.8"/>` : ''}${ICONS[k].end ? `<path class="end" d="${ICONS[k].end}"/>` : ''}</svg>`;
const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="blur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter><linearGradient id="ig" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2="90" y2="0"><stop style="stop-color:var(--l1)"/><stop offset=".55" style="stop-color:var(--l2)"/><stop offset="1" style="stop-color:var(--l3)"/></linearGradient><linearGradient id="lg" gradientUnits="userSpaceOnUse" x1="63" y1="0" x2="880" y2="0"><stop offset=".18" style="stop-color:var(--l1)"/><stop offset=".38" style="stop-color:var(--l2)"/><stop offset=".95" style="stop-color:var(--l3)"/></linearGradient></svg>`;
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
const chat = (id, { who, bubs, es, s = 'idle', text = '', ph = 'Message', room = 84, cls = '' }) => `<div class="scene chat ${cls}" style="--room:${room}" data-scene="${id}" data-s="${s}">${status}
<div class="who"><b>${who[0]}</b>${who}</div><div class="thread">${bubs}</div>
<div class="compose${text ? ' full' : ''}"><i>+</i><div class="input"><span data-field data-ph="${ph}">${text}</span><b class="send">${I.up}</b></div></div>${keyboard(es)}</div>`;

// The proof. SAID went through Ramblr's own server on Dec 29, 2026 and GOT is exactly what came back, three times out of three. The counts are counted, not typed.
const SAID = `Hey Dave, so, um, sorry, quick thing. [The sink is, like, leaking again]? So I was thinking, [could you maybe come by] Thursday? Oh wait, no, [Friday]. Yeah, Friday’s better. Okay, thank you, bye.`;
const GOT = 'Hey Dave, the sink is leaking again. Could you come by Friday?';
// The same message on the iPhone's own keyboard. No "um": Apple's dictation often skips those.
const APPLE = 'Hey Dave, so sorry, quick thing. The sink is like leaking again? So I was thinking could you maybe come by Thursday? Oh wait no Friday. Yeah Friday’s better. OK thank you bye.';
const plain = SAID.replace(/[[\]]/g, ''), kept = SAID.replace(/\[/g, '<mark>').replace(/\]/g, '</mark>'), count = t => t.trim().split(/\s+/).length;
const dave = '<p class="bub">Hey! How’s that pipe holding up?</p>';

// The iPhone's own keyboard with its mic on, matched to a screenshot from Carlos's phone. None of Ramblr's parts.
const smile = svg('<circle cx="12" cy="12" r="9"/><path d="M7.5 13.5a4.6 4.6 0 0 0 9 0zM9 9.5v.1M15 9.5v.1"/>', 2);
const apple = `<div class="scene chat apple" data-scene="problem">${status}<b class="dot"></b><div class="who"><b>D</b>Dave</div>
<div class="col"><div class="thread">${dave}<p class="bub me pop">${APPLE}</p><p class="bub pop">Wait, which day?</p></div>
<div class="compose"><i>+</i><div class="input"><span data-field data-ph="iMessage"></span><b class="send">${I.up}</b></div></div></div>
<div class="kb"><div class="keys"><div>${k('QWERTYUIOP')}</div><div>${k('ASDFGHJKL')}</div><div><i class="w">${I.shift}</i>${k('ZXCVBNM')}<i class="w">${I.del}</i></div><div><i class="n">123</i><i class="n">${smile}</i><i class="sp"><small>EN ES</small></i><i class="n go">${I.ret}</i></div></div><div class="sys">${I.globe}<b class="mic">${I.mic}</b></div></div></div>`;
// Voice training, as in the app: the line fills in as you read it (CalibrationLineScreen and LetterFill).
const train = `<div class="scene train" data-scene="learn">${status}<div class="step"><i></i>4 of 8</div><p class="ask">Read this out loud</p>
<p class="line">${'The word adieu is spelled A, D, I, E, U.'.split(' ').map(w => `<span>${w}</span>`).join(' ')}</p>
<div class="hearing"><canvas class="ear"></canvas><p data-said>Listening…</p></div><p class="skip-line">Skip this line</p></div>`;
const scenes = {
  hero: chat('hero', { who: 'Dave', bubs: dave, s: 'done', text: GOT }),
  problem: apple,
  how: chat('how', { who: 'Dave', bubs: dave + `<p class="bub me pop">${GOT}</p><p class="bub pop">Friday works. See you then!</p>`, text: GOT }),
  es: chat('es', { who: 'Leo', bubs: '<p class="bub">¿Quién llama a Mónica?</p>', es: true, s: 'done', text: 'Yo llamo a Mónica el jueves a las 10 por lo del presupuesto.', ph: 'Mensaje' }),
  learn: train,
};
const phone = inner => `<div class="phone"><div class="screen">${inner}</div></div>`;
const chapter = (id, copy, attr = '', cls = '') => `<section class="chapter${cls}" data-chapter="${id}"${attr}><div class="copy">${copy}</div><div class="crop${id === 'learn' ? ' top' : ''}" role="img" aria-label="${ALT[id]}">${phone(scenes[id])}</div></section>`;
const ALT = {
  hero: 'Ramblr keyboard turning a long spoken message into a short text', problem: 'The iPhone’s own keyboard typing a rambling message word for word, and Dave asking which day',
  how: 'Ramblr’s keyboard hearing the same rambling message and writing two short sentences. Dave answers: Friday works, see you then',
  es: 'Ramblr keyboard in Spanish', learn: 'Ramblr’s voice training: a line fills in, letter by letter, as someone reads it out loud',
};

const FAQ = [
  ['How does it work?', 'Tap Speak on the keyboard, say it all, and tap the check. The short version lands in your message, in the app you’re already in. You read it, then you hit send. On the Mac you press a shortcut to talk and again to finish, and Ramblr only sends if you end with the word “Enter”.'],
  ['Why does Ramblr open when I tap Speak?', 'iPhones don’t let keyboards use the microphone, so the Ramblr app has to listen for it. The first time, it opens for a moment and shows you how to swipe back to your message. After that the mic stays ready for a while, 30 minutes unless you change it.'],
  ['When can I get it?', 'The Mac app is <a href="#mac">ready to download</a>. The iPhone one is coming soon, for iOS 26 or later. <a href="contact.html?about=launch">Leave me your email</a> and I’ll write you when it’s out.'],
  ['How do I set it up on my Mac?', 'You need macOS 26 or later and a Mac with Apple silicon (M1 or newer). Open the file you downloaded, drag Ramblr to Applications and open it. It asks for two things: the microphone, to hear you, and Accessibility, so it can put the text where your cursor is. After that it lives in your menu bar.'],
  ['What will it cost?', 'I haven’t set a price yet. It’ll be right here as soon as I do.'],
  ['Where do my words go?', 'Your phone or your Mac turns your voice into text, and only the text leaves. It goes through my server to Claude, Anthropic’s AI, along with your dictionary so names come out right. I don’t keep any of it. Anthropic normally deletes it within 30 days. <a href="privacy.html">The privacy policy</a> has the details.'],
  ['Does it train on my voice?', 'Not the way it sounds. The speech engine is Apple’s, and I can’t change how it hears you. What Ramblr builds is a list of your words: the ones it missed when you read out loud, some tricky ones I picked, and the ones you teach it. When you teach it a word out loud, it also keeps what it heard. Then it uses that list on every message, to listen for your words and to fix the ones that still come out wrong.</p><p>You can check it yourself. Say a message with a name it gets wrong. Teach it that name, then say the same message again. It won’t catch everything, but that’s an easy way to see how much it helps you.'],
  ['Can I mix English and Spanish?', 'On the Mac, yes. Each language has its own shortcut, so press the other one when you switch, even mid message. On the iPhone it’s one language per message for now. Ramblr writes back in the language you spoke. It never translates.'],
  ['Which apps does it work in?', 'The ones you already type in, like Messages and WhatsApp. iPhones don’t allow other keyboards in password fields, and some apps block them. On the Mac, if Ramblr can’t tell where your cursor is, it leaves the text copied so you can paste it.'],
  ['Could it change what I meant?', 'It’s told to keep names, numbers, dates and addresses the way you said them. It’s still AI, so give it a quick read before you send.'],
];
const MAC = 'https://github.com/Nocodecarlos/ramblr-landing/releases/latest/download/Ramblr.dmg';   // the newest release's file
const strip = h => h.replace(/<\/p><p>/g, ' ').replace(/<[^>]+>/g, '');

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
<footer><div><span>Ramblr is made by the same person as <a href="https://try-pause.com/?utm_source=ramblr&amp;utm_medium=footer">Pause</a>.</span><a href="${up}blog/">Blog</a><a href="${up}contact.html">Contact</a><a href="${up}privacy.html">Privacy</a></div></footer>
</body></html>`);
}

page({
  path: 'index.html', title: 'Ramblr: talk the way you talk, send the short version', here: 'home',
  desc: 'Ramblr turns your rambling into the short version, right where you’re typing. English and Spanish. Download it for Mac. Coming soon to iPhone.',
  ld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', name: 'Ramblr', url: SITE + '/' }, { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) }] },
  body: `${chapter('hero', `<h1>Ramble in. Clarity out<i>.</i></h1><p>Ramblr is an iPhone keyboard that turns your rambling into the short version. In English or Spanish.</p>${btn('Tell me when it’s out', 'contact.html?about=launch')}<p class="small">Coming soon to iPhone. <a href="#mac">Get it for Mac now.</a></p>`, '', ' solo')}
<section class="band proof"><h2><span>${count(plain)} words in.</span> <span>${count(GOT)} out.</span></h2><div class="pair"><div><h3>What you say</h3><p>${kept}</p></div><div><h3>What Dave gets</h3><p>${GOT}</p></div></div><p class="small">The short one is Ramblr’s, word for word.</p></section>
<div class="story"><div>
${chapter('problem', `<h2>iPhone dictation writes it ALL down, rambling included.</h2><p>Then Dave has to dig for the part that’s for him.</p>`)}
${chapter('how', `<h2>Ramblr leaves the rambling out.</h2><p>Same message. This time Dave only gets the part that’s for him.</p>`)}
${chapter('learn', `<h2>Dictation didn’t get me, so I built this.</h2><p>My accent is strong, and most dictation apps have a hard time with it. So you read Ramblr a few lines, and the words it misses go in your own dictionary. When a name comes out wrong, say it, fix the spelling, and Ramblr keeps both.</p><p><a href="#accent">Does it train on my voice?</a></p>`)}
${chapter('es', `<h2>Y en español también.</h2><p>Tap ES and the whole keyboard switches with you. Speak Spanish, get Spanish. It’s one language per message for now, so no mixing mid sentence.</p>`)}
</div><div aria-hidden="true"><div class="stage">${phone('')}</div></div></div>
<section class="band mac" id="mac"><div><h2>On your Mac too.</h2><p>Press the keys, ramble, press them again. The short version lands where your cursor is. End with “Enter” and it sends it for you.</p>${btn('Download for Mac', MAC)}<p class="small">Free for now. macOS 26 or later, Apple silicon. <a href="#mac-setup">How to set it up</a></p></div><ul class="keys">${[['X', 'English'], ['Z', 'Español']].map(([c, n]) => `<li><span><kbd>control</kbd><kbd>option</kbd><kbd>${c}</kbd></span>${n}</li>`).join('')}</ul></section>
<section class="band facts"><h2>Your voice stays on your device.</h2><dl>
<div><dt>${icon('tape')}No recordings</dt><dd>The audio is never saved and never sent. Only the text goes out to be shortened. <a href="#words">Here’s where it goes.</a></dd></div>
<div><dt>${icon('tag')}No account</dt><dd>No login, no password, nothing to sign up for.</dd></div>
<div><dt>${icon('diary')}Your history is yours</dt><dd>It stays on your phone or your Mac, and you can clear it any time.</dd></div></dl></section>
<section class="band faq" id="faq"><h2>Good questions.</h2><div>${FAQ.map(([q, a]) => `<details${q.startsWith('How does') ? ' id="how"' : q.startsWith('Where do') ? ' id="words"' : q.startsWith('How do I set') ? ' id="mac-setup"' : q.startsWith('Does it train') ? ' id="accent"' : ''}><summary>${q}${I.plus}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="band"><h2>From the blog</h2><div class="posts">${posts.slice(0, 3).map(p => card(p, '')).join('')}</div></section>
<section class="end">${mark('write')}<h2>Say less by saying it all.</h2><p>The Mac app is ready. For the iPhone, leave your email and I’ll write you when it’s on the App Store.</p>${btn('Tell me when it’s out', 'contact.html?about=launch')}</section>`,
});

const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf5LnVperTjdmjqNhAAQSdM580TCB5fWtUuZcGuzjEDptcvPg/viewform?embedded=true&amp;entry.839337160=';
page({
  path: 'contact.html', title: 'Contact Ramblr', here: 'contact', desc: 'Ask about Ramblr, share feedback, or leave your email to hear when it’s out.',
  body: `<section class="page"><h1>Say hi. Rambling is fine.</h1><p class="lead">Questions, feedback, or your email so I can tell you when Ramblr is out. It all comes to me.</p><div class="form"><iframe id="form" title="Contact form" src="${FORM}Ramblr%3A%20"></iframe></div></section>`,
});
// Every line was checked against the app and the server. If what leaves the phone changes, this and the app's privacy screen change too.
page({
  path: 'privacy.html', title: 'Privacy policy | Ramblr', here: 'privacy', desc: 'What Ramblr sends, what stays on your device, who handles your text, and how to delete it.',
  body: `<article class="page article"><h1>Privacy policy</h1><time datetime="2026-12-30">Last updated December 30, 2026</time>
<p>Your voice stays on your device. The text of what you say goes to an AI to be shortened, only after you agree. I don’t keep it. There are no accounts, no ads and no tracking, and I don’t sell anything about you.</p>
<p>Ramblr is made by one person. When this page says “I”, that’s me. It covers Ramblr for iPhone and its keyboard, Ramblr for Mac, and this website.</p>
<h2>What stays on your device</h2>
<ul><li><strong>Your voice.</strong> Your phone or Mac turns it into text using Apple’s speech recognition, right there on the device. Ramblr never saves or sends the audio, and that includes voice training.</li>
<li><strong>Your history.</strong> What you said and the short version, up to 500 messages.</li>
<li><strong>Your settings,</strong> an estimate of what the AI costs, and a troubleshooting log that doesn’t include your words.</li>
<li><strong>What you type.</strong> The keyboard doesn’t save or send the letters you type.</li>
<li><strong>Your Mac’s clipboard.</strong> Ramblr pastes your message through it, then puts back what you had copied. If it can’t tell where your cursor is, your message stays there until you copy something else.</li></ul>
<p>Your iPhone and your Mac each keep their own. Nothing syncs between them. If you back up your device, the backup can include your Ramblr history and dictionary.</p>
<h2>What leaves your device</h2>
<p>When you finish a message, Ramblr sends this to its server:</p>
<ul><li><strong>The text of what you said.</strong> Whatever you say is in there, including names, numbers and anything about other people.</li>
<li><strong>Your personal dictionary,</strong> so names come out right. That’s the words, how Ramblr heard them, and any note you added, like “my manager at work”.</li>
<li><strong>A random ID</strong> that Ramblr makes up for each device. It has no name, email or phone number attached.</li></ul>
<p>Like any app that uses the internet, your IP address is part of the connection. Ramblr’s server doesn’t save it.</p>
<p>Ramblr uses the text and dictionary for one thing: writing the short version and sending it back to you.</p>
<h2>Who handles it</h2>
<ul><li><strong>Anthropic</strong> makes Claude, the AI that shortens your text. It gets the text and your dictionary, but not the random ID. Its terms say it doesn’t train its models on this. It normally deletes the text within 30 days. It can keep it longer if the law requires it, or for up to 2 years if its safety systems flag it, and it can keep the safety scores for up to 7 years. <a href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data">Anthropic explains it here.</a></li>
<li><strong>Cloudflare</strong> runs Ramblr’s server, so your text passes through it. <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy.</a></li></ul>
<p>I only use companies that commit to protecting your data at least as well as this page describes. They may handle it outside your country, including in the United States.</p>
<h2>What I keep</h2>
<p>The random ID and how many messages it shortened each day. I use it to limit how much one device can use, so the server keeps working for everyone. I don’t save your text or your dictionary, and I don’t log them.</p>
<p>Those counts have no set end date for now. You can ask me to delete yours.</p>
<h2>Permissions</h2>
<ul><li><strong>Microphone.</strong> Ramblr listens after you tap Speak. After a message from the keyboard the mic stays ready but muted, 30 minutes unless you change it, so the next one starts faster. You can turn that off in Settings.</li>
<li><strong>Allow Full Access.</strong> iPhones don’t let keyboards use the microphone, so the keyboard needs this to ask the Ramblr app to listen and to get the short version back. You can type without it.</li>
<li><strong>Calls.</strong> Ramblr can tell that a call is using the microphone, so it can let you know. It doesn’t see who it’s with.</li>
<li><strong>On the Mac.</strong> Ramblr listens after you press its shortcut and stops when you finish. If you allow Accessibility, it checks whether your cursor is in a text field, pastes the short version there, and presses Return if you end with “Enter”. It doesn’t read what’s on your screen or what you type.</li></ul>
<h2>Your choices</h2>
<ul><li><strong>Stop sending text.</strong> In Ramblr’s settings, turn off “Shorten my text with Claude”. It’s under Privacy on the iPhone and General on the Mac. Nothing goes out unless you agree again.</li>
<li><strong>Delete what’s on your device.</strong> Clear your history in Settings or remove words from your dictionary. On the iPhone, deleting the app deletes it all. On the Mac, clear them first, because deleting the app leaves its settings behind.</li>
<li><strong>Delete your message counts.</strong> Copy your Ramblr ID from Settings and <a href="contact.html">send it to me</a>. Without it I can’t tell which counts are yours.</li>
<li><strong>Ask me anything else.</strong> Depending on where you live, you may have the right to see, correct or delete your data. The same form works for that.</li></ul>
<p>I can’t get back or delete text that Anthropic already has, since nothing I keep connects it to you. It goes away on the schedule above.</p>
<h2>This website</h2>
<p>There’s no analytics here. GitHub hosts the site and the Mac download. It may log your IP address for security, and it shows me how many times the file was downloaded, not who did it. The contact form is a Google Form, so Google handles what you write there and I receive it. I use it to answer you, and I’ll delete it if you ask. If you switch between light and dark, your browser remembers that on your device.</p>
<h2>What Apple shares</h2>
<p>If you chose to share analytics with app developers in your iPhone’s settings, Apple may send me crash reports and usage numbers. I don’t get your name with them.</p>
<h2>Children</h2>
<p>Ramblr isn’t made for children under 13, and I don’t knowingly collect anything from them.</p>
<h2>Changes</h2>
<p>If this policy changes, I’ll update this page and the date at the top. If Ramblr starts sending something new, the app will ask you first.</p>
<h2>Contact</h2>
<p>Questions about any of this? <a href="contact.html">Write me here.</a></p></article>`,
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
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'contact.html', 'privacy.html', 'blog/', ...posts.map(p => 'blog/' + p.file)].map(u => `<url><loc>${SITE}/${u}</loc></url>`).join('')}</urlset>`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
out('.nojekyll', '');
console.log('built', posts.length, 'post(s)');
