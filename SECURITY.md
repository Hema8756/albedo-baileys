# Security Policy

## Supported versions

Only the latest published `albedo-baileys` release receives security fixes.
Please upgrade before reporting an issue that may already be fixed.

## Reporting a vulnerability

Do not open a public issue for a security problem. Contact the maintainer
privately through the GitHub repository owner profile
(https://github.com/Hema8756) with a description, affected version, and steps
to reproduce. Please allow reasonable time for a fix before public disclosure.

## Scope notes

- This library connects as a WhatsApp linked device. Never share session
  files, pairing codes, or auth state; anyone holding them can impersonate
  the account.
- Keep Node.js 20 or newer and update dependencies regularly.
- Upstream security work by WhiskeySockets/Baileys (MIT) is credited in
  `NOTICE.md`; protocol-level fixes are synced when they apply to this
  distribution.
