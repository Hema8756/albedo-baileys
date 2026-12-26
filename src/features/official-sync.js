/* Albedo Baileys — helpers synced from the official Baileys feature surface.
   Upstream: WhiskeySockets/Baileys (MIT), see NOTICE.md and LICENSE. */

export const OFFICIAL_BAILEYS_SYNC = Object.freeze({
    upstream: 'WhiskeySockets/Baileys',
    upstreamVersion: '7.3.1',
    syncedIn: '1.7.0'
});

const NO_RETRY_CODES = new Set([401, 403, 411, 440, 500]);

export function normalizePhoneNumber(input, options = {}) {
    if (input === null || input === undefined) return null;
    let digits = String(input).trim();
    if (digits.includes('@')) digits = digits.split('@')[0].split(':')[0];
    digits = digits.replace(/[^\d+]/g, '');
    if (digits.startsWith('+')) digits = digits.slice(1);
    if (digits.startsWith('00')) digits = digits.slice(2);
    const cc = options.defaultCountryCode ? String(options.defaultCountryCode).replace(/\D/g, '') : '';
    if (cc && digits.startsWith('0')) digits = cc + digits.slice(1);
    if (!/^\d{7,15}$/.test(digits)) return null;
    return digits;
}

export function phoneToJid(input, options = {}) {
    const digits = normalizePhoneNumber(input, options);
    return digits ? `${digits}@s.whatsapp.net` : null;
}

export function createReconnectPolicy(options = {}) {
    const baseMs = options.baseMs ?? 1000;
    const maxMs = options.maxMs ?? 60000;
    const factor = options.factor ?? 2;
    const jitter = options.jitter ?? 0.2;
    const maxAttempts = options.maxAttempts ?? Infinity;
    const random = options.random ?? Math.random;
    return {
        shouldRetry(statusCode, attempt = 0) {
            if (attempt >= maxAttempts) return false;
            if (statusCode === 515) return true;
            return !NO_RETRY_CODES.has(Number(statusCode));
        },
        nextDelay(attempt = 0) {
            const raw = Math.min(maxMs, baseMs * factor ** Math.max(0, attempt));
            const spread = raw * jitter;
            return Math.round(raw - spread + random() * spread * 2);
        },
        reset() {}
    };
}

export function createMessageDedupe(options = {}) {
    const max = options.max ?? 2000;
    const ttlMs = options.ttlMs ?? 10 * 60 * 1000;
    const seen = new Map();
    const prune = (now) => {
        for (const [key, at] of seen) {
            if (now - at > ttlMs) seen.delete(key);
            else break;
        }
        while (seen.size > max) seen.delete(seen.keys().next().value);
    };
    return {
        seen(key) {
            if (!key) return false;
            const now = Date.now();
            prune(now);
            if (seen.has(key)) return true;
            seen.set(key, now);
            prune(now);
            return false;
        },
        has(key) {
            return seen.has(key);
        },
        clear() {
            seen.clear();
        },
        get size() {
            return seen.size;
        }
    };
}

export function createScheduledSender(sock, options = {}) {
    const timers = new Map();
    let seq = 0;
    const store = options.store || null;
    async function persist() {
        if (store?.save) await store.save([...timers.values()].map(({ timer, ...job }) => job));
    }
    return {
        async schedule(jid, content, at, opts = {}) {
            const when = at instanceof Date ? at.getTime() : Number(at);
            const delay = when - Date.now();
            if (!jid || !Number.isFinite(when) || delay < 0) throw new TypeError('schedule needs a jid and a future time');
            const id = opts.id || `sched-${Date.now()}-${++seq}`;
            const job = { id, jid, content, at: when, options: opts.sendOptions || {} };
            job.timer = setTimeout(async () => {
                timers.delete(id);
                try {
                    await sock.sendMessage(jid, content, job.options);
                    options.onSent?.(job);
                } catch (error) {
                    options.onError?.(error, job);
                }
                await persist().catch(() => {});
            }, Math.min(delay, 2147483647));
            job.timer.unref?.();
            timers.set(id, job);
            await persist();
            return id;
        },
        async cancel(id) {
            const job = timers.get(id);
            if (!job) return false;
            clearTimeout(job.timer);
            timers.delete(id);
            await persist();
            return true;
        },
        list() {
            return [...timers.values()].map(({ timer, ...job }) => ({ ...job }));
        },
        dispose() {
            for (const job of timers.values()) clearTimeout(job.timer);
            timers.clear();
        }
    };
}

export function extractMessageText(message) {
    const m = message?.message || message || {};
    return (
        m.conversation ||
        m.extendedTextMessage?.text ||
        m.imageMessage?.caption ||
        m.videoMessage?.caption ||
        m.documentMessage?.caption ||
        m.buttonsResponseMessage?.selectedDisplayText ||
        m.listResponseMessage?.title ||
        m.templateButtonReplyMessage?.selectedDisplayText ||
        ''
    );
}

export function isStatusJid(jid) {
    return jid === 'status@broadcast';
}
