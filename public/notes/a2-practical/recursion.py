"""Lesson 27. Compare the order of calls and the order of returns."""


def total(n):
    print("call", n)
    if n == 0:
        result = 0
    else:
        result = n + total(n - 1)
    print("return from", n, "with", result)
    return result


def recursive_search(data, key, low, high):
    # Ascending order, inclusive bounds. Pass indices to avoid copying data.
    if low > high:
        return -1
    mid = (low + high) // 2
    if key == data[mid]:
        return mid
    if key < data[mid]:
        return recursive_search(data, key, low, mid - 1)
    return recursive_search(data, key, mid + 1, high)


if __name__ == "__main__":
    print("Sum", total(3))  # precondition: n is a non-negative integer
    numbers = [3, 6, 9, 12, 15, 18, 21]
    for target in [15, 16]:
        print(target, recursive_search(numbers, target, 0, len(numbers) - 1))
