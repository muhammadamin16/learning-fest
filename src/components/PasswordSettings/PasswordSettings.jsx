import { useState } from 'react';
import { authenticate, listAccounts, saveAccount, withPassword } from '../../data/localAccounts';
import { closeSessions } from '../../data/localSessions';
import { useSession } from '../../features/auth/Session';
import './PasswordSettings.css';

export function PasswordSettings() {
  const { session } = useSession();
  const account = listAccounts().find(item => item.id === session.userId);
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { current, password, repeat } = Object.fromEntries(new FormData(form));
    if (password !== repeat) return setStatus('Yangi parollar mos kelmadi.');
    setPending(true);
    try {
      const valid = await authenticate(account.login, current);
      if (valid?.id !== session.userId) throw new Error('Joriy parol noto‘g‘ri.');
      const next = await withPassword(valid, password);
      const latest = listAccounts().find(item => item.id === valid.id);
      if (!latest || latest.passwordHash !== valid.passwordHash || latest.status !== 'Faol') {
        throw new Error('Akkaunt holati o‘zgardi. Qayta kiring.');
      }
      saveAccount({ ...latest, salt: next.salt, passwordHash: next.passwordHash, mustChangePassword: false });
      closeSessions(item => item.userId === valid.id && item.id !== session.id);
      form.reset();
      setStatus('Parol yangilandi. Boshqa mahalliy sessiyalar yakunlandi.');
    } catch (failure) {
      setStatus(failure.message);
    } finally {
      setPending(false);
    }
  }

  if (!account?.login) return null;
  return <details className="card password-settings">
    <summary>Parolni o‘zgartirish</summary>
    <form onSubmit={submit}>
      <label>Joriy parol<input type="password" name="current" required autoComplete="current-password" maxLength={128} /></label>
      <label>Yangi parol<input type="password" name="password" required autoComplete="new-password" minLength={10} maxLength={128} /></label>
      <label>Yangi parolni takrorlang<input type="password" name="repeat" required autoComplete="new-password" minLength={10} maxLength={128} /></label>
      <button className="button primary" disabled={pending}>Parolni saqlash</button>
    </form>
    {status && <p role="status">{status}</p>}
  </details>;
}
