<div align="center">

<p><img src="docs/assets/albedo-baileys-banner.svg" alt="albedo-baileys" width="720" /></p>

# albedo-baileys

**A refined WhatsApp Web API library for Node.js**

**مكتبة أنيقة لواجهة واتساب ويب على Node.js**

<p>
  <a href="https://www.npmjs.com/package/albedo-baileys"><img src="https://img.shields.io/npm/v/albedo-baileys?style=flat-square&color=111111&label=npm" alt="npm version" /></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-111111?style=flat-square" alt="Node.js 20 or later" />
  <img src="https://img.shields.io/badge/copyright-%C2%A9%20SIR%20BARHOOM-111111?style=flat-square" alt="Copyright SIR BARHOOM" />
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
| **Call support** | Incoming-call handling, auto-reject, call links, and VoIP audio streaming. |
| **Templates & anti-ban** | Ready Arabic/English templates and human-like send pacing. |
| **Performance** | LRU cache, async memoization, and concurrency limiting built in. |
| **Official core** | Rust/WebAssembly `baileys-core` 0.6.1, lazy-loaded via `albedo-baileys/core`. |
| **Modern runtime** | ESM-first, with TypeScript types included. Requires Node.js 20 or later. |

### What's new in 1.13.0

- **Mobile (primary) transport** — connect over native mobile TCP Noise
  `WA 05 03` with iOS/Android device profiles and a live app-version refresh
  before connecting (`mobile`, `mobileDevice`, `mobileVersion`, `mobileMeta`,
  `refreshVersion`), instead of only the WebSocket companion transport.
- **Native registration** — register a number through the native `/v2` flow:
  X25519 ENC + AES-256-GCM, Android/iOS APK tokens, verification-method
  fallback, captcha challenge, 2FA and canonical-number adoption, with an APK
  material parser and a Play Store downloader.
- **Push and attestation** — FCM/APNs tokens with a push-code listener,
  software/Frida attestation, `integrity_payload`/`gpia` probe answers and
  ACS privatestats.
- **Passkey and primary linking** — passkey companion linking
  (`sendPasskeyResponse`, `sendPasskeyConfirmation`) and primary companion
  approval by code or QR (`approveCompanionCode`, `approveCompanionQr`), with
  a link journal, a primary message store and a HistorySync exporter.
- **Session utilities** — session/version checks and a persistent device
  cache, plus 30 new tests.
- Developed and maintained by ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁.
  Existing bots keep working unchanged; mobile mode is opt-in.

### What's new in 1.12.0

- **WhatsApp Web update** — client revision updated to `1060877666` and WAProto synced with the latest WhatsApp Web, including `forwardedInteractiveA2UiMessage`, `originalMessageId`, new TEE/transparency/link-offer types, Noise certificate data, and updated QueryIds for contact discovery and group join requests.
- **23 new Android Native Flow buttons** — `nativeFlowButton` plus 23 helpers (app link, reminder, voice/video call, view product, appointment, request contact info, location request, and more), with camelCase-to-snake_case wire mapping, `text` becoming `display_text`, clear errors for unknown buttons, and object-button support in `MessageBuilder.Button.addButton`. Some are business/payment buttons and many are Android-only, so they may not render on iPhone or Web.
- Developed and maintained by ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁. Existing bots keep working unchanged.

### What's new in 1.11.0

- **Protocol hardening** — Noise handshake now verifies the leaf certificate static key in constant time, frame decoding is serialized through a queue so frames cannot interleave, WABinary inflation is bounded (`maxOutputLength`, 32 MiB default) with a binary-node depth limit of 64, and the Argo decoder gained depth limits plus forbidden-key rejection (`__proto__`, `constructor`, `prototype`).
- **Runtime fixes** — ffmpeg processes are reliably killed on error/output overflow instead of leaking, buffered `groups.update` events for the same group merge instead of dropping later updates, the WABinary children cache is isolated from caller mutation, `deleteSession` also clears resolved LID addresses, link previews no longer crash on pages without images, and Redis auth `clear()` uses non-blocking `SCAN`/`scanIterator` with glob escaping.
- Developed and maintained by ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁. Existing bots keep working unchanged.

