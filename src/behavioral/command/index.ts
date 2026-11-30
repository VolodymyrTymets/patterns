// Recipients
type Recipient = {
    phoneNumber?: string;
    email?: string;
};

// Command Interface
interface ICommand {
    execute(): void;
}

interface ISender {
    send(message: string, to: Recipient): void;
}

// Receiver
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

class WhatsappSender implements ISender {
    send(message: string, to: Recipient): void {
        if (to.phoneNumber === undefined) {
            throw new Error('Invalid recipient type');
        }
        console.log(`Sending Whatsapp to ${to.phoneNumber}: ${message}`);
    }
}

// Concrete Commands
class SendEmailCommand implements ICommand {
    constructor(
        private readonly sender: EmailSender,
        private readonly message: string,
        private readonly to: Recipient,
    ) {}

    execute(): void {
        this.sender.send(this.message, this.to);
    }
}

class SendSmsCommand implements ICommand {
    constructor(
        private readonly sender: SmsSender,
        private readonly message: string,
        private readonly to: Recipient,
    ) {}

    execute(): void {
        this.sender.send(this.message, this.to);
    }
}

class SendWhatsappCommand implements ICommand {
    constructor(
        private readonly sender: WhatsappSender,
        private readonly message: string,
        private readonly to: Recipient,
    ) {}

    execute(): void {
        this.sender.send(this.message, this.to);
    }
}

// Invoker
class NotificationQueue {
    private readonly queue: ICommand[] = [];

    add(command: ICommand): void {
        this.queue.push(command);
    }

    run(): void {
        let command = this.queue.shift();
        while (command !== undefined) {
            command.execute();
            command = this.queue.shift();
        }
    }
}

// Client
const main = () => {
    const notificationQueue = new NotificationQueue();
    notificationQueue.add(
        new SendEmailCommand(new EmailSender(), 'Hello World!', {
            email: 'test@email.com',
        }),
    );
    notificationQueue.add(
        new SendSmsCommand(new SmsSender(), 'Hello World!', {
            phoneNumber: '1234567890',
        }),
    );
    notificationQueue.add(
        new SendWhatsappCommand(new WhatsappSender(), 'Hello World!', {
            phoneNumber: '1234567890',
        }),
    );
    notificationQueue.run();
};
main();
