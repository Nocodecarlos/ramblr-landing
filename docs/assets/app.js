// Ramblr's site: the app's dust, wave and buttons, ported from the Swift code, plus the phone story.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:901px)'), sysDark = matchMedia('(prefers-color-scheme:dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : sysDark.matches;
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);

// ---- Theme
$('#theme').onclick = () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('ramblr-theme', root.dataset.theme); } catch {}
  still();
};
sysDark.onchange = () => still(); calm.onchange = () => { still(); if (!calm.matches) requestAnimationFrame(frame); };
const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
$$('.menu a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));

// ---- Shared drawing
function random(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function fit(c, w, h) {
  const d = Math.min(devicePixelRatio || 1, 3), W = Math.round(w * d), H = Math.round(h * d);
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return x;
}
const ramp = k => { const a = isDark() ? [112, 240, 214] : [8, 148, 125], b = isDark() ? [120, 207, 250] : [11, 110, 159]; return a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(); };

// ---- A finger (or pointer) on the dust: seven loose groups on springs, as in DustTouch.swift
class Touch {
  constructor() { this.g = Array.from({ length: 7 }, (_, i) => ({ x: 0, y: 0, a: 0, v: 0, pull: 60 + i * 22, follow: 9 + i * 2.5 })); this.p = null; this.last = 0; }
  at(x, y) { if (!this.awake) for (const g of this.g) { g.x = x; g.y = y; } this.p = { x, y }; }
  off() { this.p = null; }
  get awake() { return !!this.p || this.g.some(g => Math.abs(g.a) > .01 || Math.abs(g.v) > .01); }
  step(now) {
    let left = clamp(now - (this.last || now), 0, .1); this.last = now;
    while (left > 0) {
      const dt = Math.min(left, 1 / 120); left -= dt;
      for (const g of this.g) {
        const pull = g.pull * (this.p ? 1.6 : .45);
        g.v += ((this.p ? 1 : 0) - g.a) * pull * dt - g.v * 1.1 * Math.sqrt(pull) * dt; g.a += g.v * dt;
        if (this.p) { const k = 1 - Math.exp(-g.follow * dt); g.x += (this.p.x - g.x) * k; g.y += (this.p.y - g.y) * k; }
      }
    }
    return this.g;
  }
}
const P = { x: 0, y: 0, l: 0 };
function push(o, reach, hole, loose) {
  const dx = P.x - o.x, dy = P.y - o.y, away = Math.max(Math.hypot(dx, dy), .01);
  if (away >= reach) return;
  const near = 1 - away / reach, h = hole * (.8 + .5 * loose), ring = h + (reach - h) * Math.pow(away / reach, 1.9);
  const m = o.a > 0 ? away + (ring - away) * o.a : away * (1 + o.a * near);
  P.x = o.x + dx / away * m; P.y = o.y + dy / away * m; P.l = Math.min(P.l * (1 + 1.6 * Math.max(o.a, 0) * near), 1);
}

// ---- The corner dust (PixelDust.swift)
const PUSH = innerWidth > 900 ? .42 : .26;   // how much of the scroll's speed the marbles pick up
class Corner {
  constructor(c, count, size, flow = false) {   // flow: the site's corner streams; the one inside the phone creeps, like the app
    this.c = c; this.size = size; this.flow = flow; this.n = count;
    if (flow) { this.o = new Float32Array(count * 4); this.rolling = false; }   // each marble's offset and speed: x, y, vx, vy
    const r = random(0xD057);
    this.d = Array.from({ length: count }, () => { const a = r(), lobes = .78 + .13 * Math.sin(a * 9 + 1) + .09 * Math.sin(a * 23), an = flow ? Math.PI / 2 - .32 + (Math.PI / 2 + .64) * a : Math.PI / 2 * (1 + a);   // the streams start wider than the corner, so a bend never shows where they end
     
      return { a: r(), an, cx: Math.cos(an), cy: Math.sin(an), s: r(), st: lobes * (.8 + .4 * r()), sp: .7 + .6 * r(), ph: r() * 6.283, z: .55 + .65 * r() * r(), l: .4 + .6 * r() }; });
  }
  draw(t, touch, things = [], dt = 0) {
    const roll = this.flow && dt > 0 && (things.length || this.rolling), o4 = this.o, grab = 1 - Math.exp(-dt * 16); let energy = 0;
    const [w, h, reach, inset, dot] = this.size(), x = fit(this.c, w, h), open = touch?.awake ? touch.g : null, buckets = Array.from({ length: 60 }, () => []);
    this.d.forEach((d, n) => {
      const p = (d.s + t / (this.flow ? 75 : 300) * d.sp) % 1; let far = inset + Math.pow(p, this.flow ? 1.6 : 2.1) * reach * d.st, band = 1;
      if (this.flow) {
        // Neighbors bend together, so the dust reads as currents. The source sits past the corner, off the page.
        const u = far / reach, bend = Math.min(u * 3, 1);
        const an = d.an + bend * (.17 * Math.sin(u * 5.2 - t * .32 + d.an * 1.5) + .08 * Math.sin(u * 11 - t * .5 - d.an * 3));
        far *= 1 + .05 * bend * Math.sin(d.an * 5 + t * .37);
        const s = .5 + .5 * Math.sin(d.an * 9 + 1.9 * Math.sin(u * 4.5 - t * .28) - t * .14);
        band = .24 + 1.15 * s * s;
        P.x = w + 28 + Math.cos(an) * far; P.y = Math.sin(an) * far - 28;
      } else {
        P.x = w + d.cx * far + Math.sin(t * .21 * d.sp + d.ph) * 3 * p; P.y = d.cy * far + Math.cos(t * .17 * d.sp + d.ph * 1.7) * 3 * p;
      }
      if (P.x > w + 40 || P.y < -40) return;
      if (roll) {
        // Marbles: whatever moves through them carries them along and out to the sides. Then they roll back, each at its own pace.
        const i = n * 4, X = P.x + o4[i], Y = P.y + o4[i + 1]; let vx = o4[i + 2], vy = o4[i + 3];
        const loose = 6 + 64 * d.s * d.a, one = Math.sin(d.ph);   // each feels the edge at its own distance, so they spill instead of lining up
        for (const b of things) if (X > b.l - loose && X < b.r + loose && Y > b.t && Y < b.b) {
          const m = clamp((X - b.l) / (b.r - b.l)) * 2 - 1, side = one * .75 + m * m * m * .45, hold = grab * (.35 + .65 * d.l) * Math.min((Math.min(X - b.l, b.r - X) + loose) / 40, 1);
          vx += (Math.abs(b.v) * PUSH * side - vx) * hold; vy += (b.v * PUSH * (.3 + .7 * d.a) - vy) * hold; break;
        }
        const k = 16 + 30 * d.l, c = 1.15 * Math.sqrt(k);   // a little bounce as they regroup
        vx -= (o4[i] * k + vx * c) * dt; vy -= (o4[i + 1] * k + vy * c) * dt;
        o4[i] += vx * dt; o4[i + 1] += vy * dt; o4[i + 2] = vx; o4[i + 3] = vy;
        energy = Math.max(energy, Math.abs(o4[i]) + Math.abs(o4[i + 1]) + Math.abs(vx) * .1);
        P.x += o4[i]; P.y += o4[i + 1];
      }
      P.l = Math.min(d.l * band, 1) * Math.min(p * 12, 1) * Math.pow(1 - p, this.flow ? .8 : 1.15);
      if (P.l <= .02) return;
      if (open) push(open[n % 7], 128, 52, d.l);
      buckets[Math.floor(clamp(1 - far / (reach * .575), 0, .999) * 10) * 6 + Math.min(Math.floor(P.l * 6), 5)].push(P.x, P.y, d.z * dot);
    });
    if (roll) { this.rolling = energy > .3; if (!this.rolling) o4.fill(0); }
    buckets.forEach((b, i) => { if (!b.length) return; x.fillStyle = `rgba(${ramp(Math.floor(i / 6) / 9)},${(i % 6 + .6) / 6 * .95})`; for (let j = 0; j < b.length; j += 3) x.fillRect(b[j], b[j + 1], b[j + 2], b[j + 2]); });
  }
}
// ---- Dust and glare inside the main buttons (LivingFace.swift)
const faceDots = (() => { const r = random(0xB077); return Array.from({ length: 900 }, () => ({ a: r(), d: r(), sp: .7 + .6 * r(), ph: r() * 6.283, z: .7 + .8 * r() * r(), l: .35 + .65 * r() })); })();
class Face {
  constructor(c) {
    this.c = c; this.t = new Touch(); const b = c.parentElement, at = e => { const r = c.getBoundingClientRect(); this.t.at(e.clientX - r.left, e.clientY - r.top); };
    b.addEventListener('pointermove', at); b.addEventListener('pointerdown', at); for (const e of ['pointerleave', 'pointercancel', 'pointerup']) b.addEventListener(e, () => this.t.off());
  }
  draw(t, now) {
    const w = this.c.clientWidth, h = this.c.clientHeight; if (!w) return;
    const x = fit(this.c, w, h), open = this.t.awake ? this.t.step(now) : null; let glare = null;
    const g = t % 12 / 2.2; if (t && g < 1) { const o = 40 + h * .45; glare = -o + (w + 2 * o) * g * g * (3 - 2 * g);
      const gr = x.createLinearGradient(glare - 38, h / 2 - 16, glare + 38, h / 2 + 16); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,.14)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }
    const buckets = [[], [], [], [], [], []];
    faceDots.forEach((d, n) => {
      const p = 1 - (d.a + t / 60 * d.sp) % 1, far = Math.pow(p, 1.7);
      P.x = w * (1 - far) + Math.sin(t * .5 * d.sp + d.ph) * 2; P.y = h * Math.pow(d.d, 1 + .9 * (1 - far)) + Math.cos(t * .6 * d.sp + d.ph * 1.7) * 3;
      P.l = d.l * Math.min(p * 14, 1) * Math.min((1 - p) * 8, 1) * (1 - .55 * far);
      if (open) { const home = P.y, e = 1.5 + 9 * d.a * d.a; push(open[n % 7], 96, 34, d.l); P.y = clamp(P.y, Math.min(home, e), Math.max(home, h - e - d.z)); }
      if (glare !== null) P.l = Math.min(P.l + .35 * Math.max(1 - Math.abs(P.x - glare - (h / 2 - P.y) * .9) / 34, 0), 1);
      if (P.l > .03) buckets[Math.min(Math.floor(P.l * 6), 5)].push(P.x, P.y, d.z);
    });
    buckets.forEach((b, i) => { x.fillStyle = `rgba(255,255,255,${(i + .6) / 6})`; for (let j = 0; j < b.length; j += 3) x.fillRect(b[j], b[j + 1], b[j + 2], b[j + 2]); });
  }
}
// ---- The listening wave (GradientWave.swift)
const waveDots = (() => { const r = random(0x5EED); return Array.from({ length: 1300 }, (_, i) => ({ x: r(), v: r(), l: .35 + .65 * r() * r(), z: .45 + .55 * r(), k: i % 3 ? 0 : 1 })); })();
function wave(c, t, voice) {
  const w = c.clientWidth, h = c.clientHeight; if (!w) return;
  const x = fit(c, w, h), mid = h / 2, ph = t * 1.4;
  const amp = u => (mid - 2) * (.18 + .82 * voice(t - Math.abs(u - .5) * 1.2));
  const edge = (u, k) => { const a = k === 0 ? Math.sin(u * 3.8 + ph * 1.3) * .75 + Math.sin(u * 6.5 - ph * .9) * .25 : k === 1 ? -Math.sin(u * 3.2 + ph * .9 + .9) * .9 : k === 2 ? Math.sin(u * 4.6 - ph * 1.5 + .8) * .85 : -Math.sin(u * 2.6 - ph + .2) * .6; return a * (.35 + .65 * Math.sin(Math.PI * clamp(u))) * amp(u); };
  const fade = u => Math.min(1, Math.min(u, 1 - u) / .22), cols = Array.from({ length: 16 }, (_, i) => `rgb(${ramp(clamp((i / 15 - .2) / .55))})`);
  for (const d of waveDots) { const a = edge(d.x, d.k * 2), b = edge(d.x, d.k * 2 + 1); x.globalAlpha = d.l * fade(d.x) * (1 - Math.min(Math.abs(a - b) / (mid * 2.2), .5)); x.fillStyle = cols[Math.floor(d.x * 15.99)]; x.fillRect(d.x * w, mid + a + (b - a) * d.v, d.z, d.z); }
  for (let i = 0; i < 48; i++) { const a = i / 48, b = (i + 1) / 48, gap = Math.min(Math.abs(edge(a, 0) - edge(a, 1)) / (amp(a) * .9), 1); x.globalAlpha = fade((a + b) / 2) * (.12 + .88 * (1 - gap)); x.strokeStyle = cols[Math.floor(a * 16)]; x.beginPath(); x.moveTo(a * w, mid + edge(a, 0)); x.lineTo(b * w, mid + edge(b, 0)); x.stroke(); }
  x.globalAlpha = 1;
}

// ---- The way back, made of the wave's dots: a bell curve that narrows into a tiny arrow, then the open apps, then yours (SwipeUpHint.swift)
const swipe = (() => {
  const r = random(0x5317), W = 62, H = 106, R = 11, dots = [], ease = (t, a, b) => { const p = clamp((t - a) / (b - a)); return p * p * (3 - 2 * p); };
  const inside = (x, y, w, h, q) => { const dx = Math.max(Math.abs(x) - (w - q), 0), dy = Math.max(Math.abs(y) - (h - q), 0); return dx * dx + dy * dy <= q * q; };
  const rim = () => {
    const sx = W - 2 * R, sy = H - 2 * R, arc = Math.PI / 2 * R; let d = r() * (2 * sx + 2 * sy + 4 * arc);
    if (d < 2 * sx) return [d % sx - sx / 2, d < sx ? 0 : H]; d -= 2 * sx;
    if (d < 2 * sy) return [d < sy ? -W / 2 : W / 2, R + d % sy]; d -= 2 * sy;
    const a = d / (4 * arc) * 6.283, c = Math.cos(a), s = Math.sin(a); return [(c < 0 ? -1 : 1) * sx / 2 + c * R, H / 2 + (s < 0 ? -1 : 1) * sy / 2 + s * R];
  };
  for (let page = 0; page < 3; page++) {
    // Each dot has a place under the bell curve. The top of the mountain becomes the arrow's head, the rest its stem.
    const add = (x, y, l) => { const side = (r() + r() + r() - 1.5) / 1.5 * 7, a = r(); dots.push({ page, x, y, side, g: side / 2.33, a, head: a > .5 ? Math.sign(side) : 0, out: (1 - a) * 2, keep: r(), go: .5 * r(), ph: r() * 6.283, z: .55 + .6 * r(), l }); };
    for (let i = 0; i < 520; i++) { const [x, y] = rim(); add(x + (r() - .5) * 1.6, y + (r() - .5) * 1.6, .5 + .45 * r()); }
    for (let i = 0; i < 360; i++) { const x = (r() - .5) * W, y = r() * H; if (inside(x, y - H / 2, W / 2, H / 2, R)) add(x, y, .12 + .3 * r() * r()); }
    [34, 25, 30].forEach((n, row) => { for (let i = 0; i < n * 3; i++) add(-17 + r() * n, H - 18 - row * 11 - r() * 3.6, .45 + .4 * r()); });
  }
  const sparks = Array.from({ length: 260 }, () => ({ s: r() - .5, o: r(), up: 26 + 60 * r() * r(), ph: r() * 6.283, z: .6 + .7 * r(), l: .35 + .65 * r(), laps: 3 + Math.floor(r() * 3) }));
  const steps = [[0, 3.4], [3.4, 5.5], [5.5, 7.8]], length = 7.8;
  return { length, draw(el, t) {
    $$('.steps b', el).forEach((b, i) => b.style.opacity = ease(t, steps[i][0], steps[i][0] + .3) * (1 - ease(t, steps[i][1] - .3, steps[i][1])));
    const c = $('[data-swipe]', el), w = c.clientWidth, h = c.clientHeight; if (!w) return;
    const u = w / 393, x2 = fit(c, w, h), floor = h / u, mid = 196.5, barTop = floor - 15, ground = floor - 58, bar = 134, buckets = Array.from({ length: 40 }, () => []);
    const put = (x, y, z, l) => { if (l > .03) buckets[Math.floor(clamp((x - mid) / 190 + .5, 0, .999) * 8) * 5 + Math.min(Math.floor(l * 5), 4)].push(x * u, y * u, Math.max(z * u, .6)); };
    const slide = ease(t, 4.2, 5.3), pick = ease(t, 5.6, 6), leave = ease(t, 6.6, 7.5), trail = 30 * Math.sin(slide * Math.PI);
    for (const s of sparks) { const p = (t / length * s.laps + s.o) % 1; put(mid + s.s * bar * (1 - .35 * p) + Math.sin(p * 5 + s.ph) * 4 * p, barTop - s.up * p, s.z, s.l * Math.min(p * 8, 1) * (1 - p) * (1 - p)); }
    const pages = [0, 1, 2].map(i => {
      const back = i - slide; let x = back >= 0 ? -46 * back : -84 * back, k = 1 - .09 * Math.max(back, 0), y = ground - .5 * H * (1 - k), l = back >= 0 ? 1 - .36 * Math.min(back, 2) : 1 + .45 * back;
      if (i === 1) { k *= 1 + .05 * pick + .24 * leave; y += 12 * leave; l += .35 * pick; } else { l *= 1 - .4 * pick; x *= 1 + .25 * leave; }
      return { x: mid + x, y, k, l: l * (1 - leave) };
    });
    const covered = (page, x, y) => { for (let i = 0; i < page; i++) { const q = pages[i]; if (inside(x - q.x, y - (q.y - H / 2 * q.k), W / 2 * q.k, H / 2 * q.k, R * q.k)) return true; } return false; };
    // A bell curve rises like a little mountain, narrows to a peak, and the peak becomes a tiny arrow that swipes up.
    const foot = barTop - 8, narrow = ease(t, 1.05, 1.95), pinch = ease(t, 1.55, 2.15), lift = 44 * ease(t, 2.15, 2.85);
    const wide = 32 * (1 - narrow) + 3 * narrow, high = 52 * ease(t, .1, 1) * (1 + .04 * Math.sin(t * 5)) * (1 - .25 * narrow);
    for (const d of dots) {
      const p = clamp((t - 2.7 - d.go) / .9), e = p * p * (3 - 2 * p); let x = 0, y = 0, l = 0;
      if (p < 1) {
        const q = Math.SQRT1_2, far = d.out * 11, thin = d.side * .28;
        const ax = d.head ? d.head * (far + thin) * q : d.side * .3, ay = d.head ? 28 - (far - thin) * q : 54 * d.a;
        x = mid + (d.g * wide + Math.sin(t * 2 + d.ph) * .8) * (1 - pinch) + ax * pinch; y = foot - d.a * high * Math.exp(-d.g * d.g / 2) * (1 - pinch) - ay * pinch - lift;
        l = (.3 + .5 * d.a * d.a + .15 * pinch) * (.5 + .5 * d.l) * ease(t, .1, .5) * clamp((.85 - .66 * pinch - d.keep) / .08);
      }
      if (p > 0) {
        const q = pages[d.page], sway = Math.sin(p * Math.PI);
        x = x * (1 - e) + (q.x + d.x * q.k - trail * d.a ** 4) * e + sway * Math.sin(p * 5 + d.ph) * 9; y = y * (1 - e) + (q.y - d.y * q.k) * e + sway * Math.cos(p * 4 + d.ph) * 6;
        l = p > .75 && covered(d.page, x, y) ? 0 : l * (1 - e) + Math.min(d.l * q.l, 1) * e;
      }
      put(x, y, d.z * (d.page === 1 ? 1 + .2 * pick : 1), l);
    }
    buckets.forEach((b, i) => { if (!b.length) return; x2.fillStyle = `rgba(${ramp(Math.floor(i / 5) / 7)},${(i % 5 + .7) / 5})`; for (let j = 0; j < b.length; j += 3) x2.fillRect(b[j], b[j + 1], b[j + 2], b[j + 2]); });
  } };
})();

// ---- What each scene says
const EN = 'So um, I was thinking, like, can we maybe move the, uh, the call to Thursday instead? Because Wednesday is kinda packed for me, you know?';
const DAVE = $('.pair p')?.textContent || EN;   // straight from the page
const ES = 'O sea, este, el jueves, pues, como a las diez yo llamo a Mónica, eh, por lo del presupuesto, ¿no?';
const spoken = s => { let at = .5; return s.split(' ').map(w => { const o = { w, at }; at += .15 + (/[,?]$/.test(w) ? .16 : 0); return o; }); };
// A minute of talking, sped up once you've seen how it works. The clock keeps the true time.
const fast = s => { let at = .5; return s.split(' ').map((w, i) => { const o = { w, at, clock: i * .4 }; at += Math.max(.16 - i * .006, .035); return o; }); };
const talk = { en: spoken(EN), es: spoken(ES), dave: fast(DAVE), apple: spoken($('.apple .me')?.textContent || EN) }, HOP = 1.6;   // seconds before Speak is tapped
const APPLE_END = talk.apple.at(-1).at + 1.7;
const reads = [1, 1.25, 1.6, 2.2, 2.4, 3.1, 3.7, 4.3, 4.9, 5.5], READ_END = 6.3;   // when each word of the training line is heard
const set = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
function state(el, s, tap) { if (el.dataset.s !== s) el.dataset.s = s; el.classList.toggle('tall', s === 'hear'); el.classList.toggle('tap', !!tap); }
function field(el, on) { const c = $('.compose', el), f = $('[data-field]', el); f.dataset.full ??= f.textContent || ''; set(f, on ? f.dataset.full : ''); c.classList.toggle('full', on); }
function listen(el, words, t, name) {   // t counts from the tap
  const heard = words.filter(w => w.at <= t), said = heard.at(-1)?.clock ?? clamp(t, 0, 9);
  set($('[data-live]', el), heard.slice(-14).map(w => w.w).join(' ') || (name === 'Español' ? 'Di algo…' : 'Say something…'));
  set($('[data-clock]', el), `${name} · 0:${String(Math.floor(said)).padStart(2, '0')}`);
  const now = words.at(-1).at, voice = u => u > .4 && u < now + .2 ? clamp(.5 + .32 * Math.sin(u * 13) + .22 * Math.sin(u * 23)) : 0;
  wave($('[data-wave]', el), t, voice);
}
const BACK = 5.9;   // the visit to Ramblr's own screen, a bit faster than in the app
function whole(el, t, words, name, loop, visit = 0) {   // tap, talk, shorten, land
  const end = words.at(-1).at + .7; if (loop) t %= HOP + visit + end + 1.3 + 5;
  if (visit) {
    const v = t - HOP, on = v >= 0 && v < visit; $('.hop', el).classList.toggle('in', on);
    if (v >= 0 && v < visit + .4) { swipe.draw(el, Math.min(v / visit, 1) * (swipe.length - .01)); wave($('.ear', el), v, u => clamp(.22 + .14 * Math.sin(u * 7) + .08 * Math.sin(u * 17))); }
  }
  const u = t < HOP ? t - HOP : Math.max(t - HOP - visit, 0);
  if (u < 0) { state(el, 'idle', t > HOP - .25); field(el, false); }
  else if (u < end) { state(el, 'hear', u > end - .22); field(el, false); listen(el, words, u, name); }
  else if (u < end + 1.3) { state(el, 'busy'); field(el, false); }
  else { state(el, u < end + 3.3 ? 'done' : 'idle'); field(el, true); }
}
const play = {
  hero: (el, t) => whole(el, t, talk.dave, 'English', true),
  es: (el, t) => whole(el, t, talk.es, 'Español', true),
  problem: (el, t) => {   // the iPhone's own dictation: every word lands in the message, then Dave asks
    t %= APPLE_END + 6; const on = t > 1 && t < APPLE_END, sent = t > APPLE_END + .8, f = $('[data-field]', el), [me, reply] = $$('.pop', el);
    el.classList.toggle('on-air', on); set(f, sent ? '' : talk.apple.filter(w => w.at <= t - 1).map(w => w.w).join(' '));
    $('.compose', el).classList.toggle('full', !!f.textContent); me.classList.toggle('in', sent); reply.classList.toggle('in', t > APPLE_END + 2.2);
  },
  how: (el, t) => whole(el, t, talk.en, 'English', true, BACK),
  learn: (el, t) => {   // each word fills letter by letter from the moment it's heard
    t %= READ_END + 3; const done = t > READ_END;
    $$('.line span', el).forEach((w, i) => w.style.setProperty('--p', clamp((t - reads[i]) / (w.textContent.length * .06)) * 100 + '%'));
    set($('[data-said]', el), done ? 'Got it' : 'Listening…');
    wave($('.ear', el), t, u => Math.min(reads.reduce((v, r) => v + .7 * Math.exp(-(((u - r + .05) / .15) ** 2)), 0), .9));
  },
};
// Reduced motion: every scene shows its finished state.
const end = w => HOP + w.at(-1).at + 5;
const finished = { hero: end(talk.dave), how: end(talk.en) + BACK, es: end(talk.es), problem: APPLE_END + 5, learn: READ_END + 1 };

// ---- One shared phone on desktop, one per chapter on a phone
const chapters = $$('.chapter').map(ch => ({ ch, id: ch.dataset.chapter, el: $('.scene', ch), home: $('.screen', ch), solo: ch.classList.contains('solo'), seen: false, start: 0 }));
const stage = $('.stage .screen'); let active = null;
function arrange() { for (const c of chapters) (wide.matches && !c.solo ? stage : c.home).append(c.el); choose(); }
function choose() {
  const mid = innerHeight * .55; let best = null, dist = 1e9;
  for (const c of chapters) {
    const r = c.ch.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid); if (d < dist && !c.solo) { dist = d; best = c; }
    if (!wide.matches || c.solo) { const b = c.home.getBoundingClientRect(), v = b.bottom > 120 && b.top < innerHeight - 120; if (v && !c.seen) c.start = 0; c.seen = v; }
  }
  if (wide.matches) for (const c of chapters) if (!c.solo) { const on = c === best; if (on && !c.seen) c.start = 0; c.seen = on; }
  active = best;
  for (const c of chapters) { c.ch.classList.toggle('on', c.solo || (wide.matches ? c === best : c.seen)); c.el.classList.toggle('on', c === best); }
}
if (chapters.length) { addEventListener('scroll', choose, { passive: true }); addEventListener('resize', () => { choose(); still(); }); wide.onchange = () => { arrange(); still(); }; arrange(); }

