# Domain glossary

> Extracted from the code on 2026-12-03. Meanings are drafted, **not yet confirmed by the owner**.

| Term | Code identifier | Means | Not to be confused with |
|------|-----------------|-------|-------------------------|
| Notification | `Notification`, `INotification` | a message to be delivered; in some patterns also the object that drives delivery | the delivery channel |
| Sender | `Sender` / `ISender` | the thing that delivers a message over one channel | the person who writes it |
| Recipient | `Recipient`, `RecipientType` | who receives it, identified by email or phone number | |
| Email / SMS / WhatsApp sender | `EmailSender`, `SmsSender`, `WhatsappSender` | a concrete Sender for that channel; prints instead of sending | a real integration |
