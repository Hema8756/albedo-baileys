<div align="center">

# albedo-baileys

**A refined WhatsApp Web API library for Node.js**

**مكتبة أنيقة لواجهة واتساب ويب على Node.js**

<p>
  <a href="https://www.npmjs.com/package/albedo-baileys"><img src="https://img.shields.io/npm/v/albedo-baileys?style=flat-square&color=111111&label=npm" alt="npm version" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-111111?style=flat-square" alt="Node.js 20 or later" />
  <img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license" />
</p>

<p>
  <a href="#english">English</a> ·
  <a href="#العربية">العربية</a> ·
  <a href="https://www.npmjs.com/package/albedo-baileys">npm</a> ·
  <a href="https://github.com/Hema8756/albedo-baileys/issues">Issues</a>
</p>

</div>

---

## English

### Overview

**albedo-baileys** is a carefully maintained WhatsApp Web API library with a built-in MessageBuilder, rich interactive messages, and modern multi-device support. It is designed for developers who want a clean foundation for WhatsApp bots and automation — without giving up control.

### Highlights

| Capability | Description |
| --- | --- |
| **MessageBuilder** | Build buttons, lists, carousels, and rich messages with a clear, expressive API. |
| **Interactive messages** | Buttons, ButtonV2, native-flow messages, and list messages. |
| **Carousel** | Multi-card messages with images, text, and actions. |
| **Sticker packs** | Send complete sticker packs as a single message. |
| **Flexible sessions** | Persistent auth state with QR or pairing-code sign-in. |
| **Modern runtime** | ESM-first, with TypeScript types included. Requires Node.js 20 or later. |

### Installation

```bash
npm install albedo-baileys
```

### Quick start

```js
import makeWASocket, { useMultiFileAuthState } from 'albedo-baileys'

const { state, saveCreds } = await useMultiFileAuthState('session')

const sock = makeWASocket({
  auth: state,
  printQRInTerminal: true,
})

sock.ev.on('creds.update', saveCreds)

sock.ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') {
    console.log('albedo-baileys connected')
  }
})
```

### Project direction

- Keep compatibility current with WhatsApp Web.
- Refine the MessageBuilder experience and its documentation.
- Expand practical examples in English and Arabic.
- Improve the Albedo bot experience built on this library.

### Disclaimer

albedo-baileys is an unofficial library. It is not affiliated with, authorized, maintained, sponsored, or endorsed by WhatsApp or Meta. Use it responsibly and in compliance with WhatsApp's Terms of Service and all applicable laws.

---

## العربية

<div dir="rtl">

### نظرة عامة

**albedo-baileys** مكتبة مُصانة بعناية لواجهة واتساب ويب، فيها MessageBuilder مدمج ورسائل تفاعلية غنية ودعم حديث لتعدد الأجهزة. صُممت للمطورين الذين يريدون أساسًا نظيفًا لبوتات واتساب والأتمتة، مع بقاء التحكم الكامل في أيديهم.

### أبرز المميزات

| الإمكانية | الوصف |
| --- | --- |
| **MessageBuilder** | بناء الأزرار والقوائم والـCarousel والرسائل الغنية بواجهة واضحة ومعبّرة. |
| **رسائل تفاعلية** | أزرار وButtonV2 ورسائل Native Flow وقوائم تفاعلية. |
| **Carousel** | رسائل متعددة البطاقات بالصور والنصوص والإجراءات. |
| **حزم الملصقات** | إرسال حزمة ملصقات كاملة في رسالة واحدة. |
| **جلسات مرنة** | حفظ حالة الاتصال مع تسجيل الدخول برمز QR أو كود الربط. |
| **بيئة حديثة** | ESM أولًا مع أنواع TypeScript مدمجة، وتتطلب Node.js 20 أو أحدث. |

### التثبيت

</div>

```bash
npm install albedo-baileys
```

<div dir="rtl">

### بداية سريعة

</div>

```js
import makeWASocket, { useMultiFileAuthState } from 'albedo-baileys'

const { state, saveCreds } = await useMultiFileAuthState('session')

const sock = makeWASocket({
  auth: state,
  printQRInTerminal: true,
})

sock.ev.on('creds.update', saveCreds)

sock.ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') {
    console.log('albedo-baileys connected')
  }
})
```

<div dir="rtl">

### اتجاه المشروع

- الحفاظ على التوافق المستمر مع واتساب ويب.
- تطوير تجربة MessageBuilder وتوثيقها.
- توسيع الأمثلة العملية بالعربية والإنجليزية.
- تحسين تجربة بوت Albedo المبني على هذه المكتبة.

### تنبيه

هذه مكتبة غير رسمية، وليست تابعة لواتساب أو Meta ولا معتمدة منهما. استخدمها بمسؤولية وبما يتوافق مع شروط خدمة واتساب والقوانين المعمول بها.

</div>

---

## License

[MIT](LICENSE)

© ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁

<small>Portions of this software are subject to the MIT license notices retained in LICENSE / NOTICE.</small>