// ---- The logo writes itself at the end: a rush, then it slows down, then the period (LogoWriting)
const pen = $('.write'), lengths = [259, 737, 216, 4172, 453], total = 5837; let penStart = 0, penSeen = false;
function write(t) {
  let ink = (1 - Math.pow(1 - clamp((t - .2) / 2.3), 3)) * total;
  $$('path', pen).forEach((p, i) => { const k = clamp(ink / lengths[i]); ink -= lengths[i]; p.style.strokeDashoffset = 1 - k; p.style.opacity = k > .001 ? 1 : 0; });
  const y = clamp((t - 2.4) / .4) - 1; $('circle', pen).setAttribute('r', t < 2.4 ? 0 : 12 * (1 + 2.7 * y * y * y + 1.7 * y * y));
}
if (pen) new IntersectionObserver(es => { for (const e of es) { if (e.isIntersecting && !penSeen) { penSeen = true; penStart = 0; } } }, { threshold: .6 }).observe(pen);

// ---- Pointer on the corner dust. It only watches, so nothing gets in the way of scrolling.
const dust = $('#dust'), far = () => clamp(innerWidth * .56, 330, 820), touch = new Touch();
const corner = new Corner(dust, innerWidth > 900 ? 26000 : 11000, () => { const r = far(); return [Math.min(innerWidth, r * 1.15), r * 1.15, r, 6, innerWidth > 900 ? 1.75 : 1.45]; }, true);
const near = (x, y) => { const c = dust.getBoundingClientRect(); if (Math.hypot(innerWidth - x, y) < far() * .8) touch.at(x - c.left, y); else touch.off(); };
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') near(e.clientX, e.clientY); }, { passive: true });
document.addEventListener('pointerleave', () => touch.off());
for (const e of ['touchstart', 'touchmove']) addEventListener(e, v => near(v.touches[0].clientX, v.touches[0].clientY), { passive: true });
for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => touch.off());
const faces = $$('[data-face]').map(c => new Face(c)), shown = e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; };

