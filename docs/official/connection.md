# Connection and pairing

```js
import makeWASocket, { useMultiFileAuthState, DisconnectReason, createReconnectPolicy } from 'albedo-baileys'

const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)

const policy = createReconnectPolicy()
let attempt = 0
sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
  if (connection === 'open') { attempt = 0; console.log('connected') }
  if (connection === 'close') {
    const code = lastDisconnect?.error?.output?.statusCode
    if (code === DisconnectReason.loggedOut) console.log('logged out: delete session and pair again')
    else if (policy.shouldRetry(code, attempt)) setTimeout(start, policy.nextDelay(attempt++))
  }
})
```

Pairing code instead of QR: create the socket, wait for the connection to
start, then `await sock.requestPairingCode(phoneNumber)` with the number in
international format, digits only. Never share the `session` folder: it is
the logged-in device.
