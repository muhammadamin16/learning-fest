import './Finance.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [["name", "O‘quvchi yoki xarajat"], ["amount", "Summa", "number"], ["date", "Sana", "date"], ["type", "Yo‘nalish", ["O‘quvchi to‘lovi", "Xarajat"]], ["method", "To‘lov turi", ["Naqd", "Karta", "Onlayn"]], ["status", "Holat", ["To‘langan", "Qisman to‘langan", "To‘lanmagan", "Muddati o‘tgan", "Qaytarilgan"]]];
const seed = [{"id": "payment-1", "name": "Aziz Rustamov", "amount": "350000", "status": "To‘langan"}];

export function Finance() {
  return <section className="teacheradmin-finance"><RecordManager collection="finance" fields={fields} seed={seed} /></section>;
}
