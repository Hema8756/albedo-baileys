import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
    OFFICIAL_CORE_FEATURES,
    OFFICIAL_CORE_INFO,
    attachOfficialCore,
    createOfficialCoreAdapter,
    getOfficialCoreStatus,
    loadOfficialCore
} from '../src/features/official-core.js';

test('official core info matches the bundled upstream core', () => {
    assert.equal(OFFICIAL_CORE_INFO.packageName, 'baileys-core');
    assert.equal(OFFICIAL_CORE_INFO.version, '0.6.1');
    assert.ok(OFFICIAL_CORE_FEATURES.includes('noise-session'));
    assert.equal(getOfficialCoreStatus().loaded, false);
});

test('adapter exposes capabilities and require', () => {
    const adapter = createOfficialCoreAdapter({
        NoiseSession: class {},
        md5: () => 'x',
        __wasmSimdActive: true
    });
    assert.equal(adapter.has('NoiseSession'), true);
    assert.deepEqual(adapter.capabilities(), ['NoiseSession', 'md5', '__wasmSimdActive']);
    assert.equal(adapter.status().simdActive, true);
    assert.throws(() => adapter.require('missingExport'));
});

test('load and attach use an injected importer without replacing the socket', async () => {
    const fakeCore = { NoiseSession: class {}, __wasmSimdActive: false };
    const loaded = await loadOfficialCore({ importer: async (name) => {
        assert.equal(name, 'baileys-core');
        return fakeCore;
    } });
    assert.equal(loaded, fakeCore);
    const sock = { sendMessage: async () => 'ok' };
    const adapter = await attachOfficialCore(sock, { core: fakeCore });
    assert.equal(sock.officialCore, adapter);
    assert.equal(sock.coreInfo.loaded, true);
    assert.equal(await sock.sendMessage(), 'ok');
});
