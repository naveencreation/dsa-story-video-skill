# Script

A first draft that listed "Level 1, Level 2, Level 3" with array numbers was rejected as bad storytelling: it never gave the viewer a reason to care. The story version below was approved. Tell a story and let the computer science arrive as the answer to a need the viewer already feels.

## Story order

| Part | Job | Pattern of line |
|---|---|---|
| Scene | Put the viewer in a situation | "Imagine this. You have..." |
| Easy | Let them succeed on the small case | "With five items, that is easy." |
| But | Raise the stakes with a real number | "But here is the problem. What if..." |
| Question | The one thing to find out | "So how can you...?" |
| Name | Only now, name the problem and map story to input and output | "This is Two Sum..." |
| Slow way | Show the waste, briefly | "The slow shopper..." |
| Insight | Change the question | "You don't need just any partner. You need one exact price." |
| Tool | Introduce it as an everyday object | "Carry a notebook." |
| Walk | Dry run in story terms, step by step | "Shelf zero... not there, write it down." |
| Guess | Pause before the decisive step | "Before I say it, what happens?" |
| Payoff | Resolve it | "Done, in a single walk." |
| Code | Name the real data structure; map each line to a story action | "That notebook is called a hash map." |
| Mistake | One real pitfall with a concrete failing input | "So check first, then write." |
| Takeaway | The trade-off in one or two sentences | "We spend some memory to save time." |
| Next | A signal to recognise, a related problem, a comment prompt | "Whenever you ask..., think of..." |

## Writing rules

- Use one analogy from the first line to the code. A second metaphor halfway breaks the story.
- Drop a solution approach if it interrupts the story; say less rather than cover everything.
- Short spoken sentences, "you" as the actor, no greeting, no request to like or subscribe before the end.
- About 300 to 380 words gives 2 to 3 minutes, including the slower learning moments.
- Write the dry run and the code walk as one short sentence per step, so each can become its own narration line with a pause (`references/production.md`, Pacing).
- Check every number by hand. Make sure the example has only the answer you claim and that the pitfall input really fails with the wrong code.
- The code on screen is at most about 10 lines and matches the story's steps in order.

## Before showing the script

Check these, because each was missed once:
- Is there a narration line for **building** the key object from one input, not only naming it?
- Does a line, or the picture, connect the story object to the code's data structure?
- Can the mistake be followed by ear, and does the script say why it applies?
- Is every "it", "one" and bare number clear by ear? Name the thing ("the note on shirts says two", not "shirts, holding two").
- Is each word the script relies on (tally, note) explained when first used?
- Does any earlier line or picture state the answer to the guess? Check examples and edge cases too: a zero case once gave the same number as the guess.

## Show it

Write `script.md` with a table (number, part, narration, on screen) and the code. In chat, give the story as readable prose so the user can read it aloud, then ask what they would not say. Approved examples: `examples/contains-duplicate/script.md` and `examples/two-sum/script.md`.
