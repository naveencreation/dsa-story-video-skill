/* LeetCode 347, Top K Frequent Elements, told as a DJ's request night. Drawings are in props.js. */
const S = scenes();
const label = (p, x, y, str, color, opts = {}) => text(p, x, y, str, { color, ...opts });
/** A headline that is on screen from `from` until the next one. */
const head = (p, str, color, from, until, size = 70) => {
  const t = label(p, 960, 130, str, color, { size });
  fade(t, from, 0.2);
  if (until != null) out(t, until - 0.2, 0.18);
  return t;
};
const slips = (p, x, y, list) => list.map((v, i) => slip(p, x + i * 160, y, v));
const rowX = n => 960 - (n * 160 - 30) / 2;
const rnd = k => { const v = Math.sin(k * 12.9898) * 43758.5453; return v - Math.floor(v); };
const paintStep = (st, color, at, op = 0.2) => set(st.b, { stroke: color, fill: color, 'fill-opacity': op }, at);

// ── 1 · imagine this → easy → but → the question ──
{
  const s = S.story.g;
  const desk = part(s, null, T('s02'));
  person(desk, 220, 440);
  path(desk, 'M120 660 H1800', C.ink, 8);
  slip(desk, 520, 520, 3);
  [1, 2, 1, 2, 1].forEach((v, i) => {
    const c = slip(desk, 700 + i * 180, i % 2 ? 520 : 460, v);
    const at = W('s01', 'song requests') + i * 0.35;
    fade(c.n, at, 0.2);
    tl.fromTo(layer(c.n, 'fall'), { y: -280 }, { y: 0, duration: 0.5, ease: 'power2.in' }, at);
  });
  pop(label(desk, 960, 130, 'tonight, you are the DJ', C.ink, { size: 70 }), T('s01', 0.1));
  pop(label(desk, 960, 260, 'play the most requested', C.orange, { size: 80 }), W('s01', 'You only have'));

  const easy = part(s, T('s02'), T('s03'));
  const row = slips(easy, rowX(6), 230, NUMS);
  const said = [W('s02', 'Song one'), W('s02', 'song two'), W('s02', 'song three')];
  [[1, 3], [2, 2], [3, 1]].forEach(([v, c], i) => {
    pop(song(easy, 500 + i * 320, 480, v, c).n, said[i] + 0.2);
    row.forEach((r, k) => { if (NUMS[k] === v) pulse(r.n, said[i] + (k % 3) * 0.12, 1.18); });
  });
  row.forEach((r, k) => fade(r.n, T('s02') + k * 0.1));
  const play = W('s02', 'Play one');
  pop(box(easy, 480, 460, 580, 140, C.green, 0.06), play);
  pop(label(easy, 770, 700, 'play these ✓', C.green, { size: 70 }), play + 0.2);

  const big = part(s, T('s03'), T('s04'));
  for (let k = 0; k < 190; k++) {
    const x = 220 + rnd(k) * 1380, y = 140 + rnd(k + 500) * 500;
    const n = g(big);
    box(n, x, y, 100, 80, C.blue, 0.1, 2).setAttribute('transform', `rotate(${(rnd(k + 900) - 0.5) * 80} ${x + 50} ${y + 40})`);
    fade(n, T('s03', 0.02) + (k / 190) * (B.s03.d * 0.85), 0.15);
  }
  pop(label(big, 960, 840, '100,000 slips', C.blue, { size: 110 }), W('s03', 'What if'));

  const q = part(s, T('s04'));
  pop(label(q, 960, 300, 'Find the favourites', C.ink, { size: 110 }), W('s04', 'find the'));
  const three = [3, 1, 2].map((v, i) => song(q, 545 + i * 310, 600, v));
  three.forEach((c, i) => { fade(c.n, T('s04', 0.05) + i * 0.15); pulse(c.n, W('s04', 'all the songs') + i * 0.2, 1.12); pulse(c.n, T('s04', 1) + 0.4 + i * 0.25, 1.1); });
  pop(label(q, 960, 460, 'without sorting everything?', C.orange, { size: 90 }), W('s04', 'without sorting'));
}

