from dataclasses import dataclass
from typing import Protocol


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


# Command Interface
class Command(Protocol):
    def execute(self) -> None:
        pass


class Sender(Protocol):
    def send(self, message: str, to: Recipient) -> None:
        pass


# Receiver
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


class WhatsappSender(Sender):
    def send(self, message: str, to: Recipient) -> None:
        if to.phone_number is None:
            raise ValueError("Invalid recipient type")
        print(f"Sending Whatsapp to {to.phone_number}: {message}")


# Concrete Commands
@dataclass(frozen=True)
class SendEmailCommand(Command):
    sender: EmailSender
    message: str
    to: Recipient

    def execute(self) -> None:
        self.sender.send(self.message, self.to)


@dataclass(frozen=True)
class SendSmsCommand(Command):
    sender: SmsSender
    message: str
    to: Recipient

    def execute(self) -> None:
        self.sender.send(self.message, self.to)


@dataclass(frozen=True)
class SendWhatsappCommand(Command):
    sender: WhatsappSender
    message: str
    to: Recipient

    def execute(self) -> None:
        self.sender.send(self.message, self.to)


# Invoker
class NotificationQueue:
    def __init__(self) -> None:
        self._queue: list[Command] = []

    def add(self, command: Command) -> None:
        self._queue.append(command)

    def run(self) -> None:
        while self._queue:
            command = self._queue.pop(0)
            command.execute()


# Client
def main() -> None:
    notification_queue = NotificationQueue()
    notification_queue.add(
        SendEmailCommand(EmailSender(), "Hello World!", Recipient(email="test@email.com"))
    )
    notification_queue.add(
        SendSmsCommand(SmsSender(), "Hello World!", Recipient(phone_number="1234567890"))
    )
    notification_queue.add(
        SendWhatsappCommand(WhatsappSender(), "Hello World!", Recipient(phone_number="1234567890"))
    )
    notification_queue.run()


if __name__ == "__main__":
    main()
