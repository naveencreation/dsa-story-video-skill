/* One frame(label, narration, draw) per story step, for approval before voice and animation. */
// ── storyboard-only layouts (shared drawings are in props.js) ──
/** A still row of tickets; `paint(i)` chooses each colour. */
function still(p, y, paint = () => C.blue, nums = QUEUE) {
  nums.forEach((v, i) => ticket(p, TX(i), y, v, paint(i), paint(i) === C.blue ? 0.1 : 0.26));
}
function codePanel(p, x, y, lines, hot) {
  box(p, x, y, 1000, lines.length * 82 + 66, C.dim, 0.05);
  if (hot != null) el(p, 'rect', { x: x + 20, y: y + 47 + hot * 82, width: 960, height: 76, rx: 10, fill: C.orange, 'fill-opacity': 0.22 });
  lines.forEach((l, i) => text(p, x + 50, y + 100 + i * 82, l, { size: 44, anchor: 'start', mono: true }));
}

// ── 1 · scene → easy → but → question ──
frame('Scene', 'Imagine this. You are checking tickets at a concert gate. Every ticket has a number. But someone may have photocopied one.', p => {
  gate(p, 160, 400);
  person(p, 470, 470, C.orange);
  text(p, 470, 410, 'you', { size: 40, color: C.orange });
  [[760, 52], [1100, 17], [1440, 80]].forEach(([x, v]) => { person(p, x + 100, 600); ticket(p, x, 390, v); });
  box(p, 1150, 220, 200, 130, C.red, 0.18);
  text(p, 1272, 312, '17', { size: 72, color: C.red });
  text(p, 1420, 300, 'a copy?', { size: 56, color: C.red, anchor: 'start' });
});
frame('Easy', 'With five people in the queue, that is easy. One glance, and you spot the copy.', p => {
  text(p, 960, 200, 'one glance…', { size: 80 });
  still(p, 340, i => (QUEUE[i] === 17 ? C.green : C.blue));
  QUEUE.forEach((_, i) => person(p, TX(i) + 100, 540));
  text(p, 960, 840, 'there is the copy  ✓', { size: 72, color: C.green });
});
frame('But', 'But here is the problem. What if a hundred thousand people are waiting?', p => {
  for (let r = 0; r < 7; r++) for (let c = 0; c < 22; c++) box(p, 130 + c * 76, 140 + r * 76, 58, 44, C.blue, 0.1, 2);
  text(p, 960, 790, '100,000 people', { size: 96, color: C.blue });
  text(p, 960, 890, 'in the queue', { size: 52, color: C.dim });
});
frame('Question', 'So how can you catch a copied ticket by looking at each one only once?', p => {
  text(p, 960, 260, 'Catch the copy', { size: 120 });
  text(p, 960, 420, 'looking at each ticket ONCE?', { size: 96, color: C.orange });
  still(p, 580);
  path(p, 'M360 790 H1600 M1555 755 L1605 790 L1555 825', C.green, 8);
});

// ── 2 · name → slow way → insight ──
frame('Name', 'This is Contains Duplicate, LeetCode problem two hundred and seventeen. The ticket numbers are the array. Return true if any number appears twice, and false if every one is different.', p => {
  text(p, 960, 170, 'LeetCode #217 · Contains Duplicate', { size: 72, color: C.blue });
  still(p, 270);
  text(p, 960, 480, 'nums = [52, 17, 80, 34, 17]', { size: 52, color: C.blue, mono: true });
  box(p, 260, 560, 660, 250, C.green, 0.14);
  text(p, 590, 665, 'true', { size: 88, color: C.green });
  text(p, 590, 760, 'a number appears twice', { size: 40 });
  box(p, 1000, 560, 660, 250, C.orange, 0.14);
  text(p, 1330, 665, 'false', { size: 88, color: C.orange });
  text(p, 1330, 760, 'every number is different', { size: 40 });
});
frame('Slow way', 'The slow checker compares each ticket with every ticket behind it. For this crowd, that is almost five billion comparisons.', p => {
  text(p, 960, 160, 'The slow checker', { size: 72, color: C.red });
  still(p, 500, i => (i ? C.blue : C.red));
  [C.red, C.orange, C.purple, C.pink].forEach((c, a) => {
    for (let b = a + 1; b < 5; b++) path(p, `M${TX(a) + 100 + a * 12} 490 Q${(TX(a) + TX(b)) / 2 + 100} ${490 - (b - a) * 70 + a * 14} ${TX(b) + 100 - a * 12} 490`, c, 4);
  });
  text(p, 960, 760, '4,999,950,000', { size: 120, color: C.red });
  text(p, 960, 860, 'comparisons for 100,000 tickets', { size: 52 });
});
frame('Insight', 'A smart checker asks a smaller question. When a ticket arrives, you don’t care about the whole queue. You only care about one thing. Has this number already come in?', p => {
  gate(p, 220, 330);
  person(p, 530, 400, C.orange);
  ticket(p, 650, 400, 34, C.orange, 0.26);
  text(p, 1370, 360, 'Has this number', { size: 80 });
  text(p, 1370, 490, 'already come in?', { size: 80, color: C.orange });
  for (let i = 0; i < 8; i++) box(p, 900 + i * 116, 660, 90, 60, C.dim, 0.03, 2);
  path(p, 'M880 640 L1810 750 M880 750 L1810 640', C.red, 6);
  text(p, 1350, 840, 'not the whole queue', { size: 52, color: C.dim });
});

