import { useLocale } from '../../features/locale/Locale';
import './MonthCalendar.css';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Video } from 'lucide-react';

const isoDate = date => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(value => String(value).padStart(2, '0')).join('-');
const filters = [['subject', 'Fan'], ['group', 'Guruh'], ['teacher', 'O‘qituvchi']];

export function MonthCalendar({ events }) {
  const { t, locale } = useLocale();
  const monthFormat = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long' });
  const dayFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric' });
  const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const shortDays = Array.from({ length: 7 }, (_, index) => weekdayFormat.format(new Date(2026, 0, 5 + index)));
  const today = new Date();
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(() => isoDate(today));
  const [values, setValues] = useState({});
  const year = month.getFullYear();
  const monthNumber = month.getMonth();
  const offset = (month.getDay() + 6) % 7;
  const days = new Date(year, monthNumber + 1, 0).getDate();
  const matching = events.filter(event => filters.every(([key]) => !values[key] || event[key] === values[key]));
  const daily = matching.filter(event => event.date === selected).sort((a, b) => (a.start ?? '').localeCompare(b.start ?? ''));

  function move(delta) {
    const next = new Date(year, monthNumber + delta, 1);
    setMonth(next);
    setSelected(isoDate(next));
  }

  return <section className="card month-calendar">
    <header className="month-toolbar">
      <div><small>{t('Dars kalendari')}</small><h2>{monthFormat.format(month)}</h2></div>
      <div className="account-actions"><button type="button" className="icon-button" aria-label={t('Oldingi oy')} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
        <button type="button" className="button secondary" onClick={() => { setMonth(new Date(today.getFullYear(), today.getMonth(), 1)); setSelected(isoDate(today)); }}>{t('Bugun')}</button>
        <button type="button" className="icon-button" aria-label={t('Keyingi oy')} onClick={() => move(1)}><ChevronRight size={18} /></button></div>
    </header>
    {events.length > 0 && <div className="month-filters">{filters.map(([key, label]) => {
      const options = [...new Set(events.map(event => event[key]).filter(Boolean))].sort();
      return options.length ? <label key={key}>{t(label)}<select aria-label={t(label + ' bo‘yicha filtrlash')} value={values[key] ?? ''} onChange={event => setValues({ ...values, [key]: event.target.value })}>
        <option value="">{t('Barchasi')}</option>{options.map(option => <option key={option}>{option}</option>)}
      </select></label> : null;
    })}</div>}
    <div className="month-grid">
      {shortDays.map(day => <span className="month-weekday" key={day}>{day}</span>)}
      {Array.from({ length: offset }, (_, index) => <span key={'empty-' + index} />)}
      {Array.from({ length: days }, (_, index) => {
        const day = new Date(year, monthNumber, index + 1);
        const key = isoDate(day);
        const count = matching.filter(event => event.date === key).length;
        return <button key={key} type="button" aria-pressed={key === selected}
          aria-label={dayFormat.format(day) + (count ? ', ' + count + ' dars' : '')} onClick={() => setSelected(key)}>
          <span>{index + 1}</span>{count > 0 && <small>{count}<span className="month-count-label"> dars</span></small>}
        </button>;
      })}
    </div>
    <section className="month-events">
      <h3>{dayFormat.format(new Date(selected + 'T12:00:00'))}</h3>
      {!daily.length && <p>{t('Bu kunga dars rejalashtirilmagan.')}</p>}
      {daily.map((event, index) => <article className="month-event" key={event.id ?? index}>
        <div><strong>{event.name}</strong><p>{[event.time || [event.start, event.end].filter(Boolean).join(' – '), event.group, event.teacher, t(event.status)].filter(Boolean).join(' · ')}</p></div>
        {event.status !== 'Bekor qilingan' && event.status !== 'Tugatilgan' && /^https?:\/\//i.test(event.url ?? '') &&
          <a className="button primary" href={event.url} target="_blank" rel="noreferrer"><Video size={17} /> {t('Darsga qo‘shilish')}</a>}
      </article>)}
    </section>
  </section>;
}
