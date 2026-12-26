# Messages and media

```js
await sock.sendMessage(jid, { text: 'أهلًا' })
await sock.sendMessage(jid, { image: { url: 'https://example.com/a.jpg' }, caption: 'صورة' })
await sock.sendMessage(jid, { document: { url: 'https://example.com/a.pdf' }, mimetype: 'application/pdf', fileName: 'a.pdf' })
await sock.sendMessage(jid, { poll: { name: 'اختيارك؟', values: ['أ', 'ب'], selectableCount: 1 } })
```

Reading incoming text: use `extractMessageText(message)` instead of digging
through `conversation` / `extendedTextMessage` yourself. For bulk sends use
`createAntiBan(...).wrapSend(sock)` so sends are paced like a human; it
reduces spam-like patterns but is not a guarantee against enforcement.
Interactive buttons, lists and carousels are built with the integrated
MessageBuilder — see `docs/en/builder.md`.
