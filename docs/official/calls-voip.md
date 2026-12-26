# Calls and VoIP

```js
import { createCallManager } from 'albedo-baileys'

const calls = createCallManager(sock, {
  autoReject: true,
  onIncoming: (call) => console.log('incoming call', call.from),
})
```

The call manager tracks incoming calls, can auto-reject them, and sends
voice/video call links. Streaming audio into a live call goes through the
VoIP adapter entry (`albedo-baileys/voip`) and needs a second paired
account in most setups; keep entry manual and admin-only in group bots.
