/* Albedo Baileys — call support, ready templates, anti-ban pacing, performance helpers.
   © ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐇 𝐓𝐄𝐀𝐌 ⌁ */

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/* ------------------------------------------------------------------ */
/* 1) Call support                                                     */
/* ------------------------------------------------------------------ */

/**
 * Manage WhatsApp call signalling on a Baileys socket.
 *
 * Handles incoming-call events, optional auto-reject, call-link messages,
 * and delegates actual audio streaming to an injected VoIP adapter
 * (for example the `albedo-baileys/voip` entry) when one is provided.
 *
 * @param {object} sock Baileys socket (makeWASocket result).
 * @param {object} [options]
 * @param {boolean} [options.autoReject=false] Reject every incoming call.
 * @param {(call: object) => void} [options.onIncoming] Incoming-call callback.
 * @param {(call: object) => void} [options.onEnded] Call-ended callback.
 * @param {object} [options.voip] Adapter with play(call, source) / stop(call).
 */
export function createCallManager(sock, options = {}) {
    if (!sock?.ev?.on) throw new TypeError('createCallManager: a Baileys socket with sock.ev is required');
    const { autoReject = false, onIncoming, onEnded, voip } = options;
    const active = new Map();

    const reject = async (call) => {
        const id = call?.id ?? call?.callId;
        const from = call?.from ?? call?.chatId;
        if (typeof sock.rejectCall === 'function' && id && from) {
            await sock.rejectCall(id, from);
        }
        if (id) active.delete(id);
    };

    const handler = async (calls) => {
        for (const call of Array.isArray(calls) ? calls : [calls]) {
            if (!call) continue;
            const id = call.id ?? call.callId;
            if (call.status === 'offer' || call.status === 'ringing' || !call.status) {
                if (id) active.set(id, { ...call, startedAt: Date.now() });
                onIncoming?.(call);
                if (autoReject) await reject(call).catch(() => {});
            }
            if (['terminate', 'timeout', 'reject'].includes(call.status)) {
                if (id) active.delete(id);
                onEnded?.(call);
            }
        }
    };

    sock.ev.on('call', handler);

    return {
        /** Currently ringing/active calls seen by this manager. */
        activeCalls: () => [...active.values()],
        reject,
        /** Send a WhatsApp call link (voice by default) to a chat. */
        async sendCallLink(jid, { video = false, text } = {}) {
            const link = video ? 'https://call.whatsapp.com/video/' : 'https://call.whatsapp.com/voice/';
            return sock.sendMessage(jid, { text: text ? `${text}\n${link}` : link });
        },
        /**
         * Stream audio into a call through the injected VoIP adapter.
         * Throws a clear error when no adapter was provided, instead of
         * silently pretending the audio is playing.
         */
        async playAudio(call, source) {
            if (!voip || typeof voip.play !== 'function') {
                throw new Error('playAudio needs a VoIP adapter: pass { voip } to createCallManager (see albedo-baileys/voip)');
            }
            return voip.play(call, source);
        },
        async stopAudio(call) {
            if (voip && typeof voip.stop === 'function') return voip.stop(call);
        },
        /** Detach the call listener. */
        dispose() {
            sock.ev.off?.('call', handler);
            active.clear();
        },
    };
}

/** Convenience: attach call support and return the manager. */
export const attachCallSupport = (sock, options) => createCallManager(sock, options);

/* ------------------------------------------------------------------ */
/* 2) Ready templates                                                  */
/* ------------------------------------------------------------------ */

/** Replace {{key}} placeholders with values from `vars`. */
export function renderTemplate(template, vars = {}) {
    return String(template).replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
        const value = key.split('.').reduce((acc, part) => acc?.[part], vars);
        return value === undefined || value === null ? '' : String(value);
    });
}

const builtinTemplates = {
    welcomeAr: 'أهلًا بيك يا {{name}} 👋\nنورتنا في {{place}}، اكتب «القائمة» عشان تشوف كل حاجة.',
    welcomeEn: 'Welcome, {{name}} 👋\nGlad to have you in {{place}}. Send "menu" to see everything.',
    goodbyeAr: 'مع السلامة يا {{name}}، نتمنى نشوفك تاني قريب 💗',
    goodbyeEn: 'Goodbye, {{name}}. Hope to see you again soon.',
    helpAr: 'محتاج مساعدة يا {{name}}؟\nاكتب «القائمة» واختار اللي يناسبك، أو كلّم المشرفين.',
    helpEn: 'Need help, {{name}}?\nSend "menu" and pick what you need, or contact an admin.',
    orderAr: 'تم استلام طلبك يا {{name}} ✅\nرقم الطلب: {{orderId}}\nالإجمالي: {{total}}',
    orderEn: 'Your order is confirmed, {{name}} ✅\nOrder: {{orderId}}\nTotal: {{total}}',
};

/**
 * A small template store with built-in Arabic/English messages.
 * `message(name, vars)` returns a ready-to-send `{ text }` content object.
 */
export function createTemplateStore(custom = {}) {
    const store = new Map(Object.entries({ ...builtinTemplates, ...custom }));
    return {
        names: () => [...store.keys()],
        set: (name, template) => store.set(name, String(template)),
        get: (name) => store.get(name),
        render(name, vars = {}) {
            if (!store.has(name)) throw new Error(`Unknown template: ${name}`);
            return renderTemplate(store.get(name), vars);
        },
        message(name, vars = {}) {
            return { text: this.render(name, vars) };
        },
        /** Build a numbered menu message from sections: [{ title, items: [] }]. */
        menu(title, sections = [], footer = '') {
            const lines = [`*${title}*`, ''];
            let n = 0;
            for (const section of sections) {
                if (section.title) lines.push(`— ${section.title}`);
                for (const item of section.items ?? []) lines.push(`${++n}. ${item}`);
                lines.push('');
            }
            if (footer) lines.push(footer);
            return { text: lines.join('\n').trim() };
        },
    };
}

