// Recipients
type Recipient = {
    phoneNumber?: string;
    email?: string;
};

enum Event {
    SENT = 'sent',
    FAILED = 'failed',
}

// Mediator Interface
interface IMediator {
    notify(
        source: Component,
        event: Event,
        message: string,
        to: Recipient,
    ): void;
}

// Base Component
class Component {
    protected mediator!: IMediator;

    setMediator(mediator: IMediator): void {
        this.mediator = mediator;
    }
}

// Concrete Components
class EmailSender extends Component {
    send(message: string, to: Recipient): void {
        if (to.email === undefined) {
            this.mediator.notify(this, Event.FAILED, message, to);
            return;
        }
        console.log(`Sending email to ${to.email}: ${message}`);
        this.mediator.notify(this, Event.SENT, message, to);
    }
}

class SmsSender extends Component {
    send(message: string, to: Recipient): void {
        if (to.phoneNumber === undefined) {
            this.mediator.notify(this, Event.FAILED, message, to);
            return;
        }
        console.log(`Sending SMS to ${to.phoneNumber}: ${message}`);
        this.mediator.notify(this, Event.SENT, message, to);
    }
}

class NotificationLogger extends Component {
    log(event: Event, message: string, to: Recipient): void {
        console.log(`Logging ${event}: ${message} to ${JSON.stringify(to)}`);
    }
}

// Concrete Mediator
class NotificationHub implements IMediator {
    constructor(
        private readonly emailSender: EmailSender,
        private readonly smsSender: SmsSender,
        private readonly logger: NotificationLogger,
    ) {
        for (const component of [emailSender, smsSender, logger]) {
            component.setMediator(this);
        }
    }

    notify(
        source: Component,
        event: Event,
        message: string,
        to: Recipient,
    ): void {
        this.logger.log(event, message, to);
        // Only an email failure falls back to SMS, so a failed SMS does not loop
        if (event === Event.FAILED && source === this.emailSender) {
            this.smsSender.send(message, to);
        }
    }
}

// Client
const main = () => {
    const emailSender = new EmailSender();
    new NotificationHub(emailSender, new SmsSender(), new NotificationLogger());

    const recipients: Record<string, Recipient> = {
        Email: { email: 'test@gmail.com' },
        'Phone only': { phoneNumber: '1234567890' },
        'No contacts': {},
    };
    for (const [name, recipient] of Object.entries(recipients)) {
        console.log(`--- ${name}`);
        emailSender.send('Hello World!', recipient);
    }
};
main();
