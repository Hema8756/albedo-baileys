# Migration notes

Coming from official Baileys or another fork:

1. `npm install albedo-baileys` and change imports to `albedo-baileys`.
2. Existing sessions keep working; no re-pairing is required.
3. `makeWASocket`, `useMultiFileAuthState` and `DisconnectReason` keep
   their names and behaviour.
4. MessageBuilder is integrated: remove any separate builder package.
5. New helpers are opt-in: `createReconnectPolicy`, `createAntiBan`,
   `templates`, `createCallManager`, `loadOfficialCore`.
