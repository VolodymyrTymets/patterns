// Recipients
type Recipient = {
    phoneNumber?: string;
    email?: string;
};

interface ISender {
    send(message: string, to: Recipient): void;
}

// Iterator Interface
interface IRecipientIterator {
    hasNext(): boolean;
    getNext(): Recipient;
}

// Concrete Iterators
class EmailRecipientIterator implements IRecipientIterator {
    private readonly recipients: Recipient[];
    private index = 0;

    constructor(recipients: Recipient[]) {
        this.recipients = recipients.filter((x) => x.email !== undefined);
    }

    hasNext(): boolean {
        return this.index < this.recipients.length;
    }

    getNext(): Recipient {
        if (!this.hasNext()) {
            throw new Error('No more recipients');
        }
        return this.recipients[this.index++];
    }
}

class PhoneRecipientIterator implements IRecipientIterator {
    private readonly recipients: Recipient[];
    private index = 0;

    constructor(recipients: Recipient[]) {
        this.recipients = recipients.filter((x) => x.phoneNumber !== undefined);
    }

    hasNext(): boolean {
        return this.index < this.recipients.length;
    }

    getNext(): Recipient {
        if (!this.hasNext()) {
            throw new Error('No more recipients');
        }
        return this.recipients[this.index++];
    }
}

// Collection Interface
interface IRecipientCollection {
    createEmailIterator(): IRecipientIterator;
    createPhoneIterator(): IRecipientIterator;
}

// Concrete Collection
class RecipientList implements IRecipientCollection {
    constructor(private readonly recipients: Recipient[]) {}

    add(recipient: Recipient): void {
        this.recipients.push(recipient);
    }

    createEmailIterator(): IRecipientIterator {
        return new EmailRecipientIterator(this.recipients);
    }

    createPhoneIterator(): IRecipientIterator {
        return new PhoneRecipientIterator(this.recipients);
    }
}

// Client
class EmailSender implements ISender {
    send(message: string, to: Recipient): void {
        if (to.email === undefined) {
            throw new Error('Invalid recipient type');
        }
        console.log(`Sending email to ${to.email}: ${message}`);
    }
}

class SmsSender implements ISender {
    send(message: string, to: Recipient): void {
        if (to.phoneNumber === undefined) {
            throw new Error('Invalid recipient type');
        }
        console.log(`Sending SMS to ${to.phoneNumber}: ${message}`);
    }
}

class NotificationService {
    constructor(private readonly recipients: IRecipientCollection) {}

    sendNotification(message: string): void {
        const emailIterator = this.recipients.createEmailIterator();
        while (emailIterator.hasNext()) {
            const recipient = emailIterator.getNext();
            new EmailSender().send(message, recipient);
        }
        const phoneIterator = this.recipients.createPhoneIterator();
        while (phoneIterator.hasNext()) {
            const recipient = phoneIterator.getNext();
            new SmsSender().send(message, recipient);
        }
    }
}

// Client
const main = () => {
    const list = new RecipientList([]);
    list.add({ email: 'test@gmail.com' });
    list.add({ phoneNumber: '1234567890' });
    list.add({ phoneNumber: '1223423423' });
    list.add({ email: 'test1@gmail.com' });
    new NotificationService(list).sendNotification('Hello, world!');
};
main();
