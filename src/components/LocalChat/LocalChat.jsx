import { useLocale } from '../../features/locale/Locale';
import { useEffect, useState } from 'react';
import { listRecords, recordKey, updateRecords } from '../../data/localRecords';
import { useSession } from '../../features/auth/Session';
import './LocalChat.css';

export function LocalChat({ studentId, teacherId }) {
  const { t } = useLocale();
  const { session } = useSession();
  const key = recordKey('messages', studentId + '.' + teacherId);
  const [messages, setMessages] = useState(() => listRecords(key));
  const [error, setError] = useState('');

  useEffect(() => {
    const sync = event => { if (event.key === key) setMessages(listRecords(key)); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);

  function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form).get('body').trim();
    if (!body) return setError('Xabar matnini kiriting.');
    try {
      const next = [...listRecords(key), { id: crypto.randomUUID(), name: session.name, sender: session.userId,
        body, at: new Date().toISOString() }];
      updateRecords(key, next);
      setMessages(next);
      setError('');
      form.reset();
    } catch (failure) {
      setError(failure.message);
    }
  }

  return <section className="card local-chat">
    <h2>{t('Xabarlar')}</h2>
    <p>{t('Yozishmalar shu brauzerdagi o‘qituvchi va o‘quvchi kabinetlari orasida ko‘rinadi.')}</p>
    {messages.length ? <ul>{messages.map(item => <li key={item.id} className={item.sender === session.userId ? 'mine' : undefined}>
      <strong>{item.name}</strong><p>{item.body}</p><small>{new Date(item.at).toLocaleString('uz-UZ')}</small>
    </li>)}</ul> : <p>{t('Hozircha xabar yo‘q.')}</p>}
    <form onSubmit={send}><label>{t('Xabar')}<textarea name="body" rows={3} maxLength={2000} required /></label><button className="button primary">{t('Yuborish')}</button></form>
    {error && <p role="alert">{t(error)}</p>}
  </section>;
}
