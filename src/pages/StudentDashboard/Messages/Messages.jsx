import { useLocale } from '../../../features/locale/Locale';
import './Messages.css';
import { LocalChat } from '../../../components/LocalChat/LocalChat';
import { useSession } from '../../../features/auth/Session';

export function Messages() {
  const { t } = useLocale();
  const { session } = useSession();
  return <section className="student-messages">{session.owner ? <LocalChat teacherId={session.owner} studentId={session.userId} /> : <p>O‘qituvchi biriktirilmagan.</p>}</section>;
}
