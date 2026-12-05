/* Drawings shared by storyboard.js and film.js. Draw only; timing belongs in film.js.
   Numbers use the mono font because the marker font draws 1 as a bare stroke. */
const NUMS = [1, 1, 1, 2, 2, 3];
const SONG = { 1: C.blue, 2: C.green, 3: C.pink };
/** A request slip, 130 x 110. */
function slip(p, x, y, v, color) {
  const n = g(p), c = color || SONG[v] || C.blue;
  const b = box(n, x, y, 130, 110, c, 0.12, 5);
  const t = text(n, x + 65, y + 80, String(v), { size: 68, color: c, mono: true });
  return { n, b, t, x, y };
}
/** A song card, 210 x 100. `count` (optional) is written as "x3". */
function song(p, x, y, v, count, color) {
  const n = g(p), c = color || SONG[v] || C.blue;
  const b = box(n, x, y, 210, 100, c, 0.2, 5);
  const name = text(n, x + 105, y + (count ? 46 : 66), `song ${v}`, { size: count ? 34 : 44, color: c, mono: true });
  const times = count ? text(n, x + 105, y + 88, `x${count}`, { size: 40, mono: true }) : null;
  return { n, b, name, times, x, y };
}
/** Staircase geometry: step s (1 to 6) has its left edge at STEP_X(s) and its top at STEP_Y(s). */
const STEP_X = s => 190 + (s - 1) * 260;
const STEP_Y = s => 800 - s * 80;
function stair(p, s, color = C.purple, fill = 0.08) {
  const n = g(p), x = STEP_X(s), y = STEP_Y(s);
  const b = box(n, x, y, 240, 870 - y, color, fill, 4);
  const t = text(n, x + 120, 848, String(s), { size: 56, color, mono: true });
  return { n, b, t, x, y };
}
const staircase = (p, upto = 6) => Array.from({ length: upto }, (_, i) => stair(p, i + 1));
/** A song standing on step s. */
const onStep = (p, s, v) => song(p, STEP_X(s) + 15, STEP_Y(s) - 110, v);
const CODE = [
  'def topKFrequent(nums, k):',
  '    count = Counter(nums)',
  '    steps = [[] for _ in range(len(nums) + 1)]',
  '    for num, c in count.items():',
  '        steps[c].append(num)',
  '    result = []',
  '    for c in range(len(nums), 0, -1):',
  '        result += steps[c]',
  '        if len(result) >= k:',
  '            return result',
];
