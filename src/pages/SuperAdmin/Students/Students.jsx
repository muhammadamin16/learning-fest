import './Students.css';
import { AccountManager } from '../../../components/AccountManager/AccountManager';

export function Students() {
  return <section className="admin-students"><AccountManager type="student" /></section>;
}
