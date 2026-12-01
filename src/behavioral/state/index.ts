// Recipients
type Recipient = {
    readonly phoneNumber?: string;
    readonly email?: string;
};

interface ISender {
    send(message: string, to: Recipient): void;
}

class EmailSender implements ISender {
    send(message: string, to: Recipient): void {
        if (to.email === undefined) {
            throw new Error('Invalid recipient type');
        }
        console.log(`Sending email to ${to.email}: ${message}`);
    }
}

// State Interface
interface IState {
    edit(message: string, to: Recipient): void;
    send(): void;
}

// Context
class Notification {
    private state: IState = new DraftState(this);

    constructor(
        readonly sender: ISender,
        public message: string,
        public to: Recipient,
    ) {}

    edit(message: string, to: Recipient): void {
        this.state.edit(message, to);
    }

    send(): void {
        this.state.send();
    }

    setState(state: IState): void {
        this.state = state;
    }
}

// Base State
abstract class BaseState implements IState {
    constructor(protected readonly notification: Notification) {}

    abstract edit(message: string, to: Recipient): void;
    abstract send(): void;
}

// Concrete States
class DraftState extends BaseState {
    edit(message: string, to: Recipient): void {
        this.notification.message = message;
        this.notification.to = to;
    }

    send(): void {
        const n = this.notification;
        try {
            n.sender.send(n.message, n.to);
        } catch (error) {
            console.log(`Failed: ${(error as Error).message}`);
            n.setState(new FailedState(n));
            return;
        }
        n.setState(new SentState(n));
    }
}

class SentState extends BaseState {
    edit(): void {
        console.log('Cannot edit a sent notification');
    }

    send(): void {
        console.log('Notification is already sent');
    }
}

class FailedState extends BaseState {
    edit(message: string, to: Recipient): void {
        const draft = new DraftState(this.notification);
        this.notification.setState(draft);
        draft.edit(message, to);
    }

    send(): void {
        console.log('Edit the failed notification before sending');
    }
}

// Client
const main = () => {
    const phoneOnly: Recipient = { phoneNumber: '1234567890' };
    const notification = new Notification(
        new EmailSender(),
        'Hello, world!',
        phoneOnly,
    );

    notification.send(); // draft -> failed (no email)
    notification.send(); // refused

    notification.edit('Hello, world!', { email: 'email@gmail.com' }); // failed -> draft
    notification.send(); // draft -> sent

    notification.send(); // refused
    notification.edit('Too late', phoneOnly); // refused
};
main();
