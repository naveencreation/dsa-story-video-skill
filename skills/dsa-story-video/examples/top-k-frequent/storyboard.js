/* One frame(label, narration, draw) per story step, for approval before voice and animation. */
function codePanel(p, lines, hot) {
  const x = 80, y = 130, lh = 70;
  box(p, x, y, 1180, lines.length * lh + 60, C.dim, 0.05);
  if (hot != null) el(p, 'rect', { x: x + 20, y: y + 40 + hot * lh, width: 1140, height: lh - 6, rx: 10, fill: C.orange, 'fill-opacity': 0.22 });
  lines.forEach((l, i) => text(p, x + 50, y + 40 + lh * 0.68 + i * lh, l, { size: 34, anchor: 'start', mono: true }));
}
/** The staircase written as a list: one row per count. */
function listView(p, fill) {
  text(p, 1560, 150, 'steps', { size: 44, color: C.purple, mono: true });
  for (let c = 0; c <= 6; c++) {
    const y = 180 + c * 92, v = fill[c];
    box(p, 1340, y, 440, 80, C.purple, v ? 0.2 : 0.04, v ? 5 : 3);
    text(p, 1400, y + 54, String(c), { size: 40, color: C.dim, mono: true });
    text(p, 1600, y + 54, v ? `[${v}]` : '[]', { size: 40, color: v ? SONG[v] : C.dim, mono: true });
  }
}
const title = (p, s, c = C.ink, size = 70) => text(p, 960, 130, s, { size, color: c });
const row = (p, y, list = NUMS) => list.map((v, i) => slip(p, 960 - (list.length * 160 - 30) / 2 + i * 160, y, v));
function playlist(p, list) {
  box(p, 190, 190, 620, 210, C.green, 0.08);
  text(p, 500, 250, 'playlist (k = 2)', { size: 40, color: C.green, mono: true });
  list.forEach((v, i) => song(p, 260 + i * 270, 280, v));
}
/** Staircase with the three songs placed; `placed` lists which. */
function climb(p, head, color, placed) {
  title(p, head, color);
  staircase(p);
  placed.forEach(v => onStep(p, ({ 1: 3, 2: 2, 3: 1 })[v], v));
}

