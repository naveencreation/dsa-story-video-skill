/* One frame(label, narration, draw) per story step, for approval before voice and animation. */
frame('Scene', 'Imagine this. You have five locked boxes, and only one key.', p => {
  person(p, 190, 440);
  for (let i = 0; i < 5; i++) lockedBox(p, i, 440);
});
frame('But', 'But here is the problem. Which box does it open?', p => {
  text(p, 960, 500, 'Which one?', { size: 120, color: C.orange });
});
finishStoryboard();
