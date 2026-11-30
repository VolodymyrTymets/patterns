## Memento actors

```
┌─────┬─────────────────────┬──────────────────────────────────────────────────┬──────────────────────────────┐
│  #  │         Role        │                    What it is                    │ In my example                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 1   │ Originator          │ The object whose state is saved; creates         │ NotificationDraft            │
│     │                     │ mementos and restores itself from them           │ save()                       │
│     │                     │                                                  │ restore(memento)             │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 2   │ Memento             │ Immutable snapshot of the originator's state;    │ DraftMemento                 │
│     │                     │ only the originator reads its contents           │ (message, to)                │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 3   │ Caretaker           │ Decides when to save and restore, and keeps the  │ DraftHistory                 │
│     │                     │ mementos without looking inside them             │ backup()                     │
│     │                     │                                                  │ undo()                       │
├─────┼─────────────────────┼──────────────────────────────────────────────────┼──────────────────────────────┤
│ 4   │ Client              │ Creates the originator and the caretaker, edits  │ main()                       │
│     │                     │ the state and asks for undo                      │ (EmailSender)                │
└─────┴─────────────────────┴──────────────────────────────────────────────────┴──────────────────────────────┘
```

### Key point

**Memento** saves and restores an object's state without exposing how that object stores it.
In the example, a user edits a `NotificationDraft` before sending it, and `DraftHistory` lets
them undo a change:

- **Backup:** before an edit, the history asks the draft for a memento and pushes it on a
  stack.
- **Edit:** the client changes the message or the recipient of the draft.
- **Undo:** the history takes the last memento and gives it back to the draft.
- **Restore:** the draft reads the memento and returns to that state.
- **Send:** `EmailSender` sends the draft in its current state.

The draft keeps its encapsulation, because only it knows what a memento contains; the history
just stores them. Python cannot enforce this, so the example relies on private naming, and
TypeScript uses a narrow `IMemento` interface for what the history sees. The cost is memory:
each backup is a copy of the state, so a large state or a long history needs a limit. Undo
restores the draft only; a notification that has already been sent cannot be taken back. Use
this pattern when you need undo or rollback and the state should not be exposed.

### Memento vs Command

- **Command** describes an operation; undo means running the reverse operation.
- **Memento** keeps the previous state; undo means putting it back.

### Memento vs Prototype

- **Prototype** copies an object to create a new, independent one.
- **Memento** copies state to restore the same object later.

### Memento vs Iterator

- **Iterator** walks through a collection and keeps its current position.
- **Memento** can save that position, so the traversal can return to it.