// ── 2 · name it → the usual way → the insight ──
{
  const s = S.problem.g;
  const name = part(s, null, T('s06'));
  fade(label(name, 960, 130, 'LeetCode #347 · Top K Frequent Elements', C.blue, { size: 64 }), W('s05', 'Top K'));
  const row = slips(name, rowX(6), 260, NUMS);
  row.forEach((r, i) => { fade(r.n, T('s05', 0.02) + i * 0.12); pulse(r.n, W('s05', 'list of numbers') + i * 0.12, 1.12); pulse(r.n, W('s05', 'appear most') + i * 0.1, 1.1); });
  pop(label(name, 960, 480, 'k = 2', C.orange, { size: 60, mono: true }), W('s05', 'a number k'));
  draw(path(name, 'M960 520 V630 M920 590 L960 635 L1000 590', C.orange, 8), W('s05', 'Return'), 0.5);
  pop(label(name, 960, 760, '[1, 2]', C.green, { size: 100, mono: true }), W('s05', 'k numbers'));

  const slow = part(s, T('s06'), T('s07'));
  head(slow, 'the usual way: sort everything', C.red, T('s06', 0.01));
  const bar = (p, c, i, color, fill) => {
    const n = g(p), x = 220 + i * 190;
    const b = box(n, x, 720 - c * 50, 140, c * 50, color, fill, 4);
    const t = text(n, x + 70, 790, String(c), { size: 48, color, mono: true });
    return { n, b, t };
  };
  const sortAt = W('s06', 'then sorts');
  const mixed = part(slow, null, sortAt + 0.1);
  [3, 8, 1, 5, 9, 2, 6, 4].forEach((c, i) => fade(bar(mixed, c, i, C.blue, 0.12).n, T('s06', 0.02) + i * 0.12));
  const ranked = [9, 8, 6, 5, 4, 3, 2, 1].map((c, i) => { const r = bar(slow, c, i, C.blue, 0.12); pop(r.n, sortAt + i * 0.14, 0.25); return r; });
  ranked.forEach((r, i) => {
    const top = i < 2, color = top ? C.green : C.red;
    const at = top ? W('s06', 'only need') + i * 0.15 : W('s06', 'Putting every') + (i - 2) * 0.15;
    set(r.b, { stroke: color, fill: color, 'fill-opacity': top ? 0.3 : 0.06 }, at);
    tl.to(r.t, { attr: { fill: color }, duration: 0.25 }, at);
    pulse(r.n, at, 1.06);
  });
  pop(label(slow, 400, 220, 'needed', C.green, { size: 56 }), W('s06', 'top few'));
  pop(label(slow, 1300, 400, 'ordered for nothing', C.red, { size: 56 }), W('s06', 'wasted work') - 0.6);

  const idea = part(s, T('s07'));
  head(idea, 'a better idea', C.green, T('s07', 0.01), W('s07', 'A song'), 90);
  head(idea, 'counts have a limit', C.orange, W('s07', 'A song'), null, 90);
  const six = slips(idea, rowX(6), 280, NUMS);
  six.forEach((r, i) => { fade(r.n, T('s07', 0.02) + i * 0.08); pulse(r.n, W('s07', 'there are slips') + i * 0.12, 1.15); });
  pop(label(idea, 960, 530, '6 slips', C.blue, { size: 60 }), W('s07', 'there are slips'));
  [1, 2, 3, 4, 5, 6].forEach((v, i) => {
    const n = g(idea); box(n, 505 + i * 160, 620, 110, 110, C.purple, 0.1); text(n, 560 + i * 160, 700, String(v), { size: 60, color: C.purple, mono: true });
    pop(n, W('s07', 'So the counts') + i * 0.15);
  });
  pop(label(idea, 960, 830, 'a count is at most 6', C.ink, { size: 60 }), W('s07', 'have a limit'));
}

