# dsa-story-video

An agent skill that makes narrated, animated, story-style explainer videos (1080p MP4) for LeetCode and DSA problems, in approved stages: research, script, storyboard, voice, animation, publishing text.

## Install

Clone this repository, then copy the skill folder to one of these places.

For every project (Claude Code):

```bash
mkdir -p ~/.claude/skills
cp -r skills/dsa-story-video ~/.claude/skills/
```

For one project only:

```bash
mkdir -p <project>/.claude/skills
cp -r skills/dsa-story-video <project>/.claude/skills/
```

Then ask: "make a video for LeetCode 238".

Other agents: point them to `skills/dsa-story-video/SKILL.md`. This has not been tested.

To update, pull and copy again. If the agent improved the installed copy (new lessons), copy those changes back here first, or they will be overwritten.

## Needs

Node 22+, Python 3.10+, internet on first run, about 8 GB RAM. Details are in `SKILL.md`.

## Third-party files

`skills/dsa-story-video/template/assets/` holds GSAP and two fonts, each under its own licence. Check those licences before making this repository public.
