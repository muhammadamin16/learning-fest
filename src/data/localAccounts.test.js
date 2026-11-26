import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authenticate, listAccounts, removeAccount, saveAccount, withPassword } from './localAccounts.js';

test('local accounts enforce unique login and store only password hashes', async () => {
  const storage = new Map();
  globalThis.localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  };
  try {
    const password = 'one-time-password-123';
    const account = await withPassword({ id: 'teacher-test', name: 'Test Teacher', login: 'new.teacher', role: 'teacher', status: 'Faol' }, password);
    saveAccount(account);
    assert.ok(![...storage.values()].some(value => value.includes(password)));
    assert.equal((await authenticate('NEW.TEACHER', password)).mustChangePassword, true);
    assert.equal(await authenticate(account.login, 'wrong-password'), null);
    assert.throws(() => saveAccount({ ...account, id: 'another-id' }), /band/);

    const student = { id: 'student-test', owner: account.id, role: 'student', name: 'Test Student' };
    saveAccount(student);
    assert.throws(() => removeAccount(account.id), /o‘quvchilarni/);
    saveAccount({ ...account, status: 'Bloklangan' });
    assert.equal(await authenticate(account.login, password), null);
    removeAccount(student.id);
    removeAccount(account.id);
    assert.ok(!listAccounts().some(item => item.id === account.id));
  } finally {
    delete globalThis.localStorage;
  }
});
