# Changelog

## 1.13.0

- **Mobile primary transport** — native mobile TCP Noise `WA 05 03` with
  iOS/Android device profiles and live version refresh before connecting.
- **Native `/v2` registration** — X25519 ENC + AES-256-GCM, Android/iOS APK
  tokens, verification fallback, captcha, 2FA, canonical-number adoption,
  APK material parser and Play Store downloader.
- **Push/attestation** — FCM/APNs tokens and push-code listener,
  software/Frida attestation, `integrity_payload`/`gpia` probe answers,
  ACS privatestats.
- **Passkey + primary linking** — passkey companion linking, primary
  companion approval by code/QR, link journal, primary message store and
  HistorySync exporter; session/version utilities and persistent device
  cache; 30 new tests.
- Adapted from the upstream `feat/android-companion` update. Upstream
  credit preserved in `NOTICE.md`/`LICENSE`; copyright of ꜱɪʀ ʙᴀʀʜᴏᴏᴍ —
  ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁ stays prominent. Mobile mode is opt-in; existing
  companion bots are unchanged.

## 1.12.0

- **WhatsApp Web update** — client revision `1060877666`, WAProto synced
  (`forwardedInteractiveA2UiMessage`, `originalMessageId`, TEE/transparency/
  link-offer types, Noise certificate data, QueryIds for contact discovery
  and group join requests), plus `src/Types/Mex.js` and message-build updates.
- **23 new Android Native Flow buttons** — `nativeFlowButton` plus 23 helpers
  with camelCase-to-snake_case wire mapping, typed fallback in
  `buildNativeFlowButton`, object-button support in
  `MessageBuilder.Button.addButton`, typings, public API snapshot, tests, and
  a `verifyargo` fix.
- Adapted from upstream native-flow/WA-update commits. Upstream credit
  preserved in `NOTICE.md`/`LICENSE`; copyright of ꜱɪʀ ʙᴀʀʜᴏᴏᴍ —
  ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁ stays prominent.

## 1.11.0

- **Protocol hardening** — constant-time Noise leaf-certificate static-key
  verification, serialized frame-decode queue, bounded WABinary inflation
  (`maxOutputLength`, 32 MiB default, node depth 64), and Argo decoder depth
  limits with forbidden-key rejection (`__proto__`, `constructor`,
  `prototype`).
- **Runtime fixes** — ffmpeg kill leak on error/overflow, buffered
  `groups.update` merging, WABinary cache isolation, `deleteSession` LID
  cleanup, link-preview guard for imageless pages, and Redis `clear()` via
  non-blocking SCAN/scanIterator with glob escaping.
- Adapted from elaina-baileys commits `330ee9f` and `aeb2903`
  (PRs #71 and #70 by @qodalf2-svg). Upstream credit preserved in
  `NOTICE.md`.
- Tests in `test/transport-protocol-hardening.test.js` and
  `test/runtime-media-buffer-auth.test.js`.

## 1.10.1

- **Official docs and examples, adapted** — guides adapted from the official
  WhiskeySockets/Baileys documentation (MIT) in `docs/official/`: connection
  and pairing, messages and media, groups and newsletters, calls and VoIP,
  troubleshooting, and migration notes, rewritten for the albedo-baileys API.
- **Runnable examples** in `examples/`, adapted from the official examples:
  basic command bot, pairing-code login, template menu, group tools,
  scheduled anti-ban sending, and call manager.
- `package.json` now ships `examples/` and `docs/official/` in the tarball.
  Upstream credit: WhiskeySockets/Baileys (MIT), see `NOTICE.md`.

## 1.9.0

- **Official Baileys core** — added the Rust/WebAssembly core from official
  WhiskeySockets/Baileys `packages/core` as the `baileys-core` ^0.6.1
  dependency, adapted behind a lazy-loading layer in
  `src/features/official-core.js` and exposed as `albedo-baileys/core`:
  `loadOfficialCore`, `getOfficialCoreStatus`, `createOfficialCoreAdapter`,
  and `attachOfficialCore` (sets `sock.officialCore`). Covers binary
  protocol, Noise, Signal/libsignal, app-state sync, message-secret crypto,
  audio waveform/duration, image thumbnails/conversion, and sticker
  metadata. Existing bots keep their current protocol path until they opt
  in. Upstream credit: WhiskeySockets/Baileys (MIT), see `NOTICE.md`.
- Tests in `test/official-core.test.js`.

## 1.8.0

- **Official Baileys sync, second wave** — remaining compatible surface from
  official WhiskeySockets/Baileys 7.3.1 adapted in plain JavaScript: JID and
  username helpers, message unwrap/validation helpers, `assertPublicHttpUrl`
  safety guard, `TtlCache`/`LiveMap`/lock utilities, varint helpers,
  `migrateAuthState`, and `attachOfficialAliases` for official socket method
  names. The Rust/WASM/TypeScript core was not copied, so existing bots keep
  working unchanged. Upstream credit: WhiskeySockets/Baileys (MIT), see
  `NOTICE.md`.
- Tests in `test/official-sync-2.test.js`.

## 1.7.0

- **Official Baileys sync** — compared textually against the official
  WhiskeySockets/Baileys 7.3.1 monorepo and ported the missing compatible
  helpers: `normalizePhoneNumber` / `phoneToJid`, `createReconnectPolicy`
  (exponential backoff, no retry after logout/replaced/bad-session),
  `createMessageDedupe`, `createScheduledSender` (schedule/cancel/list),
  `extractMessageText`, and `isStatusJid`. The official Rust/WASM core and
  TypeScript monorepo architecture were not copied, so existing bots keep
  working unchanged. Upstream credit: WhiskeySockets/Baileys (MIT), see
  `NOTICE.md`.
- **Security policy** — added `SECURITY.md` with supported-version and
  private reporting guidance.
- Tests for the new helpers in `test/official-sync.test.js`.

## 1.6.0

- **Call support** — `createCallManager` / `attachCallSupport`: incoming-call
  tracking, optional auto-reject, voice/video call-link messages, and audio
  streaming into a call through an injected VoIP adapter
  (`albedo-baileys/voip`).
- **Ready templates** — `templates` / `createTemplateStore` /
  `renderTemplate`: built-in Arabic and English welcome, goodbye, help, and
  order messages with `{{variable}}` placeholders, plus numbered menu
  building.
- **Anti-ban pacing** — `createAntiBan`: queued sending with human-like
  jittered delays, a per-minute cap, per-chat cooldowns, and optional typing
  presence. Reduces spam-like patterns; not a guarantee against WhatsApp
  enforcement.
- **Performance helpers** — `LRUCache` / `createCache`, `memoizeAsync`
  (with in-flight dedupe), `createLimiter`, `debounce`, and `throttle`.

## 1.5.4

- Channel link fallback: offer and external-ad-reply cards now point to the
  ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁ channel when no URL is provided.

## 1.5.3

- Refined, ordered English/Arabic README and package description.
