import random
def twoSum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
assert twoSum([800, 1100, 300, 200, 700], 900) == [3, 4]
done = 0
while done < 3000:
    a = [random.randint(-50, 50) for _ in range(random.randint(2, 12))]
    t = random.randint(-80, 80)
    pairs = [[i, j] for j in range(len(a)) for i in range(j) if a[i] + a[j] == t]
    if len(pairs) != 1: continue
    assert twoSum(a, t) == pairs[0], (a, t); done += 1
print('passed', done)
