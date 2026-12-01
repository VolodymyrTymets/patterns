// Visitor Interface
interface INotificationVisitor {
    visitEmail(notification: EmailNotification): void;
    visitSms(notification: SmsNotification): void;
}

// Element Interface
interface INotification {
    accept(visitor: INotificationVisitor): void;
}

// Concrete Elements
class EmailNotification implements INotification {
    constructor(
        readonly email: string,
        readonly subject: string,
        readonly message: string,
    ) {}

    accept(visitor: INotificationVisitor): void {
        visitor.visitEmail(this);
    }
}

class SmsNotification implements INotification {
    constructor(
        readonly phoneNumber: string,
        readonly message: string,
    ) {}

    accept(visitor: INotificationVisitor): void {
        visitor.visitSms(this);
    }
}

// Concrete Visitors
class PreviewVisitor implements INotificationVisitor {
    visitEmail(notification: EmailNotification): void {
        console.log(
            `Email to ${notification.email} [${notification.subject}]: ${notification.message}`,
        );
    }

    visitSms(notification: SmsNotification): void {
        console.log(
            `SMS to ${notification.phoneNumber}: ${notification.message}`,
        );
    }
}

class CostVisitor implements INotificationVisitor {
    private static readonly EMAIL_COST = 1;
    private static readonly SMS_SEGMENT_COST = 5;
    private static readonly SMS_SEGMENT_LENGTH = 160;

    private totalCost = 0;

    get total(): number {
        return this.totalCost;
    }

    visitEmail(notification: EmailNotification): void {
        this.add(notification.email, CostVisitor.EMAIL_COST);
    }

    visitSms(notification: SmsNotification): void {
        const segments = Math.ceil(
            notification.message.length / CostVisitor.SMS_SEGMENT_LENGTH,
        );
        this.add(
            notification.phoneNumber,
            segments * CostVisitor.SMS_SEGMENT_COST,
        );
    }

    private add(address: string, cost: number): void {
        this.totalCost += cost;
        console.log(`Cost for ${address}: ${cost} cents`);
    }
}

// Client
const main = () => {
    // Object Structure
    const notifications: INotification[] = [
        new EmailNotification('test@gmail.com', 'Greeting', 'Hello World!'),
        new SmsNotification('1234567890', 'Hello World!'),
    ];

    const previewVisitor = new PreviewVisitor();
    notifications.forEach((notification) =>
        notification.accept(previewVisitor),
    );

    const costVisitor = new CostVisitor();
    notifications.forEach((notification) => notification.accept(costVisitor));
    console.log(`Total cost: ${costVisitor.total} cents`);
};
main();
