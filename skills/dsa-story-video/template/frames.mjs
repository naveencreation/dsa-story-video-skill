// Still images for review.
//   node frames.mjs storyboard           one frame per frame(...) call in storyboard.js
//   node frames.mjs preview              start, middle and end of every narration line
//   node frames.mjs preview 12.5,40,96   chosen seconds
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const [mode = 'preview', chosen] = process.argv.slice(2);
const run = args => { const r = spawnSync(process.execPath, args, { stdio: 'inherit' }); if (r.status) process.exit(r.status); };
let times, count;
if (mode === 'storyboard') {
  count = (fs.readFileSync('storyboard.js', 'utf8').match(/^\s*frame\(/gm) || []).length;
  if (!count) throw new Error('no frame(...) calls found in storyboard.js');
  run(['build.mjs', '--storyboard', String(count)]);
  times = Array.from({ length: count }, (_, i) => i + 0.5);
} else {
  run(['build.mjs']);
  const { beats } = JSON.parse(fs.readFileSync('timing.js', 'utf8').match(/window\.TIMING = (.*);/)[1]);
  times = chosen ? chosen.split(',').map(Number)
    : [0, ...Object.values(beats).flatMap(b => [b.t + b.d * 0.55, b.t + b.d * 0.97])].map(t => +t.toFixed(2));
}
const root = '.hyperframes/artifacts/snapshots';
const list = () => fs.existsSync(root) ? fs.readdirSync(root) : [];
const before = new Set(list());
run(['run.mjs', 'snapshot', '--at', times.join(',')]);
const made = list().find(d => !before.has(d));
if (!made) throw new Error('snapshot produced no new folder under ' + root);
const out = path.join('frames', mode);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(path.join(root, made))) {
  const extra = count && Number(f.match(/^frame-(\d+)/)?.[1]) >= count; // closing frame added by the CLI
  if (!extra) fs.copyFileSync(path.join(root, made, f), path.join(out, f));
}
console.log(`\nframes in ${out}  (open the contact-sheet images first)`);
