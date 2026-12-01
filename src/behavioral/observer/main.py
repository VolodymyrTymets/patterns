from dataclasses import dataclass
from typing import Protocol


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


class Sender(Protocol):
    def send(self, message: str, to: Recipient) -> None:
        pass


# Subscriber Interface
class Subscriber(Protocol):
    def update(self, message: str, to: Recipient) -> None:
        pass


# Publisher
class NotificationPublisher:
    def __init__(self) -> None:
        self._subscribers: list[Subscriber] = []

    def subscribe(self, subscriber: Subscriber) -> None:
        self._subscribers.append(subscriber)

    def unsubscribe(self, subscriber: Subscriber) -> None:
        self._subscribers.remove(subscriber)

    def notify(self, message: str, to: Recipient) -> None:
        # A copy, so a subscriber may unsubscribe during update()
        for subscriber in list(self._subscribers):
            subscriber.update(message, to)


# Concrete Subscribers
class EmailSender(Sender, Subscriber):
    def send(self, message: str, to: Recipient) -> None:
        if to.email is None:
            raise ValueError("Invalid recipient type")
        print(f"Sending email to {to.email}: {message}")

    def update(self, message: str, to: Recipient) -> None:
        if to.email is None:
            return
        self.send(message, to)


class SmsSender(Sender, Subscriber):
    def send(self, message: str, to: Recipient) -> None:
        if to.phone_number is None:
            raise ValueError("Invalid recipient type")
        print(f"Sending SMS to {to.phone_number}: {message}")

    def update(self, message: str, to: Recipient) -> None:
        if to.phone_number is None:
            return
        self.send(message, to)


class NotificationLogger(Subscriber):
    def log(self, message: str, to: Recipient) -> None:
        print(f"Logging {message} to {to}")

    def update(self, message: str, to: Recipient) -> None:
        self.log(message, to)


# Client
def main() -> None:
    publisher = NotificationPublisher()
    sms_sender = SmsSender()
    publisher.subscribe(EmailSender())
    publisher.subscribe(sms_sender)
    publisher.subscribe(NotificationLogger())

    recipient = Recipient(email="email@gmail.com", phone_number="1234567890")
    publisher.notify("Hello, world!", recipient)

    print("--- SMS unsubscribed")
    publisher.unsubscribe(sms_sender)
    publisher.notify("Hello again!", recipient)


if __name__ == "__main__":
    main()
