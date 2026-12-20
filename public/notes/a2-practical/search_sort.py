"""Lesson 25. All indices start at 0. A failed search returns -1."""


def linear_search(data, target):
    for i in range(len(data)):
        if data[i] == target:
            return i
    return -1


def binary_search(data, target):
    # Precondition: data is sorted in ascending order.
    low, high = 0, len(data) - 1
    while low <= high:
        mid = (low + high) // 2
        if data[mid] == target:
            return mid
        if data[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1


def bubble_sort(data):
    # Each pass moves the largest remaining item to end.
    for end in range(len(data) - 1, 0, -1):
        changed = False
        for i in range(end):
            if data[i] > data[i + 1]:
                data[i], data[i + 1] = data[i + 1], data[i]
                changed = True
        if not changed:
            break


def insertion_sort(data):
    # The prefix before i is already sorted.
    for i in range(1, len(data)):
        item = data[i]
        j = i
        while j > 0 and data[j - 1] > item:
            data[j] = data[j - 1]
            j -= 1
        data[j] = item


if __name__ == "__main__":
    numbers = [3, 6, 9, 12, 15, 18, 21]
    for target in [15, 16]:
        print(target, linear_search(numbers, target), binary_search(numbers, target))
    for sort in [bubble_sort, insertion_sort]:
        values = [7, 3, 5, 2]
        sort(values)
        print(sort.__name__, values)
