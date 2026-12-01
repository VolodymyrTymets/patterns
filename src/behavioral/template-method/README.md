## Template Method actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Abstract Class      │ Base class that owns the algorithm and declares  │ Sender                       │
│     │                     │ the steps it is made of                          │                              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Template Method     │ Calls the steps in a fixed order; subclasses do  │ send(message, to)            │
│     │                     │ not override it                                  │                              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Primitive Steps     │ Abstract steps that every subclass has to        │ get_address / getAddress()   │
│     │                     │ implement                                        │ deliver(address, content)    │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Hook                │ Step with a default implementation that a        │ format(message)              │
│     │                     │ subclass may override                            │                              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 5   │ Concrete Classes    │ Fill in the steps without changing their order   │ EmailSender                  │
│     │                     │                                                  │ SmsSender                    │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 6   │ Client              │ Creates a concrete class and calls the template  │ main()                       │
│     │                     │ method                                           │                              │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Template Method** defines the skeleton of an algorithm in a base class and lets subclasses
fill in some of its steps. In the example, `Sender` sends every notification in the same
order, and `EmailSender` and `SmsSender` decide how each step is done:

- **Call:** the client calls `send` on a concrete sender.
- **Address:** the sender takes the email or the phone number from the recipient.
- **Format:** the sender prepares the content; email adds to the message, SMS keeps the default.
- **Deliver:** the sender sends the content to the address.

The order of the steps is written once, in `send`, so a new channel adds a subclass and cannot
skip or reorder a step by accident. The cost is that subclasses depend on the base class: a
change to the skeleton affects all of them, and each variant adds a class. Use this pattern
when several classes do a job in the same order and differ only in some steps. If the whole
algorithm differs, or has to be replaced at runtime, use Strategy.

### Template Method vs Strategy

- **Template Method** changes steps of an algorithm through inheritance, fixed per class.
- **Strategy** replaces the whole algorithm through composition, and can do it at runtime.

### Template Method vs Factory Method

- **Template Method** defines the order of the steps of an algorithm.
- **Factory Method** is one overridable step whose job is to create an object.
