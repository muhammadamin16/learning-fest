import { useLocale } from '../../../features/locale/Locale';
import './Exams.css';
import { useCallback, useEffect, useState } from 'react';
import { Clock3 } from 'lucide-react';
import { firstExam, firstQuestions, questionChoices, gradeExam, examAttempts } from '../../../data/learning';
import { listRecords, recordKey, updateRecords } from '../../../data/localRecords';
import { studentRecords } from '../../../data/studentRecords';
import { readStorage, writeStorage } from '../../../lib/storage';
import { useSession } from '../../../features/auth/Session';
import { Empty } from '../../../components/UI/UI';

function ExamRunner({ exam, session, draft, setDraft, storageKey, onFinish }) {
  const { t } = useLocale();
  const [seconds, setSeconds] = useState(() => Math.max(0, Math.ceil((draft.deadline - Date.now()) / 1000)));
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);

  const finish = useCallback(() => {
    const key = recordKey('exam-attempts', session.owner);
    const attempts = listRecords(key);
    const result = gradeExam(draft.questions, draft.answers);
    const pass = Number(exam.pass || 60);
    const status = result.review ? 'Tekshirilmoqda' : result.score >= pass ? 'O‘tdi' : 'O‘tmadi';
    try {
      if (!attempts.some(attempt => attempt.id === draft.id)) {
        updateRecords(key, [...attempts, {
          id: draft.id, studentId: session.userId, name: session.name, exam: exam.name, examId: exam.id,
          at: new Date().toISOString(), score: String(result.score), status,
          summary: draft.questions.map((question, index) => (index + 1) + '. ' + question.prompt + ' — ' + (draft.answers[question.id] || 'Javobsiz')).join('\n'),
        }]);
      }
      writeStorage(storageKey, null);
      onFinish();
    } catch (failure) {
      setError(failure.message);
    }
  }, [draft, exam, onFinish, session, storageKey]);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(Math.max(0, Math.ceil((draft.deadline - Date.now()) / 1000))), 250);
    return () => clearInterval(timer);
  }, [draft.deadline]);

  useEffect(() => {
    if (seconds === 0) finish();
  }, [seconds, finish]);

  function answer(id, value) {
    if (Date.now() >= draft.deadline) return finish();
    const next = { ...draft, answers: { ...draft.answers, [id]: value } };
    if (!writeStorage(storageKey, next)) {
      setError('Javobni saqlab bo‘lmadi.');
      return;
    }
    setDraft(next);
    setError('');
  }

  return <article className="card exam-runner">
    <header><div><h2>{exam.name}</h2><p>{draft.questions.length} · {t('Savollar')}</p></div><strong className="exam-timer"><Clock3 size={18} /> {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong></header>
    {draft.questions.map((question, index) => {
      const options = questionChoices(question);
      return <fieldset key={question.id} disabled={seconds === 0}>
        <legend>{index + 1}. {question.prompt}</legend>
        {options.length ? options.map(option => <label key={option} className="exam-option">
          <input type="radio" name={question.id} value={option} checked={draft.answers[question.id] === option} onChange={() => answer(question.id, option)} />{t(option)}</label>)
          : <textarea aria-label={'Javob ' + (index + 1)} rows={3} maxLength={2500} value={draft.answers[question.id] ?? ''} onChange={event => answer(question.id, event.target.value)} />}
      </fieldset>;
    })}
    {error && <p role="alert">{t(error)}</p>}
    {confirm ? <div className="account-actions"><button className="button primary" onClick={finish}>{t('Topshirishni tasdiqlash')}</button><button className="button secondary" onClick={() => setConfirm(false)}>{t('Davom etish')}</button></div>
      : <button className="button primary" onClick={() => seconds ? setConfirm(true) : finish()}>{t(seconds ? 'Testni topshirish' : 'Natijani saqlash')}</button>}
  </article>;
}

export function Exams() {
  const { t, locale } = useLocale();
  const { session } = useSession();
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState(null);
  const [attempts, setAttempts] = useState(() => examAttempts(session));
  const [error, setError] = useState('');
  const exams = studentRecords(session, 'exams', [firstExam]);

  function keyFor(exam) {
    return recordKey('active-exam.' + session.owner + '.' + exam.id, session.userId);
  }

  function start(exam, questions) {
    const storageKey = keyFor(exam);
    const saved = readStorage(storageKey, null);
    const count = attempts.filter(item => item.examId === exam.id).length;
    if (!saved && Number(exam.attemptLimit) > 0 && count >= Number(exam.attemptLimit)) return;
    const minutes = Math.min(240, Math.max(1, Number(exam.duration) || 15));
    const next = saved ?? { id: crypto.randomUUID(), deadline: Date.now() + minutes * 60000, questions, answers: {} };
    if (!writeStorage(storageKey, next)) return setError('Testni boshlash uchun brauzer xotirasiga ruxsat bering.');
    setDraft(next);
    setSelected(exam);
  }

  const onFinish = useCallback(() => {
    setAttempts(examAttempts(session));
    setDraft(null);
    setSelected(null);
  }, [session]);

  if (selected && draft) return <ExamRunner exam={selected} draft={draft} setDraft={setDraft} session={session} storageKey={keyFor(selected)} onFinish={onFinish} />;

  return <section className="student-exams">
    {error && <p role="alert">{t(error)}</p>}
    {!exams.length && <Empty title={t('Testlar yo‘q')}>{t('Kursingizga biriktirilgan testlar shu yerda ko‘rinadi.')}</Empty>}
    <div className="exam-list">{exams.map(exam => {
      const questions = listRecords(recordKey('exam-questions.' + exam.id, session.owner), exam.id === firstExam.id ? firstQuestions : []);
      const count = attempts.filter(item => item.examId === exam.id).length;
      const saved = readStorage(keyFor(exam), null);
      const limited = Number(exam.attemptLimit) > 0 && count >= Number(exam.attemptLimit);
      return <article className="card exam-list-item" key={exam.id}>
        <h2>{exam.name}</h2><p>{exam.course} · {questions.length} · {t('Savollar')} · {exam.duration || 15} {t('Daqiqa').toLocaleLowerCase()}</p>
        {saved || (questions.length > 0 && !limited) ? <button className="button primary" onClick={() => start(exam, questions)}>{t(saved ? 'Davom etish' : 'Testni boshlash')}</button>
          : <p>{t(limited ? 'Urinishlar limiti tugadi.' : 'Savollar hali kiritilmagan.')}</p>}
      </article>;
    })}</div>
    {attempts.length > 0 && <section className="card exam-history">
      <h2>{t('Natijalar tarixi')}</h2>
      <ul>{attempts.toReversed().map(attempt => <li key={attempt.id}><strong>{attempt.exam}</strong><p>{attempt.score}% · {t(attempt.status)}</p>
        {attempt.feedback && <p>{attempt.feedback}</p>}<small>{new Date(attempt.at).toLocaleString(locale)}</small></li>)}</ul>
    </section>}
  </section>;
}
