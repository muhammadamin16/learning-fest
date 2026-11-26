import './Sessions.css';
import { SessionManager } from '../../../components/SessionManager/SessionManager';

export function Sessions() {
  return <div className="teacher-sessions"><SessionManager scope="teacher" /></div>;
}
