// Adapted from the official WhiskeySockets/Baileys examples (MIT) for albedo-baileys.
import makeWASocket, { useMultiFileAuthState } from 'albedo-baileys'

// Usage: node examples/group-tools.js <groupJid>
const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)
sock.ev.on('connection.update', async ({ connection }) => {
  if (connection !== 'open') return
  const jid = process.argv[2]
  const meta = await sock.groupMetadata(jid)
  console.log(meta.subject, meta.participants.length, 'members')
  console.log('invite:', 'https://chat.whatsapp.com/' + await sock.groupInviteCode(jid))
})
