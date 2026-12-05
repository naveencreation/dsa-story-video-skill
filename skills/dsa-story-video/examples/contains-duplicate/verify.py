# Random tests for the code shown on screen.
import random
from itertools import combinations


def containsDuplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False


def brute(nums):
    return any(a == b for a, b in combinations(nums, 2))


# story data
assert containsDuplicate([52, 17, 80, 34, 17]) is True
assert containsDuplicate([52, 17, 80, 34]) is False
assert [x for x in [52, 17, 80, 34, 17] if [52, 17, 80, 34, 17].count(x) > 1] == [17, 17]
# numbers spoken in the script
assert 100_000 * 99_999 // 2 == sum(range(100_000)) == 4_999_950_000

for _ in range(20000):
    nums = [random.randint(-20, 20) for _ in range(random.randint(1, 15))]
    assert containsDuplicate(nums) == brute(nums), nums

print("ok: story data, spoken numbers, 20000 random cases")