// ── 3 · tool → walk → guess → payoff ──
frame('Tool', 'So keep a tick sheet. Every time someone enters, tick their number.', p => {
  text(p, 960, 170, 'Keep a tick sheet', { size: 90, color: C.purple });
  gate(p, 220, 440);
  person(p, 470, 510, C.orange);
  sheet(p, 800, 380);
  text(p, 1200, 820, 'enters → tick the number', { size: 56 });
});
frame('Walk', 'First, fifty-two. No tick, so tick it, and let them in. Seventeen. No tick. Eighty, then thirty-four. All new, all ticked.', p => {
  still(p, 160, i => (i < 4 ? C.green : C.dim));
  QUEUE.slice(0, 4).forEach((_, i) => text(p, TX(i) + 100, 350, 'let in ✓', { size: 40, color: C.green }));
  sheet(p, 200, 440, [52, 17, 80, 34]);
  text(p, 1400, 540, 'new number?', { size: 60, color: C.dim });
  text(p, 1400, 650, 'tick it,', { size: 80, color: C.green });
  text(p, 1400, 750, 'let them in', { size: 80, color: C.green });
});
frame('Guess', 'The next ticket is seventeen. Before I say it, what happens?', p => {
  still(p, 160, i => (i < 4 ? C.dim : C.orange));
  path(p, 'M1500 340 L1500 390 M1470 365 L1500 335 L1530 365', C.orange, 7);
  sheet(p, 200, 440, [52, 17, 80, 34]);
  text(p, 1400, 520, 'What happens?', { size: 80, color: C.orange });
  el(p, 'circle', { cx: 1400, cy: 720, r: 100, fill: 'none', stroke: C.orange, 'stroke-width': 10 });
  text(p, 1400, 762, '3', { size: 120, color: C.orange });
});
frame('Payoff', 'Seventeen is already ticked. That is the copy. You stop the line and answer true.', p => {
  still(p, 160, i => (i === 4 ? C.red : i === 1 ? C.red : C.dim));
  path(p, 'M720 330 Q1110 450 1500 330', C.red, 6, { 'stroke-dasharray': '18 14' });
  sheet(p, 200, 460, [52, 17, 80, 34], 17);
  gate(p, 1140, 560, true);
  text(p, 1590, 640, 'copy!', { size: 80, color: C.red });
  text(p, 1590, 760, 'return True', { size: 52, color: C.green, mono: true });
});
frame('False', 'And if the whole queue walks in without a repeat, the answer is false.', p => {
  text(p, 960, 180, 'Another night…', { size: 70, color: C.dim });
  still(p, 280, () => C.green, QUEUE.slice(0, 4));
  gate(p, 1620, 280);
  sheet(p, 200, 540, [52, 17, 80, 34]);
  text(p, 1330, 680, 'no repeat', { size: 80 });
  text(p, 1330, 800, 'return False', { size: 60, color: C.orange, mono: true });
});

