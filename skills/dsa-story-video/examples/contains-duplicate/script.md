# LeetCode 217: Contains Duplicate (script, draft 2: slower pacing)

Status: approved; pacing revised 2026-12-01 (line speeds and pauses are in `narration.json`). Previous video: `renders/final-v1-fast.mp4`. Target: about 2.5 minutes. English, AI voice.

Story flow: scene, it feels easy, but it breaks, question, name, waste, insight, tool, walk, code, mistake, takeaway.

Story data: tickets numbered 52, 17, 80, 34, 17, in queue order. The only repeat is 17 (positions 1 and 4).

| # | Part | Narration | On screen |
|---|---|---|---|
| 1 | Scene | Imagine this. You are checking tickets at a concert gate. Every ticket has a number. But someone may have photocopied one. | A gate, a checker, a queue holding tickets; one ticket doubles like a photocopy |
| 2 | Easy | With five people in the queue, that is easy. One glance, and you spot the copy. | Five tickets: 52, 17, 80, 34, 17; the two 17s light up |
| 3 | But | But here is the problem. What if a hundred thousand people are waiting? | Queue stretches off screen; counter reaches 100,000 |
| 4 | Question | So how can you catch a copied ticket by looking at each one only once? | The question alone on screen |
| 5 | Name | This is Contains Duplicate, LeetCode problem two hundred and seventeen. The ticket numbers are the array. Return true if any number appears twice, and false if every one is different. | Queue morphs into `nums`; `true` and `false` cards |
| 6 | Waste | The slow checker compares each ticket with every ticket behind it. For this crowd, that is almost five billion comparisons. | Checker running back and forth; counter races to 4,999,950,000 |
| 7 | Insight | A smart checker asks a smaller question. When a ticket arrives, you don't care about the whole queue. You only care about one thing. Has this number already come in? | One ticket at the gate with a question mark |
| 8 | Tool | So keep a tick sheet. Every time someone enters, tick their number. | A large sheet of number boxes with a pen |
| 9 | Walk | First, fifty-two. No tick, so tick it, and let them in. Next, seventeen. No tick, so tick it. Then eighty. No tick either. And thirty-four. All new, all ticked. | Tickets pass one by one; boxes get ticked |
| 10 | Guess | The next ticket is seventeen. Before I say it, what happens? | 3-2-1 countdown |
| 11 | Payoff | Seventeen is already ticked. That is the copy. You stop the line and answer true. | Tick 17 glows red; gate closes; `true` |
| 12 | False | And if the whole queue walks in without a repeat, the answer is false. | Alternate ending: 52, 17, 80, 34 all pass; `false` |
| 13 | Code | In code, the tick sheet is called a set. For each number, ask: is it already in the set? | Sheet turns into `seen`; lines appear |
| 14 | Code | If yes, return true. If not, add it. When the loop ends, return false. | Highlight follows the lines |
| 15 | Mistake | One mistake to avoid. Don't use a list as your sheet. A list is searched one entry at a time, so with a hundred thousand different tickets, you are back to almost five billion comparisons. A set finds a number almost instantly. | `seen = []` crossed out, a finger crawling down a long list; `seen = set()` jumps straight to the box |
| 16 | Takeaway | The slow way compares every pair. The set remembers, so one pass is enough. We spend some memory to save a lot of time. | Zigzag loops beside one straight pass |
| 17 | Next | Whenever a problem asks "have I seen this before", reach for a set. Try it next on Valid Anagram, where you also count how many times, and tell me in the comments how you solved it. | Next problem card |

Notes:
- The set takes O(n) time on average and O(n) extra memory.
- The "five billion" figure is 100,000 x 99,999 / 2 = 4,999,950,000. For the list version with 100,000 distinct values, the searches add up to the same number (0 + 1 + ... + 99,999).

```python
def containsDuplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
```
