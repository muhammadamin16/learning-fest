import { test } from 'node:test';
import assert from 'node:assert/strict';
import { accounts, canOpen, validRole } from './roles.js';

test('each demo role can open only its own workspace', () => {
  for (const current of Object.keys(accounts)) {
    for (const required of Object.keys(accounts)) {
      assert.equal(canOpen(current, required), current === required);
    }
  }
});

test('missing, corrupted and inherited roles are rejected', () => {
  for (const role of [null, undefined, 'unknown', 'constructor', '__proto__', ['admin']]) {
    assert.equal(validRole(role), false);
    assert.equal(canOpen(role, 'admin'), false);
  }
});
