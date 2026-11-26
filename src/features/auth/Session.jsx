import { createContext, useContext, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../../lib/storage';
import { listAccounts } from '../../data/localAccounts';
import { accounts, validRole } from './roles';
import { closeSessions, listSessions, openSession, sessionsKey } from '../../data/localSessions';

const Session = createContext(null);
const sessionKey = 'learning-fest.session';

function activeSession() {
  try {
    const id = sessionStorage.getItem(sessionKey);
    return listSessions().find(item => item.id === id && validRole(item.role)) ?? null;
  } catch {
    return null;
  }
}

export function SessionProvider({ children }) {
  const [session, setSession] = useState(activeSession);
  const [dark, setDark] = useState(() => readStorage('learning-fest.dark', false) === true);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    writeStorage('learning-fest.dark', dark);
  }, [dark]);

  useEffect(() => {
    function update(event) {
      if (event.key === sessionsKey || event.key === null) setSession(activeSession());
    }
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, []);

  function signIn(account) {
    signOut();
    const next = openSession(account);
    try {
      sessionStorage.setItem(sessionKey, next.id);
    } catch (error) {
      closeSessions(item => item.id === next.id);
      throw error;
    }
    setSession(next);
  }

  function signOut() {
    if (session) closeSessions(item => item.id === session.id);
    sessionStorage.removeItem(sessionKey);
    setSession(null);
  }

  function openLocalWorkspace(role) {
    if (!validRole(role)) return signOut();
    const id = { teacher: 'madina-karimova', student: 'aziz-rustamov' }[role];
    if (!id) return signIn({ ...accounts[role], role });
    const localAccount = listAccounts().find(item => item.id === id);
    if (!localAccount || localAccount.status !== 'Faol' || localAccount.login) {
      throw new Error('Bu kabinetni ochish uchun login va paroldan foydalaning.');
    }
    signIn(localAccount);
  }

  return <Session.Provider value={{ role: session?.role ?? null, session, signIn, signOut, openLocalWorkspace, dark, setDark }}>{children}</Session.Provider>;
}

export const useSession = () => useContext(Session);
