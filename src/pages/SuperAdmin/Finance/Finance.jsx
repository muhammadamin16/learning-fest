import './Finance.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "Hisob"], ["amount", "Summa", "number"], ["date", "Sana", "date"], ["type", "Yo‘nalish", ["Platforma obunasi", "O‘quvchi to‘lovi", "Xarajat", "Qaytarim"]], ["status", "Holat", ["To‘langan", "Qisman to‘langan", "To‘lanmagan", "Qaytarilgan"]]];
const seed = [{"id": "sub-pro", "name": "Pro obunasi", "amount": "199000", "type": "Platforma obunasi", "status": "To‘langan"}];

export function Finance() {
  return <section className="superadmin-finance"><RecordManager collection="finance" fields={fields} seed={seed} /></section>;
}
