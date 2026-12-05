# Random tests for the code shown on screen. Fill in the three TODOs, then run: python verify.py
import random


def solution(nums):
    raise NotImplementedError("TODO 1: paste the exact function shown on screen")


def brute(nums):
    raise NotImplementedError("TODO 2: an obviously correct, slow answer to compare with")


# TODO 3: assert the story's example, the mistake's failing input and every number spoken in the script.

for _ in range(5000):
    nums = [random.randint(-20, 20) for _ in range(random.randint(1, 12))]  # follow the problem's constraints
    assert solution(nums) == brute(nums), nums

print("ok: story data and 5000 random cases")
