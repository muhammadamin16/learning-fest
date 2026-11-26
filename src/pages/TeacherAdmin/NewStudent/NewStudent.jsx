import './NewStudent.css';
import { AccountManager } from '../../../components/AccountManager/AccountManager';
import { useSession } from '../../../features/auth/Session';

export function NewStudent() {
  const { session } = useSession();
  return <section className="new-student-page"><AccountManager type="student" owner={session.userId} startNew /></section>;
}
