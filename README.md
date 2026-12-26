<div align="center">

<h1>🖤 albedo-baileys</h1>

<p><em>مكتبة WhatsApp Web API قوية وأنيقة، بتاعة <b>ꜱɪʀ ʙᴀʀʜᴏᴏᴍ</b> — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁</em></p>
<p><em>A powerful, elegant WhatsApp Web API library by <b>ꜱɪʀ ʙᴀʀʜᴏᴏᴍ</b> — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁</em></p>

<p>
  <img src="https://img.shields.io/badge/license-MIT-success?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js >= 20" />
  <img src="https://img.shields.io/badge/MessageBuilder-v4.7-7F5AF0?style=for-the-badge" alt="MessageBuilder v4.7" />
  <img src="https://img.shields.io/badge/WhatsApp-Web%20API-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Web API" />
</p>

</div>

---

> [!IMPORTANT]
> **albedo-baileys** is an unofficial WhatsApp Web API library. It is not affiliated with, authorized, maintained, sponsored, or endorsed by WhatsApp or Meta. Use it responsibly and in compliance with WhatsApp's Terms of Service and all applicable laws.

## ✨ المميزات | Features

- 🧩 **MessageBuilder مدمج** — أزرار، قوائم، Carousel، وAIRich
- 🔘 **رسائل تفاعلية** — Buttons / ButtonV2 / Native Flow / List Messages
- 🎠 **Carousel** — بطاقات متعددة بصور وأزرار
- 📦 **Sticker Packs** — إرسال حزم ملصقات كاملة
- 🔐 **جلسات مرنة** — حفظ حالة الاتصال وربط برقم الهاتف (Pairing Code)
- ⚡ **أداء سريع** — Node.js 20+
- 🛠️ **توافق مستمر** — تحديثات أول بأول مع WhatsApp Web

## 📥 التثبيت | Installation

```bash
npm install github:Hema8756/albedo-baileys
```

## 🚀 بداية سريعة | Quick Start

```js
import makeWASocket, { useMultiFileAuthState } from 'albedo-baileys'

const { state, saveCreds } = await useMultiFileAuthState('session')
const sock = makeWASocket({ auth: state, printQRInTerminal: true })
sock.ev.on('creds.update', saveCreds)
sock.ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') console.log('🖤 Albedo connected!')
})
```

## 🗺️ خطتنا | Roadmap

- [ ] نشر `albedo-baileys` على npm
- [ ] إزالة رابط DONATE_URL الافتراضي من الرسائل
- [ ] تحديثات وتوافق مستمر مع WhatsApp Web
- [ ] توثيق عربي كامل وأمثلة جاهزة
- [ ] تحسينات خاصة لبوت Albedo

## 📄 الرخصة | License

[MIT](LICENSE)

© إبراهيم ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁

<small>Portions of this software are subject to the MIT license notices retained in LICENSE / NOTICE.</small>

---

<div align="center">

**🖤 albedo-baileys — by ꜱɪʀ ʙᴀʀʜᴏᴏᴍ ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁**

</div>
