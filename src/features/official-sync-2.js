/* Albedo Baileys — second wave of helpers adapted from the official
   Baileys feature surface. Upstream: WhiskeySockets/Baileys (MIT),
   see NOTICE.md and LICENSE. Implemented in plain JS so existing
   bots keep working; no Rust/WASM/TypeScript core is copied. */

export const OFFICIAL_BAILEYS_SYNC_2 = Object.freeze({
    upstream: 'WhiskeySockets/Baileys',
    upstreamVersion: '7.3.1',
    syncedIn: '1.8.0'
});

/* ---- constants (official Defaults / limits) ---- */
export const MESSAGE_EDIT_WINDOW_SECONDS = 15 * 60;
export const MAX_STICKERS_PER_PACK = 60;
export const MAX_STICKER_PACK_EMOJIS = 3;
export const MAX_STATUS_MENTIONS = 5;
export const MAX_REPORTED_MESSAGES = 5;
export const GROUP_HISTORY_MESSAGE_COUNT_LIMIT = 100;
export const OFFLINE_BATCH_SIZE = 100;
export const OFFLINE_BATCH_DEBOUNCE_MS = 1000;

/* ---- JID helpers ---- */
export function isLidJid(jid) {
    return typeof jid === 'string' && jid.endsWith('@lid');
}
export function isPnJid(jid) {
    return typeof jid === 'string' && (jid.endsWith('@s.whatsapp.net') || jid.endsWith('@c.us'));
}
export function isGroupJid(jid) {
    return typeof jid === 'string' && jid.endsWith('@g.us');
}
export function isNewsletterJid(jid) {
    return typeof jid === 'string' && jid.endsWith('@newsletter');
}
export function isBotJid(jid) {
    return typeof jid === 'string' && (jid.endsWith('@bot') || jid.split('@')[0].split(':')[0] === '13135550002');
}
export function isCommunityGroupJid(jid) {
    return isGroupJid(jid);
}
export function normalizeUserJid(jid) {
    if (!jid || typeof jid !== 'string') return null;
    const [userPart, domain = 's.whatsapp.net'] = jid.trim().split('@');
    const user = userPart.split(':')[0].replace(/[^\d]/g, '');
    if (!user) return null;
    const host = domain === 'c.us' ? 's.whatsapp.net' : domain;
    return `${user}@${host}`;
}
export function normalizeStatusPoster(jid) {
    return normalizeUserJid(jid);
}
export function jidUser(jid) {
    return typeof jid === 'string' ? jid.split('@')[0].split(':')[0] : null;
}
export function jidDomain(jid) {
    return typeof jid === 'string' && jid.includes('@') ? jid.split('@')[1] : null;
}

/* ---- username helpers ---- */
export function normalizeUsername(input) {
    if (!input) return null;
    const name = String(input).trim().replace(/^@/, '').toLowerCase();
    return /^[a-z0-9._]{3,30}$/.test(name) ? name : null;
}
export function isUsernameKey(key) {
    return !!key && typeof key === 'object' && ('username' in key || 'usernameKey' in key);
}

/* ---- message content helpers ---- */
const WRAPPER_KEYS = [
    'ephemeralMessage',
    'viewOnceMessage',
    'viewOnceMessageV2',
    'viewOnceMessageV2Extension',
    'documentWithCaptionMessage',
    'editedMessage',
    'deviceSentMessage'
];
export function unwrapMessage(message) {
    let m = message?.message || message || {};
    for (let depth = 0; depth < 8; depth++) {
        const key = WRAPPER_KEYS.find((k) => m?.[k]?.message);
        if (!key) break;
        m = m[key].message;
    }
    return m;
}
export function getFutureProofMessage(message) {
    return unwrapMessage(message);
}
export function unwrapDeviceSentMessage(message) {
    const m = message?.message || message || {};
    return m.deviceSentMessage?.message || m;
}
export function isViewOnceContent(message) {
    const m = message?.message || message || {};
    return !!(m.viewOnceMessage || m.viewOnceMessageV2 || m.viewOnceMessageV2Extension);
}
export function wrapContent(content, options = {}) {
    let wrapped = content;
    if (options.viewOnce) wrapped = { viewOnceMessageV2: { message: wrapped } };
    if (options.ephemeral) wrapped = { ephemeralMessage: { message: wrapped } };
    return wrapped;
}
export function getContextInfo(message) {
    const m = unwrapMessage(message);
    const first = Object.values(m || {}).find((v) => v && typeof v === 'object' && v.contextInfo);
    return first?.contextInfo || null;
}
export function getForwardInfo(message) {
    const ctx = getContextInfo(message);
    return {
        isForwarded: !!ctx?.isForwarded,
        forwardingScore: ctx?.forwardingScore || 0
    };
}
export function getStickerReaction(message) {
    const m = unwrapMessage(message);
    return m?.stickerMessage?.contextInfo?.quotedMessage ? 'sticker' : null;
}
export function validatePoll(poll) {
    const errors = [];
    if (!poll?.name?.trim()) errors.push('poll name is required');
    const values = (poll?.values || []).filter((v) => String(v || '').trim());
    if (values.length < 2) errors.push('poll needs at least 2 options');
    if (values.length > 12) errors.push('poll supports at most 12 options');
    return { valid: errors.length === 0, errors };
}
export function validateEvent(event) {
    const errors = [];
    if (!event?.name?.trim()) errors.push('event name is required');
    const start = event?.startTime ? new Date(event.startTime).getTime() : NaN;
    if (!Number.isFinite(start)) errors.push('event startTime is required');
    if (event?.endTime && new Date(event.endTime).getTime() < start) errors.push('event endTime is before startTime');
    return { valid: errors.length === 0, errors };
}
export function updateMessageWithPollAddOption(message, option) {
    const m = unwrapMessage(message);
    const poll = m?.pollCreationMessage || m?.pollCreationMessageV3;
    if (!poll) return message;
    const values = [...(poll.options || []).map((o) => o.optionName || o), String(option)];
    return { ...message, pollOptions: values };
}