// ── 3 · the staircase ──
{
  const s = S.walk.g;
  head(s, 'one step for every count', C.purple, T('s08', 0.01), T('s09'), 80);
  head(s, 'first: tally', C.green, T('s09'), T('s10'));
  head(s, 'the count picks the step', C.green, T('s10'), T('s13'));
  head(s, 'read from the top', C.orange, T('s13'), T('s14'));
  head(s, 'first winner', C.green, T('s14'), T('s15'));
  head(s, 'which comes next?', C.orange, T('s15'), T('s16'));
  head(s, 'full: stop', C.green, T('s16'), null);

  const stairs = staircase(s);
  stairs.forEach((st, i) => { pop(st.n, T('s08', 0.1) + i * 0.4); pulse(st.n, W('s08', 'possible count') + i * 0.1, 1.05); });

  // slips are crossed off while the same song's count goes up
  const row = slips(s, 900, 190, NUMS);
  row.forEach((r, i) => { fade(r.n, T('s09', 0.02) + i * 0.08); });
  const when = { 1: [W('s09', 'Song one'), W('s09', 'three') + 0.2], 2: [T('s09b', 0.05), W('s09b', 'two.', 0.2)], 3: [T('s09c', 0.05), W('s09c', 'one.', 0.2)] };
  // song 3 waits on the left and song 1 on the right, so each can drop to its step without crossing another
  const cards = {};
  [[1, 3, 670], [2, 2, 430], [3, 1, 190]].forEach(([v, count, x]) => {
    const c = song(s, x, 200, v, count);
    c.times.textContent = '';
    const [a, b] = when[v], step = (b - a) / count;
    pop(c.n, a);
    const mine = row.filter((_, i) => NUMS[i] === v);
    mine.forEach((r, k) => {
      const at = a + k * step + 0.15;
      pulse(r.n, at - 0.1, 1.15);
      tl.to(layer(r.n, 'move'), { y: 40, duration: 0.3 }, at);
      out(r.n, at, 0.3);
      const t = text(c.n, x + 105, 288, `x${k + 1}`, { size: 40, mono: true });
      fade(t, at, 0.1);
      if (k < count - 1) out(t, a + (k + 1) * step + 0.1, 0.08);
    });
    cards[v] = c;
  });
  const place = (v, step, at, d) => { const c = cards[v]; move(c.n, STEP_X(step) + 15 - c.x, STEP_Y(step) - 110 - c.y, at, d); };

  pulse(cards[1].n, W('s10', 'Song one'), 1.15);
  const three = label(s, STEP_X(3) + 120, 400, 'x3 → step 3', C.orange, { size: 48, mono: true });
  place(1, 3, W('s10', 'so it stands') - 0.3, 0.9);
  paintStep(stairs[2], C.orange, W('s10', 'step three'));
  pop(three, W('s10', 'step three', 0.3)); out(three, T('s11') - 0.2);
  paintStep(stairs[2], C.purple, T('s11'), 0.08);
  paintStep(stairs[1], C.orange, T('s11', 0.1)); place(2, 2, T('s11', 0.2), 0.9); paintStep(stairs[1], C.purple, T('s12'), 0.08);
  paintStep(stairs[0], C.orange, T('s12', 0.1)); place(3, 1, T('s12', 0.2), 0.9); paintStep(stairs[0], C.purple, T('s13'), 0.08);

  [[6, W('s13', 'Steps six')], [5, W('s13', 'five')], [4, W('s13', 'four')]].forEach(([k, at]) => {
    paintStep(stairs[k - 1], C.orange, at);
    const e = label(s, STEP_X(k) + 120, STEP_Y(k) - 30, 'empty', C.orange, { size: 44 });
    pop(e, at); out(e, T('s14') - 0.2);
    paintStep(stairs[k - 1], C.dim, T('s14'), 0.04);
  });
  pulse(stairs[3].n, W('s13', 'are empty'), 1.04);

  const list = g(s);
  box(list, 190, 190, 620, 210, C.green, 0.08);
  text(list, 500, 250, 'playlist (k = 2)', { size: 40, color: C.green, mono: true });
  pop(list, T('s14', 0.05));
  const toList = (v, slot, at) => { const c = cards[v]; move(c.n, 260 + slot * 270 - c.x, 280 - c.y, at, 0.8); };
  paintStep(stairs[2], C.orange, T('s14', 0.1));
  pulse(cards[1].n, W('s14', 'song one'), 1.2);
  toList(1, 0, W('s14', 'That is'));
  paintStep(stairs[2], C.dim, T('s15'), 0.04);

  pulse(list, W('s15', 'two songs'), 1.05);
  countdown(s, 1100, 300, T('s15', 1) + 0.15, C.orange);

  paintStep(stairs[1], C.green, T('s16', 0.02));
  pulse(cards[2].n, W('s16', 'song two'), 1.2);
  toList(2, 1, W('s16', 'song two', 0.4));
  pulse(list, W('s16', 'is full'), 1.08);
  pop(label(s, 1240, 300, 'nothing was sorted ✓', C.green, { size: 56 }), W('s16', 'Nothing'));
}

