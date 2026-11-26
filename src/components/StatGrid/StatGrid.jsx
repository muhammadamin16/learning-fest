import './StatGrid.css';
export function StatGrid({ items }) {
  return <div className="stat-grid">{items.map(([label, value]) => <article className="card stat" key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>;
}
