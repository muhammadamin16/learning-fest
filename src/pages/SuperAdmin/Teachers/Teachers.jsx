import './Teachers.css';
import { AccountManager } from '../../../components/AccountManager/AccountManager';

export function Teachers() {
  return <section className="admin-teachers"><AccountManager type="teacher" /></section>;
}
