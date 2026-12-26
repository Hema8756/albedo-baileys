# Groups and newsletters

```js
const meta = await sock.groupMetadata(groupJid)
await sock.groupParticipantsUpdate(groupJid, [userJid], 'promote')
const invite = await sock.groupInviteCode(groupJid)
```

Newsletters (channels) support creation, following, reactions, polls and
admin invites through the newsletter methods documented in
`docs/en/newsletter.md`. Always resolve a member's real phone JID before
acting on a LID address; the JID helpers (`isLidJid`, `normalizeUserJid`,
`phoneToJid`) cover the common cases.
