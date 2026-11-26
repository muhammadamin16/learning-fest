import './Finance.css';
import { useState } from 'react';
import { RecordManager } from '../../../components/RecordManager/RecordManager';
import { ReportActions } from '../../../components/ReportActions/ReportActions';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { Table } from '../../../components/Table/Table';
import { listAccounts } from '../../../data/localAccounts';
import { paymentSummary, studentPayment } from '../../../data/finance';
import { useSession } from '../../../features/auth/Session';
import { useLocale } from '../../../features/locale/Locale';

const fields = [
  ['name', 'O‘quvchi yoki xarajat'], ['amount', 'Summa', 'number'], ['paidAmount', 'Qisman to‘langan summa', 'number'],
  ['date', 'Sana', 'date'], ['type', 'Yo‘nalish', ['O‘quvchi to‘lovi', 'Xarajat']],
  ['method', 'To‘lov turi', ['Naqd', 'Karta', 'Onlayn']], ['status', 'Holat', ['To‘langan', 'Qisman to‘langan', 'To‘lanmagan', 'Muddati o‘tgan', 'Qaytarilgan']],
];
const seed = [{ id: 'payment-1', name: 'Aziz Rustamov', studentId: 'aziz-rustamov', amount: '350000', status: 'To‘langan' }];
const money = value => value === null ? '—' : value.toLocaleString('uz-UZ') + ' so‘m';

function validate(record) {
  if (!(Number(record.amount) > 0)) return 'Summani kiriting.';
  if (record.status === 'Qisman to‘langan' && !(Number(record.paidAmount) > 0 && Number(record.paidAmount) < Number(record.amount))) {
    return 'Qisman to‘langan summa 0 dan katta va jami summadan kichik bo‘lsin.';
  }
  return '';
}

function FinanceReport({ records }) {
  const { session } = useSession();
  const { t } = useLocale();
  const [studentId, setStudentId] = useState('');
  const students = listAccounts().filter(account => account.role === 'student' && account.owner === session.userId);
  const student = students.find(account => account.id === studentId);
  const matched = student ? records.filter(record => studentPayment(record, student)) : records;
  const report = matched.map(record => fields.map(([key, , type]) =>
    type === 'number' && record[key] ? Number(record[key]) : record[key] ?? ''));
  const balance = paymentSummary(student, matched);

  return <section className="teacher-finance-report">
    <div className="card teacher-payment-card">
      <h2>{t('O‘quvchi to‘lov kartasi')}</h2>
      <label>{t('O‘quvchi')}<select aria-label={t('O‘quvchi')} value={studentId} onChange={event => setStudentId(event.target.value)}>
        <option value="">{t('Barchasi')}</option>{students.map(account => <option key={account.id} value={account.id}>{account.name}</option>)}
      </select></label>
      {student && <>
        <StatGrid items={[
          ['Kurs narxi', money(balance.price)], ['To‘langan', money(balance.received)],
          ['Qolgan qarz', money(balance.remaining)], ['Keyingi muddat', student.dueDate || '—'],
        ]} />
        <Table searchable={false} columns={['Sana', 'Summa', 'To‘lov turi', 'Holat']}
          rows={matched.map(item => [item.date || '—', money(Number(item.amount) || 0), item.method || '—', item.status])} />
      </>}
    </div>
    <ReportActions title={student ? student.name + ' — ' + t('Moliya hisoboti') : t('Moliya hisoboti')} filename="learning-fest-moliya"
      columns={fields.map(([, label]) => t(label))} rows={report} />
  </section>;
}

export function Finance() {
  return <section className="teacheradmin-finance">
    <RecordManager collection="finance" fields={fields} seed={seed} header={records => <FinanceReport records={records} />} validate={validate} />
  </section>;
}
