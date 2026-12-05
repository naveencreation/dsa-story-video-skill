/* Worked example: LeetCode 1, Two Sum, told as a shopping story. Helpers come from lib.js. */
// ── story props ──
const PRICES = [800, 1100, 300, 200, 700];
const rupees = v => '₹' + v.toLocaleString('en-IN');
const SX = i => 360 + i * 260;
function shop(p, y) {
  const items = PRICES.map((v, i) => {
    const n = g(p), b = box(n, SX(i), y, 200, 170, C.blue);
    const t = text(n, SX(i) + 100, y + 105, rupees(v), { size: 54, color: C.blue });
    return { n, b, t };
  });
  const floor = path(p, `M320 ${y + 180} H1600`, C.dim);
  return {
    items, floor,
    labels(word, at) { return PRICES.map((_, i) => fade(text(p, SX(i) + 100, y + 225, `${word} ${i}`, { size: 32, color: C.dim }), at + i * 0.08)); },
    paint(i, color, at, strong = true) { set(items[i].b, { stroke: color, fill: color, 'fill-opacity': strong ? 0.3 : 0.08, 'stroke-width': strong ? 7 : 4 }, at); set(items[i].t, { fill: color }, at); },
    fadeItem(i, at, v = 0.3) { dim(items[i].n, v, at); },
    bump(i, at) { pulse(items[i].n, at); },
  };
}
function card(p, x, y, amount = 900) {
  const n = g(p);
  box(n, x, y, 360, 170, C.orange, 0.16);
  text(n, x + 180, y + 62, 'GIFT CARD', { size: 34, color: C.orange });
  text(n, x + 180, y + 135, rupees(amount), { size: 66 });
  return n;
}

const S = scenes();

// ── 1 · imagine this → it feels easy → but → the question ──
{
  const s = S.story.g;
  const small = part(s, null, T('s03'));
  const c = card(small, 780, 130);
  pulse(c, W('s01', 'gift card'), 1.2);
  const me = person(small, 190, 520);
  const sh = shop(small, 520);
  PRICES.forEach((_, i) => sh.bump(i, W('s01', 'buy exactly') + i * 0.12));
  sh.paint(0, C.orange, W('s01', 'two items')); sh.paint(1, C.orange, W('s01', 'two items') + 0.15);
  sh.paint(0, C.blue, T('s01', 1), false); sh.paint(1, C.blue, T('s01', 1), false);
  pulse(c, W('s01', 'every rupee'), 1.2);
  // scanning eyes
  const look = path(small, 'M230 505 Q700 270 1240 505', C.orange, 4, { 'stroke-dasharray': '12 12' });
  fade(look, T('s02', 0.3));
  [0, 1, 2, 3, 4].forEach((i, k) => { const at = W('s02', 'You look') + k * 0.32; sh.paint(i, C.orange, at); sh.paint(i, C.blue, at + 0.3, false); });
  sh.paint(3, C.green, W('s02', 'you find')); sh.paint(4, C.green, W('s02', 'you find') + 0.1);
  pop(text(small, 960, 820, '200 + 700 = 900  ✓', { size: 70, color: C.green }), W('s02', 'you find', 0.3));
  walkTo(me, 190, 230, T('s02'), 0.8);

  const big = part(s, T('s03'), T('s04'));
  for (let r = 0; r < 6; r++) for (let col = 0; col < 22; col++) pop(box(big, 130 + col * 76, 150 + r * 76, 58, 52, C.blue, 0.1, 2), T('s03', 0.08) + (r * 3 + col) * 0.045, 0.2);
  pop(text(big, 960, 720, '10,000 items', { size: 84, color: C.blue }), W('s03', 'ten thousand'));
  const from = W('s03', 'Trying every pair');
  const counts = ['1,000', '48,000', '910,000', '7,300,000', '26,000,000', '49,995,000'];
  counts.forEach((v, i) => {
    const t = text(big, 960, 860, `${v} pairs to check`, { size: 88, color: C.red });
    fade(t, from + i * 0.4, 0.05);
    if (i < counts.length - 1) out(t, from + (i + 1) * 0.4 - 0.05, 0.04);
  });

  const q = part(s, T('s04'));
  pop(text(q, 960, 330, 'Find the pair', { size: 120 }), T('s04', 0.1));
  pop(text(q, 960, 480, 'in ONE walk?', { size: 140, color: C.orange }), W('s04', 'walking'));
  draw(path(q, 'M420 750 H1520 M1470 710 L1530 750 L1470 790', C.green, 8), W('s04', 'walking'), 1.2);
  walkTo(person(q, 340, 620), 340, 1620, W('s04', 'walking'), 1.7);
}

