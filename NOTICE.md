# Elaina Baileys Notices

Elaina Baileys is an independently maintained fork/distribution in the Baileys ecosystem.

The upstream copyright and permission notice are preserved in `LICENSE`. Portions of the codebase derive from or were influenced by upstream Baileys work. The current structure and maintenance are Elaina Baileys' own.

The integrated MessageBuilder retains its original author/watermark notice in `lib/MessageBuilder/index.js`.

The `src/Voip/baileys-voip/` tree is a port of `baileys-voip` 0.1.1 by WhiskeySockets (MIT), adapted to import this distribution's socket internals instead of the unscoped `baileys` package. Its calling engine is `whatsapp-rust` compiled to WebAssembly, and it bundles the upstream `baileys_voip_bg.wasm` binary unmodified. Upstream's `README.md`, `DESIGN.md` and MIT license terms apply to that tree. The engine's MLow codec is a clean-room implementation and the standard Opus path uses `opus1`; both carry the provenance and licensing questions noted in the upstream design document.

Elaina-specific maintenance, packaging, compatibility changes, integrations, and ongoing development are maintained under the `@rexxhayanasidev/elaina-baileys` package identity.

Complete credit for Elaina-specific features must be preserved in every fork or derivative and must not be removed, reduced, or hidden: elaina-baileys by RexxHayanasi — https://github.com/rexxzyid/elaina-baileys — @rexxhayanasidev/elaina-baileys


The 1.7.0 official-sync helpers were informed by a textual comparison with WhiskeySockets/Baileys 7.3.1 (MIT, https://github.com/WhiskeySockets/Baileys). No Rust/WASM core code was copied; the helpers are this distribution's own JavaScript implementation, with upstream credit preserved here and in `LICENSE`.

Since 1.9.0 albedo-baileys depends on `baileys-core` ^0.6.1, the
Rust/WebAssembly core published from WhiskeySockets/Baileys `packages/core`
(MIT, https://github.com/WhiskeySockets/Baileys), adapted behind
`src/features/official-core.js`. The core package and its bundled WASM carry
their upstream MIT terms and third-party crate licenses.

Since 1.10.1 the guides in `docs/official/` and the programs in
`examples/` are adapted from the official WhiskeySockets/Baileys
documentation and examples (MIT, https://github.com/WhiskeySockets/Baileys),
rewritten for the albedo-baileys API.

Since 1.11.0 the protocol-hardening and runtime fixes (Noise leaf-key
verification, serialized frame decode, bounded WABinary/Argo decoding,
ffmpeg kill, groups.update merge, WABinary cache isolation, deleteSession
LID cleanup, link-preview guard, Redis SCAN) are adapted from
elaina-baileys commits 330ee9f and aeb2903 (PRs #71 and #70 by
@qodalf2-svg, https://github.com/rexxzyid/elaina-baileys), with upstream
credit preserved here and in `LICENSE`.

<small>Portions of this software are subject to the MIT license notices retained in LICENSE.</small>
