import { useLocale } from '../../features/locale/Locale';
import './ReportActions.css';
import { useState } from 'react';
import { Download, Printer } from 'lucide-react';

function printReport(title, columns, rows) {
  const frame = document.createElement('iframe');
  frame.className = 'report-frame';
  frame.title = title;
  document.body.append(frame);
  const doc = frame.contentDocument;
  const page = frame.contentWindow;

  try {
    const style = doc.createElement('style');
    style.textContent = '@page{margin:16mm} body{font:14px system-ui;color:#132442} table{border-collapse:collapse;width:100%} th,td{border:1px solid #cbd5e1;padding:8px;text-align:left;overflow-wrap:anywhere} th{background:#eff6ff} h1{font-size:24px}';
    doc.head.append(style);
    doc.title = title;
    const heading = doc.createElement('h1');
    heading.textContent = title;
    const date = doc.createElement('p');
    date.textContent = new Date().toLocaleDateString('uz-UZ');
    const table = doc.createElement('table');
    const header = table.createTHead().insertRow();
    for (const text of columns) {
      const cell = doc.createElement('th');
      cell.textContent = text;
      header.append(cell);
    }
    const body = table.createTBody();
    for (const entry of rows) {
      const row = body.insertRow();
      for (const value of entry) row.insertCell().textContent = value ?? '';
    }
    doc.body.append(heading, date, table);
    page.addEventListener('afterprint', () => frame.remove(), { once: true });
    page.focus();
    page.print();
    setTimeout(() => frame.remove(), 120000);
  } catch (failure) {
    frame.remove();
    throw failure;
  }
}

export function ReportActions({ title, filename = 'learning-fest-hisobot', columns, rows }) {
  const { t } = useLocale();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function download() {
    setPending(true);
    setError('');
    try {
      const { default: writeExcel } = await import('write-excel-file/browser');
      await writeExcel([columns, ...rows.map(row => row.map(cell => cell ?? null))]).toFile(filename + '.xlsx');
    } catch {
      setError('Excel faylini yuklab bo‘lmadi.');
    } finally {
      setPending(false);
    }
  }

  function print() {
    setError('');
    try {
      printReport(title, columns, rows);
    } catch {
      setError('PDF chop etish oynasini ochib bo‘lmadi.');
    }
  }

  return <div className="report-actions">
    <button type="button" className="button secondary" disabled={pending || !rows.length} onClick={download}><Download size={16} /> {pending ? t('Yuklanmoqda…') : 'Excel (.xlsx)'}</button>
    <button type="button" className="button secondary" disabled={!rows.length} onClick={print}><Printer size={16} /> {t('PDF / Chop etish')}</button>
    {error && <p role="alert">{t(error)}</p>}
  </div>;
}
