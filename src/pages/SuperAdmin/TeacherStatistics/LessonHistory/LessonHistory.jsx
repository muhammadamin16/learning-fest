import { useLocale } from '../../../../features/locale/Locale';
import { useState } from 'react';
import { Table } from '../../../../components/Table/Table';
import './LessonHistory.css';

const periodNames = [['day', 'Kunlik'], ['week', 'Haftalik'], ['month', 'Oylik']];
const dayFormat = new Intl.DateTimeFormat('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' });

function bounds(date, period) {
  const first = new Date(date);
  const last = new Date(date);
  if (period === 'month') {
    first.setUTCDate(1);
    last.setUTCMonth(last.getUTCMonth() + 1, 0);
  } else if (period === 'week') {
    first.setUTCDate(first.getUTCDate() - (first.getUTCDay() + 6) % 7);
    last.setTime(first.getTime());
    last.setUTCDate(last.getUTCDate() + 6);
  }
  return [first.toISOString().slice(0, 10), last.toISOString().slice(0, 10)];
}

const columns = ['Sana', 'Dars', 'Guruh', 'Vaqt', 'Format', 'Holat'];

export function LessonHistory({ lessons }) {
  const { t } = useLocale();
  const [period, setPeriod] = useState('week');
  const latest = lessons.map(item => item.date).filter(Boolean).sort().at(-1);
  const [chosenDate, setChosenDate] = useState(null);
  const date = chosenDate || latest || new Date().toISOString().slice(0, 10);
  const [start, end] = bounds(date, period);
  const rows = lessons.filter(item => item.date >= start && item.date <= end)
    .map(item => [item.date + ' · ' + item.day, item.title, item.group, item.time, item.format, item.status]);

  return <section className="statistics-section lesson-history">
    <div className="lesson-history-header">
      <div><h2>{t('Dars jadvali')}</h2><small>{dayFormat.format(new Date(start))}{end !== start && ' – ' + dayFormat.format(new Date(end))}</small></div>
      <div className="lesson-history-periods" role="group" aria-label={t('Jadval davri')}>
        {periodNames.map(([id, label]) => <button key={id} type="button" aria-pressed={period === id} onClick={() => setPeriod(id)}>{t(label)}</button>)}
      </div>
    </div>
    <label className="lesson-history-date">{t('Sana')}<input type="date" value={date} onChange={event => setChosenDate(event.target.value || null)} /></label>
    <Table searchable={false} columns={columns} rows={rows} />
  </section>;
}
