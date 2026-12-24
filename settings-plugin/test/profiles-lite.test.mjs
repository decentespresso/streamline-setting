// Which profile a changed steam flow is saved onto. A wrong answer edits someone
// else's profile. profiles-lite.js imports api.js (browser globals), so the function
// is lifted out of the source, as in settings-sync.test.mjs.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveProfileKeyByTitle } from '../src/app/modules/active-profile.js';

const source = readFileSync(new URL('../src/app/modules/profiles-lite.js', import.meta.url), 'utf8');
const body = source.match(/export function pickActiveProfileId[\s\S]*?\n\}/)[0].replace('export ', '');
const pick = new Function('resolveProfileKeyByTitle', 'translateProfileTitle',
    `${body}\nreturn pickActiveProfileId;`)(resolveProfileKeyByTitle, t => t);

const profiles = {
    bundled: { isDefault: true, profile: { title: 'Adaptive' } },
    copy: { profile: { title: 'Adaptive' } },
    copy2: { profile: { title: 'Adaptive' } },
    other: { profile: { title: 'Blooming' } },
};

test('the edited copy wins over the bundled profile', () => {
    assert.equal(pick(profiles, 'Adaptive', null), 'copy');
});

test('a favourite slot decides between records with the same title', () => {
    assert.equal(pick(profiles, 'Adaptive', { 0: null, 1: 'other', 2: 'copy2' }), 'copy2');
});

test('an unknown or missing title matches nothing', () => {
    assert.equal(pick(profiles, 'Gone', { 0: 'other' }), null);
    assert.equal(pick(profiles, undefined, { 0: 'other' }), null);
});
