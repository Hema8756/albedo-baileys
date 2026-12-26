// Adapted from the official WhiskeySockets/Baileys examples (MIT) for albedo-baileys.
import makeWASocket, { useMultiFileAuthState } from 'albedo-baileys'

// Usage: node examples/pairing-code.js 2010xxxxxxxx
const phone = process.argv[2]
if (!phone) { console.error('pass your number, international format, digits only'); process.exit(1) }
const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state })
sock.ev.on('creds.update', saveCreds)
if (!sock.authState.creds.registered) {
  await new Promise((r) => setTimeout(r, 3000))
  console.log('pairing code:', await sock.requestPairingCode(phone))
}
sock.ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') console.log('connected')
})
