import { useLocale } from '../../../features/locale/Locale';
import './Homework.css';
import { useState } from 'react';
import { useSession } from '../../../features/auth/Session';
import { studentRecords } from '../../../data/studentRecords';
import { listRecords, recordKey, updateRecords } from '../../../data/localRecords';

const seed = [{ id: 'hw-1', name: 'Daily routines', course: 'Ingliz tili A2', status: 'Yangi' }];

export function Homework() {
  const { t } = useLocale();
  const { session } = useSession();
  const key = recordKey('submissions', session.owner);
  const tasks = studentRecords(session, 'homework', seed);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(() => listRecords(key));

  function submit(event) {
    event.preventDefault();
    const answer = new FormData(event.currentTarget).get('answer').trim();
    if (!answer) return setError('Javobni kiriting.');
    try {
      const record = { id: session.userId + ':' + editing.id, name: session.name, task: editing.name,
        date: new Date().toISOString().slice(0, 10), answer, status: 'Topshirilgan' };
      const next = [...listRecords(key).filter(item => item.id !== record.id), record];
      updateRecords(key, next);
      setSubmitted(next);
      setEditing(null);
      setError('');
    } catch (failure) {
      setError(failure.message);
    }
  }

  return <section className="student-homework">
    {tasks.length === 0 && <p>{t('Vazifalar yo‘q.')}</p>}
    {tasks.map(task => {
      const record = submitted.find(item => item.id === session.userId + ':' + task.id);
      return <article className="card homework-task" key={task.id}>
        <h2>{task.name}</h2>
        <p>{[task.course, task.due, record?.status].filter(Boolean).join(' · ')}</p>
        {task.description && <p>{task.description}</p>}
        {record?.feedback && <p>O‘qituvchi izohi: {record.feedback}</p>}
        {record?.grade && <p>Ball: {record.grade}</p>}
        {editing?.id === task.id
          ? <form onSubmit={submit}>
            <label>{t('Javob yoki material havolasi')}<textarea name="answer" rows={4} required maxLength={3000} defaultValue={record?.answer} /></label>
            {error && <p role="alert">{t(error)}</p>}
            <div className="account-actions"><button className="button primary">{t('Topshirish')}</button><button className="button secondary" type="button" onClick={() => setEditing(null)}>{t('Bekor qilish')}</button></div>
          </form>
          : (!record || record.status === 'Qayta bajarish') && <button className="button primary" onClick={() => { setEditing(task); setError(''); }}>{t('Vazifani bajarish')}</button>}
      </article>;
    })}
  </section>;
}
