# Changelog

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
