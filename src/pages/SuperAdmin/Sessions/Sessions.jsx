import './Sessions.css';
import { SessionManager } from '../../../components/SessionManager/SessionManager';

export function Sessions() {
  return <div className="admin-sessions"><SessionManager scope="admin" /></div>;
}