// ── 4 · code and the common mistake ──
{
  const s = S.code.g;
  const main = part(s, null, T('s22'));
  const X = 80, Y = 130, LH = 70, rowY = i => Y + 40 + i * LH;
  fade(box(main, X, Y, 1180, CODE.length * LH + 60, C.dim, 0.05), T('s17', 0.01));
  const hl = el(main, 'rect', { x: X + 20, y: rowY(1), width: 1140, height: LH - 6, rx: 10, fill: C.orange, 'fill-opacity': 0.22 });
  fade(hl, W('s17', 'count every'));
  const at = [T('s17', 0.02), W('s17', 'count every'), T('s18', 0.02), T('s19', 0.02), W('s19', 'on the step'),
    T('s20', 0.02), W('s20', 'from the highest'), W('s20', 'collecting'), T('s21', 0.02), W('s21', 'return')];
  CODE.forEach((l, i) => fade(text(main, X + 50, rowY(i) + LH * 0.68, l, { size: 34, anchor: 'start', mono: true }), at[i]));
  [2, 3, 4, 5, 6, 7, 8, 9].forEach(i => set(hl, { y: rowY(i) }, at[i]));

  const tally = part(main, W('s17', 'count every') - 0.1, T('s18'));
  text(tally, 1560, 150, 'count', { size: 44, color: C.green, mono: true });
  [[1, 3], [2, 2], [3, 1]].forEach(([v, c], i) => pop(song(tally, 1455, 200 + i * 140, v, c).n, W('s17', 'every number') + i * 0.2));

  const view = part(main, T('s18'));
  fade(label(view, 1560, 150, 'steps', C.purple, { size: 44, mono: true }), T('s18', 0.02));
  const rows = [0, 1, 2, 3, 4, 5, 6].map(c => {
    const y = 180 + c * 92, n = g(view);
    const b = box(n, 1340, y, 440, 80, C.purple, 0.04, 3);
    text(n, 1400, y + 54, String(c), { size: 40, color: C.dim, mono: true });
    const empty = text(n, 1600, y + 54, '[]', { size: 40, color: C.dim, mono: true });
    pop(n, T('s18', 0.05) + c * 0.22);
    pulse(n, W('s18', 'each count') + c * 0.08, 1.05);
    return { n, b, empty, y };
  });
  [[3, 1, 0], [2, 2, 1], [1, 3, 2]].forEach(([c, v, i]) => {
    const when = W('s19', 'Put each') + 0.5 + i * 0.7, r = rows[c];
    out(r.empty, when, 0.1);
    pop(text(r.n, 1600, r.y + 54, `[${v}]`, { size: 40, color: SONG[v], mono: true }), when);
    set(r.b, { 'fill-opacity': 0.2 }, when);
    pulse(r.n, when, 1.08);
  });
  // the walk down the list, collecting into result
  const arrow = label(view, 1300, rows[6].y + 56, '▶', C.orange, { size: 44, mono: true });
  const go = W('s20', 'from the highest'), each = 0.5;
  fade(arrow, go);
  [5, 4, 3, 2].forEach((c, i) => move(arrow, 0, rows[c].y - rows[6].y, go + (i + 1) * each, 0.25));
  const one = label(view, 1560, 890, 'result = [1]', C.green, { size: 40, mono: true });
  pop(one, go + 3 * each + 0.25); out(one, go + 4 * each + 0.2, 0.1);
  const two = label(view, 1560, 890, 'result = [1, 2]', C.green, { size: 40, mono: true });
  pop(two, go + 4 * each + 0.3);
  pulse(two, W('s21', 'k of them'), 1.15);
  pulse(two, W('s21', 'return'), 1.15);

  const trap = part(s, T('s22'));
  head(trap, 'one mistake to avoid', C.red, T('s22', 0.01), T('s24'));
  head(trap, 'add one extra step', C.green, T('s24'), null);
  [0, 1, 2].forEach(i => {
    const n = g(trap); box(n, 420 + i * 280, 700 - i * 90, 240, 120 + i * 90, C.purple, 0.08); text(n, 540 + i * 280, 800, String(i), { size: 56, color: C.purple, mono: true });
    pop(n, W('s22', 'only as many') + i * 0.35);
    pulse(n, W('s22', 'from zero') + i * 0.25, 1.06);
  });
  const short = label(trap, 960, 900, 'range(len(nums))  ✗', C.red, { size: 52, mono: true });
  pop(short, W('s22', 'as many steps')); out(short, T('s24') - 0.1, 0.1);
  slips(trap, rowX(3), 200, [7, 7, 7]).forEach((r, i) => pop(r.n, W('s23', 'all three') + i * 0.2));
  const seven = song(trap, 1275, 320, 7, 3, C.red);
  pop(seven.n, W('s23', 'It belongs'));
  const ghost = box(trap, 1260, 430, 240, 390, C.red, 0.04);
  ghost.setAttribute('stroke-dasharray', '18 14');
  fade(ghost, W('s23', 'step three'));
  const three = label(trap, 1380, 800, '3', C.red, { size: 56, mono: true });
  fade(three, W('s23', 'step three'));
  const gone = label(trap, 1690, 560, 'missing!', C.red, { size: 56 });
  pop(gone, W('s23', 'missing')); out(gone, T('s24') - 0.1, 0.1);
  out(ghost, T('s24', 0.2)); out(three, T('s24', 0.2));
  const built = g(trap); box(built, 1260, 430, 240, 390, C.green, 0.2); text(built, 1380, 800, '3', { size: 56, color: C.green, mono: true });
  pop(built, T('s24', 0.3));
  pop(label(trap, 960, 900, 'range(len(nums) + 1)  ✓', C.green, { size: 52, mono: true }), T('s24', 0.4));
  pulse(seven.n, T('s24', 0.8), 1.15);
}

