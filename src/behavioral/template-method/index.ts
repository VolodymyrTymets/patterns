// Recipients
type Recipient = {
    readonly phoneNumber?: string;
    readonly email?: string;
};

// Abstract Class
abstract class Sender {
    // Template Method: subclasses must not override it
    send(message: string, to: Recipient): void {
        const address = this.getAddress(to);
        const content = this.format(message);
        this.deliver(address, content);
    }

    // Primitive Steps
    protected abstract getAddress(to: Recipient): string;
    protected abstract deliver(address: string, content: string): void;

    // Hook
    protected format(message: string): string {
        return message;
    }
}

// Concrete Classes
class EmailSender extends Sender {
    protected getAddress(to: Recipient): string {
        if (to.email === undefined) {
            throw new Error('Invalid recipient type');
        }
        return to.email;
    }

    protected override format(message: string): string {
        return `${message}\n-- Sent by Notification Service`;
    }

    protected deliver(address: string, content: string): void {
        console.log(`Sending email to ${address}: ${content}`);
    }
}

class SmsSender extends Sender {
    protected getAddress(to: Recipient): string {
        if (to.phoneNumber === undefined) {
            throw new Error('Invalid recipient type');
        }
        return to.phoneNumber;
    }

    protected deliver(address: string, content: string): void {
        console.log(`Sending SMS to ${address}: ${content}`);
    }
}

// Client
const main = () => {
    const smsSender = new SmsSender();
    smsSender.send('Hello World!', { phoneNumber: '1234567890' });
    const emailSender = new EmailSender();
    emailSender.send('Hello World!', { email: 'test@gmail.com' });
};
main();
