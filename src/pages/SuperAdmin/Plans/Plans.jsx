import './Plans.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';
import { initialPlans } from '../../../data/localPlans';

const fields = [["name", "Tarif"], ["price", "Oylik narx", "number"], ["duration", "Muddat (kun)", "number"], ["students", "O‘quvchi limiti", "number"], ["courses", "Kurs limiti", "number"], ["groups", "Guruh limiti", "number"], ["storage", "Xotira (MB)", "number"], ["sms", "SMS limiti", "number"], ["features", "Imkoniyatlar", "multiline"]];

export function Plans() {
  return <section className="superadmin-plans"><RecordManager collection="plans" fields={fields} seed={initialPlans} /></section>;
}
