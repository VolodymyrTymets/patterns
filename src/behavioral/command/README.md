## Command actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Command Interface   │ Common interface for all commands, usually a     │ Command (ICommand in TS)     │
│     │                     │ single method that runs the request              │ execute()                    │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Concrete Commands   │ Store a receiver and the request parameters;     │ SendEmailCommand             │
│     │                     │ execute() delegates the work to the receiver     │ SendSmsCommand               │
│     │                     │                                                  │ SendWhatsappCommand          │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Receiver            │ Knows how to do the actual work; it knows        │ EmailSender                  │
│     │                     │ nothing about commands                           │ SmsSender                    │
│     │                     │                                                  │ WhatsappSender               │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Invoker             │ Keeps commands and decides when to run them,     │ NotificationQueue            │
│     │                     │ using only the command interface                 │ add(command)                 │
│     │                     │                                                  │ run()                        │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 5   │ Client              │ Creates the receivers and commands, and hands    │ main()                       │
│     │                     │ the commands to the invoker                      │                              │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Command** turns a request into an object that holds everything needed to run it: the
receiver, the method to call and its arguments. The object that triggers the request is no
longer tied to the object that does the work. In the example, `NotificationQueue` sends
notifications without knowing about email, SMS or WhatsApp:

- **Wrap:** each command stores its sender, the message and the recipient.
- **Queue:** the client adds commands to `NotificationQueue`; nothing is sent yet.
- **Run:** the queue calls `execute()` on each command in the order they were added.
- **Delegate:** the command calls `send(message, to)` on its sender, which does the work.

New commands can be added without changing the invoker or the existing commands. Because a
request is an object, it can be queued, delayed, logged, retried or removed before it runs.
Undo is also possible when each command can reverse its own work; a sent notification cannot
be taken back, so the example does not include it. Use this pattern when requests must be
scheduled or recorded, or when the same invoker has to trigger different operations.

### Command vs Chain of Responsibility

- **Chain of Responsibility** passes a request along handlers until one of them handles it.
- **Command** binds a request to one receiver chosen when the command is created.

### Command vs Strategy

Both put behavior behind an interface in a separate object, but the intent differs:

- **Strategy** offers different ways to do the same thing, and the context picks one.
- **Command** represents a particular request, with its arguments, that can be run later.

### Command vs Memento

- **Command** describes the operation to perform.
- **Memento** saves an object's state; the two are often combined to implement undo.