// ── 2 · name it → slow way → the insight ──
{
  const s = S.problem.g;
  const name = part(s, null, T('s06'));
  pop(text(name, 960, 175, 'LeetCode #1 · Two Sum', { size: 76, color: C.blue }), W('s05', 'Two Sum'));
  const a = shop(name, 300);
  a.labels('index', W('s05', 'prices'));
  fade(text(name, 620, 690, 'nums = prices', { size: 52, color: C.blue, mono: true }), W('s05', 'prices'));
  PRICES.forEach((_, i) => a.bump(i, W('s05', 'prices') + i * 0.1));
  fade(text(name, 1320, 690, 'target = 900', { size: 52, color: C.orange, mono: true }), W('s05', 'the card'));
  pop(text(name, 960, 840, 'return the two indexes', { size: 60, color: C.green }), W('s05', 'and you return'));

  const slow = part(s, T('s06'), T('s07'));
  fade(text(slow, 960, 170, 'The slow shopper', { size: 70, color: C.red }), T('s06', 0.02));
  const b = shop(slow, 520);
  b.labels('shelf', T('s06'));
  const me = person(slow, 190, 810, C.red);
  b.paint(0, C.red, W('s06', 'picks up'));
  const walkStart = W('s06', 'walks the whole');
  for (let i = 1; i < 5; i++) {
    const at = walkStart + (i - 1) * 0.55;
    draw(path(slow, `M460 505 Q${(460 + SX(i) + 100) / 2} ${420 - i * 55} ${SX(i) + 100} 505`, C.red, 4), at, 0.45);
    b.bump(i, at + 0.3);
  }
  const again = W('s06', 'Then does');
  b.paint(0, C.blue, again, false); b.paint(1, C.red, again);
  for (let i = 2; i < 5; i++) draw(path(slow, `M720 505 Q${(720 + SX(i) + 100) / 2} ${360 - i * 30} ${SX(i) + 100} 505`, C.orange, 4), again + (i - 2) * 0.35, 0.35);
  b.paint(1, C.blue, W('s06', 'and the next'), false); b.paint(2, C.red, W('s06', 'and the next'));
  for (let i = 3; i < 5; i++) draw(path(slow, `M980 505 Q${(980 + SX(i) + 100) / 2} 330 ${SX(i) + 100} 505`, C.purple, 4), W('s06', 'and the next') + (i - 3) * 0.25, 0.25);
  walkTo(me, 190, 1750, walkStart, 2.4);
  fade(text(slow, 960, 270, 'check… check… check…', { size: 56, color: C.red }), walkStart + 0.6);

  const gap = part(s, T('s07'), T('s08'));
  fade(text(gap, 960, 190, 'A smart shopper asks:', { size: 62, color: C.green }), T('s07', 0.02));
  pop(text(gap, 960, 270, 'what is missing?', { size: 62 }), W('s07', 'asks'));
  const have = g(gap);
  box(have, 420, 340, 520, 300, C.blue, 0.2, 6); text(have, 680, 530, '₹700', { size: 120, color: C.blue });
  pop(have, W('s07', 'Holding'));
  fade(path(gap, 'M980 340 H1500 V640 H980 Z', C.orange, 6, { 'stroke-dasharray': '22 16' }), W('s07', "you don't"));
  const mark = text(gap, 1240, 535, '?', { size: 150, color: C.orange });
  pop(mark, W('s07', "you don't", 0.3)); out(mark, W('s07', 'Two hundred.', -0.2), 0.15);
  pop(text(gap, 600, 790, '900', { size: 90, color: C.orange }), W('s07', 'Nine hundred'));
  pop(text(gap, 900, 790, '− 700', { size: 90, color: C.blue }), W('s07', 'minus'));
  pop(text(gap, 1250, 790, '= 200', { size: 90, color: C.green }), W('s07', 'Two hundred.'));
  pop(text(gap, 1240, 530, '₹200', { size: 120, color: C.orange }), W('s07', 'Two hundred.'));

  const ask = part(s, T('s08'));
  pop(text(ask, 960, 330, 'Have I already', { size: 110 }), W('s08', 'have I'));
  pop(text(ask, 960, 480, 'seen ₹200?', { size: 140, color: C.orange }), W('s08', 'seen'));
  fade(person(ask, 960, 600), T('s08'));
}