/* ---- media / audio helpers ---- */
const AUDIO_MIME = {
    mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg',
    opus: 'audio/ogg; codecs=opus', wav: 'audio/wav', flac: 'audio/flac', amr: 'audio/amr'
};
export function getAudioMimetype(input) {
    const ext = String(input || '').split('?')[0].split('.').pop()?.toLowerCase();
    return AUDIO_MIME[ext] || 'audio/mpeg';
}
export function getVoiceNoteIssues(content) {
    const issues = [];
    if (!content) return ['empty'];
    if (content.mimetype && !String(content.mimetype).includes('ogg')) issues.push('voice notes should be ogg/opus');
    if (content.seconds && content.seconds > 3600) issues.push('voice note is very long');
    return issues;
}

/* ---- safety: public URL guard (SSRF) ---- */
export function assertPublicHttpUrl(input) {
    let url;
    try {
        url = new URL(String(input));
    } catch {
        throw new TypeError('invalid URL');
    }
    if (!['http:', 'https:'].includes(url.protocol)) throw new TypeError('only http/https URLs are allowed');
    const host = url.hostname.toLowerCase();
    const privateHost =
        host === 'localhost' || host.endsWith('.local') || host === '::1' ||
        /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) ||
        /^172\.(1[6-9]|2\d|3[01])\./.test(host) || /^169\.254\./.test(host) || host === '0.0.0.0';
    if (privateHost) throw new TypeError('private/local URLs are not allowed');
    return url.toString();
}

/* ---- async / cache utilities ---- */
export class TtlCache {
    constructor(options = {}) {
        this.ttlMs = options.ttlMs ?? 5 * 60 * 1000;
        this.max = options.max ?? 1000;
        this.map = new Map();
    }
    get(key) {
        const entry = this.map.get(key);
        if (!entry) return undefined;
        if (Date.now() - entry.at > this.ttlMs) {
            this.map.delete(key);
            return undefined;
        }
        return entry.value;
    }
    set(key, value) {
        this.map.delete(key);
        this.map.set(key, { value, at: Date.now() });
        while (this.map.size > this.max) this.map.delete(this.map.keys().next().value);
        return value;
    }
    has(key) {
        return this.get(key) !== undefined;
    }
    delete(key) {
        return this.map.delete(key);
    }
    clear() {
        this.map.clear();
    }
    get size() {
        return this.map.size;
    }
}
export class LiveMap extends Map {
    constructor(onChange) {
        super();
        this.onChange = onChange;
    }
    set(key, value) {
        super.set(key, value);
        this.onChange?.('set', key, value);
        return this;
    }
    delete(key) {
        const ok = super.delete(key);
        if (ok) this.onChange?.('delete', key);
        return ok;
    }
}
export function makeBoundedLRU(max = 1000) {
    const cache = new TtlCache({ max, ttlMs: Infinity });
    return cache;
}
export function makeLockManager() {
    const tails = new Map();
    return {
        async run(key, fn) {
            const previous = tails.get(key) || Promise.resolve();
            let release;
            const current = new Promise((resolve) => { release = resolve; });
            tails.set(key, previous.then(() => current));
            await previous.catch(() => {});
            try {
                return await fn();
            } finally {
                release();
                if (tails.get(key) === current) tails.delete(key);
            }
        }
    };
}
export function makeMultiKeyMutex() {
    const locks = makeLockManager();
    return {
        run(keys, fn) {
            const sorted = [...new Set(keys)].sort();
            const nest = (index) => (index >= sorted.length ? fn() : locks.run(sorted[index], () => nest(index + 1)));
            return nest(0);
        }
    };
}
export async function mapYielding(items, fn, options = {}) {
    const every = options.yieldEvery ?? 50;
    const out = [];
    for (let i = 0; i < items.length; i++) {
        out.push(await fn(items[i], i));
        if (i % every === every - 1) await new Promise((resolve) => setImmediate(resolve));
    }
    return out;
}
export function runDetached(fn, onError) {
    Promise.resolve()
        .then(fn)
        .catch((error) => onError?.(error));
}

