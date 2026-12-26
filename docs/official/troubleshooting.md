# Troubleshooting

- **Logged out / 401:** the session was invalidated. Delete the session
  folder and pair again; do not reconnect in a loop.
- **Connection replaced / 440:** another instance took over the same
  session. Run one process per session.
- **QR expired:** restart and scan the fresh code quickly.
- **Messages not arriving:** check `messages.upsert` type is `notify`,
  ignore your own `fromMe` messages, and dedupe with
  `createMessageDedupe()` after reconnects.
- **Rate limits:** pace bulk sends with `createAntiBan`; never blast.
- **Old Node:** albedo-baileys requires Node.js 20 or later.
