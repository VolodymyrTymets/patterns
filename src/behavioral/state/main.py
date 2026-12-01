from dataclasses import dataclass
from typing import Protocol


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


class Sender(Protocol):
    def send(self, message: str, to: Recipient) -> None: ...


class EmailSender(Sender):
    def send(self, message: str, to: Recipient) -> None:
        if to.email is None:
            raise ValueError("Invalid recipient type")
        print(f"Sending email to {to.email}: {message}")


# State Interface
class State(Protocol):
    def edit(self, message: str, to: Recipient) -> None: ...
    def send(self) -> None: ...


# Context
class Notification:
    def __init__(self, sender: Sender, message: str, to: Recipient) -> None:
        self.sender = sender
        self.message = message
        self.to = to
        self.state: State = DraftState(self)

    def edit(self, message: str, to: Recipient) -> None:
        self.state.edit(message, to)

    def send(self) -> None:
        self.state.send()

    def set_state(self, state: State) -> None:
        self.state = state


# Base State
class BaseState(State):
    def __init__(self, notification: Notification) -> None:
        self.notification = notification


# Concrete States
class DraftState(BaseState):
    def edit(self, message: str, to: Recipient) -> None:
        self.notification.message = message
        self.notification.to = to

    def send(self) -> None:
        n = self.notification
        try:
            n.sender.send(n.message, n.to)
        except ValueError as error:
            print(f"Failed: {error}")
            n.set_state(FailedState(n))
            return
        n.set_state(SentState(n))


class SentState(BaseState):
    def edit(self, message: str, to: Recipient) -> None:
        print("Cannot edit a sent notification")

    def send(self) -> None:
        print("Notification is already sent")


class FailedState(BaseState):
    def edit(self, message: str, to: Recipient) -> None:
        draft = DraftState(self.notification)
        self.notification.set_state(draft)
        draft.edit(message, to)

    def send(self) -> None:
        print("Edit the failed notification before sending")


# Client
def main() -> None:
    phone_only = Recipient(phone_number="1234567890")
    notification = Notification(EmailSender(), "Hello, world!", phone_only)

    notification.send()  # draft -> failed (no email)
    notification.send()  # refused

    notification.edit("Hello, world!", Recipient(email="email@gmail.com"))  # failed -> draft
    notification.send()  # draft -> sent

    notification.send()  # refused
    notification.edit("Too late", phone_only)  # refused


if __name__ == "__main__":
    main()
