// Recipients
type Recipient = {
    readonly phoneNumber?: string;
    readonly email?: string;
};

interface ISender {
    send(message: string, to: Recipient): void;
}

// Subscriber Interface
interface ISubscriber {
    update(message: string, to: Recipient): void;
}

// Publisher
class NotificationPublisher {
    private readonly subscribers: ISubscriber[] = [];

    subscribe(subscriber: ISubscriber): void {
        this.subscribers.push(subscriber);
    }

    unsubscribe(subscriber: ISubscriber): void {
        const index = this.subscribers.indexOf(subscriber);
        if (index === -1) {
            throw new Error('Unknown subscriber');
        }
        this.subscribers.splice(index, 1);
    }

    notify(message: string, to: Recipient): void {
        // A copy, so a subscriber may unsubscribe during update()
        for (const subscriber of [...this.subscribers]) {
            subscriber.update(message, to);
        }
    }
}

// Concrete Subscribers
class EmailSender implements ISender, ISubscriber {
    send(message: string, to: Recipient): void {
        if (to.email === undefined) {
            throw new Error('Invalid recipient type');
        }
        console.log(`Sending email to ${to.email}: ${message}`);
    }

    update(message: string, to: Recipient): void {
        if (to.email === undefined) {
            return;
        }
        this.send(message, to);
    }
}

class SmsSender implements ISender, ISubscriber {
    send(message: string, to: Recipient): void {
        if (to.phoneNumber === undefined) {
            throw new Error('Invalid recipient type');
        }
        console.log(`Sending SMS to ${to.phoneNumber}: ${message}`);
    }

    update(message: string, to: Recipient): void {
        if (to.phoneNumber === undefined) {
            return;
        }
        this.send(message, to);
    }
}

class NotificationLogger implements ISubscriber {
    log(message: string, to: Recipient): void {
        console.log(`Logging ${message} to ${JSON.stringify(to)}`);
    }

    update(message: string, to: Recipient): void {
        this.log(message, to);
    }
}

// Client
const main = () => {
    const publisher = new NotificationPublisher();
    const smsSender = new SmsSender();
    publisher.subscribe(new EmailSender());
    publisher.subscribe(smsSender);
    publisher.subscribe(new NotificationLogger());

    const recipient: Recipient = {
        email: 'email@gmail.com',
        phoneNumber: '1234567890',
    };
    publisher.notify('Hello, world!', recipient);

    console.log('--- SMS unsubscribed');
    publisher.unsubscribe(smsSender);
    publisher.notify('Hello again!', recipient);
};
main();
