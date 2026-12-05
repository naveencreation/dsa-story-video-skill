# LeetCode 1: Two Sum (script, draft 2: story version)

Status: approved; final video rendered. Target: about 2.5 minutes. English, AI voice.

Story flow: scene, it feels easy, but it breaks, question, name, idea, watch it work, code, mistake, takeaway.

Story data: gift card 900; shelves 0 to 4 priced 800, 1100, 300, 200, 700. Answer: shelves 3 and 4.

| # | Part | Narration | On screen |
|---|---|---|---|
| 1 | Scene | Imagine this. You have a gift card worth nine hundred rupees. The rule is simple: buy exactly two items, and spend every rupee. | A shopper, a card, five shelves with price tags |
| 2 | Easy | With five items, that is easy. You look around, and in a few seconds you find them. | Eyes scanning the shelves |
| 3 | But | But here is the problem. What if the shop has ten thousand items? Trying every pair means almost fifty million checks. | Shelves multiply; counter races to 49,995,000 |
| 4 | Question | So how can you find the pair by walking past each item only once? | The question alone on screen |
| 5 | Name | This is Two Sum, LeetCode problem number one. The prices are the array, the card is the target, and you return the two shelf numbers. | Shelves morph into array, card into target |
| 6 | Waste | The slow shopper picks up an item and walks the whole shop looking for a partner. Then does it again for the next item, and the next. | A figure walking loops, path lines piling up |
| 7 | Insight | A smart shopper asks a different question. Holding the seven hundred item, you don't need to search for any partner. You need one exact price. Nine hundred minus seven hundred. Two hundred. | 700 block with a gap that reads 200 |
| 8 | Insight | So the only question is: have I already seen a two hundred? | Question beside the gap |
| 9 | Tool | To answer that, carry a notebook. Write down every price you pass, and its shelf number. | Notebook opens: price, shelf |
| 10 | Walk | Shelf zero, eight hundred. You need one hundred. Not in your notebook, so write down eight hundred. | Shopper steps; line written |
| 11 | Walk | Next, eleven hundred. That is already over the card. Write it down and move on. Then three hundred. You need six hundred. Not there. Write it. | Two lines written |
| 12 | Walk | Shelf three, two hundred. You need seven hundred. Not yet. Write it. | One line written |
| 13 | Guess | Now you reach the seven hundred item. Before I say it, what happens? | 3-2-1 countdown |
| 14 | Payoff | You need two hundred. You check the notebook, and there it is, on shelf three. Shelves three and four. Done, in a single walk. | Notebook line glows; both shelves light up |
| 15 | Code | That notebook is called a hash map, and the whole story is a few lines of code. Look at the price, work out what is missing. | Notebook turns into `seen`; lines appear |
| 16 | Code | If it is in the notebook, return both shelves. If not, write the current one down. | Highlight follows the lines |
| 17 | Mistake | One mistake to avoid. Say the card is six hundred, and the first item costs three hundred. If you write it down before checking, you will match it with itself, and buy one item twice. So check first, then write. | One item shown twice with a cross; lines in correct order |
| 18 | Takeaway | The slow way checks every pair. The notebook remembers, so one walk is enough. We spend some memory to save a lot of time. | Slow loops beside one straight walk |
| 19 | Next | And whenever a problem makes you ask "have I seen this before", think of this notebook. Try it next on Contains Duplicate, and tell me in the comments how you solved it. | Next problem card |

Note: prices in the code are the same as the story. The hash map takes O(n) time on average and O(n) extra memory.

```python
def twoSum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
```
