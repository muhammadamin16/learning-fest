import { useLocale } from '../../../features/locale/Locale';
import './Exams.css';
import { useState } from 'react';
import { RecordManager } from '../../../components/RecordManager/RecordManager';
import { firstExam, firstQuestions, questionChoices } from '../../../data/learning';
import { listRecords, recordKey } from '../../../data/localRecords';
import { useSession } from '../../../features/auth/Session';

const fields = [
  ['name', 'Test'], ['course', 'Kurs'], ['duration', 'Daqiqa', 'number'], ['pass', 'O‘tish foizi', 'number'],
  ['attemptLimit', 'Urinishlar limiti', 'number'],
];
const questionFields = [
  ['prompt', 'Savol', 'multiline'], ['type', 'Savol turi', ['Variantli', 'To‘g‘ri yoki noto‘g‘ri', 'Matnli', 'Amaliy']],
  ['choices', 'Variantlar (har qatorda bittadan)', 'multiline'], ['correct', 'To‘g‘ri javob'],
];
const attemptFields = [
  ['name', 'O‘quvchi'], ['exam', 'Test'], ['score', 'Ball (%)', 'number'],
  ['status', 'Holat', ['Tekshirilmoqda', 'O‘tdi', 'O‘tmadi']], ['summary', 'Javoblar', 'multiline'], ['feedback', 'Izoh'],
];

function validateQuestion(question) {
  const choices = questionChoices(question);
  if (question.type === 'Variantli' && choices.length < 2) return 'Kamida ikkita javob variantini kiriting.';
  if (choices.length && !choices.includes(question.correct)) return 'To‘g‘ri javob variantlardan biriga aynan mos bo‘lsin.';
  return '';
}

export function Exams() {
  const { t } = useLocale();
  const { session } = useSession();
  const seed = session.userId === 'madina-karimova' ? [firstExam] : [];
  const [exams, setExams] = useState(() => listRecords(recordKey('exams', session.userId), seed));
  const [choice, setChoice] = useState('');
  const active = exams.find(item => item.id === choice) || exams[0];
  return <section className="teacheradmin-exams">
    <RecordManager collection="exams" fields={fields} seed={seed} onChange={setExams}
      validate={exam => Number(exam.pass) > 100 ? 'O‘tish foizi 0–100 orasida bo‘lsin.' : ''} />
    {active && <section className="exam-author-panel">
      <h2>{t('Savollar')}</h2>
      <label>{t('Testni tanlang')}<select aria-label={t('Testni tanlang')} value={active.id} onChange={event => setChoice(event.target.value)}>
        {exams.map(exam => <option key={exam.id} value={exam.id}>{exam.name}</option>)}
      </select></label>
      <RecordManager key={active.id} collection={'exam-questions.' + active.id} fields={questionFields}
        seed={active.id === firstExam.id ? firstQuestions : []} validate={validateQuestion} />
    </section>}
    <h2>{t('Topshirilgan testlar')}</h2>
    <RecordManager collection="exam-attempts" fields={attemptFields} allowAdd={false}
      validate={attempt => Number(attempt.score) > 100 ? 'Ball 0–100 orasida bo‘lsin.' : ''} />
  </section>;
}
