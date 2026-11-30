// Recipients
type Recipient = {
    readonly phoneNumber?: string;
    readonly email?: string;
};

interface ISender {
    send(message: string, to: Recipient): void;
}

// Memento
// The narrow interface is all the Caretaker sees: it exposes no state
interface IMemento {
    readonly kind: 'memento';
}

class DraftMemento implements IMemento {
    readonly kind = 'memento';

    constructor(
        readonly message: string,
        readonly to: Recipient,
    ) {}
}

// Originator
class NotificationDraft {
    constructor(
        public message: string,
        public to: Recipient,
    ) {}

    save(): IMemento {
        return new DraftMemento(this.message, this.to);
    }

    restore(memento: IMemento): void {
        if (!(memento instanceof DraftMemento)) {
            throw new Error('Unknown memento');
        }
        this.message = memento.message;
        this.to = memento.to;
    }
}

// Caretaker
class DraftHistory {
    private readonly history: IMemento[] = [];

    constructor(private readonly draft: NotificationDraft) {}

    backup(): void {
        this.history.push(this.draft.save());
    }

    undo(): void {
        const memento = this.history.pop();
        if (memento !== undefined) {
            this.draft.restore(memento);
        }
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

const main = () => {
    const emailSender = new EmailSender();
    const smsSender = new SmsSender();
    const draft = new NotificationDraft('Hello World!', {
        email: 'test@gmail.com',
    });
    const history = new DraftHistory(draft);

    // Edit the message, then undo the typo
    history.backup();
    draft.message = 'Helo Wrld!';
    console.log(`Edited: ${draft.message}`);
    history.undo();
    emailSender.send(draft.message, draft.to);

    // Edit the message and the recipient, then undo both at once
    history.backup();
    draft.message = 'Your code is 1234';
    draft.to = { phoneNumber: '1234567890' };
    smsSender.send(draft.message, draft.to);
    history.undo();
    emailSender.send(draft.message, draft.to);
};
main();
