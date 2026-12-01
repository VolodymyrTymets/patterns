from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import final


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


# Abstract Class
class Sender(ABC):
    # Template Method: subclasses must not override it
    @final
    def send(self, message: str, to: Recipient) -> None:
        address = self.get_address(to)
        content = self.format(message)
        self.deliver(address, content)

    # Primitive Steps
    @abstractmethod
    def get_address(self, to: Recipient) -> str: ...

    @abstractmethod
    def deliver(self, address: str, content: str) -> None: ...

    # Hook
    def format(self, message: str) -> str:
        return message


# Concrete Classes
class EmailSender(Sender):
    def get_address(self, to: Recipient) -> str:
        if to.email is None:
            raise ValueError("Invalid recipient type")
        return to.email

    def format(self, message: str) -> str:
        return f"{message}\n-- Sent by Notification Service"

    def deliver(self, address: str, content: str) -> None:
        print(f"Sending email to {address}: {content}")


class SmsSender(Sender):
    def get_address(self, to: Recipient) -> str:
        if to.phone_number is None:
            raise ValueError("Invalid recipient type")
        return to.phone_number

    def deliver(self, address: str, content: str) -> None:
        print(f"Sending SMS to {address}: {content}")


# Client
def main() -> None:
    sms_sender = SmsSender()
    sms_sender.send("Hello World!", Recipient(phone_number="1234567890"))
    email_sender = EmailSender()
    email_sender.send("Hello World!", Recipient(email="test@gmail.com"))


if __name__ == "__main__":
    main()
