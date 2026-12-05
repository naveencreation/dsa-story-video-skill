/* Drawings shared by storyboard.js and film.js. */
const QUEUE = [52, 17, 80, 34, 17];
const SHEET = [12, 17, 23, 34, 41, 52, 63, 75, 80, 91];
const TX = i => 360 + i * 260;

/** A concert ticket, 200 x 130, top-left at (x, y). */
function ticket(p, x, y, num, color = C.blue, fill = 0.1) {
  const n = g(p);
  const b = box(n, x, y, 200, 130, color, fill);
  const cut = path(n, `M${x + 44} ${y + 12} V${y + 118}`, color, 3, { 'stroke-dasharray': '8 10' });
  const t = text(n, x + 122, y + 92, String(num), { size: 72, color });
  return {
    n,
    paint(c, at, strong = 0.26) { set(b, { stroke: c, fill: c, 'fill-opacity': c === C.blue || c === C.dim ? 0.1 : strong }, at); set(cut, { stroke: c }, at); set(t, { fill: c }, at); },
  };
}
/** Gate: two posts, a sign, and a bar that is raised (open) or across (closed). */
function gate(p, x, y, closed = false) {
  const n = g(p), color = closed ? C.red : C.ink;
  path(n, `M${x} ${y} V${y + 330} M${x + 170} ${y} V${y + 330}`, color, 10);
  box(n, x - 20, y - 80, 210, 72, color, 0.1);
  text(n, x + 85, y - 28, 'GATE', { size: 44, color });
  path(n, closed ? `M${x} ${y + 190} H${x + 170}` : `M${x} ${y + 190} L${x + 70} ${y + 40}`, closed ? C.red : C.orange, 14);
  return n;
}
function row(p, y, nums = QUEUE) { return nums.map((v, i) => ticket(p, TX(i), y, v)); }
/** The tick sheet. `ticked` and `hot` set the starting look (storyboard); tick(v, at) and flag(v, at) change it (film). */
function sheet(p, x, y, ticked = [], hot = null) {
  const n = g(p);
  box(n, x, y, 800, 320, C.purple, 0.08);
  text(n, x + 400, y + 58, 'tick sheet', { size: 44, color: C.purple });
  const cells = new Map(SHEET.map((v, i) => {
    const cx = x + 30 + (i % 5) * 152, cy = y + 85 + Math.floor(i / 5) * 112;
    const on = ticked.includes(v), color = v === hot ? C.red : on ? C.green : C.dim;
    const c = g(n), b = box(c, cx, cy, 130, 92, color, v === hot ? 0.35 : on ? 0.18 : 0.03, v === hot ? 7 : 3);
    const t = text(c, cx + 42, cy + 62, String(v), { size: 42, color: on || v === hot ? C.ink : C.dim });
    if (on) path(c, `M${cx + 86} ${cy + 48} l11 15 l22 -33`, C.green, 7);
    return [v, { c, b, t, cx, cy }];
  }));
  return {
    n, cells,
    tick(v, at) {
      const q = cells.get(v);
      set(q.b, { stroke: C.green, fill: C.green, 'fill-opacity': 0.18 }, at); set(q.t, { fill: C.ink }, at);
      draw(path(q.c, `M${q.cx + 86} ${q.cy + 48} l11 15 l22 -33`, C.green, 7), at, 0.35);
      pulse(q.c, at + 0.3, 1.15);
    },
    flag(v, at) { const q = cells.get(v); set(q.b, { stroke: C.red, fill: C.red, 'fill-opacity': 0.4, 'stroke-width': 7 }, at); pulse(q.c, at + 0.3, 1.25); },
  };
}

/** The code on screen. */
const CODE = ['def containsDuplicate(nums):', '    seen = set()', '    for x in nums:', '        if x in seen:', '            return True', '        seen.add(x)', '    return False'];
