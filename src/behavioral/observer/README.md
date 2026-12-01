## Observer actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Subscriber          │ Common interface through which the publisher     │ Subscriber (ISubscriber      │
│     │ Interface           │ delivers events                                  │ in TS)                       │
│     │                     │                                                  │ update(message, to)          │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Publisher           │ Keeps the list of subscribers and tells each of  │ NotificationPublisher        │
│     │                     │ them about an event                              │ subscribe(subscriber)        │
│     │                     │                                                  │ unsubscribe(subscriber)      │
│     │                     │                                                  │ notify(message, to)          │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Concrete            │ React to an event in their own way; they know    │ EmailSender                  │
│     │ Subscribers         │ nothing about each other                         │ SmsSender                    │
│     │                     │                                                  │ NotificationLogger           │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Client              │ Creates the publisher and the subscribers,       │ main()                       │
│     │                     │ subscribes them and triggers events              │                              │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Observer** lets objects subscribe to another object's events and be told when they happen.
In the example, `EmailSender`, `SmsSender` and `NotificationLogger` subscribe to a
`NotificationPublisher`:

- **Subscribe:** the client adds the subscribers it needs to the publisher.
- **Notify:** the client gives the publisher a message and a recipient.
- **Update:** the publisher passes them to every subscriber.
- **React:** each sender sends the message if the recipient has the contact it needs, and the
  logger records it.
- **Unsubscribe:** the client removes a subscriber, and it gets no further events.

The publisher knows its subscribers only through the `Subscriber` interface, so a new kind of
subscriber needs no change in the publisher, and the list can change at runtime. The cost is
that the flow is less visible: one event may start work in many places, and subscribers should
not depend on the order in which they are called. A subscriber that is never removed stays in
memory as long as the publisher does. Use this pattern when a change in one object should reach
others whose number or types are not known in advance.

### Observer vs Mediator

- **Mediator** centralizes the decisions about who does what.
- **Observer** only broadcasts the event; each subscriber decides what to do with it.

### Observer vs Chain of Responsibility

- **Chain of Responsibility** passes a request along until a handler deals with it.
- **Observer** gives the event to every subscriber.

### Observer vs Command

- **Command** connects a sender to a receiver through an object that describes the operation.
- **Observer** connects a publisher to any number of subscribers that sign up at runtime.
