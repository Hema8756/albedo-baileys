// Adapted from the official WhiskeySockets/Baileys examples (MIT) for albedo-baileys.
import makeWASocket, { useMultiFileAuthState, createAntiBan, createScheduledSender, phoneToJid } from 'albedo-baileys'

const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)
sock.ev.on('connection.update', async ({ connection }) => {
  if (connection !== 'open') return
  const safeSend = createAntiBan({ maxPerMinute: 20, typing: true }).wrapSend(sock)
  const scheduler = createScheduledSender({ sendMessage: safeSend })
  const jid = phoneToJid('01001234567', { defaultCountryCode: '20' })
  await scheduler.schedule(jid, { text: 'أهلًا، دي رسالة مجدولة' }, Date.now() + 60000)
  console.log('scheduled:', scheduler.list())
})
