import { listAccounts } from './localAccounts.js';
import { listRecords, recordKey } from './localRecords.js';

export function studentAccount(session) {
  return listAccounts().find(item => item.id === session.userId);
}

export function studentRecords(session, collection, seed = []) {
  const student = studentAccount(session);
  if (!student?.owner) return [];
  const records = listRecords(recordKey(collection, student.owner), student.id === 'aziz-rustamov' ? seed : []);
  if (collection === 'finance' || collection === 'progress') return records.filter(record => record.name === student.name);
  if (collection === 'schedule') return records.filter(record => student.group && record.group === student.group);
  return records.filter(record => student.course && record.course === student.course);
}
