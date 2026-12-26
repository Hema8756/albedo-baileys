/* Albedo Baileys — helpers synced from the official Baileys feature surface (WhiskeySockets/Baileys, MIT). */
export declare const OFFICIAL_BAILEYS_SYNC: Readonly<{ upstream: string; upstreamVersion: string; syncedIn: string }>;
export declare function normalizePhoneNumber(input: string | number, options?: { defaultCountryCode?: string }): string | null;
export declare function phoneToJid(input: string | number, options?: { defaultCountryCode?: string }): string | null;
export interface ReconnectPolicy {
    shouldRetry: (statusCode?: number, attempt?: number) => boolean;
    nextDelay: (attempt?: number) => number;
    reset: () => void;
}
export declare function createReconnectPolicy(options?: {
    baseMs?: number; maxMs?: number; factor?: number; jitter?: number; maxAttempts?: number; random?: () => number;
}): ReconnectPolicy;
export interface MessageDedupe {
    seen: (key: string) => boolean;
    has: (key: string) => boolean;
    clear: () => void;
    readonly size: number;
}
export declare function createMessageDedupe(options?: { max?: number; ttlMs?: number }): MessageDedupe;
export interface ScheduledSender {
    schedule: (jid: string, content: any, at: number | Date, opts?: { id?: string; sendOptions?: any }) => Promise<string>;
    cancel: (id: string) => Promise<boolean>;
    list: () => Array<{ id: string; jid: string; content: any; at: number; options: any }>;
    dispose: () => void;
}
export declare function createScheduledSender(sock: any, options?: {
    store?: { save: (jobs: any[]) => Promise<void> | void };
    onSent?: (job: any) => void;
    onError?: (error: any, job: any) => void;
}): ScheduledSender;
export declare function extractMessageText(message: any): string;
export declare function isStatusJid(jid: string): boolean;
