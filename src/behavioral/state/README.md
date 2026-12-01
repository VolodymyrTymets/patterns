## State actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ State Interface     │ Common interface for every action whose result   │ State (IState in TS)         │
│     │                     │ depends on the current state                     │ edit(message, to)            │
│     │                     │                                                  │ send()                       │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Context             │ Holds the data, sender and current state, and    │ Notification                 │
│     │                     │ delegates each action to that state              │ edit(message, to)            │
│     │                     │                                                  │ send()                       │
│     │                     │                                                  │ set_state / setState()       │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Base State          │ Optional base class that holds the reference to  │ BaseState                    │
│     │                     │ the context                                      │                              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Concrete States     │ Implement the actions for one state and move     │ DraftState                   │
│     │                     │ the context to the next one                      │ SentState                    │
│     │                     │                                                  │ FailedState                  │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 5   │ Client              │ Creates the context and calls its actions; it    │ main()                       │
│     │                     │ does not choose the state                        │ (EmailSender)                │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**State** lets an object change its behavior when its internal state changes.
In the example, `Notification` behaves differently as a draft, after it was sent and after
sending failed:

- **Draft:** `edit` changes the message and the recipient; `send` passes them to `EmailSender`.
- **Success:** the draft moves the notification to `SentState`.
- **Failure:** if the recipient has no email, the draft moves it to `FailedState`.
- **Failed:** `edit` returns to `DraftState` and changes the data; `send` is refused until then.
- **Sent:** both `edit` and `send` are refused.

The context has no `if` or `switch` on the state: each rule lives in the class of its state, so
a new state adds a class instead of changing every method. The cost is more classes, and the
transitions are spread between them, so the whole flow is harder to see at once. Use this
pattern when an object has several states that change how many of its methods behave. For two
states and one method, a simple condition is enough.

### State vs Strategy

- **Strategy** is chosen by the client, and strategies do not know about each other.
- **State** changes from inside, and a state may switch the context to another one.

### State vs Command

- **Command** turns an action into an object that can be queued or undone.
- **State** decides what an action does at the moment it is called.

### State vs Observer

- **Observer** tells other objects that something changed.
- **State** changes how the object itself behaves.