### What's new in 1.10.1

- **Official docs and examples, adapted** — guides adapted from the official WhiskeySockets/Baileys documentation now live in `docs/official/` (connection and pairing, messages and media, groups and newsletters, calls and VoIP, troubleshooting, and migration notes), rewritten for the `albedo-baileys` API and its extra helpers.
- **Runnable examples** — `examples/` ships complete programs adapted from the official examples: a basic command bot, pairing-code login, a template menu, group tools, scheduled anti-ban sending, and a call manager. Run any of them with `node examples/<name>.js`.
- Upstream credit is preserved in `NOTICE.md`; existing bots keep working unchanged.

### What's new in 1.9.0

- **Official Baileys core** — the Rust/WebAssembly core from official WhiskeySockets/Baileys (`packages/core`, published as `baileys-core` 0.6.1) is now a dependency of albedo-baileys and adapted behind a small, lazy-loading layer, so existing bots keep their current protocol path unchanged until they opt in. It covers the binary protocol, Noise session, Signal/libsignal, app-state sync, message-secret crypto, audio waveform/duration, image thumbnails/conversion, and sticker metadata, with SIMD and non-SIMD WASM variants selected at runtime.
- Load it with `loadOfficialCore()`, inspect it with `getOfficialCoreStatus()` / `createOfficialCoreAdapter(core)`, or attach it to a socket with `attachOfficialCore(sock)` (available as `sock.officialCore`). The same entry is exposed as `albedo-baileys/core`. Upstream credit is preserved in `NOTICE.md`.

```js
import { attachOfficialCore, loadOfficialCore } from 'albedo-baileys/core'

const core = await loadOfficialCore()
const adapter = await attachOfficialCore(sock, { core })
console.log(adapter.status())
```

### What's new in 1.8.0

- **Official Baileys sync, second wave** — the remaining compatible surface from official WhiskeySockets/Baileys 7.3.1, adapted in plain JavaScript so existing bots keep working: JID helpers (`isLidJid`, `isPnJid`, `normalizeUserJid`, `normalizeUsername`), message helpers (`unwrapMessage`, `getFutureProofMessage`, `isViewOnceContent`, `wrapContent`, `validatePoll`, `validateEvent`), a public-URL safety guard (`assertPublicHttpUrl`), cache/lock utilities (`TtlCache`, `LiveMap`, `makeBoundedLRU`, `makeLockManager`, `makeMultiKeyMutex`, `mapYielding`), binary helpers (`encodeVarint` / `decodeVarint`), auth-state migration (`migrateAuthState`), and official socket method aliases (`attachOfficialAliases`, e.g. `groupJoinByCode`, `groupMetadataBatch`, `waitForConnectionUpdate`, `markPlayed`).
- The official Rust/WASM/TypeScript core was not copied; protocol features already present in albedo-baileys stay as they are. Upstream credit is preserved in `NOTICE.md`.

### What's new in 1.7.0

- **Official Baileys sync** — compared against official WhiskeySockets/Baileys 7.3.1 and added the missing compatible helpers: `normalizePhoneNumber` / `phoneToJid`, `createReconnectPolicy` (smart backoff, no retry after logout), `createMessageDedupe`, `createScheduledSender` (schedule, cancel, and list messages), `extractMessageText`, and `isStatusJid`.
- **Security policy** — `SECURITY.md` now documents supported versions and private vulnerability reporting.
- Existing bots keep working unchanged; the official Rust/WASM core was not copied. Upstream credit is preserved in `NOTICE.md`.

