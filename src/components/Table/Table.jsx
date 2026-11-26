import './Table.css';
import { useState } from 'react';
import { Search } from 'lucide-react';

export function Table({ columns, rows, searchable = true, renderCell }) {
  const [query, setQuery] = useState('');
  const results = rows.filter(row => row.join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <div className="card table-card">
    {searchable && <label className="search"><Search size={18} /><input placeholder="Qidirish…" aria-label="Jadvaldan qidirish" value={query} onChange={event => setQuery(event.target.value)} /></label>}
    <div className="table-scroll"><table><thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{results.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderCell ? renderCell(cell, cellIndex, row) : cell}</td>)}</tr>)}</tbody>
    </table></div>
    {!results.length && <p className="table-empty">Ma’lumot topilmadi.</p>}
  </div>;
}
