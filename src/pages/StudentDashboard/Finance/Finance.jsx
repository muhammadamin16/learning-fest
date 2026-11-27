import { useLocale } from '../../../features/locale/Locale';
import './Finance.css';
import { useState } from 'react';
import { Table } from '../../../components/Table/Table';
import { ReportActions } from '../../../components/ReportActions/ReportActions';
import { StatGrid } from '../../../components/StatGrid/StatGrid';
import { useSession } from '../../../features/auth/Session';
import { paymentReceived, paymentSummary } from '../../../data/finance';
import { studentAccount, studentRecords } from '../../../data/studentRecords';

const seed = [{ id: 'payment-1', studentId: 'aziz-rustamov', name: 'Aziz Rustamov', amount: '350000', method: 'Naqd', status: 'To‘langan' }];
const columns = ['Sana', 'Summa', 'To‘lov turi', 'Holat'];
const money = value => (Number(value) || 0).toLocaleString('uz-UZ') + ' so‘m';

export function Finance() {
  const { t } = useLocale();
  const { session } = useSession();
  const account = studentAccount(session);
  const records = studentRecords(session, 'finance', seed);
  const [receipt, setReceipt] = useState(null);
  const { price, received, remaining } = paymentSummary(account, records);
  const report = records.map(item => [item.date || '—', Number(item.amount) || 0, item.method || '—', item.status]);
  const rows = records.map(item => [item.date || '—', money(item.amount), item.method || '—', item.status, '']);
  return <section className="student-finance">
    <StatGrid items={[
      ['Kurs narxi', price === null ? '—' : money(price)], ['To‘langan', money(received)],
      ['Qolgan qarz', remaining === null ? '—' : money(remaining)], ['Keyingi muddat', account?.dueDate || '—'],
    ]} />
    <ReportActions title={t('Shaxsiy to‘lovlar hisoboti')} filename="learning-fest-tolovlar" columns={columns} rows={report} />
    <Table columns={[...columns, 'Hujjat']} rows={rows} renderCell={(value, column, row) => {
      if (column !== columns.length) return value;
      const record = records[rows.indexOf(row)];
      return paymentReceived(record) > 0 ? <button type="button" className="button secondary" onClick={() => setReceipt(record)}>{t('Chekni ko‘rish')}</button> : '—';
    }} />
    {receipt && <article className="card payment-receipt" aria-label={t('To‘lov yozuvi')}>
      <h2>{t('To‘lov yozuvi')}</h2><p>{account?.name || session.name} · {account?.course || 'Kurs'}</p>
      <p>{receipt.date || 'Sana ko‘rsatilmagan'} · {money(paymentReceived(receipt))} · {receipt.method || '—'}</p>
      <small>{t('Bu kurs to‘lovining mahalliy yozuvi. Fiskal chek fiskal tizimdan olinadi.')}</small>
      <ReportActions title="Learning Fest — To‘lov yozuvi" filename="learning-fest-chek" columns={['O‘quvchi', 'Kurs', ...columns]}
        rows={[[account?.name || session.name, account?.course || '—', receipt.date || '—', paymentReceived(receipt), receipt.method || '—', receipt.status]]} />
      <button type="button" className="button secondary" onClick={() => setReceipt(null)}>{t('Yopish')}</button>
    </article>}
  </section>;
}
