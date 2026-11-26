import { useState } from 'react';
import { Table } from '../../../../components/Table/Table';
import './LessonHistory.css';

const periods = [
  { id: 'day', label: 'Kunlik', detail: '26 noyabr', start: '2026-11-26', end: '2026-11-26' },
  { id: 'week', label: 'Haftalik', detail: '23–29 noyabr', start: '2026-11-23', end: '2026-11-29' },
  { id: 'month', label: 'Oylik', detail: '2026-yil noyabr', start: '2026-11-01', end: '2026-11-30' },
];
const columns = ['Sana', 'Dars', 'Guruh', 'Vaqt', 'Format', 'Holat'];

export function LessonHistory({ lessons }) {
  const [period, setPeriod] = useState(periods[1]);
  const rows = lessons.filter(({ date }) => date >= period.start && date <= period.end)
    .map(({ date, day, title, group, time, format, status }) => [Number(date.slice(-2)) + ' noyabr · ' + day, title, group, time, format, status]);

  return <section className="statistics-section lesson-history">
    <div className="lesson-history-header">
      <div><h2>Dars jadvali</h2><small>{period.detail} · Demo davri</small></div>
      <div className="lesson-history-periods" role="group" aria-label="Jadval davri">
        {periods.map(option => <button key={option.id} type="button" aria-pressed={period.id === option.id} onClick={() => setPeriod(option)}>{option.label}</button>)}
      </div>
    </div>
    <Table searchable={false} columns={columns} rows={rows} />
  </section>;
}