```js
import { createReconnectPolicy, createScheduledSender, phoneToJid } from 'albedo-baileys'

const policy = createReconnectPolicy()
if (policy.shouldRetry(statusCode, attempt)) await sleep(policy.nextDelay(attempt))
const scheduler = createScheduledSender(sock)
await scheduler.schedule(phoneToJid('01001234567', { defaultCountryCode: '20' }), { text: 'أهلًا' }, Date.now() + 3600000)
```

### What's new in 1.6.0

- **Call support** — `createCallManager(sock, { autoReject, onIncoming, voip })` tracks incoming calls, can auto-reject them, sends voice/video call links, and streams audio into a call through an injected VoIP adapter (see the `albedo-baileys/voip` entry).
- **Ready templates** — `templates.message('welcomeAr', { name, place })` and `createTemplateStore()` give built-in Arabic/English welcome, goodbye, help, and order messages, `{{variable}}` rendering, and numbered menu builders.
- **Anti-ban pacing** — `createAntiBan({ maxPerMinute, typing })` queues sends with human-like jittered delays, a per-minute cap, and per-chat cooldowns, reducing spam-like patterns. It is not a guarantee against WhatsApp enforcement.
- **Performance helpers** — `LRUCache` / `createCache`, `memoizeAsync`, `createLimiter`, `debounce`, and `throttle` keep hot data cached, dedupe repeated async work, and bound concurrency to protect RAM and CPU.

```js
import { createCallManager, createAntiBan, templates } from 'albedo-baileys'

const calls = createCallManager(sock, { autoReject: true })
const safeSend = createAntiBan({ maxPerMinute: 20, typing: true }).wrapSend(sock)
await safeSend(jid, templates.message('welcomeAr', { name: 'Barhoum', place: 'Albedo' }))
```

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
| **دعم المكالمات** | متابعة المكالمات الواردة والرفض التلقائي وروابط المكالمات وتشغيل الصوت. |
| **قوالب وحماية** | قوالب عربي/إنجليزي جاهزة وإرسال بتأخير ذكي ضد نمط السبام. |
| **أداء** | كاش LRU ومنع تكرار الشغل وتحديد التزامن مدمجين. |
| **الكور الرسمي** | `baileys-core` 0.6.1 بـRust/WebAssembly، بيتحمّل عند الحاجة من `albedo-baileys/core`. |
| **بيئة حديثة** | ESM أولًا مع أنواع TypeScript مدمجة، وتتطلب Node.js 20 أو أحدث. |

### جديد إصدار 1.13.0

- **اتصال كموبايل (حساب أساسي)** — الاتصال عبر نقل TCP موبايل أصلي Noise
  `WA 05 03` ببروفايلات جهاز iOS/Android وتحديث نسخة التطبيق حي قبل الاتصال
  (`mobile` و`mobileDevice` و`mobileVersion` و`mobileMeta` و`refreshVersion`)،
  بدل اتصال الويب كجهاز مرتبط بس.
- **تسجيل أصلي** — تسجيل رقم عبر تدفق `/v2` الأصلي: تشفير X25519 مع
  AES-256-GCM، وتوكنات APK أندرويد/iOS، وبدائل لطرق التحقق، وتحدي كابتشا،
  وتحقق بخطوتين، واعتماد الرقم الأساسي، مع محلّل مواد APK ومنزّل Play Store.
- **إشعارات وattestation** — توكنات FCM/APNs ومستمع أكواد push، وattestation
  برمجي/Frida، وردود على فحوص `integrity_payload` و`gpia`، وACS privatestats.
- **Passkey وربط أساسي** — ربط جهاز مرتبط بـpasskey
  (`sendPasskeyResponse` و`sendPasskeyConfirmation`) وموافقة الحساب الأساسي
  على ربط جهاز بكود أو QR (`approveCompanionCode` و`approveCompanionQr`)،
  مع سجل ربط ومخزن رسايل أساسي ومصدّر HistorySync.
