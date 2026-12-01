## Strategy actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Strategy Interface  │ Common interface for all the ways of doing the   │ Sender (ISender in TS)       │
│     │                     │ same job                                         │ send(message, to)            │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Concrete Strategies │ Each one does the job in its own way; they know  │ EmailSender                  │
│     │                     │ nothing about each other                         │ SmsSender                    │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Context             │ Holds a reference to a strategy and delegates    │ NotificationService          │
│     │                     │ the job to it through the interface              │ set_strategy / setStrategy() │
│     │                     │                                                  │ notify(message, to)          │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Client              │ Chooses the strategy, gives it to the context    │ main()                       │
│     │                     │ and may replace it at runtime                    │                              │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Strategy** puts interchangeable algorithms in separate classes, so the one in use can be
chosen at runtime. In the example, `NotificationService` sends a notification either by email
or by SMS:

- **Choose:** the client picks the sender that suits the recipient.
- **Set:** the client gives that sender to the service.
- **Notify:** the client gives the service a message and a recipient.
- **Delegate:** the service calls `send` on its current sender.
- **Switch:** the client sets another sender, and the same service now sends differently.

The service has no `if` or `switch` on the channel: it knows only the `Sender` interface, so a
new channel adds a class and leaves the service unchanged. The cost is that the client has to
know the strategies well enough to choose one, and each of them adds a class. Use this pattern
when there are several ways to do one job and the choice is made at runtime. For two short
variants that never change, a simple condition or a function parameter is enough.

### Strategy vs State

- **State** changes from inside, and a state may switch the context to another one.
- **Strategy** is chosen by the client, and strategies do not know about each other.

### Strategy vs Template Method

- **Template Method** changes steps of an algorithm through inheritance, fixed per class.
- **Strategy** replaces the whole algorithm through composition, and can do it at runtime.

### Strategy vs Command

- **Command** describes what to do, so it can be queued or undone.
- **Strategy** describes how to do it.