// ── 5 · takeaway and next ──
{
  const s = S.outro.g;
  const recap = part(s, null, T('s26'));
  fade(label(recap, 960, 130, 'the count is the position', C.ink, { size: 70 }), W('s25', 'the count is'));
  const panel = (x, str, color, from) => { const n = g(recap); box(n, x, 220, 720, 500, color); text(n, x + 360, 310, str, { size: 66, color }); fade(n, from); return n; };
  panel(170, 'sorting', C.red, T('s25', 0.01));
  const stairPanel = panel(1030, 'staircase', C.green, W('s25', 'The staircase'));
  const mixed = part(recap, null, W('s25', 'in order'));
  [3, 1, 4, 2].forEach((h, i) => fade(box(mixed, 270 + i * 140, 580 - h * 50, 100, h * 50, C.red, 0.12), T('s25', 0.05) + i * 0.1));
  [1, 2, 3, 4].forEach((h, i) => pop(box(recap, 270 + i * 140, 580 - h * 50, 100, h * 50, C.red, 0.12), W('s25', 'in order') + i * 0.2, 0.25));
  [1, 2, 3, 4].forEach((h, i) => pop(box(recap, 1130 + i * 140, 580 - h * 50, 130, h * 50, C.green, 0.12), W('s25', 'skips that') + i * 0.15));
  pop(label(recap, 530, 670, 'O(n log n)', C.ink, { size: 52, mono: true }), W('s25', 'in order', 0.5));
  pop(label(recap, 1390, 670, 'O(n)', C.ink, { size: 52, mono: true }), W('s25', 'skips that', 0.5));
  pulse(stairPanel, W('s25', 'already the position'), 1.03);
  pop(label(recap, 960, 850, 'a little memory → time saved', C.orange, { size: 62 }), W('s25', 'We spend'));

  const next = part(s, T('s26'));
  pop(label(next, 960, 220, '“Small limit?”', C.orange, { size: 104 }), W('s26', 'small limit'));
  pop(label(next, 960, 350, 'use it as a position', C.purple, { size: 64 }), W('s26', 'use it'));
  const up = g(next);
  box(up, 360, 440, 1200, 230, C.purple, 0.14);
  text(up, 960, 515, 'try next', { size: 38, color: C.dim });
  text(up, 960, 610, 'Product of Array Except Self · #238', { size: 56, color: C.purple });
  pop(up, W('s26', 'Try it next'));
  pop(label(next, 960, 830, 'How did you solve it? Comment below', C.green, { size: 56 }), W('s26', 'tell me'));
}

finish();
