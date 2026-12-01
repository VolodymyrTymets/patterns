from dataclasses import dataclass
from typing import Protocol


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


# Strategy Interface
class Sender(Protocol):
    def send(self, message: str, to: Recipient) -> None: ...


# Concrete Strategies
class EmailSender(Sender):
    def send(self, message: str, to: Recipient) -> None:
        if to.email is None:
            raise ValueError("Invalid recipient type")
        print(f"Sending email to {to.email}: {message}")


class SmsSender(Sender):
    def send(self, message: str, to: Recipient) -> None:
        if to.phone_number is None:
            raise ValueError("Invalid recipient type")
        print(f"Sending SMS to {to.phone_number}: {message}")


# Context
class NotificationService:
    def __init__(self, strategy: Sender) -> None:
        self._strategy = strategy

    def set_strategy(self, strategy: Sender) -> None:
        self._strategy = strategy

    def notify(self, message: str, to: Recipient) -> None:
        self._strategy.send(message, to)


# Client
def main() -> None:
    notification_service = NotificationService(SmsSender())
    notification_service.notify("Hello World!", Recipient(phone_number="1234567890"))
    notification_service.set_strategy(EmailSender())
    notification_service.notify("Hello World!", Recipient(email="test@gmail.com"))


if __name__ == "__main__":
    main()
