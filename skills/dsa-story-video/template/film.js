/* Starter film: replace with the story. Helpers come from lib.js; finish() must be the last call. */
const S = scenes();
{
  const s = S.story.g;
  for (let i = 0; i < 5; i++) {
    const b = lockedBox(s, i, 420);
    pulse(b, W('s01', 'five') + i * 0.12);
  }
  pop(text(s, 960, 250, 'Which one?', { size: 100, color: C.orange }), W('s02', 'Which'));
  countdown(s, 960, 790, T('s02', 1) + 0.15);
}
{
  pop(text(S.outro.g, 960, 540, 'Your story here', { size: 90, color: C.green }), T('s03', 0.1));
}
finish();