// ---- What rolls through the dust: every line of text, the buttons and the phones. Only while it moves.
let lines = []; const phoneOnStage = $('.stage .phone'); let phoneTop = null;
function measure() {
  lines = []; const y = scrollY, add = (q, pad) => lines.push({ l: q.left - pad, r: q.right + pad, t: q.top + y - pad, b: q.bottom + y + pad });
  for (const e of $$('main h1,main h2,main h3,main p,main li,main dt,main dd,main summary,main time')) {
    if (e.closest('.phone')) continue;
    const g = document.createRange(); g.selectNodeContents(e); for (const q of g.getClientRects()) if (q.width > 8) add(q, 4);
  }
  for (const e of $$('main .btn,.pair>div,.post-card,.form,.crop .phone')) { const q = e.getBoundingClientRect(); if (q.width) add(q, 6); }
}
new ResizeObserver(measure).observe(document.body); document.fonts?.ready.then(measure);
function moving(dt) {
  const w = dust.clientWidth, h = dust.clientHeight, left = innerWidth - w, out = [], cap = v => clamp(v, -900, 900);
  const v = cap((lastY - scrollY) / Math.max(dt, .008));
  // Swept over the distance it just covered, so a fast flick doesn't jump over anything.
  const put = (l, r, t, b, v) => { const jump = clamp(v * dt, -60, 60), T = t - Math.max(jump, 0), B = b - Math.min(jump, 0); if (r > left && B > 0 && T < h) out.push({ l: l - left, r: r - left, t: T, b: B, v }); };
  if (Math.abs(v) > 40) for (const q of lines) put(q.l, q.r, q.t - scrollY, q.b - scrollY, v);
  if (phoneOnStage && wide.matches) {
    const q = phoneOnStage.getBoundingClientRect(), pv = phoneTop === null ? 0 : cap((q.top - phoneTop) / Math.max(dt, .008)); phoneTop = q.top;
    if (Math.abs(pv) > 40) put(q.left - 8, q.right + 8, q.top - 8, q.bottom + 8, pv);
  }
  return out;
}

