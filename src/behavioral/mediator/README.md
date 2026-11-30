## Mediator actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Mediator Interface  │ Common interface through which components report │ Mediator (IMediator in TS)   │
│     │                     │ events to the mediator                           │ notify(source, event,        │
│     │                     │                                                  │ message, to)                 │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Concrete Mediator   │ Knows all components and decides what happens    │ NotificationHub              │
│     │                     │ after each event                                 │                              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Base Component      │ Optional base class that holds the reference to  │ Component                    │
│     │                     │ the mediator                                     │ set_mediator / setMediator() │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Concrete Components │ Do their own work and report the result to the   │ EmailSender                  │
│     │                     │ mediator; they know nothing about each other     │ SmsSender                    │
│     │                     │                                                  │ NotificationLogger           │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 5   │ Client              │ Creates the components, connects them to the     │ main()                       │
│     │                     │ mediator and starts the work                     │                              │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Mediator** stops components from referring to each other directly: they communicate only
through one mediator object. In the example, `EmailSender`, `SmsSender` and
`NotificationLogger` work together through `NotificationHub`:

- **Send:** the client asks `EmailSender` to send a message.
- **Report:** the sender tells the hub whether it sent the message or failed (the recipient
  has no email).
- **Fallback:** on an email failure, the hub asks `SmsSender` to send the same message.
- **Log:** on every result, the hub asks `NotificationLogger` to record it.

The rules of the interaction live in one place. Changing the fallback order or adding a log
step changes `NotificationHub` only, and each component can be reused with another mediator.
The cost is that the mediator can grow into an object that knows and does too much. Use this
pattern when many objects are coupled to each other and hard to change or reuse separately.
For two objects with one simple call between them, a direct reference is enough.

### Mediator vs Facade

- **Facade** gives a simpler interface to a subsystem; the subsystem does not know about it.
- **Mediator** coordinates components that know it and report to it.

### Mediator vs Chain of Responsibility

- **Chain of Responsibility** passes a request from handler to handler, and each one holds a
  reference to the next.
- **Mediator** keeps the route in one object; components hold no reference to each other.

### Mediator vs Observer

- **Observer** lets subscribers react to a publisher's events and change at runtime.
- **Mediator** centralizes the decisions about who does what; it is often built using Observer.
