import { createContext, useContext, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../../lib/storage';
import { validRole } from './roles';

const Session = createContext(null);
const sessionKey = 'learning-fest.demo-role';

export function SessionProvider({ children }) {
  const [role, setRole] = useState(() => {
    const saved = readStorage(sessionKey, null);
    return validRole(saved) ? saved : null;
  });
  const [dark, setDark] = useState(() => readStorage('learning-fest.dark', false) === true);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    writeStorage('learning-fest.dark', dark);
  }, [dark]);

  function setDemoRole(nextRole) {
    const selected = validRole(nextRole) ? nextRole : null;
    writeStorage(sessionKey, selected);
    setRole(selected);
  }

  return <Session.Provider value={{ role, setDemoRole, dark, setDark }}>{children}</Session.Provider>;
}

export const useSession = () => useContext(Session);
