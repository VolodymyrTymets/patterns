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


# Iterator Interface
class RecipientIterator(Protocol):
    def has_next(self) -> bool:
        pass

    def get_next(self) -> Recipient:
        pass


#  Concrete Iterators
class EmailRecipientIterator(RecipientIterator):
    def __init__(self, recipients: list[Recipient]) -> None:
        self.recipients = [x for x in recipients if x.email is not None]
        self.index = 0

    def has_next(self) -> bool:
        return self.index < len(self.recipients)

    def get_next(self) -> Recipient:
        if self.has_next():
            recipient = self.recipients[self.index]
            self.index += 1
            return recipient
        else:
            raise StopIteration


class PhoneRecipientIterator(RecipientIterator):
    def __init__(self, recipients: list[Recipient]) -> None:
        self.recipients = [x for x in recipients if x.phone_number is not None]
        self.index = 0

    def has_next(self) -> bool:
        return self.index < len(self.recipients)

    def get_next(self) -> Recipient:
        if self.has_next():
            recipient = self.recipients[self.index]
            self.index += 1
            return recipient
        else:
            raise StopIteration


# Collection Interface
class RecipientCollection(Protocol):
    def create_email_iterator(self) -> RecipientIterator:
        pass

    def create_phone_iterator(self) -> RecipientIterator:
        pass


# Concrete Collection
class RecipientList(RecipientCollection):
    def __init__(self, recipients: list[Recipient]) -> None:
        self.recipients = recipients

    def add(self, recipient: Recipient) -> None:
        self.recipients.append(recipient)

    def create_email_iterator(self) -> RecipientIterator:
        return EmailRecipientIterator(self.recipients)

    def create_phone_iterator(self) -> RecipientIterator:
        return PhoneRecipientIterator(self.recipients)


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


class NotificationService:
    def __init__(self, recipients: RecipientCollection) -> None:
        self.recipients = recipients

    def send_notification(self, message: str) -> None:
        email_iterator = self.recipients.create_email_iterator()
        while email_iterator.has_next():
            recipient = email_iterator.get_next()
            EmailSender().send(message, recipient)
        phone_iterator = self.recipients.create_phone_iterator()
        while phone_iterator.has_next():
            recipient = phone_iterator.get_next()
            SmsSender().send(message, recipient)


# Client
def main() -> None:
    list = RecipientList([])
    list.add(Recipient(email="test@gmail.com"))
    list.add(Recipient(phone_number="1234567890"))
    list.add(Recipient(phone_number="1223423423"))
    list.add(Recipient(email="test1@gmail.com"))
    NotificationService(list).send_notification("Hello, world!")


if __name__ == "__main__":
    main()