- **أدوات جلسة** — فحص جلسة ونسخة وكاش جهاز ثابت، و30 اختبارًا جديدًا.
- من تطوير وصيانة ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁،
  والبوتات الحالية شغالة زي ما هي، ووضع الموبايل اختياري.

### جديد إصدار 1.12.0

- **تحديث واتساب ويب** — إصدار العميل بقى `1060877666` وWAProto اتزامن مع أحدث واتساب ويب، بحقول جديدة زي `forwardedInteractiveA2UiMessage` و`originalMessageId` وأنواع TEE والشفافية وعروض الربط، واستكمال بيانات شهادة Noise، وتحديث QueryIds لاكتشاف جهات الاتصال وطلبات الانضمام للمجموعات.
- **23 زر Native Flow أندرويد جديد** — دالة `nativeFlowButton` و23 دالة مساعدة (فتح تطبيق، تذكير، مكالمة صوت/فيديو، عرض منتج، مواعيد، طلب بيانات تواصل أو موقع، وغيرها)، بتحويل أسماء الإعدادات لصيغة واتساب، و`text` بتبقى `display_text`، وخطأ واضح للزر المجهول، ودعم تمرير الزر كأوبجكت في `MessageBuilder.Button.addButton`. بعضها أزرار بيزنس ودفع وكتير منها أندرويد بس، فممكن ما تظهرش على آيفون أو الويب.
- من تطوير وصيانة ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁، والبوتات الحالية شغالة زي ما هي.

### جديد إصدار 1.11.0

- **تقوية البروتوكول** — مصافحة Noise بقت تتحقق من مفتاح شهادة الخادم بزمن ثابت، وفك الفريمات بقى بالترتيب في طابور عشان مفيش رسائل تتلخبط، وفك ضغط WABinary بقى بحد أقصى للحجم (32 ميجا افتراضيًا) وعمق 64، ومفكك Argo بقى له حد عمق وبيمنع المفاتيح الخطيرة (`__proto__` و`constructor` و`prototype`).
- **إصلاحات تشغيل** — عمليات ffmpeg بتتقتل صح عند الخطأ أو تجاوز الحجم بدل ما تعلّق وتاكل رام، تحديثات المجموعات المتجمعة بتندمج من غير ما تضيع، كاش WABinary بقى معزول عن تعديلات المستدعي، حذف الجلسة بينضف عناوين LID كمان، معاينة الروابط ما بتقعش لو الصفحة من غير صورة، ومسح Redis بقى بـ`SCAN` غير الحاجب.
- من تطوير وصيانة ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁، والبوتات الحالية شغالة زي ما هي.

### جديد إصدار 1.10.1

- **توثيق وأمثلة رسمية مكيّفة** — أدلة مأخوذة من توثيق Baileys الرسمية ومكتوبة على API مكتبة albedo-baileys في `docs/official/`: الاتصال والربط، الرسائل والوسائط، المجموعات والقنوات، المكالمات، حل المشاكل، وملاحظات الترحيل.
- **أمثلة جاهزة للتشغيل** — مجلد `examples/` فيه برامج كاملة: بوت أوامر، ربط بكود، قائمة قوالب، أدوات مجموعات، إرسال مجدول بحماية من الحظر، ومدير مكالمات.
- حقوق المصدر محفوظة في `NOTICE.md`، والبوتات الحالية تفضل شغالة من غير تغيير.

### جديد إصدار 1.9.0

