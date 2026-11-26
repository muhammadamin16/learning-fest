import './QuickSearch.css';
import { useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '../../features/locale/Locale';
import { useSession } from '../../features/auth/Session';
import { listAccounts } from '../../data/localAccounts';
import { listRecords, recordKey } from '../../data/localRecords';
import { courseLessons } from '../../data/learning';

const teacherCollections = [
  ['courses', 'Kurslar'], ['groups', 'Guruhlar'], ['lessons', 'Darslar'],
  ['homework', 'Uyga vazifalar'], ['exams', 'Testlar'],
];
const clean = value => value.toLocaleLowerCase().normalize('NFKD').replace(/[‘’ʻʼ']/g, '');

export function QuickSearch({ home, pages }) {
  const { t } = useLocale();
  const { session } = useSession();
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const sections = pages.filter(page => !page.hidden).map(page => ({
    name: t(page.title), kind: t('Kabinet bo‘limlari'), to: page.path ? home + '/' + page.path : home,
  }));

  function availableRecords() {
    if (session.role === 'student') {
      return courseLessons(session).map(lesson => ({
        name: lesson.name, kind: t('Darslar'), to: '/student/lessons?lesson=' + encodeURIComponent(lesson.id),
      }));
    }
    const accounts = listAccounts().filter(item => session.role === 'admin' || item.owner === session.userId);
    const people = accounts.map(item => ({
      name: item.name, kind: t(item.role === 'teacher' ? 'O‘qituvchi' : 'O‘quvchi'),
      to: item.role === 'teacher' ? '/admin/teachers/' + item.id : home + '/students?q=' + encodeURIComponent(item.name),
    }));
    if (session.role === 'admin') return people;
    return [...people, ...teacherCollections.flatMap(([collection, label]) => listRecords(recordKey(collection, session.userId))
      .map(item => ({ name: item.name, kind: t(label), to: home + '/' + collection + '?q=' + encodeURIComponent(item.name) })))];
  }

  const words = clean(query.trim()).split(/\s+/).filter(Boolean);
  const items = open && words.length ? [...sections, ...availableRecords()].filter(item => {
    const searchable = clean(item.name + ' ' + item.kind);
    return words.every(word => searchable.includes(word));
  }).slice(0, 15) : sections.slice(0, 8);

  function show() {
    setQuery('');
    setOpen(true);
    dialog.current.showModal();
  }

  return <>
    <button className="icon-button" type="button" aria-label={t('Qidirish')} onClick={show}><Search size={18} /></button>
    <dialog aria-labelledby="quick-search-title" className="quick-search" ref={dialog} onClose={() => setOpen(false)}>
      <div className="quick-search-heading"><h2 id="quick-search-title">{t('Qidirish')}</h2><button className="icon-button" type="button" aria-label={t('Yopish')} onClick={() => dialog.current.close()}><X size={17} /></button></div>
      <input autoFocus aria-label={t('Bo‘lim yoki yozuvni qidiring')} placeholder={t('Bo‘lim yoki yozuvni qidiring')} type="search"
        value={query} onChange={event => setQuery(event.target.value)} />
      <ul>{items.map((item, index) => <li key={item.to + index}>
        <Link to={item.to} onClick={() => dialog.current.close()}><strong>{item.name}</strong><small>{item.kind}</small></Link>
      </li>)}</ul>
      {!items.length && <p role="status">{t('Ma’lumot topilmadi.')}</p>}
    </dialog>
  </>;
}
