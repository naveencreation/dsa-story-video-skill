# LeetCode 347: Top K Frequent Elements (script, draft 1)

Status: approved. English, AI voice.

Story data: [1,1,1,2,2,3], k = 2 -> [1,2]. Limits: up to 100,000 numbers; answer is unique (public copy of the statement, not LeetCode itself).

| # | Part | Narration | On screen |
|---|---|---|---|
| 1 | Scene | Imagine this. You are the DJ tonight, and song requests keep landing on your desk. You only have time to play the most requested ones. | DJ desk, request slips with song numbers |
| 2 | Easy | With six slips, that is easy. Song one was asked three times, song two twice, song three once. Play one and two. | Slips 1,1,1,2,2,3; two winners glow |
| 3 | But | But here is the problem. What if there are a hundred thousand slips? | Slips pile up; counter 100,000 |
| 4 | Question | So how can you find the favourites without sorting all the songs? | Question over the pile |
| 5 | Name | This is Top K Frequent Elements, LeetCode problem three hundred and forty seven. You get a list of numbers and a number k. Return the k numbers that appear most often. | Title; nums, k = 2, answer [1, 2] |
| 6 | Slow way | The usual way counts every song, then sorts them all by count. But you only need the top few. Putting every other song in order is wasted work. | Counted songs shuffle into full order; most of it greys out |
| 7 | Insight | Here is a better idea. A song can never be requested more times than there are slips. So the counts have a limit. | Six slips; numbers 1 to 6 |
| 8 | Tool | So build a staircase, with one step for every possible count. | Empty steps 1 to 6 rise |
| 9 | Walk | First, tally the slips. Song one, three. Song two, two. Song three, one. | Slips fly into a tally one by one |
| 10 | Walk | Now the count decides the step. Song one was asked three times, so it stands on step three. | Card 1 lifts its count 3 and walks to step 3 |
| 11 | Walk | Song two goes to step two. | Card 2 to step 2 |
| 12 | Walk | Song three goes to step one. | Card 3 to step 1 |
| 13 | Walk | Now read the staircase from the top. Steps six, five and four are empty. | Spotlight moves down 6, 5, 4 |
| 14 | Walk | Step three holds song one. That is your first winner. | Song 1 into the playlist |
| 15 | Guess | You need two songs. Before I say it, which comes next? | 3-2-1 countdown |
| 16 | Payoff | Step two, song two. The playlist is full, so stop. Nothing was ever sorted. | Playlist [1, 2] glows |
| 17 | Code | In code, first count every number. | count line; tally beside it |
| 18 | Code | The staircase is a list of lists, one for each count. | steps line; staircase turns on its side into indexed lists |
| 19 | Code | Put each number on the step that matches its count. | loop highlighted; 3->[1], 2->[2], 1->[3] |
| 20 | Code | Then walk from the highest step down, collecting numbers. | second loop highlighted |
| 21 | Code | As soon as you have k of them, return. | return highlighted |
| 22 | Mistake | One mistake to avoid. Don't build only as many steps as there are slips, starting from zero. | Three steps labelled 0, 1, 2 |
| 23 | Mistake | Say all three slips ask for song seven. It belongs on step three, and that step is missing. So add one extra step. | 7,7,7; card 7 has nowhere to go; step 3 appears |
| 24 | Takeaway | Sorting puts everything in order. The staircase skips that, because the count is already the position. We spend a little memory to save time. | Sorting beside staircase |
| 25 | Next | When a count or a score has a small limit, use it as a position. Try it next on Product of Array Except Self, and tell me in the comments how you solved this one. | Next problem card, #238 |

```python
from collections import Counter  # not shown on screen

def topKFrequent(nums, k):
    count = Counter(nums)
    steps = [[] for _ in range(len(nums) + 1)]
    for num, c in count.items():
        steps[c].append(num)
    result = []
    for c in range(len(nums), 0, -1):
        result += steps[c]
        if len(result) >= k:
            return result
```

Notes:
- Time O(n), extra space O(n). The loop always returns inside, because k is at most the number of different values.
- A tie that would make the answer ambiguous cannot happen (guaranteed by the problem).
