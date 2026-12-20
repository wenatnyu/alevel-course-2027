"""Lesson 26. Try each example in the order of the tests at the end."""


class Stack:
    def __init__(self, size):
        self.data = [None] * size
        self.top = -1

    def push(self, value):
        if self.top == len(self.data) - 1:
            return False
        self.top += 1
        self.data[self.top] = value
        return True

    def pop(self):
        if self.top == -1:
            return None
        item = self.data[self.top]
        self.data[self.top] = None
        self.top -= 1
        return item


class Queue:
    def __init__(self, size):
        self.data = [None] * size
        self.front = 0
        self.rear = 0  # next place to write
        self.count = 0

    def enqueue(self, value):
        if self.count == len(self.data):
            return False
        self.data[self.rear] = value
        self.rear = (self.rear + 1) % len(self.data)
        self.count += 1
        return True

    def dequeue(self):
        if self.count == 0:
            return None
        item = self.data[self.front]
        self.data[self.front] = None
        self.front = (self.front + 1) % len(self.data)
        self.count -= 1
        return item


class StackQueue:
    """FIFO using two LIFO stacks. Keep the oldest item at the top."""

    def __init__(self, size):
        self.items = Stack(size)
        self.spare = Stack(size)

    def enqueue(self, value):
        if self.items.top == len(self.items.data) - 1:
            return False
        while self.items.top != -1:
            self.spare.push(self.items.pop())
        self.items.push(value)
        while self.spare.top != -1:
            self.items.push(self.spare.pop())
        return True

    def dequeue(self):
        return self.items.pop()


class SortedList:
    """A linked list in two arrays. -1 ends both the list and free chain."""

    def __init__(self, size):
        self.data = [None] * size
        self.link = [i + 1 if i + 1 < size else -1 for i in range(size)]
        self.head = -1
        self.free = 0 if size else -1

    def locate(self, key):
        previous = -1
        current = self.head
        while current != -1 and self.data[current] < key:
            previous = current
            current = self.link[current]
        return previous, current

    def find(self, key):
        previous, current = self.locate(key)
        if current != -1 and self.data[current] == key:
            return current
        return -1

    def insert(self, key):
        if self.free == -1:
            return False
        previous, current = self.locate(key)
        slot = self.free
        self.free = self.link[slot]
        self.data[slot] = key
        self.link[slot] = current
        if previous == -1:
            self.head = slot
        else:
            self.link[previous] = slot
        return True

    def delete(self, key):
        previous, current = self.locate(key)
        if current == -1 or self.data[current] != key:
            return False
        if previous == -1:
            self.head = self.link[current]
        else:
            self.link[previous] = self.link[current]
        self.data[current] = None
        self.link[current] = self.free
        self.free = current
        return True


class SearchTree:
    """Each node stores [key, left index, right index]. Reject duplicates."""

    def __init__(self):
        self.nodes = []
        self.root = -1

    def find(self, key):
        i = self.root
        while i != -1:
            value, left, right = self.nodes[i]
            if value == key:
                return i
            if key < value:
                i = left
            else:
                i = right
        return -1

    def insert(self, key):
        i = self.root
        parent = -1
        while i != -1:
            if key == self.nodes[i][0]:
                return False
            parent = i
            branch = 1 if key < self.nodes[i][0] else 2
            i = self.nodes[parent][branch]
        new = len(self.nodes)
        self.nodes.append([key, -1, -1])
        if parent == -1:
            self.root = new
        else:
            self.nodes[parent][branch] = new
        return True


def put(pairs, key, value):
    # Implement a dictionary with a list of key–value pairs.
    for pair in pairs:
        if pair[0] == key:
            pair[1] = value
            return
    pairs.append([key, value])


def get(pairs, key):
    for k, value in pairs:
        if k == key:
            return value
    return None


if __name__ == "__main__":
    stack = Stack(2)
    stack.push("A")
    stack.push("B")
    print("Stack", stack.pop(), stack.pop())
    for queue in [Queue(2), StackQueue(2)]:
        queue.enqueue("A")
        queue.enqueue("B")
        print("Queue", queue.dequeue(), queue.dequeue())

    chain = SortedList(3)
    for value in [3, 6, 9]:
        chain.insert(value)
    chain.delete(6)
    print("Free slot", chain.free)
    chain.insert(6)
    print("Restored 6 at", chain.find(6), "links", chain.link)

    tree = SearchTree()
    for key in [8, 4, 10, 6]:
        tree.insert(key)
    print("Tree index of 6", tree.find(6))

    scores = []
    put(scores, "A7", 81)
    put(scores, "A7", 90)
    print("Updated score", get(scores, "A7"))
