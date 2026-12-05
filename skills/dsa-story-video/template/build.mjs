// Writes index.html: the full video (from timing.js), or `node build.mjs --storyboard <frames>`.
import fs from 'node:fs';

const i = process.argv.indexOf('--storyboard');
const board = i > 0 ? Number(process.argv[i + 1]) : 0;
const timing = board ? { total: board, beats: {} }
  : JSON.parse(fs.readFileSync('timing.js', 'utf8').match(/window\.TIMING = (.*);/)[1]);
const audio = Object.entries(timing.beats).map(([id, b]) =>
  `  <audio id="vo-${id}" class="clip" src="assets/voice/${id}.wav" data-start="${b.t}" data-duration="${b.d}" data-track-index="1" data-volume="1"></audio>`).join('\n');
const scripts = (board ? ['lib.js', 'props.js', 'storyboard.js'] : ['timing.js', 'lib.js', 'props.js', 'film.js']).map(s => `<script src="${s}"></script>`).join('\n');
fs.writeFileSync('index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1920, height=1080" />
<script src="assets/gsap.min.js"></script>
<style>
  @font-face { font-family: 'Marker'; src: url('assets/marker.woff2') format('woff2'); font-display: block; }
  @font-face { font-family: 'Mono'; src: url('assets/mono.woff2') format('woff2'); font-display: block; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1920px; height: 1080px; overflow: hidden; background: #0a0a0b; }
  #root { position: relative; width: 1920px; height: 1080px; background: #0a0a0b; }
  svg { display: block; font-family: 'Marker', cursive; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${timing.total}" data-width="1920" data-height="1080">
  <svg id="stage" class="clip" data-start="0" data-duration="${timing.total}" data-track-index="0" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>
${audio}
</div>
${scripts}
</body>
</html>
`);
console.log(`index.html: ${board ? `storyboard, ${board} frames` : `video, ${timing.total}s`}`);