/* ---- binary helpers ---- */
const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export function encodeVarint(number) {
    let n = BigInt(number);
    const bytes = [];
    do {
        let byte = Number(n & 0x7fn);
        n >>= 7n;
        if (n) byte |= 0x80;
        bytes.push(byte);
    } while (n);
    return Buffer.from(bytes);
}
export function decodeVarint(buffer, offset = 0) {
    let result = 0n;
    let shift = 0n;
    let index = offset;
    for (;;) {
        const byte = buffer[index++];
        result |= BigInt(byte & 0x7f) << shift;
        if (!(byte & 0x80)) break;
        shift += 7n;
    }
    return { value: Number(result), bytesRead: index - offset };
}

/* ---- auth migration planning ---- */
export function planAuthMigration(files = []) {
    const list = Array.isArray(files) ? files.map(String) : [];
    return {
        total: list.length,
        creds: list.filter((f) => f.endsWith('creds.json')),
        keys: list.filter((f) => !f.endsWith('creds.json')),
        safe: list.every((f) => !f.includes('..'))
    };
}
export async function migrateAuthState(source, target) {
    if (!source?.read || !target?.write) {
        throw new TypeError('migrateAuthState needs source.read(name) and target.write(name, data)');
    }
    const names = source.list ? await source.list() : ['creds.json'];
    const plan = planAuthMigration(names);
    if (!plan.safe) throw new TypeError('unsafe auth file names');
    for (const name of names) {
        const data = await source.read(name);
        if (data !== undefined && data !== null) await target.write(name, data);
    }
    return plan;
}

/* ---- socket aliases for official method names ---- */
export function attachOfficialAliases(sock) {
    if (!sock || typeof sock !== 'object') return sock;
    const aliases = {
        groupJoinByCode: 'groupAcceptInvite',
        groupJoinByInvite: 'groupAcceptInvite',
        groupGetInviteInfoV4: 'groupGetInviteInfo',
        groupAcceptInviteV4: 'groupAcceptInvite',
        communityAcceptInviteV4: 'communityAcceptInvite',
        communityRevokeInviteV4: 'communityRevokeInvite',
        updateBusinessProfile: 'updateBussinesProfile',
        fetchUsernames: 'fetchStatus',
        waitForConnectionUpdate: null
    };
    for (const [alias, target] of Object.entries(aliases)) {
        if (alias in sock) continue;
        if (target && typeof sock[target] === 'function') {
            sock[alias] = (...args) => sock[target](...args);
        }
    }
    if (!sock.waitForConnectionUpdate && sock.ev?.on) {
        sock.waitForConnectionUpdate = (predicate, timeoutMs = 60000) =>
            new Promise((resolve, reject) => {
                const timer = setTimeout(() => {
                    sock.ev.off?.('connection.update', handler);
                    reject(new Error('waitForConnectionUpdate timed out'));
                }, timeoutMs);
                const handler = (update) => {
                    if (!predicate || predicate(update)) {
                        clearTimeout(timer);
                        sock.ev.off?.('connection.update', handler);
                        resolve(update);
                    }
                };
                sock.ev.on('connection.update', handler);
            });
    }
    if (!sock.groupMetadataBatch && typeof sock.groupMetadata === 'function') {
        sock.groupMetadataBatch = async (jids = []) => {
            const out = {};
            for (const jid of jids) {
                try {
                    out[jid] = await sock.groupMetadata(jid);
                } catch (error) {
                    out[jid] = { error: String(error?.message || error) };
                }
            }
            return out;
        };
    }
    if (!sock.markPlayed && typeof sock.sendReceipt === 'function') {
        sock.markPlayed = (jid, participant, messageIds) =>
            sock.sendReceipt(jid, participant, messageIds, 'played');
    }
    return sock;
}
