"""The code shown in the video (read from props.js), tested against a brute force."""
import random
import re
from collections import Counter

src = open("props.js", encoding="utf-8").read()
block = src[src.index("const CODE = ["):]
code = "\n".join(re.findall(r"^\s*'(.*)',$", block, re.M))
ns = {"Counter": Counter}
exec(code, ns)
f = ns["topKFrequent"]

assert sorted(f([1, 1, 1, 2, 2, 3], 2)) == [1, 2]
assert f([1], 1) == [1]
assert f([7, 7, 7], 1) == [7]

# the mistake shown in the video must really fail
bad = {"Counter": Counter}
exec(code.replace("range(len(nums) + 1)", "range(len(nums))"), bad)
try:
    bad["topKFrequent"]([7, 7, 7], 1)
    raise SystemExit("mistake case did not fail")
except IndexError:
    pass

tested = 0
while tested < 20000:
    nums = [random.randint(-4, 4) for _ in range(random.randint(1, 12))]
    ranked = Counter(nums).most_common()
    k = random.randint(1, len(ranked))
    if k < len(ranked) and ranked[k - 1][1] == ranked[k][1]:
        continue  # the problem guarantees a unique answer
    assert sorted(f(nums, k)) == sorted(n for n, _ in ranked[:k]), (nums, k)
    tested += 1
print("code on screen passed", tested, "random cases and the examples")
