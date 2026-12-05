/* Shared drawing and timing helpers. film.js and storyboard.js use these; do not redeclare the names.
   Everything must be placed on the one paused timeline `tl`, so any frame can be rendered by seeking. */
const C = { ink: '#ecebe6', dim: '#8b8b92', blue: '#49b8e0', orange: '#f5b53f', purple: '#a78bfa', green: '#4ecdc4', red: '#ff6b6b', pink: '#f472b6', bg: '#0a0a0b' };
const { total = 0, beats: B = {}, scenes: SC = [] } = window.TIMING || {};
const NS = 'http://www.w3.org/2000/svg';
const stage = document.getElementById('stage');
const tl = gsap.timeline({ paused: true });

// ── time ──
/** Seconds at a fraction of the way through narration line `id`. */
const T = (id, f = 0) => { if (!B[id]) throw new Error(`no narration line "${id}"`); return B[id].t + B[id].d * f; };
/** Approximate seconds at which `phrase` is spoken in line `id` (must match the "say" text exactly). */
const W = (id, phrase, shift = 0) => {
  const at = T(id), i = B[id].say.indexOf(phrase);
  if (i < 0) throw new Error(`phrase "${phrase}" is not in line ${id}`);
  return at + B[id].d * (i / B[id].say.length) + shift;
};

// ── nodes ──
function el(p, tag, a = {}) { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); p.appendChild(n); return n; }
const g = p => el(p, 'g');
/** A new parent group around a node, so one tween never overwrites another. */
function wrap(node) { const w = document.createElementNS(NS, 'g'); node.parentNode.insertBefore(w, node); w.appendChild(node); return w; }
/** The same wrapper every time for one purpose, so a later tween can undo an earlier one. */
const layer = (node, name) => (node['_' + name] ||= wrap(node));

// ── motion ──
const fade = (n, at, d = 0.3) => (tl.fromTo(wrap(n), { opacity: 0 }, { opacity: 1, duration: d, ease: 'none' }, at), n);
const pop = (n, at, d = 0.4) => (tl.fromTo(wrap(n), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' },
  { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: d, ease: 'back.out(1.7)' }, at), n);
const out = (n, at, d = 0.25) => (tl.to(wrap(n), { opacity: 0, duration: d }, at), n);
/** A group that is visible only between two times (either may be left empty). */
function part(p, at, until) { const n = g(p); if (at != null) fade(n, at, 0.25); if (until != null) out(n, until - 0.25); return n; }
const set = (n, attr, at, d = 0.25) => tl.to(n, { attr, duration: d }, at);
/** Fade a node to a given opacity; call again to bring it back. */
const dim = (n, opacity, at, d = 0.25) => tl.to(layer(n, 'dim'), { opacity, duration: d }, at);
const pulse = (n, at, scale = 1.15) => tl.to(wrap(n), { scale, transformOrigin: '50% 50%', duration: 0.22, yoyo: true, repeat: 1 }, at);
/** Move a node to an offset (x, y) from where it was drawn. */
const move = (n, x, y, at, d = 0.6) => tl.to(layer(n, 'move'), { x, y, duration: d, ease: 'power1.inOut' }, at);

