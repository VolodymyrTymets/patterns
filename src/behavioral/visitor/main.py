from dataclasses import dataclass
from math import ceil
from typing import Protocol


# Visitor Interface
class NotificationVisitor(Protocol):
    def visit_email(self, notification: "EmailNotification") -> None: ...

    def visit_sms(self, notification: "SmsNotification") -> None: ...


# Element Interface
class Notification(Protocol):
    def accept(self, visitor: NotificationVisitor) -> None: ...


# Concrete Elements
@dataclass(frozen=True)
class EmailNotification(Notification):
    email: str
    subject: str
    message: str

    def accept(self, visitor: NotificationVisitor) -> None:
        visitor.visit_email(self)


@dataclass(frozen=True)
class SmsNotification(Notification):
    phone_number: str
    message: str

    def accept(self, visitor: NotificationVisitor) -> None:
        visitor.visit_sms(self)


# Concrete Visitors
class PreviewVisitor(NotificationVisitor):
    def visit_email(self, notification: EmailNotification) -> None:
        print(f"Email to {notification.email} [{notification.subject}]: {notification.message}")

    def visit_sms(self, notification: SmsNotification) -> None:
        print(f"SMS to {notification.phone_number}: {notification.message}")


class CostVisitor(NotificationVisitor):
    EMAIL_COST = 1
    SMS_SEGMENT_COST = 5
    SMS_SEGMENT_LENGTH = 160

    def __init__(self) -> None:
        self._total_cost = 0

    @property
    def total(self) -> int:
        return self._total_cost

    def visit_email(self, notification: EmailNotification) -> None:
        self._add(notification.email, self.EMAIL_COST)

    def visit_sms(self, notification: SmsNotification) -> None:
        segments = ceil(len(notification.message) / self.SMS_SEGMENT_LENGTH)
        self._add(notification.phone_number, segments * self.SMS_SEGMENT_COST)

    def _add(self, address: str, cost: int) -> None:
        self._total_cost += cost
        print(f"Cost for {address}: {cost} cents")


# Client
def main() -> None:
    # Object Structure
    notifications: list[Notification] = [
        EmailNotification("test@gmail.com", "Greeting", "Hello World!"),
        SmsNotification("1234567890", "Hello World!"),
    ]

    preview_visitor = PreviewVisitor()
    for notification in notifications:
        notification.accept(preview_visitor)

    cost_visitor = CostVisitor()
    for notification in notifications:
        notification.accept(cost_visitor)
    print(f"Total cost: {cost_visitor.total} cents")


if __name__ == "__main__":
    main()
