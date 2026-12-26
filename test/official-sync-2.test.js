import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
    TtlCache,
    assertPublicHttpUrl,
    attachOfficialAliases,
    decodeVarint,
    encodeVarint,
    getAudioMimetype,
    isLidJid,
    isPnJid,
    makeLockManager,
    migrateAuthState,
    normalizeUserJid,
    normalizeUsername,
    unwrapMessage,
    validateEvent,
    validatePoll
} from '../src/features/official-sync-2.js';

test('jid helpers', () => {
    assert.equal(isLidJid('123@lid'), true);
    assert.equal(isPnJid('2010@s.whatsapp.net'), true);
    assert.equal(normalizeUserJid('2010:5@c.us'), '2010@s.whatsapp.net');
    assert.equal(normalizeUsername('@Barhoum_1'), 'barhoum_1');
});

test('message unwrap and validation', () => {
    const wrapped = { message: { ephemeralMessage: { message: { conversation: 'hi' } } } };
    assert.equal(unwrapMessage(wrapped).conversation, 'hi');
    assert.equal(validatePoll({ name: 'x', values: ['a', 'b'] }).valid, true);
    assert.equal(validatePoll({ name: 'x', values: ['a'] }).valid, false);
    assert.equal(validateEvent({ name: 'x', startTime: Date.now() }).valid, true);
});

test('url guard blocks private hosts', () => {
    assert.equal(assertPublicHttpUrl('https://example.com/a'), 'https://example.com/a');
    assert.throws(() => assertPublicHttpUrl('http://127.0.0.1/admin'));
    assert.throws(() => assertPublicHttpUrl('file:///etc/passwd'));
});

test('cache, lock, varint, audio', async () => {
    const cache = new TtlCache({ ttlMs: 1000, max: 2 });
    cache.set('a', 1);
    assert.equal(cache.get('a'), 1);
    const locks = makeLockManager();
    assert.equal(await locks.run('k', async () => 42), 42);
    assert.deepEqual(decodeVarint(encodeVarint(300)), { value: 300, bytesRead: 2 });
    assert.equal(getAudioMimetype('song.mp3'), 'audio/mpeg');
});

test('auth migration and socket aliases', async () => {
    const store = new Map();
    const plan = await migrateAuthState(
        { list: async () => ['creds.json', 'key-1.json'], read: async (name) => `data:${name}` },
        { write: async (name, data) => store.set(name, data) }
    );
    assert.equal(plan.total, 2);
    assert.equal(store.get('creds.json'), 'data:creds.json');
    const sock = { groupAcceptInvite: async (code) => `joined:${code}` };
    attachOfficialAliases(sock);
    assert.equal(await sock.groupJoinByCode('abc'), 'joined:abc');
});
