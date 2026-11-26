import { useLocale } from '../../features/locale/Locale';
import './Table.css';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';

export function Table({ columns, rows, searchable = true, renderCell }) {
  const { t } = useLocale();
  const [params] = useSearchParams();
  const fromSearch = params.get('q') ?? '';
  const [query, setQuery] = useState(fromSearch);
  useEffect(() => { setQuery(fromSearch); }, [fromSearch]);
  const results = rows.filter(row => row.join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <div className="card table-card">
    {searchable && <label className="search"><Search size={18} /><input placeholder={t('Qidirish') + '…'} aria-label={t('Jadvaldan qidirish')} value={query} onChange={event => setQuery(event.target.value)} /></label>}
    <div className="table-scroll"><table><thead><tr>{columns.map(column => <th key={column} scope="col">{t(column)}</th>)}</tr></thead>
      <tbody>{results.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderCell ? renderCell(cell, cellIndex, row) : cell}</td>)}</tr>)}</tbody>
    </table></div>
    {!results.length && <p className="table-empty">{t('Ma’lumot topilmadi.')}</p>}
  </div>;
}
