/* Albedo Baileys — second wave adapted from the official Baileys surface (WhiskeySockets/Baileys, MIT). */
export declare const OFFICIAL_BAILEYS_SYNC_2: Readonly<{ upstream: string; upstreamVersion: string; syncedIn: string }>;
export declare const MESSAGE_EDIT_WINDOW_SECONDS: number;
export declare const MAX_STICKERS_PER_PACK: number;
export declare const MAX_STICKER_PACK_EMOJIS: number;
export declare const MAX_STATUS_MENTIONS: number;
export declare const MAX_REPORTED_MESSAGES: number;
export declare const GROUP_HISTORY_MESSAGE_COUNT_LIMIT: number;
export declare const OFFLINE_BATCH_SIZE: number;
export declare const OFFLINE_BATCH_DEBOUNCE_MS: number;
export declare function isLidJid(jid: string): boolean;
export declare function isPnJid(jid: string): boolean;
export declare function isGroupJid(jid: string): boolean;
export declare function isNewsletterJid(jid: string): boolean;
export declare function isBotJid(jid: string): boolean;
export declare function isCommunityGroupJid(jid: string): boolean;
export declare function normalizeUserJid(jid: string): string | null;
export declare function normalizeStatusPoster(jid: string): string | null;
export declare function jidUser(jid: string): string | null;
export declare function jidDomain(jid: string): string | null;
export declare function normalizeUsername(input: string): string | null;
export declare function isUsernameKey(key: any): boolean;
export declare function unwrapMessage(message: any): any;
export declare function getFutureProofMessage(message: any): any;
export declare function unwrapDeviceSentMessage(message: any): any;
export declare function isViewOnceContent(message: any): boolean;
export declare function wrapContent(content: any, options?: { viewOnce?: boolean; ephemeral?: boolean }): any;
export declare function getContextInfo(message: any): any;
export declare function getForwardInfo(message: any): { isForwarded: boolean; forwardingScore: number };
export declare function getStickerReaction(message: any): string | null;
export declare function validatePoll(poll: any): { valid: boolean; errors: string[] };
export declare function validateEvent(event: any): { valid: boolean; errors: string[] };
export declare function updateMessageWithPollAddOption(message: any, option: string): any;
export declare function getAudioMimetype(input: string): string;
export declare function getVoiceNoteIssues(content: any): string[];
export declare function assertPublicHttpUrl(input: string): string;
export declare class TtlCache {
    constructor(options?: { ttlMs?: number; max?: number });
    get(key: any): any;
    set(key: any, value: any): any;
    has(key: any): boolean;
    delete(key: any): boolean;
    clear(): void;
    readonly size: number;
}
export declare class LiveMap extends Map<any, any> {
    constructor(onChange?: (action: string, key: any, value?: any) => void);
}
export declare function makeBoundedLRU(max?: number): TtlCache;
export declare function makeLockManager(): { run: <T>(key: string, fn: () => Promise<T> | T) => Promise<T> };
export declare function makeMultiKeyMutex(): { run: <T>(keys: string[], fn: () => Promise<T> | T) => Promise<T> };
export declare function mapYielding<T, R>(items: T[], fn: (item: T, index: number) => Promise<R> | R, options?: { yieldEvery?: number }): Promise<R[]>;
export declare function runDetached(fn: () => Promise<any> | any, onError?: (error: any) => void): void;
export declare function encodeVarint(number: number | bigint): Buffer;
export declare function decodeVarint(buffer: Buffer | Uint8Array, offset?: number): { value: number; bytesRead: number };
export declare function planAuthMigration(files?: string[]): { total: number; creds: string[]; keys: string[]; safe: boolean };
export declare function migrateAuthState(source: any, target: any): Promise<{ total: number; creds: string[]; keys: string[]; safe: boolean }>;
export declare function attachOfficialAliases(sock: any): any;
