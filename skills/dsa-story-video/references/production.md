# Voice, checks and render

## narration.json

```json
[ { "scene": "story", "beats": [
  { "id": "s01",
    "say": "Imagine this. You have a gift card worth nine hundred rupees.",
    "caps": ["Imagine this.", "You have a gift card worth ₹900."],
    "gap": 0.3 }
] } ]
```

- `say` is what the voice reads: write numbers and symbols as words and spell awkward names as they sound ("Leet code", "O of n squared").
- `caps` is what the viewer reads: digits and symbols, one short chunk (up to about 70 characters) per phrase. Chunk timing is shared by length, so keep chunks in spoken order.
  Write whole sentences or phrases of about 6 to 12 words from the start. Merge short ones: `"17. No tick. 80, then 34."` is one chunk, not three, because a chunk like `"First, 52."` is gone in under a second.
- `gap` is silence after the line: 0.3 default, 0.8 at the end of an idea, 3.0 on a line that is followed by a countdown.
- `speed` (optional) is the voice speed for that line; the default is 1.12. See Pacing.
- `scene` names become `S.<name>` in `film.js`. Ids must be unique.

## Pacing

The channel owner found a first video rushed where the viewer was learning: speech averaged 204 words a minute, three dry-run steps passed in about 2 seconds and 7 code lines appeared in about 9 seconds. Set the pace when writing `narration.json`, before the first voice build. Slow only the learning moments:

| Part | `speed` | Pauses |
|---|---|---|
| Hook, question, naming the problem, slow way, ending | 1.12 (default; about 1.05 for a dense question) | normal |
| Insight, tool, dry run, guess, payoff | 0.95 | 1.5 after the key question and after the payoff |
| Code | 0.95 | one line of narration per code step, 0.9 after each, about 2 after the finished code |
| Mistake, takeaway | 1.0 | about 1.2 between the wrong way and the right way |

- Give each dry-run step its own narration line with about 0.8 after it. A viewer needs to see the item, the check and the result.
- When you split or rename lines, update every `W(...)` and `T(...)` in `film.js` that refers to them.
- Measure after the voice build (words per line from `timing.js`; speech wpm = words / spoken seconds). Valid Anagram used 0.95 and still measured 204 wpm against 196 for Contains Duplicate: the `speed` setting barely moves the pace. Pauses and one-step-per-line carry the slowing. Spelled-out letters need their own beats: give each letter of a spelled word its own narration line (about 0.55 gap, speed 0.9) so the picture changes once a second, not four times in 1.6 seconds.
- A `speed` below 1 adds length. Keep the total within 2 to 3 minutes.
- These values are a working choice, not a research result. Research on lessons supports pauses between segments for new, complex material more clearly than it supports a particular speaking rate. Change them if the user says a moment feels slow or fast.

## Voice

`npm run voice` makes one clip per line, reusing unchanged ones, and lists captions that are too short to read; fix those by merging chunks or adding `gap`.

**Settle pauses before asking for voice approval.** Changing a `gap` later changes the audio the user approved. For every line, check the storyboard frame: if something new must be read at the end of the line (an answer, a result, a payoff label), give that line a `gap` of at least 0.8. If a later fix still needs a timing change, tell the user which line changed. Give the user the MP3 with a table of line number, time and first words, and ask them to name lines that sound wrong. You have not heard it.

## Code check

Write `verify.py`: the exact function shown on screen, the story's example as an assertion, and a few thousand random inputs that respect the problem's constraints, compared with an obviously correct brute force. See `examples/two-sum/verify.py`.

## Check and render

1. `npm run preview`, then look at the frames.
2. `npm run check`. Errors must be fixed. Read warnings, especially `line_unread` (text gone too fast); fix them or tell the user which remain.
3. The check is slow, so fix everything the preview shows before starting it. If you change `film.js` or `narration.json` after it, run it again, or state in your report that those changes were checked by frames only.
4. If `renders/final.mp4` already exists and the user has seen it, copy it to a new name first. Then `npm run render` in the background.
5. Confirm the MP4 exists with a video and an audio stream and the expected length, for example with the bundled FFmpeg:
   `node -p "require('ffmpeg-static')"` gives the path; run it with `-i renders/final.mp4 -af volumedetect -vn -f null -` (peak should be below 0 dB).

## Problems seen before

| Symptom | Cause and fix |
|---|---|
| FFmpeg not found | Use `node run.mjs ...`, which puts the bundled FFmpeg on PATH |
| Render runs out of memory | Keep `--workers 1`; close other heavy apps |
| Check or snapshot takes very long | Normal with many lines; run it in the background |
| `phrase "..." is not in line` | `W` needs an exact substring of `say` |
| Blank page in snapshots | A script error in `film.js`, or `finish()` missing |
