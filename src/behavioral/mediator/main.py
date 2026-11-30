from dataclasses import dataclass
from enum import Enum
from typing import Protocol


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


class Event(Enum):
    SENT = "sent"
    FAILED = "failed"


# Mediator Interface
class Mediator(Protocol):
    def notify(self, source: "Component", event: Event, message: str, to: Recipient) -> None:
        pass


# Base Component
class Component:
    mediator: Mediator

    def set_mediator(self, mediator: Mediator) -> None:
        self.mediator = mediator


# Concrete Components
class EmailSender(Component):
    def send(self, message: str, to: Recipient) -> None:
        if to.email is None:
            self.mediator.notify(self, Event.FAILED, message, to)
            return
        print(f"Sending email to {to.email}: {message}")
        self.mediator.notify(self, Event.SENT, message, to)


class SmsSender(Component):
    def send(self, message: str, to: Recipient) -> None:
        if to.phone_number is None:
            self.mediator.notify(self, Event.FAILED, message, to)
            return
        print(f"Sending SMS to {to.phone_number}: {message}")
        self.mediator.notify(self, Event.SENT, message, to)


class NotificationLogger(Component):
    def log(self, event: Event, message: str, to: Recipient) -> None:
        print(f"Logging {event.value}: {message} to {to}")


# Concrete Mediator
class NotificationHub(Mediator):
    def __init__(
        self, email_sender: EmailSender, sms_sender: SmsSender, logger: NotificationLogger
    ) -> None:
        self.email_sender = email_sender
        self.sms_sender = sms_sender
        self.logger = logger
        for component in (email_sender, sms_sender, logger):
            component.set_mediator(self)

    def notify(self, source: Component, event: Event, message: str, to: Recipient) -> None:
        self.logger.log(event, message, to)
        # Only an email failure falls back to SMS, so a failed SMS does not loop
        if event is Event.FAILED and source is self.email_sender:
            self.sms_sender.send(message, to)


# Client
def main() -> None:
    email_sender = EmailSender()
    NotificationHub(email_sender, SmsSender(), NotificationLogger())

    recipients = {
        "Email": Recipient(email="test@gmail.com"),
        "Phone only": Recipient(phone_number="1234567890"),
        "No contacts": Recipient(),
    }
    for case, recipient in recipients.items():
        print(f"--- {case}")
        email_sender.send("Hello World!", recipient)


if __name__ == "__main__":
    main()
