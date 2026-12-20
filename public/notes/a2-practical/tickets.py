"""Lesson 28. Solve the same pricing problem with functions and objects."""


def fare(price, student):
    if price < 0:
        raise ValueError("Price must be non-negative")
    if student:
        return price / 2
    return price


def report(passengers):
    total = 0
    for price, student in passengers:
        total += fare(price, student)
    print("Total", total)


class Ticket:
    def __init__(self, price):
        self.setPrice(price)

    def setPrice(self, price):
        if price < 0:
            raise ValueError("Price must be non-negative")
        self.__price = price

    def getPrice(self):
        return self.__price

    def cost(self):
        return self.getPrice()


class StudentTicket(Ticket):
    def cost(self):
        return self.getPrice() / 2


class Booking:
    def __init__(self, tickets):
        self.__tickets = tickets

    def total(self):
        due = 0
        for ticket in self.__tickets:
            due += ticket.cost()
        return due


if __name__ == "__main__":
    report([(18, False), (18, True)])
    adult = Ticket(18)
    student = StudentTicket(18)
    order = Booking([adult, student])
    print("Total", order.total())
    student.setPrice(20)
    print("After price change", order.total())