// ---- One clock for everything
let odd = 0, last = 0, clock = 40, gust = 0, lastY = scrollY;
function frame(ms) {
  const now = ms / 1000, still = calm.matches; if (still) return;
  odd ^= 1;
  const dt = Math.min(now - (last || now), .1); last = now;
  const things = moving(dt);
  gust += (Math.min(Math.abs(scrollY - lastY) / Math.max(dt, .008) / 900, 1.5) - gust) * (1 - Math.exp(-dt * 4)); lastY = scrollY;
  clock += dt * (1 + gust);   // scrolling stirs it, then it settles
  if (touch.awake) touch.step(now); corner.draw(clock, touch, things, dt);
  for (const f of faces) if ((odd || f.t.awake) && shown(f.c)) f.draw(now, now);
  for (const c of chapters) if (c.seen) { c.start ||= now; play[c.id](c.el, now - c.start); }
  if (pen && penSeen && now - (penStart ||= now) < 3.2) write(now - penStart); else if (pen && !penSeen) write(0);
  requestAnimationFrame(frame);
}
function still() {   // draw everything once: reduced motion, theme changes, resizes
  corner.draw(clock); for (const f of faces) f.draw(0, 0);
  if (!calm.matches) return;
  for (const c of chapters) play[c.id](c.el, finished[c.id]); if (pen) write(9);
}
still(); requestAnimationFrame(frame);

// ---- A link to an answer opens it
const open = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d?.matches?.('details')) d.open = true; };
addEventListener('hashchange', open); open();

// ---- Contact: say what it's about, so it's easy to sort
const form = $('#form');
if (form && new URLSearchParams(location.search).get('about') === 'launch') form.src = form.src.replace(/entry\.839337160=.*$/, 'entry.839337160=' + encodeURIComponent('Ramblr: tell me when it’s out.'));
})();

