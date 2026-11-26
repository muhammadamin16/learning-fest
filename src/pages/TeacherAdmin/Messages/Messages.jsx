import { useLocale } from '../../../features/locale/Locale';
import { useState } from 'react';
import { LocalChat } from '../../../components/LocalChat/LocalChat';
import { listAccounts } from '../../../data/localAccounts';
import { useSession } from '../../../features/auth/Session';
import './Messages.css';

export function Messages() {
  const { t } = useLocale();
  const { session } = useSession();
  const [student, setStudent] = useState('');
  const students = listAccounts().filter(account => account.owner === session.userId);
  return <section className="teacher-messages">
    <label>{t('O‘quvchini tanlang')}<select value={student} onChange={event => setStudent(event.target.value)}>
      <option value="">{t('Tanlang')}</option>{students.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}
    </select></label>
    {student && <LocalChat key={student} teacherId={session.userId} studentId={student} />}
  </section>;
}