frame('Scene', 'Imagine this. You are the DJ tonight, and song requests keep landing on your desk. You only have time to play the most requested ones.', p => {
  title(p, 'play the most requested', C.orange);
  person(p, 220, 440); path(p, 'M120 660 H1800', C.ink, 8);
  [3, 1, 2, 1, 2, 1].forEach((v, i) => slip(p, 520 + i * 180, 520 - (i % 2) * 60, v));
});
frame('Easy', 'With six slips, that is easy. Song one was asked three times, song two twice, song three once. Play one and two.', p => {
  row(p, 230);
  [[1, 3], [2, 2], [3, 1]].forEach(([v, c], i) => song(p, 500 + i * 320, 480, v, c));
  box(p, 480, 460, 580, 140, C.green, 0.06);
  text(p, 770, 700, 'play these ✓', { size: 70, color: C.green });
});
frame('But', 'But here is the problem. What if there are a hundred thousand slips?', p => {
  const rnd = k => { const v = Math.sin(k * 12.9898) * 43758.5453; return v - Math.floor(v); };
  for (let k = 0; k < 190; k++) {
    const x = 220 + rnd(k) * 1380, y = 140 + rnd(k + 500) * 500;
    box(p, x, y, 100, 80, C.blue, 0.1, 2).setAttribute('transform', `rotate(${(rnd(k + 900) - 0.5) * 80} ${x + 50} ${y + 40})`);
  }
  text(p, 960, 840, '100,000 slips', { size: 110, color: C.blue });
});
frame('Question', 'So how can you find the favourites without sorting all the songs?', p => {
  text(p, 960, 300, 'Find the favourites', { size: 110 });
  text(p, 960, 460, 'without sorting everything?', { size: 90, color: C.orange });
  [3, 1, 2].forEach((v, i) => song(p, 545 + i * 310, 600, v));
});
frame('Name', 'This is Top K Frequent Elements, LeetCode problem three hundred and forty seven. You get a list of numbers and a number k. Return the k numbers that appear most often.', p => {
  title(p, 'LeetCode #347 · Top K Frequent Elements', C.blue, 64);
  row(p, 260);
  text(p, 960, 480, 'k = 2', { size: 60, color: C.orange, mono: true });
  path(p, 'M960 520 V630 M920 590 L960 635 L1000 590', C.orange, 8);
  text(p, 960, 760, '[1, 2]', { size: 100, color: C.green, mono: true });
});
frame('Slow way', 'The usual way counts every song, then sorts them all by count. But you only need the top few. Putting every other song in order is wasted work.', p => {
  title(p, 'the usual way: sort everything', C.red);
  const counts = [9, 8, 6, 5, 4, 3, 2, 1];
  counts.forEach((c, i) => {
    const x = 220 + i * 190, color = i < 2 ? C.green : C.red;
    box(p, x, 720 - c * 50, 140, c * 50, color, i < 2 ? 0.25 : 0.06, 4);
    text(p, x + 70, 790, String(c), { size: 48, color, mono: true });
  });
  text(p, 400, 220, 'needed', { size: 56, color: C.green });
  text(p, 1300, 400, 'ordered for nothing', { size: 56, color: C.red });
});
frame('Insight', 'Here is a better idea. A song can never be requested more times than there are slips. So the counts have a limit.', p => {
  title(p, 'counts have a limit', C.orange, 90);
  row(p, 280);
  text(p, 960, 530, '6 slips', { size: 60, color: C.blue });
  [1, 2, 3, 4, 5, 6].forEach((v, i) => { box(p, 505 + i * 160, 620, 110, 110, C.purple, 0.1); text(p, 560 + i * 160, 700, String(v), { size: 60, color: C.purple, mono: true }); });
  text(p, 960, 830, 'a count is at most 6', { size: 60 });
});
frame('Tool', 'So build a staircase, with one step for every possible count.', p => {
  title(p, 'one step for every count', C.purple, 80);
  staircase(p);
});
frame('Walk: tally', 'First, tally the slips. Song one, three. Song two, two. Song three, one.', p => {
  title(p, 'first: tally', C.green);
  row(p, 180);
  [[1, 3], [2, 2], [3, 1]].forEach(([v, c], i) => song(p, 190 + i * 240, 340, v, c));
  staircase(p);
});
frame('Walk: song 1', 'Now the count decides the step. Song one was asked three times, so it stands on step three.', p => {
  climb(p, 'the count picks the step', C.green, [1]);
  song(p, 190, 220, 2, 2); song(p, 420, 220, 3, 1);
  path(p, `M${STEP_X(3) + 120} 250 V${STEP_Y(3) - 130} M${STEP_X(3) + 90} ${STEP_Y(3) - 160} L${STEP_X(3) + 120} ${STEP_Y(3) - 125} L${STEP_X(3) + 150} ${STEP_Y(3) - 160}`, C.orange, 7);
  text(p, STEP_X(3) + 120, 225, 'x3', { size: 56, color: C.orange, mono: true });
});
frame('Walk: songs 2 and 3', 'Song two goes to step two. Song three goes to step one.', p => climb(p, 'all songs placed', C.green, [1, 2, 3]));
frame('Walk: read from the top', 'Now read the staircase from the top. Steps six, five and four are empty.', p => {
  climb(p, 'read from the top', C.orange, [1, 2, 3]);
  [4, 5, 6].forEach(s => { stair(p, s, C.orange, 0.2); text(p, STEP_X(s) + 120, STEP_Y(s) - 30, 'empty', { size: 44, color: C.orange }); });
});
frame('Walk: first winner', 'Step three holds song one. That is your first winner.', p => {
  title(p, 'first winner', C.green);
  staircase(p); stair(p, 3, C.orange, 0.2); onStep(p, 2, 2); onStep(p, 1, 3);
  playlist(p, [1]);
});
frame('Guess', 'You need two songs. Before I say it, which comes next?', p => {
  title(p, 'which comes next?', C.orange);
  staircase(p); onStep(p, 2, 2); onStep(p, 1, 3);
  playlist(p, [1]);
  el(p, 'circle', { cx: 1100, cy: 290, r: 90, fill: 'none', stroke: C.orange, 'stroke-width': 10 });
  text(p, 1100, 328, '3', { size: 110, color: C.orange, mono: true });
});
frame('Payoff', 'Step two, song two. The playlist is full, so stop. Nothing was ever sorted.', p => {
  title(p, 'full: stop', C.green);
  staircase(p); stair(p, 2, C.green, 0.2); onStep(p, 1, 3);
  playlist(p, [1, 2]);
  text(p, 1240, 300, 'nothing was sorted ✓', { size: 56, color: C.green });
});
frame('Code: tally and steps', 'In code, first count every number. The staircase is a list of lists, one for each count.', p => {
  codePanel(p, CODE.slice(0, 3), 2);
  listView(p, {});
});
frame('Code: place', 'Put each number on the step that matches its count.', p => {
  codePanel(p, CODE.slice(0, 5), 4);
  listView(p, { 1: 3, 2: 2, 3: 1 });
});
frame('Code: walk down', 'Then walk from the highest step down, collecting numbers. As soon as you have k of them, return.', p => {
  codePanel(p, CODE, 9);
  listView(p, { 1: 3, 2: 2, 3: 1 });
  text(p, 1560, 890, 'result = [1, 2]', { size: 40, color: C.green, mono: true });
});
frame('Mistake', 'One mistake to avoid. Don’t build only as many steps as there are slips, starting from zero. Say all three slips ask for song seven. It belongs on step three, and that step is missing. So add one extra step.', p => {
  title(p, 'add one extra step', C.red);
  row(p, 200, [7, 7, 7]);
  [0, 1, 2].forEach(i => { box(p, 420 + i * 280, 700 - i * 90, 240, 120 + i * 90, C.purple, 0.08); text(p, 540 + i * 280, 800, String(i), { size: 56, color: C.purple, mono: true }); });
  box(p, 1260, 430, 240, 390, C.green, 0.12).setAttribute('stroke-dasharray', '18 14');
  text(p, 1380, 800, '3', { size: 56, color: C.green, mono: true });
  song(p, 1275, 320, 7, 3, C.red);
  text(p, 1690, 560, 'missing!', { size: 56, color: C.red });
  text(p, 960, 900, 'len(nums) + 1', { size: 52, color: C.green, mono: true });
});
frame('Takeaway', 'Sorting puts everything in order. The staircase skips that, because the count is already the position. We spend a little memory to save time.', p => {
  title(p, 'the count is the position');
  [[170, 'sorting', C.red, 'O(n log n)'], [1030, 'staircase', C.green, 'O(n)']].forEach(([x, head, c, cost]) => {
    box(p, x, 220, 720, 500, c);
    text(p, x + 360, 310, head, { size: 66, color: c });
    text(p, x + 360, 670, cost, { size: 52, mono: true });
  });
  [3, 1, 4, 2].forEach((h, i) => box(p, 270 + i * 140, 580 - h * 50, 100, h * 50, C.red, 0.12));
  [1, 2, 3, 4].forEach((h, i) => box(p, 1130 + i * 140, 580 - h * 50, 130, h * 50, C.green, 0.12));
  text(p, 960, 850, 'a little memory → time saved', { size: 62, color: C.orange });
});
frame('Next', 'When a count or a score has a small limit, use it as a position. Try it next on Product of Array Except Self, and tell me in the comments how you solved this one.', p => {
  text(p, 960, 220, '“Small limit?”', { size: 104, color: C.orange });
  text(p, 960, 350, 'use it as a position', { size: 64, color: C.purple });
  box(p, 360, 440, 1200, 230, C.purple, 0.14);
  text(p, 960, 515, 'try next', { size: 38, color: C.dim });
  text(p, 960, 610, 'Product of Array Except Self · #238', { size: 56, color: C.purple });
  text(p, 960, 830, 'How did you solve it? Comment below', { size: 56, color: C.green });
});
finishStoryboard();
