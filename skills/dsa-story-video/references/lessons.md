# Learning from each video

The channel owner's goal (2026-12-01): keep making these videos, improve the skill after each one, and keep it complete enough that any agent can produce a video of the same standard. The owner has asked for skill improvements to be made as they are found; report them every time.

## Before a new video

Read the log below, newest first. Study the newest example in `examples/`.

## After feedback or approval

1. List what the user said, in their words, and what went wrong during the work (errors, rework, unclear or missing instructions, warnings left open).
2. Fix the cause where the next agent will meet it: a reference, the template, a script or `SKILL.md`. A log entry alone changes nothing.
3. Label the strength of each rule: **owner** (the user asked for it), **seen** (observed in a video), **research** (with a source) or **untried** (an idea). Do not turn one remark about one video into a general rule without saying so.
4. Do not change defaults the owner chose (language, voice, length, story format, approval stages) without asking.
5. Test any template or script change on a fresh project in a temporary folder (`new-video.mjs`, with and without `--example`; storyboard, voice, preview).
6. When the approved video shows a better pattern than the current examples, add it under `examples/<problem>/` with `script.md`, `narration.json`, `props.js`, `storyboard.js`, `film.js` and `verify.py`, and test it as in step 5.
7. Add a short entry below, then tell the user what changed and what was not tested.

If nothing was learned, say so and change nothing.

## Log

### Product of Array Except Self (LeetCode 238), made by Antigravity CLI, video approved 2026-12-05

First run of the skill in another agent, with a reviewer checking each stage.

| Seen or said | Change | Basis |
|---|---|---|
| It installed, followed the stages, waited for approval and rendered the video; owner: "it is good" | None | owner |
| First analogy was the array problem relabelled | Show the four test answers (`research.md`) | seen |
| Statement came from a web search summary | Say the source (`research.md`) | seen |
| Unclear referents and an unexplained word in the script | Script checklist | seen |
| Storyboard and script gave away the guess; wrong and right pictures looked the same | Checks in `script.md` and `animation.md` | seen |
| It guessed an unsuitable next problem | Series order in `SKILL.md` | seen |
| Final video: mistake caption says "writes 2" a few seconds before the note shows 2; tally box sits far from the walking figure, unlike the storyboard | Covered by the wrong-and-right rule; compare film with storyboard | seen |

Not tested: whether the agent does as well without a reviewer. No example added.

### Top K Frequent Elements (LeetCode 347), video approved 2026-12-03

| Seen or said | Change | Basis |
|---|---|---|
| Owner approved every stage with "proceed" and raised no faults | `examples/top-k-frequent/` added | owner |
| Code showed `>=` as one symbol in the storyboard | Ligatures off in `template/lib.js`; note in `animation.md` | seen |
| Planned card moves would have crossed other cards | Resting-position rule (`animation.md`) | seen |
| 9 `line_unread` warnings left, mostly captions that follow the voice | None | seen |

Not known: viewer retention; whether the quick tally and the busy code screen read well on a phone.

### Group Anagrams (LeetCode 49), 2026-12-03 (v2 after self-review; awaiting owner review)

| Seen or said | Change | Basis |
|---|---|---|
| Owner: "read this video and analyse", then "update the skills and redo" | Four main faults: label never built on screen; label not connected to the code's 26 counts; empty or overlapping opening; abstract mistake. All fixed in v2 | seen |
| These were visible in the script and storyboard, and passed approval | Script checklist (`script.md`) and "Teach with the picture" (`animation.md`) | seen |
| Layout check passed while the video had these faults | The check does not judge teaching; review the finished video against that section before showing it | seen |
| A shell heredoc failed twice with quotes inside; `sed` broke `narration.json` | Write edit scripts to a file with the file tool; edit JSON with a JSON library | seen |

Not tested: whether viewers follow v2 better; how the voice says "a" and "b's".

### Valid Anagram (LeetCode 242), 2026-12-02 (v2 after self-review; awaiting owner review)

| Seen or said | Change | Basis |
|---|---|---|
| Owner asked me to "read the video and evaluate"; I measured it | Self-review found: connector lines ended at the wrong row; the spelled-out letters ran 4 steps in 1.6 s; pace still 204 wpm; 4 s with no change. Fixed all four, new voice file | seen |
| `speed` 0.95 barely changed the pace | Pacing rule: pauses and one step per line do the slowing, and measure wpm (`production.md`) | seen |
| Pointer lines used a fixed row | Pointer rule (`animation.md`) | seen |
| Long pauses with no motion | Motion rule and how to measure it (`animation.md`) | seen |

Not tested: whether v2 pacing suits viewers; the voice saying "A" as a letter. `examples/valid-anagram/` not added until the owner approves.

### Contains Duplicate (LeetCode 217), approved 2026-12-01

| Seen or said | Change | Basis |
|---|---|---|
| "Slow the content": dry run and code were rushed | Pacing table in `production.md`; per-line `speed` in `voice.mjs`. Owner approved the 2:20 version | owner |
| Research packages were not installed | Temporary-environment setup in `research.md`; clear message from `research.py` | seen |
| LeetCode refused the page fetch | Ask for a pasted statement (`research.md`) | seen |
| No starter for the code test | `template/verify.py` | seen |
| Captions such as "First, 52." were gone in under a second | Longer caption chunks (`production.md`) | seen |
| End-of-line labels vanished; fixing it changed approved audio | Timing rule in `animation.md`; settle pauses before voice approval | seen |
| Drawings copied between storyboard and film | `props.js`; `examples/contains-duplicate` shows the pattern | seen |
| Check ran before the last fixes | Order of steps in `production.md` | seen |
| Re-rendering would overwrite an approved video | Copy it first (`production.md`) | seen |

Open: whether the pacing suits viewers is unknown until videos are published (look at viewers remaining at 30 seconds and where they drop). Short dry-run lines may sound choppy; the owner did not raise it.

### Two Sum (LeetCode 1), 2026-12-01

| Seen or said | Change | Basis |
|---|---|---|
| A "Level 1, 2, 3" draft was rejected as bad storytelling | Story order in `script.md` | owner |
