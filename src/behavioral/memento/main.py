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


# Memento
@dataclass(frozen=True)
class DraftMemento:
    _message: str
    _to: Recipient


# Originator
class NotificationDraft:
    def __init__(self, message: str, to: Recipient) -> None:
        self.message = message
        self.to = to

    def save(self) -> DraftMemento:
        return DraftMemento(self.message, self.to)

    def restore(self, memento: DraftMemento) -> None:
        self.message = memento._message
        self.to = memento._to


# Caretaker
class DraftHistory:
    def __init__(self, draft: NotificationDraft) -> None:
        self.draft = draft
        self.history: list[DraftMemento] = []

    def backup(self):
        self.history.append(self.draft.save())

    def undo(self):
        if self.history:
            self.draft.restore(self.history.pop())


# Client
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


def main() -> None:
    email_sender = EmailSender()
    sms_sender = SmsSender()
    draft = NotificationDraft("Hello World!", Recipient(email="test@gmail.com"))
    history = DraftHistory(draft)

    # Edit the message, then undo the typo
    history.backup()
    draft.message = "Helo Wrld!"
    print(f"Edited: {draft.message}")
    history.undo()
    email_sender.send(draft.message, draft.to)

    # Edit the message and the recipient, then undo both at once
    history.backup()
    draft.message = "Your code is 1234"
    draft.to = Recipient(phone_number="1234567890")
    sms_sender.send(draft.message, draft.to)
    history.undo()
    email_sender.send(draft.message, draft.to)


if __name__ == "__main__":
    main()