// ── 3 · the notebook walk ──
{
  const s = S.walk.g;
  const sh = shop(s, 300);
  sh.labels('shelf', S.walk.start + 0.2);
  PRICES.forEach((_, i) => sh.bump(i, W('s09', 'every price') + i * 0.25));
  const me = person(s, 190, 280, C.orange);
  // keep the shopper above the shelves
  me.setAttribute('transform', 'translate(0,-170)');
  const walker = layer(me, 'move');
  const go = (i, at) => {
    tl.to(walker, { x: SX(i) + 100 - 190, duration: 0.5, ease: 'power1.inOut' }, at);
    sh.paint(i, C.orange, at + 0.35);
    if (i) { sh.paint(i - 1, C.blue, at, false); sh.fadeItem(i - 1, at); }
  };

  const book = g(s);
  box(book, 1080, 540, 520, 392, C.purple, 0.1);
  text(book, 1340, 596, 'notebook', { size: 44, color: C.purple });
  text(book, 1220, 646, 'price', { size: 30, color: C.dim });
  text(book, 1470, 646, 'shelf', { size: 30, color: C.dim });
  for (let i = 0; i < 4; i++) path(book, `M1120 ${722 + i * 62} H1560`, '#33333b', 2);
  pop(book, W('s09', 'carry a notebook'));
  const rows = [];
  const write = (i, at) => {
    const y = 706 + i * 62, n = g(s);
    const hl = el(n, 'rect', { x: 1110, y: y - 44, width: 460, height: 56, rx: 10, fill: C.green, 'fill-opacity': 0 });
    const p = text(n, 1220, y, rupees(PRICES[i]), { size: 40 });
    const q = text(n, 1470, y, String(i), { size: 40 });
    tl.fromTo(n, { opacity: 0, x: -420, y: -260 }, { opacity: 1, x: 0, y: 0, duration: 0.55, ease: 'power2.out' }, at);
    rows[i] = { hl, p, q };
  };
  /** The "you need" panel for one shelf. */
  const need = (i, from, until, answerAt, noteAt, note, found = false) => {
    const n = part(s, from, until), v = PRICES[i], d = 900 - v;
    text(n, 560, 620, `shelf ${i}: you need`, { size: 40, color: C.dim });
    pop(text(n, 560, 710, `900 − ${v} = ${d < 0 ? '−' + -d : d}`, { size: 70, color: found ? C.green : C.orange }), answerAt);
    if (note) pop(text(n, 560, 810, note, { size: 48, color: C.red }), noteAt);
    return n;
  };

  go(0, T('s10'));
  need(0, T('s10'), T('s11'), W('s10', 'You need'), W('s10', 'Not in'), 'not in notebook');
  write(0, W('s10', 'write down'));

  go(1, W('s11', 'Next'));
  need(1, W('s11', 'Next'), W('s11', 'Then three'), W('s11', 'That is'), W('s11', 'That is', 0.4), 'already over the card');
  write(1, W('s11', 'Write it down'));
  go(2, W('s11', 'Then three'));
  need(2, W('s11', 'Then three'), T('s12'), W('s11', 'You need'), W('s11', 'Not there'), 'not in notebook');
  write(2, W('s11', 'Write it.'));

  go(3, T('s12'));
  need(3, T('s12'), T('s13'), W('s12', 'You need'), W('s12', 'Not yet'), 'not yet');
  write(3, W('s12', 'Write it'));

  go(4, T('s13'));
  const guess = part(s, T('s13'), T('s14'));
  pop(text(guess, 560, 650, 'What happens?', { size: 72, color: C.orange }), W('s13', 'what happens'));
  countdown(guess, 560, 810, T('s13', 1) + 0.15, C.orange);

  need(4, T('s14'), null, T('s14', 0.03), 0, '', true);
  const hit = W('s14', 'there it is');
  const scan = el(s, 'rect', { x: 1110, y: 662, width: 460, height: 56, rx: 10, fill: 'none', stroke: C.orange, 'stroke-width': 5 });
  fade(scan, W('s14', 'You check'), 0.15);
  tl.to(scan, { y: 3 * 62, duration: Math.max(0.5, hit - W('s14', 'You check')), ease: 'power1.inOut' }, W('s14', 'You check'));
  out(scan, hit + 0.1, 0.15);
  set(rows[3].hl, { 'fill-opacity': 0.3 }, hit); set(rows[3].p, { fill: C.green }, hit); set(rows[3].q, { fill: C.green }, hit);
  pulse(rows[3].q.parentNode, hit, 1.08);
  sh.fadeItem(3, W('s14', 'Shelves three'), 1);
  sh.paint(3, C.green, W('s14', 'Shelves three')); sh.paint(4, C.green, W('s14', 'Shelves three') + 0.15);
  [0, 1, 2].forEach(i => sh.fadeItem(i, hit, 0.3));
  sh.bump(3, W('s14', 'Done')); sh.bump(4, W('s14', 'Done', 0.15));
  pop(text(s, 560, 830, 'answer [3, 4]', { size: 66, color: C.green, mono: true }), W('s14', 'Shelves three'));
  pop(text(s, 560, 910, 'one walk!', { size: 56, color: C.orange }), W('s14', 'in a single'));
}