// ── drawing ──
function text(p, x, y, s, { size = 40, color = C.ink, anchor = 'middle', mono = false } = {}) {
  const t = el(p, 'text', { x, y, fill: color, 'font-size': size, 'text-anchor': anchor });
  if (mono) t.setAttribute('style', "font-family:'Mono',monospace;white-space:pre;font-variant-ligatures:none");
  t.textContent = s;
  return t;
}
let seed = 5;
const jit = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647 - 0.5) * 8; };
/** Hand-drawn looking rectangle. */
function box(p, x, y, w, h, color, fill = 0.08, width = 4) {
  const q = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(v => [v[0] + jit(), v[1] + jit()]);
  return el(p, 'path', { d: 'M' + q.map(v => v.join(' ')).join(' L') + ' Z', stroke: color, 'stroke-width': width, fill: color, 'fill-opacity': fill, 'stroke-linejoin': 'round' });
}
const path = (p, d, color, w = 5, extra = {}) => el(p, 'path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra });
/** Draw a solid path stroke by stroke. */
function draw(n, at, d = 0.5) {
  const len = n.getTotalLength() + 2;
  tl.fromTo(n, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: d, ease: 'power1.inOut' }, at);
  tl.fromTo(wrap(n), { opacity: 0 }, { opacity: 1, duration: 0.01 }, at);
  return n;
}
/** 3-2-1 ring, about 2.6 s. Give the narration line before it "gap": 3.0. */
function countdown(p, x, y, from, color = C.orange) {
  const each = 0.85;
  const ring = el(p, 'circle', { cx: x, cy: y, r: 100, fill: 'none', stroke: color, 'stroke-width': 10, 'stroke-dasharray': 630, 'stroke-dashoffset': 0, transform: `rotate(-90 ${x} ${y})` });
  fade(ring, from, 0.15);
  tl.fromTo(ring, { strokeDashoffset: 0 }, { strokeDashoffset: 630, duration: each * 3, ease: 'none', immediateRender: false }, from);
  out(ring, from + each * 3 - 0.1, 0.15);
  [3, 2, 1].forEach((n, i) => { const t = text(p, x, y + 42, String(n), { color, size: 120 }); pop(t, from + i * each, 0.25); out(t, from + (i + 1) * each - 0.12, 0.1); });
}
/** Stick figure; (x, y) is the head centre, height about 190. */
function person(p, x, y, color = C.ink) {
  const n = g(p);
  el(n, 'circle', { cx: x, cy: y, r: 30, fill: 'none', stroke: color, 'stroke-width': 5 });
  path(n, `M${x} ${y + 30} V${y + 105} M${x - 45} ${y + 60} H${x + 45} M${x} ${y + 105} L${x - 32} ${y + 160} M${x} ${y + 105} L${x + 32} ${y + 160}`, color);
  return n;
}
/** Walk a figure drawn at baseX to targetX, with a bounce. */
function walkTo(n, baseX, targetX, at, d = 0.6) {
  move(n, targetX - baseX, 0, at, d);
  tl.to(n, { y: -18, duration: d / 4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, at);
}
/** Code panel. `times[i]` is when line i appears. Returns highlight(lineIndex, time). */
function codeBlock(p, x, y, w, lines, times, { lh = 82, size = 44 } = {}) {
  fade(box(p, x, y, w, lines.length * lh + 66, C.dim, 0.05), times[0]);
  const top = y + 47;
  const hl = el(p, 'rect', { x: x + 20, y: top, width: w - 40, height: lh - 6, rx: 10, fill: C.orange, 'fill-opacity': 0.22 });
  fade(hl, times[1] ?? times[0]);
  lines.forEach((l, i) => fade(text(p, x + 50, top + lh * 0.65 + i * lh, l, { size, anchor: 'start', mono: true }), times[i]));
  return (i, at) => set(hl, { y: top + i * lh }, at);
}

// ── video structure ──
/** One group per scene in narration.json, cross-faded. Returns { name: { g, start, end } }. */
function scenes() {
  const S = {};
  SC.forEach((s, i) => {
    const n = g(stage);
    if (i) tl.fromTo(n, { opacity: 0 }, { opacity: 1, duration: 0.3 }, s.start); // the first scene shows from frame 0
    if (i < SC.length - 1) tl.to(n, { opacity: 0, duration: 0.3 }, s.end - 0.3);
    S[s.name] = { ...s, g: n };
  });
  return S;
}
function register(length) {
  tl.set({}, {}, length);
  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;
  tl.seek(0);
}
/** Call last in film.js: adds captions (from narration.json) and registers the timeline. */
function finish() {
  const cues = [];
  for (const [id, b] of Object.entries(B)) {
    const len = b.caps.join('').length;
    let used = 0;
    for (const c of b.caps) { cues.push({ at: T(id, used / len), end: T(id, (used + c.length) / len), c }); used += c.length; }
  }
  cues.forEach((q, i) => {
    const t = text(stage, 960, 1025, q.c, { size: q.c.length > 70 ? 34 : 40 });
    const next = cues[i + 1]?.at ?? total;
    tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.08 }, Math.max(0, q.at - 0.05));
    tl.to(t, { opacity: 0, duration: 0.08 }, Math.min(next - 0.14, q.end + 0.7));
  });
  register(total);
}

// ── storyboard ──
const FRAMES = [];
/** One still frame for approval: label, narration shown underneath, and a draw(parent) function. */
function frame(label, say, drawIt) { FRAMES.push([label, say, drawIt]); }
function finishStoryboard() {
  FRAMES.forEach(([label, say, drawIt], i) => {
    const n = el(stage, 'g', { opacity: i ? 0 : 1 });
    text(n, 60, 70, `${i + 1} / ${FRAMES.length} · ${label}`, { size: 34, color: C.dim, anchor: 'start' });
    drawIt(n);
    const lines = [''];
    say.split(' ').forEach(w => { if ((lines.at(-1) + ' ' + w).length > 80) lines.push(w); else lines[lines.length - 1] = (lines.at(-1) + ' ' + w).trim(); });
    lines.forEach((l, k) => text(n, 960, 1040 - (lines.length - 1 - k) * 48, l, { size: 38 }));
    if (i) tl.set(n, { attr: { opacity: 1 } }, i);
    if (i < FRAMES.length - 1) tl.set(n, { attr: { opacity: 0 } }, i + 1);
  });
  register(FRAMES.length);
}
