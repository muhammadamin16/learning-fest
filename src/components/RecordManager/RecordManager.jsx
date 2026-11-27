import { useLocale } from '../../features/locale/Locale';
import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { listRecords, recordKey, updateRecords } from '../../data/localRecords';
import { useSession } from '../../features/auth/Session';
import { Table } from '../Table/Table';
import './RecordManager.css';

export function RecordManager({ collection, fields, seed = [], allowAdd = true, storageKey, onChange, validate, header }) {
  const { t } = useLocale();
  const { session } = useSession();
  const key = storageKey ?? recordKey(collection, session.userId);
  const initial = session.userId === 'admin' || session.userId === 'madina-karimova' ? seed : [];
  const [records, setRecords] = useState(() => listRecords(key, initial).filter(Boolean).map((record, index) => ({ ...record, id: record.id ?? 'existing-' + index })));
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState('');
  const columns = fields.map(([, label]) => label);
  const rows = records.map(record => [...fields.map(([name]) => record[name] || '—'), '']);

  function store(next) {
    try {
      updateRecords(key, next);
      setRecords(next);
      onChange?.(next);
      setEditing(null);
      setDeleting(null);
      setError('');
    } catch (failure) {
      setError(failure.message);
    }
  }

  function save(event) {
    event.preventDefault();
    const values = Object.fromEntries([...new FormData(event.currentTarget)].map(([name, value]) => [name, value.trim()]));
    if (!values[fields[0][0]]) {
      setError('Maydonni to‘ldiring');
      return;
    }
    const validationError = validate?.(values);
    if (validationError) {
      setError(validationError);
      return;
    }
    if (editing.id) {
      store(records.map(item => item.id === editing.id ? { ...item, ...values } : item));
    } else {
      store([...records, { ...values, id: crypto.randomUUID() }]);
    }
  }

  return <section className="record-manager">
    {header?.(records)}
    {allowAdd && <button className="button primary" type="button" onClick={() => { setEditing({}); setDeleting(null); setError(''); }}><Plus size={17} /> {t('Qo‘shish')}</button>}
    {error && <p role="alert">{t(error)}</p>}
    {editing && <form className="card account-editor" onSubmit={save} key={editing.id ?? 'new'}>
      <h2>{t(editing.id ? 'Tahrirlash' : 'Yangi yozuv')}</h2>
      <div className="account-fields">
        {fields.map(([name, label, type = 'text'], index) => <label key={name}>{t(label)}
          {Array.isArray(type)
            ? <select aria-label={t(label)} name={name} defaultValue={editing[name] ?? type[0]}>{type.map(option => <option key={option} value={option}>{t(option)}</option>)}</select>
            : type === 'multiline' ? <textarea name={name} rows={3} defaultValue={editing[name] ?? ''} maxLength={3000} />
            : <input name={name} type={type} required={index === 0} defaultValue={editing[name] ?? ''} min={type === 'number' ? 0 : undefined} maxLength={250} />}
        </label>)}
      </div>
      <div className="account-actions"><button className="button primary">{t('Saqlash')}</button><button type="button" className="button secondary" onClick={() => { setEditing(null); setError(''); }}>{t('Bekor qilish')}</button></div>
    </form>}
    {deleting && <div className="card account-editor" role="group" aria-label={t('O‘chirishni tasdiqlash')}>
      <p><strong>{deleting[fields[0][0]]}</strong> — {t('Yozuv o‘chirilsinmi?')}</p>
      <div className="account-actions"><button type="button" className="button danger" onClick={() => store(records.filter(item => item.id !== deleting.id))}>{t('O‘chirishni tasdiqlash')}</button><button type="button" className="button secondary" onClick={() => setDeleting(null)}>{t('Bekor qilish')}</button></div>
    </div>}
    <Table columns={[...columns, 'Amallar']} rows={rows} renderCell={(value, column, row) => {
      if (column !== fields.length) return Array.isArray(fields[column][2]) ? t(value) : value;
      const record = records[rows.indexOf(row)];
      return <div className="account-actions">
        <button type="button" className="icon-button" aria-label={t('Tahrirlash') + ': ' + record[fields[0][0]]} onClick={() => { setEditing(record); setDeleting(null); setError(''); }}><Pencil size={16} /></button>
        <button type="button" className="icon-button" aria-label={t('O‘chirish') + ': ' + record[fields[0][0]]} onClick={() => { setDeleting(record); setEditing(null); setError(''); }}><Trash2 size={16} /></button>
      </div>;
    }} />
  </section>;
}