// ── 4 · code and the common mistake ──
{
  const s = S.code.g;
  const main = part(s, null, T('s17'));
  fade(text(main, 960, 105, 'notebook = hash map', { size: 66, color: C.purple }), W('s15', 'hash map'));
  box(main, 110, 170, 1110, 640, C.dim, 0.05);
  const hl = el(main, 'rect', { x: 130, y: 217, width: 1070, height: 76, rx: 10, fill: C.orange, 'fill-opacity': 0.22 });
  fade(hl, W('s15', 'hash map'));
  const at = [T('s15', 0.12), W('s15', 'hash map'), W('s15', 'Look at'), W('s15', 'work out'), W('s16', 'If it'), W('s16', 'return both'), W('s16', 'If not')];
  ['def twoSum(nums, target):', '    seen = {}', '    for i, x in enumerate(nums):', '        need = target - x', '        if need in seen:', '            return [seen[need], i]', '        seen[x] = i']
    .forEach((l, i) => fade(text(main, 160, 270 + i * 82, l, { size: 44, anchor: 'start', mono: true }), at[i]));
  const line = (i, t) => set(hl, { y: 217 + i * 82 }, t);
  line(1, at[1]); line(2, at[2]); line(3, at[3]); line(4, at[4]); line(5, at[5]); line(6, W('s16', 'write the'));
  [['notebook → seen', C.purple, 270, at[1]], ['what is missing → need', C.orange, 460, at[3]], ['found it → return', C.green, 650, at[5]]].forEach(([str, c, y, t]) => {
    const n = g(main); box(n, 1300, y, 510, 110, c); text(n, 1555, y + 72, str, { size: 40, color: c }); pop(n, t);
  });

  const trap = part(s, T('s17'));
  fade(text(trap, 960, 110, 'One mistake to avoid', { size: 68, color: C.red }), T('s17', 0.02));
  const intro = part(trap, null, W('s17', 'So check'));
  pop(card(intro, 780, 170, 600), W('s17', 'six hundred'));
  const item = (x, label, t) => { const n = g(intro); box(n, x, 430, 300, 190, C.red, 0.18, 6); text(n, x + 150, 550, label, { size: 76, color: C.red }); pop(n, t); return n; };
  item(560, '₹300', W('s17', 'first item'));
  const copy = item(1060, '₹300', W('s17', 'match it'));
  tl.fromTo(copy, { x: -500 }, { x: 0, duration: 0.6, ease: 'power2.out' }, W('s17', 'match it'));
  pop(text(intro, 960, 550, '=', { size: 110, color: C.red }), W('s17', 'with itself'));
  fade(text(intro, 960, 730, 'written first…', { size: 52, color: C.dim }), W('s17', 'If you write'));
  pop(text(intro, 960, 840, '✗ same item bought twice', { size: 66, color: C.red }), W('s17', 'buy one item'));

  const fix = part(trap, W('s17', 'So check'));
  const row = (y, num, code, color, from) => {
    const n = g(fix); box(n, 430, y, 1060, 150, color, 0.14);
    text(n, 520, y + 100, num, { size: 72, color });
    text(n, 640, y + 96, code, { size: 48, anchor: 'start', mono: true });
    tl.fromTo(n, { y: from }, { y: 0, duration: 0.6, ease: 'power2.inOut' }, W('s17', 'check first', 0.1));
  };
  row(280, '1', 'if need in seen:', C.green, 220);
  row(500, '2', 'seen[x] = i', C.purple, -220);
  pop(text(fix, 960, 800, 'check first, then write', { size: 76, color: C.green }), W('s17', 'check first', 0.5));
}