export const templates = createTemplateStore();

/* ------------------------------------------------------------------ */
/* 3) Anti-ban pacing                                                  */
/* ------------------------------------------------------------------ */

/**
 * Human-like send pacing: a queue with jittered delays, a per-minute cap,
 * and a per-chat cooldown. This reduces spam-like sending patterns; it is
 * not a guarantee against WhatsApp enforcement — always follow the
 * WhatsApp Terms of Service.
 */
export function createAntiBan(options = {}) {
    const {
        minDelayMs = 800,
        maxDelayMs = 2500,
        maxPerMinute = 20,
        perJidCooldownMs = 1200,
        typing = false,
    } = options;

    let chain = Promise.resolve();
    const sentAt = [];
    const lastByJid = new Map();
    let sent = 0;

    const humanDelay = (text = '') => {
        const byLength = clamp(String(text).length * 18, minDelayMs, maxDelayMs);
        const jitter = Math.random() * 0.4 + 0.8; // 0.8x–1.2x
        return Math.round(byLength * jitter);
    };

    async function waitTurn(jid, text) {
        const now = Date.now();
        while (sentAt.length && now - sentAt[0] > 60_000) sentAt.shift();
        if (sentAt.length >= maxPerMinute) {
            await sleep(60_000 - (now - sentAt[0]) + 50);
            return waitTurn(jid, text);
        }
        const last = lastByJid.get(jid) ?? 0;
        const cooldownLeft = perJidCooldownMs - (now - last);
        await sleep(Math.max(humanDelay(text), cooldownLeft, 0));
    }

    /** Queue any async send function with pacing. */
    function schedule(fn, { jid = '', text = '' } = {}) {
        const run = chain.then(async () => {
            await waitTurn(jid, text);
            const result = await fn();
            sentAt.push(Date.now());
            if (jid) lastByJid.set(jid, Date.now());
            sent += 1;
            return result;
        });
        chain = run.catch(() => {});
        return run;
    }

    /** Wrap sock.sendMessage with pacing (and optional typing presence). */
    function wrapSend(sock) {
        return (jid, content, opts) => schedule(async () => {
            if (typing && typeof sock.sendPresenceUpdate === 'function') {
                await sock.sendPresenceUpdate('composing', jid).catch(() => {});
            }
            return sock.sendMessage(jid, content, opts);
        }, { jid, text: content?.text ?? content?.caption ?? '' });
    }

    return {
        schedule,
        wrapSend,
        stats: () => ({ sent, lastMinute: sentAt.filter((t) => Date.now() - t <= 60_000).length }),
    };
}

/* ------------------------------------------------------------------ */
/* 4) Performance helpers                                              */
/* ------------------------------------------------------------------ */

/** Tiny LRU cache with optional TTL — keeps hot data in memory, bounded. */
export class LRUCache {
    constructor({ max = 1000, ttlMs = 0 } = {}) {
        this.max = Math.max(1, max);
        this.ttlMs = ttlMs;
        this.map = new Map();
    }
    get(key) {
        const entry = this.map.get(key);
        if (!entry) return undefined;
        if (this.ttlMs && Date.now() - entry.at > this.ttlMs) {
            this.map.delete(key);
            return undefined;
        }
        this.map.delete(key);
        this.map.set(key, entry); // mark as recently used
        return entry.value;
    }
    set(key, value) {
        if (this.map.has(key)) this.map.delete(key);
        this.map.set(key, { value, at: Date.now() });
        while (this.map.size > this.max) this.map.delete(this.map.keys().next().value);
        return value;
    }
    has(key) { return this.get(key) !== undefined; }
    delete(key) { return this.map.delete(key); }
    clear() { this.map.clear(); }
    get size() { return this.map.size; }
}

export const createCache = (options) => new LRUCache(options);

/** Memoize an async function with an LRU+TTL cache (dedupes in-flight calls). */
export function memoizeAsync(fn, { ttlMs = 60_000, max = 500, keyFn = (...args) => JSON.stringify(args) } = {}) {
    const cache = new LRUCache({ max, ttlMs });
    const inflight = new Map();
    return async (...args) => {
        const key = keyFn(...args);
        const hit = cache.get(key);
        if (hit !== undefined) return hit;
        if (inflight.has(key)) return inflight.get(key);
        const promise = Promise.resolve()
            .then(() => fn(...args))
            .then((value) => { cache.set(key, value); return value; })
            .finally(() => inflight.delete(key));
        inflight.set(key, promise);
        return promise;
    };
}

/** Limit how many async jobs run at once (protects RAM/CPU under load). */
export function createLimiter(concurrency = 5) {
    let active = 0;
    const queue = [];
    const next = () => {
        if (active >= concurrency || !queue.length) return;
        active += 1;
        const { fn, resolve, reject } = queue.shift();
        Promise.resolve().then(fn).then(resolve, reject).finally(() => { active -= 1; next(); });
    };
    return (fn) => new Promise((resolve, reject) => { queue.push({ fn, resolve, reject }); next(); });
}

export function debounce(fn, waitMs = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), waitMs);
    };
}

export function throttle(fn, waitMs = 1000) {
    let last = 0;
    let pending;
    return (...args) => {
        const now = Date.now();
        if (now - last >= waitMs) {
            last = now;
            return fn(...args);
        }
        clearTimeout(pending);
        pending = setTimeout(() => { last = Date.now(); fn(...args); }, waitMs - (now - last));
    };
}
