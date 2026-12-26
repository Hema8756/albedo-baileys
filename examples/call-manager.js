// Adapted from the official WhiskeySockets/Baileys examples (MIT) for albedo-baileys.
import makeWASocket, { useMultiFileAuthState, createCallManager } from 'albedo-baileys'

const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)
const calls = createCallManager(sock, {
  autoReject: true,
  onIncoming: (call) => console.log('rejected incoming call from', call.from),
})
sock.ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') console.log('connected, call manager active', !!calls)
})
