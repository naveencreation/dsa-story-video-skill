/* LeetCode 217, Contains Duplicate, told as a ticket checker's story. Helpers come from lib.js. */
const S = scenes();

// ── 1 · imagine this → it feels easy → but → the question ──
{
  const s = S.story.g;
  const door = part(s, null, T('s02'));
  const gt = gate(door, 160, 400);
  pulse(gt, W('s01', 'concert gate'), 1.1);
  const me = person(door, 470, 470, C.orange);
  const you = text(door, 470, 410, 'you', { size: 40, color: C.orange });
  pop(you, W('s01', 'checking'));
  pulse(me, W('s01', 'checking', 0.1), 1.1);
  const line = [[760, 52], [1100, 17], [1440, 80]].map(([x, v], i) => {
    const who = person(door, x + 100, 600);
    const t = ticket(door, x, 390, v);
    tl.fromTo(layer(who, 'in'), { x: 220 }, { x: 0, duration: 0.8, ease: 'power2.out' }, 0.15 + i * 0.15);
    tl.fromTo(layer(t.n, 'in'), { x: 220 }, { x: 0, duration: 0.8, ease: 'power2.out' }, 0.15 + i * 0.15);
    return t;
  });
  line.forEach((t, i) => pulse(t.n, W('s01', 'Every ticket') + i * 0.18, 1.15));
  const copyAt = W('s01', 'photocopied');
  const copy = g(door); box(copy, 1150, 220, 200, 130, C.red, 0.18); text(copy, 1272, 312, '17', { size: 72, color: C.red });
  tl.fromTo(copy, { x: -50, y: 170, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, copyAt);
  line[1].paint(C.red, copyAt);
  pop(text(door, 1420, 300, 'a copy?', { size: 56, color: C.red, anchor: 'start' }), copyAt + 0.5);

  const easy = part(s, T('s02'), T('s03'));
  const five = row(easy, 340);
  five.forEach((t, i) => { const at = W('s02', 'five people', i * 0.12); pop(person(easy, TX(i) + 100, 540), at); pulse(t.n, at, 1.1); });
  const glance = W('s02', 'One glance');
  pop(text(easy, 960, 200, 'one glance…', { size: 80 }), glance);
  const look = path(easy, 'M460 320 Q980 200 1500 320', C.orange, 5, { 'stroke-dasharray': '12 12' });
  fade(look, glance + 0.2);
  const spot = W('s02', 'spot the copy');
  five[1].paint(C.green, spot); five[4].paint(C.green, spot + 0.15);
  pulse(five[1].n, spot + 0.3); pulse(five[4].n, spot + 0.3);
  pop(text(easy, 960, 840, 'there is the copy  ✓', { size: 72, color: C.green }), W('s02', 'and you spot', -0.2));

  const big = part(s, T('s03'), T('s04'));
  for (let r = 0; r < 7; r++) for (let c = 0; c < 22; c++) pop(box(big, 130 + c * 76, 140 + r * 76, 58, 44, C.blue, 0.1, 2), T('s03', 0.1) + (r * 2 + c) * 0.075, 0.2);
  pop(text(big, 960, 790, '100,000 people', { size: 96, color: C.blue }), W('s03', 'hundred thousand'));
  fade(text(big, 960, 890, 'in the queue', { size: 52, color: C.dim }), W('s03', 'hundred thousand', 0.25));

  const q = part(s, T('s04'));
  pop(text(q, 960, 260, 'Catch the copy', { size: 120 }), W('s04', 'catch'));
  const once = row(q, 580);
  pop(text(q, 960, 420, 'looking at each ticket ONCE?', { size: 96, color: C.orange }), W('s04', 'by looking'));
  const go = W('s04', 'by looking');
  draw(path(q, 'M360 790 H1600 M1555 755 L1605 790 L1555 825', C.green, 8), go, 1.6);
  once.forEach((t, i) => { t.paint(C.orange, go + i * 0.32); t.paint(C.blue, go + i * 0.32 + 0.3); pulse(t.n, go + i * 0.32, 1.12); });
}

// ── 2 · name it → slow way → the insight ──
{
  const s = S.problem.g;
  const name = part(s, null, T('s06'));
  pop(text(name, 960, 170, 'LeetCode #217 · Contains Duplicate', { size: 72, color: C.blue }), W('s05', 'Contains Duplicate'));
  const r = row(name, 270);
  const arr = W('s05', 'ticket numbers');
  fade(text(name, 960, 480, 'nums = [52, 17, 80, 34, 17]', { size: 52, color: C.blue, mono: true }), arr);
  r.forEach((t, i) => pulse(t.n, arr + i * 0.15, 1.12));
  const card = (x, color, big, small, at) => { const n = g(name); box(n, x, 560, 660, 250, color, 0.14); text(n, x + 330, 665, big, { size: 88, color }); text(n, x + 330, 760, small, { size: 40 }); pop(n, at); };
  card(260, C.green, 'true', 'a number appears twice', W('s05', 'Return true'));
  const twice = W('s05', 'appears twice');
  r[1].paint(C.green, twice); r[4].paint(C.green, twice);
  card(1000, C.orange, 'false', 'every number is different', W('s05', 'and false'));
  r[1].paint(C.blue, W('s05', 'and false')); r[4].paint(C.blue, W('s05', 'and false'));

  const slow = part(s, T('s06'), T('s07'));
  fade(text(slow, 960, 160, 'The slow checker', { size: 72, color: C.red }), T('s06', 0.02));
  const sr = row(slow, 500);
  const from = W('s06', 'compares each');
  const step = (W('s06', 'For this crowd') - from) / 10;
  let k = 0;
  [C.red, C.orange, C.purple, C.pink].forEach((color, a) => {
    sr[a].paint(color, from + k * step);
    if (a) sr[a - 1].paint(C.blue, from + k * step);
    for (let b = a + 1; b < 5; b++) {
      draw(path(slow, `M${TX(a) + 100 + a * 12} 490 Q${(TX(a) + TX(b)) / 2 + 100} ${490 - (b - a) * 70 + a * 14} ${TX(b) + 100 - a * 12} 490`, color, 4), from + k * step, step);
      pulse(sr[b].n, from + (k + 0.6) * step, 1.07);
      k++;
    }
  });
  const count = W('s06', 'For this crowd');
  const values = ['10,000', '4,500,000', '120,000,000', '900,000,000', '2,600,000,000', '4,999,950,000'];
  const gapT = (T('s06', 0.97) - count) / values.length;
  values.forEach((v, i) => {
    const t = text(slow, 960, 760, v, { size: 120, color: C.red });
    fade(t, count + i * gapT, 0.05);
    if (i < values.length - 1) out(t, count + (i + 1) * gapT - 0.05, 0.04); else pulse(t, count + i * gapT + 0.15, 1.12);
  });
  fade(text(slow, 960, 860, 'comparisons for 100,000 tickets', { size: 52 }), W('s06', 'that is'));

  const ask = part(s, T('s07'));
  gate(ask, 220, 330);
  person(ask, 530, 400, C.orange);
  pop(text(ask, 1350, 220, 'a smaller question', { size: 60, color: C.green }), W('s07', 'smaller question'));
  const tk = ticket(ask, 650, 400, 34, C.orange, 0.26);
  tl.fromTo(layer(tk.n, 'in'), { x: 1000, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, W('s07', 'When a ticket'));
  const crowd = g(ask);
  for (let i = 0; i < 8; i++) box(crowd, 900 + i * 116, 660, 90, 60, C.dim, 0.03, 2);
  fade(crowd, W('s07', 'When a ticket', 0.5));
  draw(path(ask, 'M880 640 L1810 750 M880 750 L1810 640', C.red, 6), W('s07', 'whole queue'), 0.6);
  fade(text(ask, 1350, 840, 'not the whole queue', { size: 52, color: C.dim }), W('s07', 'whole queue', 0.3));
  dim(crowd, 0.35, W('s07', 'You only care'));
  pulse(tk.n, W('s07', 'one thing'), 1.2);
  pop(text(ask, 1370, 380, 'Has this number', { size: 80 }), W('s07', 'Has this number'));
  pop(text(ask, 1370, 510, 'already come in?', { size: 80, color: C.orange }), W('s07', 'already come in'));
}

// ── 3 · the tick sheet walk ──
{
  const s = S.walk.g;
  const tool = part(s, null, T('s09'));
  pop(text(tool, 960, 170, 'Keep a tick sheet', { size: 90, color: C.purple }), W('s08', 'tick sheet'));
  gate(tool, 220, 440);
  const keeper = person(tool, 470, 510, C.orange);
  const demo = sheet(tool, 800, 380);
  pop(demo.n, W('s08', 'tick sheet', 0.2));
  pulse(keeper, W('s08', 'Every time'), 1.12);
  fade(text(tool, 1200, 820, 'enters → tick the number', { size: 56 }), W('s08', 'Every time'));
  const sweep = W('s08', 'tick their number');
  const ring = el(tool, 'rect', { x: 826, y: 461, width: 138, height: 100, rx: 12, fill: 'none', stroke: C.orange, 'stroke-width': 6 });
  fade(ring, sweep, 0.15);
  tl.to(ring, { x: 4 * 152, duration: 1.1, ease: 'power1.inOut' }, sweep);

  const walk = part(s, T('s09'), T('s12'));
  const r = row(walk, 160);
  const sh = sheet(walk, 200, 440);
  const arrow = path(walk, 'M460 390 L460 335 M430 365 L460 335 L490 365', C.orange, 7);
  fade(arrow, W('s09', 'First'));
  const rule = (y, str, size, color, at) => { const t = text(walk, 1400, y, str, { size, color }); pop(t, at); out(t, T('s10') - 0.25); };
  rule(540, 'new number?', 60, C.dim, W('s09', 'No tick, so'));
  rule(650, 'tick it,', 80, C.green, W('s09', 'so tick it'));
  rule(750, 'let them in', 80, C.green, W('s09', 'let them in'));
  /** One new ticket: it is looked at, ticked on the sheet, then let in. */
  const enter = (i, look, tickAt, letAt) => {
    if (i) tl.to(arrow, { x: i * 260, duration: 0.3, ease: 'power1.inOut' }, look - 0.1);
    r[i].paint(C.orange, look);
    pulse(r[i].n, look, 1.12);
    sh.tick(QUEUE[i], tickAt);
    r[i].paint(C.green, letAt);
    pop(text(walk, TX(i) + 100, 120, 'let in ✓', { size: 40, color: C.green }), letAt);
  };
  enter(0, W('s09', 'fifty two'), W('s09', 'so tick it'), W('s09', 'let them in'));
  enter(1, W('s09b', 'seventeen'), W('s09b', 'so tick it'), T('s09b', 1) + 0.15);
  enter(2, W('s09c', 'eighty'), W('s09c', 'No tick'), T('s09c', 1) + 0.15);
  enter(3, W('s09d', 'thirty four'), W('s09d', 'thirty four', 0.6), W('s09d', 'thirty four', 1.0));
  [52, 17, 80, 34].forEach((v, i) => pulse(sh.cells.get(v).c, W('s09d', 'all ticked') + i * 0.15, 1.15));

  // guess
  tl.to(arrow, { x: 4 * 260, duration: 0.5, ease: 'power1.inOut' }, W('s10', 'next ticket'));
  r[4].paint(C.orange, W('s10', 'seventeen'));
  pulse(r[4].n, W('s10', 'seventeen'), 1.2);
  [0, 1, 2, 3].forEach(i => dim(r[i].n, 0.4, T('s10')));
  const guess = part(walk, T('s10'), T('s11'));
  pop(text(guess, 1400, 540, 'What happens?', { size: 80, color: C.orange }), W('s10', 'what happens'));
  countdown(guess, 1400, 730, T('s10', 1) + 0.15, C.orange);

  // payoff
  const hit = W('s11', 'already ticked');
  sh.flag(17, hit);
  const same = W('s11', 'That is the copy');
  dim(r[1].n, 1, same);
  r[1].paint(C.red, same); r[4].paint(C.red, same);
  pulse(r[1].n, same + 0.25, 1.15); pulse(r[4].n, same + 0.25, 1.15);
  draw(path(walk, 'M720 330 Q1110 450 1500 330', C.red, 6), same, 0.6);
  out(arrow, same - 0.1);
  pop(text(walk, 1590, 640, 'copy!', { size: 80, color: C.red }), same + 0.3);
  pop(gate(walk, 1140, 560, true), W('s11', 'stop the line'));
  pop(text(walk, 1590, 760, 'return True', { size: 52, color: C.green, mono: true }), W('s11', 'answer true'));

  // the other ending
  const calm = part(s, T('s12'));
  fade(text(calm, 960, 140, 'Another night…', { size: 70, color: C.dim }), T('s12', 0.02));
  const four = row(calm, 280, QUEUE.slice(0, 4));
  gate(calm, 1620, 280);
  const sh2 = sheet(calm, 200, 540);
  const start = W('s12', 'whole queue');
  four.forEach((t, i) => { const at = start + i * 0.42; t.paint(C.green, at); pulse(t.n, at, 1.12); sh2.tick(QUEUE[i], at + 0.1); });
  pop(text(calm, 1330, 680, 'no repeat', { size: 80 }), W('s12', 'without a repeat'));
  pop(text(calm, 1330, 800, 'return False', { size: 60, color: C.orange, mono: true }), W('s12', 'answer is false'));
}

// ── 4 · code and the common mistake ──
{
  const s = S.code.g;
  const main = part(s, null, T('s15'));
  fade(text(main, 960, 120, 'tick sheet = set', { size: 76, color: C.purple }), W('s13', 'called a set'));
  const at = [T('s13', 0.05), W('s13', 'called a set'), W('s13b', 'For each'), W('s13b', 'is it already'), W('s14', 'return true'), W('s14b', 'add it'), W('s14c', 'return false')];
  const hl = codeBlock(main, 110, 200, 1000, CODE, at);
  [1, 2, 3, 4, 5, 6].forEach(i => hl(i, at[i]));
  const note = (y, str, color, size, from, until) => { const n = g(main); box(n, 1230, y, 560, 130, color); text(n, 1510, y + 80, str, { size, color }); pop(n, from); if (until) out(n, until); };
  note(240, 'sheet → seen', C.purple, 46, W('s13', 'called a set'), T('s14') - 0.25);
  note(430, 'already ticked?', C.orange, 46, W('s13b', 'is it already'), T('s14') - 0.25);
  note(240, 'copy → True', C.red, 44, W('s14', 'return true'));
  note(430, 'new → tick it', C.green, 44, W('s14b', 'add it'));
  note(620, 'queue ends → False', C.orange, 44, W('s14c', 'When the loop'));

  const trap = part(s, T('s15'));
  fade(text(trap, 960, 150, 'One mistake to avoid', { size: 72, color: C.red }), T('s15', 0.01));
  fade(text(trap, 130, 290, 'seen = []   ✗', { size: 52, color: C.red, anchor: 'start', mono: true }), W('s15', "Don't use"));
  const list = [52, 17, 80, 34, 63, 12, 91].map((v, i) => {
    const n = g(trap); box(n, 130 + i * 180, 340, 150, 100, C.red, 0.1); text(n, 205 + i * 180, 410, String(v), { size: 48, color: C.red });
    pop(n, W('s15', "Don't use", 0.3 + i * 0.1));
    return n;
  });
  const crawl = W('s15', 'searched one');
  const beat = (W('s15', 'almost five billion') - crawl - 0.4) / 7;
  const cursor = el(trap, 'rect', { x: 120, y: 330, width: 170, height: 120, rx: 12, fill: 'none', stroke: C.orange, 'stroke-width': 7 });
  fade(cursor, crawl, 0.15);
  list.forEach((n, i) => {
    if (i) tl.to(cursor, { x: i * 180, duration: Math.min(0.35, beat * 0.5), ease: 'power1.inOut' }, crawl + i * beat);
    pulse(n, crawl + i * beat + 0.2, 1.1);
    if (i < 6) draw(path(trap, `M${205 + i * 180} 465 Q${295 + i * 180} 530 ${385 + i * 180} 465`, C.red, 4), crawl + i * beat + 0.2, beat * 0.7);
  });
  pop(text(trap, 1590, 410, '…', { size: 80, color: C.red }), W('s15', 'hundred thousand'));
  pop(text(trap, 960, 580, 'one by one → 4,999,950,000', { size: 56, color: C.red }), W('s15', 'almost five billion'));
  const fix = W('s15b', 'A set finds');
  fade(text(trap, 130, 700, 'seen = set()   ✓', { size: 52, color: C.green, anchor: 'start', mono: true }), fix);
  draw(path(trap, 'M250 800 H1170 M1130 770 L1175 800 L1130 830', C.green, 8), fix + 0.3, 0.6);
  const found = g(trap); box(found, 1210, 750, 150, 100, C.green, 0.3, 7); text(found, 1285, 820, '34', { size: 48 });
  pop(found, fix + 0.8);
  pop(text(trap, 1610, 820, 'straight there', { size: 48, color: C.green }), W('s15b', 'almost instantly'));
}

// ── 5 · takeaway and next ──
{
  const s = S.outro.g;
  const recap = part(s, null, T('s17'));
  const panel = (x, title, color, t) => { const n = g(recap); box(n, x, 170, 760, 560, color); text(n, x + 380, 270, title, { size: 70, color }); pop(n, t); };
  const dots = (x, t) => [0, 1, 2, 3, 4].map(i => { const d = el(recap, 'circle', { cx: x + i * 140, cy: 520, r: 30, fill: C.bg, stroke: C.blue, 'stroke-width': 5 }); fade(d, t); return d; });
  panel(130, 'every pair', C.red, T('s16', 0.01));
  dots(230, T('s16', 0.05));
  const pairs = W('s16', 'compares');
  let k = 0;
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) draw(path(recap, `M${230 + a * 140} 488 Q${230 + (a + b) * 70} ${488 - (b - a) * 48} ${230 + b * 140} 488`, C.red, 3), pairs + k++ * 0.13, 0.25);
  fade(text(recap, 510, 670, 'O(n²) time', { size: 46, mono: true }), W('s16', 'every pair', 0.4));
  panel(1030, 'set', C.green, W('s16', 'The set'));
  const right = dots(1130, W('s16', 'The set', 0.2));
  const pass = W('s16', 'one pass');
  draw(path(recap, 'M1130 440 H1690 M1655 412 L1695 440 L1655 468', C.green, 7), pass, 0.9);
  right.forEach((d, i) => set(d, { stroke: C.green }, pass + i * 0.18));
  fade(text(recap, 1410, 670, 'O(n) time on average', { size: 46, mono: true }), W('s16', 'is enough'));
  pop(text(recap, 960, 850, 'a little memory → a lot of time saved', { size: 62, color: C.orange }), W('s16', 'We spend'));

  const next = part(s, T('s17'));
  pop(text(next, 960, 220, '“Have I seen this before?”', { size: 104, color: C.orange }), W('s17', 'have I seen'));
  pop(text(next, 960, 350, 'reach for a set', { size: 64, color: C.purple }), W('s17', 'reach for'));
  const card = g(next);
  box(card, 460, 440, 1000, 250, C.purple, 0.14);
  text(card, 960, 505, 'try next', { size: 38, color: C.dim });
  text(card, 960, 580, 'Valid Anagram · #242', { size: 64, color: C.purple });
  fade(text(card, 960, 650, 'also count how many times', { size: 40 }), W('s17', 'count how many'));
  pop(card, W('s17', 'Try it next'));
  pop(text(next, 960, 830, 'How did you solve it? Comment below', { size: 56, color: C.green }), W('s17', 'tell me'));
}

finish();
