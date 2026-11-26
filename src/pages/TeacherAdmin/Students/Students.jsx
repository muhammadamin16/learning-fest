import './Students.css';
import { AccountManager } from '../../../components/AccountManager/AccountManager';
import { useSession } from '../../../features/auth/Session';

export function Students() {
  const { session } = useSession();
  return <section className="teacher-students"><AccountManager type="student" owner={session.userId} /></section>;
}
