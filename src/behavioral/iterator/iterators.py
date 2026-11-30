# Iterator pattern with native Python generators (`yield`).
# Here a generator function replaces each Concrete Iterator class.
from collections.abc import Iterator
from dataclasses import dataclass


# Recipients
@dataclass(frozen=True)
class Recipient:
    phone_number: str | None = None
    email: str | None = None


# Concrete Iterators (generator functions)
# `yield` returns one recipient and pauses; the next request resumes right after it
def email_recipients(recipients: list[Recipient]) -> Iterator[Recipient]:
    for recipient in recipients:
        if recipient.email is not None:
            yield recipient


def phone_recipients(recipients: list[Recipient]) -> Iterator[Recipient]:
    for recipient in recipients:
        if recipient.phone_number is not None:
            yield recipient


# Client
def send_email(message: str, to: Recipient) -> None:
    print(f"Sending email to {to.email}: {message}")


def send_sms(message: str, to: Recipient) -> None:
    print(f"Sending SMS to {to.phone_number}: {message}")


def main() -> None:
    recipients = [
        Recipient(email="test@gmail.com"),
        Recipient(phone_number="1234567890"),
        Recipient(phone_number="1223423423"),
    ]

    # Calling a generator function runs none of its body yet
    emails = email_recipients(recipients)
    # So a recipient added now is still visited
    recipients.append(Recipient(email="test1@gmail.com"))
    for recipient in emails:
        send_email("Hello, world!", recipient)

    phones = phone_recipients(recipients)
    # `next` runs the generator up to its first `yield`
    send_sms("Hello, first!", next(phones))
    # The loop resumes from that position, not from the start
    for recipient in phones:
        send_sms("Hello, world!", recipient)


if __name__ == "__main__":
    main()
