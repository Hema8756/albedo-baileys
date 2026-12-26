export const OFFICIAL_CORE_INFO = Object.freeze({
    packageName: 'baileys-core',
    version: '0.6.1',
    upstream: 'WhiskeySockets/Baileys',
    upstreamPath: 'packages/core',
    engine: 'Rust/WebAssembly',
    license: 'MIT'
});

export const OFFICIAL_CORE_FEATURES = Object.freeze([
    'binary-protocol',
    'noise-session',
    'signal-libsignal',
    'app-state-sync',
    'message-secret-crypto',
    'audio-waveform-duration',
    'image-thumbnails-conversion',
    'sticker-metadata'
]);

const KNOWN_EXPORTS = Object.freeze([
    'NoiseSession',
    'SessionRecord',
    'GroupCipher',
    'GroupSessionBuilder',
    'LTHashAntiTampering',
    'calculateAgreement',
    'calculateSignature',
    'generateKeyPair',
    'verifySignature',
    'generatePreKey',
    'generateSignedPreKey',
    'expandAppStateKeys',
    'generateContentMac',
    'generateIndexMac',
    'generatePatchMac',
    'generateSnapshotMac',
    'processAppStatePatch',
    'processAppStateSnapshot',
    'importLegacySessionRecordV1',
    'projectLegacySessionRecordV1',
    'encryptWithSnapshot',
    'decryptWhisperWithSnapshot',
    'decryptPreKeyWithSnapshot',
    'processBundleWithSnapshot',
    'md5',
    'hkdf',
    '__wasmSimdActive'
]);

let corePromise = null;
let loadedCore = null;

export async function loadOfficialCore(options = {}) {
    if (loadedCore) return loadedCore;
    if (!corePromise) {
        const importer = options.importer || ((specifier) => import(specifier));
        corePromise = Promise.resolve()
            .then(() => importer(OFFICIAL_CORE_INFO.packageName))
            .then((core) => {
                loadedCore = core;
                return core;
            })
            .catch((error) => {
                corePromise = null;
                throw error;
            });
    }
    return corePromise;
}

export function getOfficialCoreStatus() {
    return {
        ...OFFICIAL_CORE_INFO,
        features: [...OFFICIAL_CORE_FEATURES],
        loaded: Boolean(loadedCore),
        simdActive: loadedCore ? Boolean(loadedCore.__wasmSimdActive) : null
    };
}

export function createOfficialCoreAdapter(core) {
    if (!core || (typeof core !== 'object' && typeof core !== 'function')) {
        throw new TypeError('createOfficialCoreAdapter requires the loaded baileys-core module');
    }
    return Object.freeze({
        core,
        info: OFFICIAL_CORE_INFO,
        features: OFFICIAL_CORE_FEATURES,
        has(name) {
            return name in core;
        },
        get(name) {
            return core[name];
        },
        require(name) {
            if (!(name in core)) {
                throw new Error(`baileys-core export not available: ${name}`);
            }
            return core[name];
        },
        capabilities() {
            return KNOWN_EXPORTS.filter((name) => name in core);
        },
        status() {
            return {
                ...getOfficialCoreStatus(),
                loaded: true,
                simdActive: Boolean(core.__wasmSimdActive),
                capabilities: this.capabilities()
            };
        }
    });
}

export async function attachOfficialCore(sock, options = {}) {
    if (!sock || typeof sock !== 'object') {
        throw new TypeError('attachOfficialCore requires a socket object');
    }
    const core = options.core || (await loadOfficialCore(options));
    const adapter = createOfficialCoreAdapter(core);
    sock.officialCore = adapter;
    sock.coreInfo = adapter.status();
    return adapter;
}