// ── 4 · code → mistake ──
frame('Code: the set', 'In code, the tick sheet is called a set. For each number, ask: is it already in the set?', p => {
  text(p, 960, 120, 'tick sheet = set', { size: 76, color: C.purple });
  codePanel(p, 110, 200, CODE.slice(0, 4), 3);
  box(p, 1230, 240, 560, 130, C.purple);
  text(p, 1510, 320, 'sheet → seen', { size: 46, color: C.purple });
  box(p, 1230, 430, 560, 130, C.orange);
  text(p, 1510, 510, 'already ticked?', { size: 46, color: C.orange });
});
frame('Code: finish', 'If yes, return true. If not, add it. When the loop ends, return false.', p => {
  text(p, 960, 120, 'tick sheet = set', { size: 76, color: C.purple });
  codePanel(p, 110, 200, CODE, 5);
  [['copy → True', C.red, 240], ['new → tick it', C.green, 430], ['queue ends → False', C.orange, 620]].forEach(([s, c, y]) => {
    box(p, 1230, y, 560, 130, c);
    text(p, 1510, y + 80, s, { size: 44, color: c });
  });
});
frame('Mistake', 'One mistake to avoid. Don’t use a list as your sheet. A list is searched one entry at a time, so with a hundred thousand different tickets, you are back to almost five billion comparisons. A set finds a number almost instantly.', p => {
  text(p, 960, 150, 'One mistake to avoid', { size: 72, color: C.red });
  text(p, 130, 290, 'seen = []   ✗', { size: 52, color: C.red, anchor: 'start', mono: true });
  [52, 17, 80, 34, 63, 12, 91].forEach((v, i) => {
    box(p, 130 + i * 180, 340, 150, 100, C.red, 0.1);
    text(p, 205 + i * 180, 410, String(v), { size: 48, color: C.red });
    if (i < 6) path(p, `M${205 + i * 180} 465 Q${295 + i * 180} 530 ${385 + i * 180} 465`, C.red, 4);
  });
  text(p, 1590, 410, '…', { size: 80, color: C.red });
  text(p, 960, 580, 'one by one → 4,999,950,000', { size: 56, color: C.red });
  text(p, 130, 700, 'seen = set()   ✓', { size: 52, color: C.green, anchor: 'start', mono: true });
  box(p, 1210, 750, 150, 100, C.green, 0.3, 7);
  text(p, 1285, 820, '34', { size: 48 });
  path(p, 'M250 800 H1170 M1130 770 L1175 800 L1130 830', C.green, 8);
  text(p, 1610, 820, 'straight there', { size: 48, color: C.green });
});

// ── 5 · takeaway → next ──
frame('Takeaway', 'The slow way compares every pair. The set remembers, so one pass is enough. We spend some memory to save a lot of time.', p => {
  [[130, 'every pair', C.red, 'O(n²) time'], [1030, 'set', C.green, 'O(n) time on average']].forEach(([x, title, c, cost]) => {
    box(p, x, 170, 760, 560, c);
    text(p, x + 380, 270, title, { size: 70, color: c });
    [0, 1, 2, 3, 4].forEach(i => el(p, 'circle', { cx: x + 100 + i * 140, cy: 520, r: 30, fill: C.bg, stroke: C.blue, 'stroke-width': 5 }));
    text(p, x + 380, 670, cost, { size: 46, mono: true });
  });
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) path(p, `M${230 + a * 140} 488 Q${230 + (a + b) * 70} ${488 - (b - a) * 48} ${230 + b * 140} 488`, C.red, 3);
  path(p, 'M1130 440 H1690 M1655 412 L1695 440 L1655 468', C.green, 7);
  text(p, 960, 850, 'a little memory → a lot of time saved', { size: 62, color: C.orange });
});
frame('Next', 'Whenever a problem asks “have I seen this before”, reach for a set. Try it next on Valid Anagram, where you also count how many times, and tell me in the comments how you solved it.', p => {
  text(p, 960, 220, '“Have I seen this before?”', { size: 104, color: C.orange });
  text(p, 960, 350, 'reach for a set', { size: 64, color: C.purple });
  box(p, 460, 440, 1000, 250, C.purple, 0.14);
  text(p, 960, 505, 'try next', { size: 38, color: C.dim });
  text(p, 960, 580, 'Valid Anagram · #242', { size: 64, color: C.purple });
  text(p, 960, 650, 'also count how many times', { size: 40 });
  text(p, 960, 830, 'How did you solve it? Comment below', { size: 56, color: C.green });
});
finishStoryboard();
