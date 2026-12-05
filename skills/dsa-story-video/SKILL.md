---
name: dsa-story-video
description: Make a narrated, animated story-style explainer video (1080p MP4) for a LeetCode, DSA, algorithm or data-structure problem, from research through script, storyboard, AI voice, animation and render. Use this whenever the user asks for a video about a coding problem or pastes a LeetCode link wanting a video, wants a script or storyboard for such a video, says "next video" for their DSA/LeetCode channel, or wants to change or re-render one of these videos, even if they do not mention this skill.
---

# DSA story video

Turns one coding problem into a short video that tells a story: an everyday situation, a snag, an insight, then the code. Output is a 2 to 3 minute 1920x1080 MP4 with voice, hand-drawn 2D block animation and captions, all produced locally with no paid API.

## Needs

- Node 22 or newer. Python 3.10+ for `verify.py` and research (packages go in a temporary environment, see `references/research.md`).
- Internet on first run: `npm install`, the HyperFrames CLI (via npx) and its browser, and the Kokoro voice model.
- About 8 GB RAM is enough with `--workers 1` (already set).

## Defaults

English, AI voice `af_heart`, 2 to 3 minutes, Python code, slower speech and longer pauses at learning moments (`references/production.md`, Pacing). These were chosen by the channel owner; follow any different instruction. Other voices: set `TTS_VOICE` (for example `am_michael`). Kokoro here covers English; another language needs a different voice engine or a recording.

## Series order

The channel follows a topic path: Contains Duplicate, Valid Anagram, Two Sum, Group Anagrams, Top K Frequent Elements, Product of Array Except Self, then Valid Sudoku (36). Take the "next" problem in the ending from this list. If the list has run out, ask.

## Stages and approval

Each stage ends by showing the user something and waiting. Changing a script costs seconds; changing a finished animation costs a render and a lot of work. If the user explicitly asks for the final video without stopping, run all stages and list the choices you made.

| Stage | Read first | Show the user |
|---|---|---|
| 1 Research | `references/research.md` | The problem in two lines, what other videos do, your proposed analogy |
| 2 Script | `references/script.md` | The full script in chat and in `script.md` |
| 3 Storyboard | `references/animation.md` | Contact sheets of still frames |
| 4 Voice | `references/production.md` | `renders/voice-review.mp3` with a line/time table |
| 5 Animation and render | `references/animation.md`, `references/production.md` | `renders/final.mp4` and what was and was not checked |
| 6 Publishing text | below | Title, description, thumbnail idea |
| 7 Learn | `references/lessons.md` | What changed in this skill and why |

Before stage 1, read the log in `references/lessons.md`. Run stage 7 after any feedback that applies beyond this video, and always after the user approves a video, even if publishing text is still pending. The skill is only as good as what has been written back into it.

Keep a short `STATUS.md` in the project (stage, what is approved, open feedback) so another session or agent can continue.

## Start a project

```bash
node <skill>/scripts/new-video.mjs video-<problem>
cd video-<problem> && npm install
```

To save disk when another video project already has dependencies, add `--link-modules <its node_modules>` and skip the install. `--example <name>` copies an approved video to study or adapt:

| Example | Use it for |
|---|---|
| `top-k-frequent` | Cards that move onto a structure which then becomes the code's list; a tally that counts up |
| `contains-duplicate` | The current reference: shared `props.js`, per-line speed and pauses, storyboard |
| `two-sum` | Story, character and notebook ideas; older layout (drawings inside `film.js`, one speed, no storyboard) |

| File in the project | You write it? | Purpose |
|---|---|---|
| `script.md` | yes | The approved script with on-screen notes |
| `narration.json` | yes | Spoken lines, captions, pauses, scenes |
| `props.js` | yes | Drawings shared by the storyboard and the film |
| `storyboard.js` | yes | One still frame per story step |
| `film.js` | yes | The animation |
| `verify.py` | yes | Random tests for the code shown on screen (starter fails until filled in) |
| `lib.js`, `*.mjs` | rarely | Shared helpers and build steps |
| `timing.js`, `index.html` | no | Generated |

## Commands

```bash
python verify.py          # the on-screen code is correct
npm run storyboard        # frames/storyboard/
npm run voice             # renders/voice-review.mp3 and timing.js
npm run preview           # frames/preview/  (node frames.mjs preview 12,40 for chosen seconds)
npm run check             # layout and audio check; can exceed 10 minutes, run in the background
npm run render            # renders/final.mp4; usually 5 to 10 minutes, run in the background
```

## Publishing text (after the video is approved)

Offer three titles that name the problem and the number (for example "Two Sum (LeetCode 1): the notebook trick"), a short description with timestamps taken from `timing.js`, and a thumbnail idea built from one striking frame with at most five words. The user publishes; do not upload anything yourself.

## Reporting

Say plainly what you verified (code tests, frames you looked at, check results) and what you did not (you cannot hear the audio or watch playback in real time unless you really did). Never describe other videos' visuals if you only read transcripts.
