import { readStorage, writeStorage } from '../lib/storage.js';

export function recordKey(collection, owner) {
  return 'learning-fest.records.' + collection + '.' + owner;
}

export function listRecords(key, initial = []) {
  const records = readStorage(key, initial);
  return Array.isArray(records) ? records : initial;
}

export function updateRecords(key, records) {
  if (!writeStorage(key, records)) throw new Error('O‘zgarishlarni saqlab bo‘lmadi.');
}
