## Visitor actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Visitor Interface   │ Declares one visit method for each type of       │ NotificationVisitor          │
│     │                     │ element                                          │ (INotificationVisitor in TS) │
│     │                     │                                                  │ visit_email / visitEmail()   │
│     │                     │                                                  │ visit_sms / visitSms()       │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Concrete Visitors   │ Each one is an operation over all the element    │ PreviewVisitor               │
│     │                     │ types                                            │ CostVisitor                  │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Element Interface   │ Common interface that lets a visitor in          │ Notification                 │
│     │                     │                                                  │ (INotification in TS)        │
│     │                     │                                                  │ accept(visitor)              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Concrete Elements   │ Hold the data and call the visit method that     │ EmailNotification            │
│     │                     │ matches their own type                           │ SmsNotification              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 5   │ Object Structure    │ Collection of elements that a visitor goes       │ notifications (list)         │
│     │                     │ through                                          │                              │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 6   │ Client              │ Creates the elements and the visitors, and       │ main()                       │
│     │                     │ passes a visitor to each element                 │                              │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Visitor** moves operations out of the classes they work on, so a new operation can be added
without changing those classes. In the example, a list of email and SMS notifications is
previewed and then priced:

- **Create:** the client builds a list of notifications and a visitor.
- **Accept:** the client calls `accept` on each notification, passing the visitor.
- **Dispatch:** the notification calls the visit method for its own type.
- **Visit:** the visitor does its work using the data of that notification.
- **Repeat:** the client passes another visitor over the same list for another operation.

The two calls, `accept` and then the visit method, are called double dispatch: the code that
runs depends on both the element type and the visitor type, with no `if` or type check. A new
operation adds one visitor class and leaves the notifications unchanged. The cost is that a new
element type changes the visitor interface and every visitor, and elements have to expose the
data visitors need. Use this pattern when the element types rarely change but the operations on
them often do. If new element types are common, put the operation in the elements themselves.

### Visitor vs Strategy

- **Visitor** has a method for each element type, and the element picks which one runs.
- **Strategy** has one way of doing one job, and the client picks which strategy is used.

### Visitor vs Iterator

- **Iterator** gives access to the elements of a collection one by one.
- **Visitor** defines what to do with each of them, depending on its type.
