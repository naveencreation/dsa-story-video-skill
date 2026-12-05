/* Drawings used by BOTH storyboard.js and film.js (loaded after lib.js, before either).
   Define each prop once here, so the video matches the approved storyboard. Replace this starter prop.
   Draw only; put timing in film.js, or return methods that take a time (see references/animation.md). */
function lockedBox(p, i, y) { return box(p, 360 + i * 260, y, 200, 170, C.blue); }
