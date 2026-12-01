// Recipients
type Recipient = {
    readonly phoneNumber?: string;
    readonly email?: string;
};

// Strategy Interface
interface ISender {
    send(message: string, to: Recipient): void;
}

// Concrete Strategies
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

// Context
class NotificationService {
    constructor(private strategy: ISender) {}

    setStrategy(strategy: ISender): void {
        this.strategy = strategy;
    }

    notify(message: string, to: Recipient): void {
        this.strategy.send(message, to);
    }
}

// Client
const main = () => {
    const notificationService = new NotificationService(new SmsSender());
    notificationService.notify('Hello World!', { phoneNumber: '1234567890' });
    notificationService.setStrategy(new EmailSender());
    notificationService.notify('Hello World!', { email: 'test@gmail.com' });
};
main();
