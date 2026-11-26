import { readStorage, writeStorage } from '../lib/storage.js';

export const sessionsKey = 'learning-fest.sessions.v1';

export function listSessions() {
  const sessions = readStorage(sessionsKey, []);
  return Array.isArray(sessions) ? sessions : [];
}

export function openSession(account) {
  const userId = account.id ?? account.role;
  const sessions = listSessions();
  const limit = Number(account.deviceLimit) || 3;
  if (sessions.filter(item => item.userId === userId).length >= limit) {
    throw new Error('Qurilmalar limiti to‘lgan. Faol sessiyalardan birini yakunlang.');
  }
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const browser = navigator.userAgent.match(/Edg\/|Firefox\/|Chrome\/|Safari\//)?.[0]?.slice(0, -1) ?? 'Brauzer';
  const session = {
    id: crypto.randomUUID(), userId, role: account.role, owner: account.owner ?? null, name: account.name,
    device: mobile ? 'Mobil qurilma' : 'Kompyuter', browser, platform: navigator.userAgentData?.platform || navigator.platform,
    createdAt: new Date().toISOString(),
  };
  if (!writeStorage(sessionsKey, [...sessions, session])) throw new Error('Sessiyani saqlab bo‘lmadi.');
  return session;
}

export function closeSessions(predicate) {
  if (!writeStorage(sessionsKey, listSessions().filter(item => !predicate(item)))) throw new Error('Sessiyani yakunlab bo‘lmadi.');
}
