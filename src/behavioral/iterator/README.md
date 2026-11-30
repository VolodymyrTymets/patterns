## Iterator actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Iterator Interface  │ Common interface for traversal: tells whether    │ RecipientIterator            │
│     │                     │ elements remain and returns the next one         │ (IRecipientIterator in TS)   │
│     │                     │                                                  │ has_next / hasNext()         │
│     │                     │                                                  │ get_next / getNext()         │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Concrete Iterators  │ Implement one way to traverse the collection and │ EmailRecipientIterator       │
│     │                     │ keep their own current position                  │ PhoneRecipientIterator       │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Collection          │ Common interface for collections: declares the   │ RecipientCollection          │
│     │ Interface           │ methods that create iterators                    │ (IRecipientCollection in TS) │
│     │                     │                                                  │ create_email_iterator()      │
│     │                     │                                                  │ create_phone_iterator()      │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Concrete Collection │ Stores the elements and returns a new iterator   │ RecipientList                │
│     │                     │ on each request                                  │ add(recipient)               │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 5   │ Client              │ Works with the collection and the iterators only │ NotificationService, main()  │
│     │                     │ through their interfaces                         │ (EmailSender, SmsSender)     │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Iterator** gives sequential access to the elements of a collection without exposing how the
collection stores them. The traversal logic and the current position live in a separate
object. In the example, `NotificationService` sends a message to every suitable recipient of
a `RecipientList` without knowing how the list is built:

- **Create:** the service asks the collection for an email or a phone iterator.
- **Check:** `has_next()` tells whether another suitable recipient remains.
- **Take:** `get_next()` returns that recipient and moves the position forward.
- **Filter:** each iterator skips recipients that lack the contact it needs.

Each iterator keeps its own position, so several traversals can run over the same collection
at once. A new way to traverse is a new iterator class; the existing iterators and the client
loop stay the same. Python (`__iter__`, `__next__`) and TypeScript (`Symbol.iterator`) have
this pattern built in; the example spells out the roles explicitly to show how it works. Use
this pattern when a collection's structure should stay hidden, when it must be traversed in
several ways, or when the same loop has to work with different collections. For a plain list
with one traversal order, the built-in loop is enough.

### Iterator vs Composite

- **Composite** organizes objects into a tree.
- **Iterator** walks through a structure, and is often used to traverse a composite tree.

### Iterator vs Visitor

- **Iterator** decides which element comes next.
- **Visitor** decides what operation to perform on each element; the two can be combined.

### Iterator vs Factory Method

- **Factory Method** lets subclasses choose which object to create.
- **Iterator** uses it often: a collection creates the iterator that matches its structure.
