// Iterator pattern with native TypeScript generators (`function*` and `yield`).
// Here a generator function replaces each Concrete Iterator class.
type Recipient = {
    phoneNumber?: string;
    email?: string;
};

// Concrete Iterators (generator functions)
// `yield` returns one recipient and pauses; the next request resumes right after it
function* emailRecipients(recipients: Recipient[]): Generator<Recipient, void> {
    for (const recipient of recipients) {
        if (recipient.email !== undefined) {
            yield recipient;
        }
    }
}

function* phoneRecipients(recipients: Recipient[]): Generator<Recipient, void> {
    for (const recipient of recipients) {
        if (recipient.phoneNumber !== undefined) {
            yield recipient;
        }
    }
}

// Client
const sendEmail = (message: string, to: Recipient): void => {
    console.log(`Sending email to ${to.email}: ${message}`);
};

const sendSms = (message: string, to: Recipient): void => {
    console.log(`Sending SMS to ${to.phoneNumber}: ${message}`);
};

const main = () => {
    const recipients: Recipient[] = [
        { email: 'test@gmail.com' },
        { phoneNumber: '1234567890' },
        { phoneNumber: '1223423423' },
    ];

    // Calling a generator function runs none of its body yet
    const emails = emailRecipients(recipients);
    // So a recipient added now is still visited
    recipients.push({ email: 'test1@gmail.com' });
    for (const recipient of emails) {
        sendEmail('Hello, world!', recipient);
    }

    const phones = phoneRecipients(recipients);
    // `next` runs the generator up to its first `yield`
    const first = phones.next();
    if (!first.done) {
        sendSms('Hello, first!', first.value);
    }
    // The loop resumes from that position, not from the start
    for (const recipient of phones) {
        sendSms('Hello, world!', recipient);
    }
};
main();