- **الكور الرسمي** — كور Rust/WebAssembly من مكتبة Baileys الرسمية (`packages/core`، المنشور باسم `baileys-core` إصدار 0.6.1) بقى جزء من albedo-baileys ومتكيّف بطبقة تحميل كسولة صغيرة، فالبوتات الحالية تفضل على مسارها الحالي من غير تغيير لحد ما تختار تستخدمه. بيغطي البروتوكول الثنائي وجلسة Noise وSignal/libsignal ومزامنة حالة التطبيق وتشفير سر الرسالة وموجة الصوت ومدته ومصغرات الصور وتحويلها وبيانات الملصقات، مع نسخ WASM بـSIMD ومن غيرها بتتختار وقت التشغيل.
- حمّله بـ`loadOfficialCore()`، وافحصه بـ`getOfficialCoreStatus()` أو `createOfficialCoreAdapter(core)`، أو اربطه بالسوكت بـ`attachOfficialCore(sock)` وهيبقى متاح كـ`sock.officialCore`. نفس المدخل متاح كـ`albedo-baileys/core`، وحقوق المصدر محفوظة في `NOTICE.md`.

### جديد إصدار 1.8.0

- **مزامنة رسمية، الدفعة التانية** — باقي سطح مكتبة Baileys الرسمية 7.3.1 المتوافق، متكيّف بجافاسكريبت عادية عشان البوتات الحالية تفضل شغالة: مساعدات JID وأسماء مستخدمين، فك تغليف الرسائل والتحقق من الاستطلاعات والأحداث، حماية الروابط العامة، كاش وأقفال، ترحيل جلسة تسجيل الدخول، وأسماء دوال رسمية بديلة على السوكت.
- الكور الرسمي Rust/WASM/TypeScript ما اتنسخش؛ المميزات البروتوكولية الموجودة أصلًا في albedo-baileys زي ما هي، وحقوق المصدر محفوظة في `NOTICE.md`.

### جديد إصدار 1.7.0

- **مزامنة مع Baileys الرسمية** — قارنّا المكتبة بالرسمية WhiskeySockets/Baileys 7.3.1 وضفنا الناقص المتوافق: تطبيع أرقام الهاتف وتحويلها لـJID، سياسة إعادة اتصال ذكية بتأخير متزايد ومن غير إعادة بعد تسجيل الخروج، منع تكرار الرسائل، جدولة إرسال الرسائل وإلغاؤها وعرضها، واستخراج نص الرسالة.
- **سياسة أمان** — ملف `SECURITY.md` بيشرح الإصدارات المدعومة والإبلاغ الخاص عن الثغرات.
- البوتات الحالية شغالة زي ما هي من غير تغيير؛ كور Rust/WASM الرسمي ما اتنسخش، وحقوق المصدر محفوظة في `NOTICE.md`.

### جديد إصدار 1.6.0

- **دعم المكالمات** — `createCallManager` بيتابع المكالمات الواردة، يقدر يرفضها تلقائيًا، يبعت روابط مكالمة صوت/فيديو، ويشغّل صوت جوه المكالمة عن طريق محوّل VoIP (مدخل `albedo-baileys/voip`).
- **قوالب جاهزة** — رسائل ترحيب ووداع ومساعدة وطلبات بالعربي والإنجليزي، مع متغيرات `{{name}}` وبناء قوائم مرقمة، عن طريق `templates` و`createTemplateStore`.
- **حماية من الحظر** — `createAntiBan` بيبعت بتأخير ذكي شبه البشري وحد أقصى في الدقيقة وتهدئة لكل محادثة، فيقلل نمط الإرسال المزعج. دي حماية مساعدة ومش ضمان ضد حظر واتساب.
- **أداء أسرع** — كاش LRU، و`memoizeAsync` لمنع تكرار الشغل، و`createLimiter` لتحديد التزامن وحماية الرام والمعالج.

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

### © 2026 ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁

**albedo-baileys** is developed and maintained by **ꜱɪʀ ʙᴀʀʜᴏᴏᴍ (Ibrahim)**, leader of **⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁**.

Copyright © 2026 ꜱɪʀ ʙᴀʀʜᴏᴏᴍ. All rights to the albedo-baileys name, identity, and original work in this project belong to its author.

See [LICENSE](LICENSE) for the license terms and [NOTICE.md](NOTICE.md) for third-party notices.
