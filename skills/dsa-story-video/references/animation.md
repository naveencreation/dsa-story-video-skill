# Storyboard and animation

## Look

Near-black background, thick marker lettering, hand-drawn blocks, stick figures, flat colour. The viewer approved this style; keep it unless asked.

| Colour (`C.`) | Use consistently for |
|---|---|
| blue | the data |
| orange | the current focus, the target, questions |
| green | found, correct, the good way |
| red | the slow way, mistakes |
| purple | the memory or helper structure |
| dim | labels |

## Layout (1920x1080)

- y 960 to 1080 belongs to captions. Keep content between y 60 and 940, x 100 to 1820.
- Headline 60 to 140 px, labels at least 30 px.
- Props that represent the data stay in the same place across scenes so the viewer keeps their bearings.
- The code font joins `>=` into one symbol, which a beginner may not know; the template's `text` turns ligatures off. Keep that.
- Marker font lacks some glyphs such as `[ ]`; use `{ mono: true }` for code and arrays. Check any unusual symbol in a frame.
- The marker font draws `1` as a bare stroke, so `a1` reads as `AI`. Use `{ mono: true }` for any label where a count of 1 or 11 matters (seen in the Group Anagrams storyboard).

## Storyboard

In `storyboard.js`, call `frame(label, narration, p => { ...draw into p... })` once per story step, with each call starting its own line, and end with `finishStoryboard()`. Frames are static: use only `box`, `text`, `path`, `person` and your own prop functions. Ask whether each frame reads without the narration.

## Shared props

Write every recurring drawing (tickets, shelves, a notebook, the code lines) once in `props.js`; both `storyboard.js` and `film.js` load it. Never copy a drawing function into `film.js`. For things that change on screen, have the prop return methods that take a time, such as `paint(color, at)` or `tick(value, at)`; the storyboard simply does not call them.

## Animation

`film.js` runs after `lib.js` and `props.js`. Start with `const S = scenes();`, draw into `S.<scene>.g`, end with `finish()`.

| Helper | Does |
|---|---|
| `T(id, f)` / `W(id, 'phrase', shift)` | time inside a narration line |
| `fade, pop, out, part` | appear, disappear, visible for a time range |
| `set, pulse, dim, move, walkTo` | change a thing already on screen |
| `box, text, path, draw, person` | drawing |
| `countdown, codeBlock` | guess pause, code with highlight |

Rules that matter, most learned from broken frames:

- **Time everything from the narration** (`W`, `T`), never fixed seconds, so a re-voiced line keeps the picture in step. Something appears when it is said, not before the guess pause that asks about it.
- **Rendering seeks to arbitrary frames.** Put all motion on `tl`; no `setTimeout`, callbacks, CSS animations, `Math.random` or clocks.
- **Frame 0 shows the scene**, never a blank screen.
- **To change something and change it back**, use `dim` or `move`. `fade` and `out` add a new wrapper each time, so a second one cannot undo the first.
- **Replace changing text** by `out` of the old and `pop` of the new at the same spot.
- **Keep moving things clear**: walking figures need an empty lane, not a path through blocks.
- **Space equations generously**; the marker font is wide.
- Something should change every few seconds; a still screen longer than about 4 seconds feels stuck. Text needs about 0.5 s plus 0.3 s per word on screen.
- **A label that arrives with the last words of a line vanishes too fast** when the next line replaces that picture. For each `part` with an end time, count from the label's start to that end. If it is short, bring the label in earlier (but never before a guess is answered) or lengthen that line's `gap`.

## Teach with the picture

- **Nothing reveals the guess early.** Check the problem frame (show the output as `?`) and every side example.
- **Wrong and right must look different** in the value the mistake changes, and the wrong value must appear when it is said.
- **Show how the key object is built, not only the result.** If the idea is a label, key, notebook entry or stack, animate one example being made from the input, step by step, in time with the words. Group Anagrams first showed `a1 e1 t1` appearing by itself and had to be redone.
- **Connect the story object to the code object.** If the code stores something in another form (26 counts for the label `a1 e1 t1`), show that form next to the code, filled with the same example.
- **Show the mistake with real inputs** (the actual letters), and say when the mistake would happen if the on-screen code does not do it.
- **No empty screen at a scene or part change.** Put the first object on screen as the new part starts; pulse it when it is named. Do the same at frame 0.
- **Moving things must not pass through each other** in a way that makes text unreadable. Capture a frame in the middle of a movement.
- **Choose where things wait so each can move straight to its target.** Top K Frequent lines its three song cards up in the reverse order of their counts, so each drops onto its step without crossing another.
- **A heap of many items** needs random-looking positions and rotation from a deterministic hash; simple modular steps draw stripes.
- **Text is at least 28 px** or phones cannot read it; read the `text_below_floor` warning. A 26-box grid needs boxes of about 62 x 74 px.

## Pointers and long pauses

- A line from a tile to a box must end at that box's own position (`cell.bx, cell.by`), not at a fixed row. Valid Anagram first drew every line to the top row, so lines for letters in the second row pointed at the wrong box while the numbers were right. Look at one full-size frame per row of the target.
- When a pause longer than 2.5 seconds has no picture change, add small motion (a pulse, a new word, a label swap). Measure with `ffmpeg` scene detection (`select='gt(scene,0.0006)'`) against `timing.js`.
- Reading the render yourself: silence detection, change gaps and words per minute are cheap. Extracting many frames is not; use a contact sheet and a few full-size frames.

## Looking at frames

Open the contact sheets and look at every one. Check overlap, clipping, empty areas, wrong highlights, a picture that disagrees with the caption, and values that disagree with the story. Fix, then capture only the affected seconds again. Preview captures only two moments per line, so briefly shown text can pass unnoticed; capture just before each picture change as well, and read the `line_unread` warnings from the check. Study `examples/contains-duplicate/` for shared props and slower timing, and `examples/two-sum/film.js` for prop functions, a persistent character, a notebook that fills up and the mistake scene.
