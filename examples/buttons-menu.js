// Adapted from the official WhiskeySockets/Baileys examples (MIT) for albedo-baileys.
import makeWASocket, { useMultiFileAuthState, templates } from 'albedo-baileys'

// Sends a welcome template; see docs/en/builder.md for buttons/lists/carousel.
const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)
sock.ev.on('connection.update', async ({ connection }) => {
  if (connection !== 'open') return
  const jid = process.argv[2]
  if (jid) await sock.sendMessage(jid, templates.message('welcomeAr', { name: 'صديقي', place: 'Albedo' }))
})
