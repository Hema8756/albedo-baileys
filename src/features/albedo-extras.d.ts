/* Albedo Baileys — call support, ready templates, anti-ban pacing, performance helpers. */
export interface CallManagerOptions {
    autoReject?: boolean;
    onIncoming?: (call: any) => void;
    onEnded?: (call: any) => void;
    voip?: { play: (call: any, source: any) => Promise<any>; stop?: (call: any) => Promise<any> };
}
export interface CallManager {
    activeCalls: () => any[];
    reject: (call: any) => Promise<void>;
    sendCallLink: (jid: string, options?: { video?: boolean; text?: string }) => Promise<any>;
    playAudio: (call: any, source: any) => Promise<any>;
    stopAudio: (call: any) => Promise<any>;
    dispose: () => void;
}
export declare function createCallManager(sock: any, options?: CallManagerOptions): CallManager;
export declare const attachCallSupport: (sock: any, options?: CallManagerOptions) => CallManager;

export declare function renderTemplate(template: string, vars?: Record<string, any>): string;
export interface TemplateStore {
    names: () => string[];
    set: (name: string, template: string) => void;
    get: (name: string) => string | undefined;
    render: (name: string, vars?: Record<string, any>) => string;
    message: (name: string, vars?: Record<string, any>) => { text: string };
    menu: (title: string, sections?: Array<{ title?: string; items?: string[] }>, footer?: string) => { text: string };
}
export declare function createTemplateStore(custom?: Record<string, string>): TemplateStore;
export declare const templates: TemplateStore;

export interface AntiBanOptions {
    minDelayMs?: number;
    maxDelayMs?: number;
    maxPerMinute?: number;
    perJidCooldownMs?: number;
    typing?: boolean;
}
export interface AntiBan {
    schedule: <T>(fn: () => Promise<T>, options?: { jid?: string; text?: string }) => Promise<T>;
    wrapSend: (sock: any) => (jid: string, content: any, opts?: any) => Promise<any>;
    stats: () => { sent: number; lastMinute: number };
}
export declare function createAntiBan(options?: AntiBanOptions): AntiBan;

export declare class LRUCache {
    constructor(options?: { max?: number; ttlMs?: number });
    get(key: any): any;
    set(key: any, value: any): any;
    has(key: any): boolean;
    delete(key: any): boolean;
    clear(): void;
    readonly size: number;
}
export declare const createCache: (options?: { max?: number; ttlMs?: number }) => LRUCache;
export declare function memoizeAsync<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    options?: { ttlMs?: number; max?: number; keyFn?: (...args: any[]) => string }
): T;
export declare function createLimiter(concurrency?: number): <T>(fn: () => Promise<T>) => Promise<T>;
export declare function debounce<T extends (...args: any[]) => void>(fn: T, waitMs?: number): T;
export declare function throttle<T extends (...args: any[]) => void>(fn: T, waitMs?: number): T;