// ── 5 · takeaway and next ──
{
  const s = S.outro.g;
  const recap = part(s, null, T('s19'));
  const panel = (x, title, color, t) => { const n = g(recap); box(n, x, 190, 760, 520, color); text(n, x + 380, 285, title, { size: 70, color }); pop(n, t); return n; };
  panel(130, 'every pair', C.red, T('s18', 0.02));
  const dots = x0 => [0, 1, 2, 3, 4].map(i => el(recap, 'circle', { cx: x0 + i * 140, cy: 520, r: 30, fill: C.bg, stroke: C.blue, 'stroke-width': 5 }));
  dots(230).forEach(d => fade(d, T('s18', 0.05)));
  let k = 0;
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) draw(path(recap, `M${230 + a * 140} 488 Q${230 + (a + b) * 70} ${488 - (b - a) * 55} ${230 + b * 140} 488`, C.red, 3), T('s18', 0.06) + k++ * 0.13, 0.25);
  fade(text(recap, 510, 650, 'O(n²) time', { size: 48, mono: true }), W('s18', 'checks every', 0.4));
  panel(1030, 'notebook', C.green, W('s18', 'The notebook'));
  dots(1130).forEach(d => fade(d, W('s18', 'The notebook')));
  draw(path(recap, 'M1130 440 H1690 M1655 412 L1695 440 L1655 468', C.green, 7), W('s18', 'one walk'), 0.8);
  fade(text(recap, 1410, 650, 'O(n) time', { size: 48, mono: true }), W('s18', 'one walk', 0.3));
  pop(text(recap, 960, 850, 'a little memory → a lot of time saved', { size: 62, color: C.orange }), W('s18', 'We spend'));

  const next = part(s, T('s19'));
  pop(text(next, 960, 290, '“Have I seen this before?”', { size: 104, color: C.orange }), W('s19', 'have I seen'));
  fade(text(next, 960, 420, 'think of the notebook', { size: 60, color: C.purple }), W('s19', 'think of'));
  const n = g(next); box(n, 460, 520, 1000, 190, C.purple, 0.14);
  text(n, 960, 585, 'try next', { size: 38, color: C.dim }); text(n, 960, 665, 'Contains Duplicate · #217', { size: 64, color: C.purple });
  pop(n, W('s19', 'Try it next'));
  pop(text(next, 960, 855, 'How did you solve it? Comment below', { size: 56, color: C.green }), W('s19', 'tell me'));
}

finish();
