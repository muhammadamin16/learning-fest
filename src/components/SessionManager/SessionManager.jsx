import { useLocale } from '../../features/locale/Locale';
import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';
import { useSession } from '../../features/auth/Session';
import { closeSessions, listSessions, sessionsKey } from '../../data/localSessions';
import './SessionManager.css';

export function SessionManager({ scope = 'self' }) {
  const { t } = useLocale();
  const { session, signOut } = useSession();
  const [sessions, setSessions] = useState(listSessions);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(null);
  const visible = sessions.filter(item => {
    if (scope === 'admin') return true;
    if (scope === 'teacher') return item.userId === session.userId || item.owner === session.userId;
    return item.userId === session.userId;
  });

  useEffect(() => {
    const sync = event => {
      if (event.key === sessionsKey || event.key === null) setSessions(listSessions());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function end() {
    setError('');
    try {
      const targets = new Set(confirm.ids);
      if (targets.has(session.id)) signOut();
      closeSessions(item => targets.has(item.id));
      setSessions(listSessions());
      setConfirm(null);
    } catch (failure) {
      setError(failure.message);
    }
  }

  return <section className="card session-manager">
    <div className="session-manager-head">
      <div><h2>{t('Faol sessiyalar')}</h2><p>{t('Shu brauzerda ochilgan sessiyalar. Boshqa qurilmalarni boshqarish server orqali ishlaydi.')}</p></div>
      {visible.length > 0 && <button className="button secondary" type="button" onClick={() => setConfirm({ ids: visible.map(item => item.id), label: 'Barcha ko‘rinadigan sessiyalar' })}>{t('Barchasini yakunlash')}</button>}
    </div>
    {error && <p role="alert">{t(error)}</p>}
    {confirm && <div className="session-confirm" role="group" aria-label="Sessiyani yakunlashni tasdiqlash">
      <strong>{confirm.label} yakunlansinmi?</strong>
      <button className="button primary" type="button" onClick={end}>{t('Yakunlashni tasdiqlash')}</button>
      <button className="button secondary" type="button" onClick={() => setConfirm(null)}>{t('Bekor qilish')}</button>
    </div>}
    {visible.length ? <ul>{visible.map(item => <li key={item.id}>
      <span className="feature-icon"><Monitor size={18} /></span>
      <div><strong>{item.name} · {item.device}</strong><small>{item.browser} · {item.platform} · {new Date(item.createdAt).toLocaleString('uz-UZ')}</small>{item.id === session.id && <small>{t('Joriy sessiya')}</small>}</div>
      <button className="button secondary" type="button" onClick={() => setConfirm({ ids: [item.id], label: item.name + ' sessiyasi' })}>{t('Yakunlash')}</button>
    </li>)}</ul> : <p>{t('Faol sessiyalar yo‘q.')}</p>}
  </section>;
}
