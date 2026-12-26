import test from 'node:test';
import assert from 'node:assert/strict';
import {
    normalizePhoneNumber, phoneToJid, createReconnectPolicy,
    createMessageDedupe, createScheduledSender, extractMessageText, isStatusJid
} from '../src/features/official-sync.js';

test('phone normalization', () => {
    assert.equal(normalizePhoneNumber('+20 100 123 4567'), '201001234567');
    assert.equal(normalizePhoneNumber('01001234567', { defaultCountryCode: '20' }), '201001234567');
    assert.equal(normalizePhoneNumber('00201001234567'), '201001234567');
    assert.equal(normalizePhoneNumber('123'), null);
    assert.equal(phoneToJid('01001234567', { defaultCountryCode: '20' }), '201001234567@s.whatsapp.net');
});

test('reconnect policy', () => {
    const p = createReconnectPolicy({ baseMs: 1000, maxMs: 8000, jitter: 0 });
    assert.equal(p.nextDelay(0), 1000);
    assert.equal(p.nextDelay(2), 4000);
    assert.equal(p.nextDelay(10), 8000);
    assert.equal(p.shouldRetry(408), true);
    assert.equal(p.shouldRetry(515), true);
    assert.equal(p.shouldRetry(401), false);
    assert.equal(p.shouldRetry(440), false);
});

test('message dedupe', () => {
    const d = createMessageDedupe({ max: 2 });
    assert.equal(d.seen('a'), false);
    assert.equal(d.seen('a'), true);
    assert.equal(d.seen('b'), false);
    assert.equal(d.seen('c'), false);
    assert.equal(d.size, 2);
});

test('scheduled sender', async () => {
    const sent = [];
    const sock = { sendMessage: async (jid, content) => sent.push([jid, content]) };
    const s = createScheduledSender(sock);
    const id = await s.schedule('1@s.whatsapp.net', { text: 'hi' }, Date.now() + 20);
    assert.equal(s.list().length, 1);
    await new Promise((r) => setTimeout(r, 60));
    assert.deepEqual(sent, [['1@s.whatsapp.net', { text: 'hi' }]]);
    assert.equal(await s.cancel(id), false);
    s.dispose();
});

test('extract text and status jid', () => {
    assert.equal(extractMessageText({ message: { conversation: 'hello' } }), 'hello');
    assert.equal(extractMessageText({ message: { imageMessage: { caption: 'cap' } } }), 'cap');
    assert.equal(isStatusJid('status@broadcast'), true);
});
