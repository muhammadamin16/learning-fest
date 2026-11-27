import { useLocale } from '../../features/locale/Locale';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Pencil, Plus, Trash2 } from 'lucide-react';
import { listAccounts, removeAccount, saveAccount, temporaryPassword, withPassword } from '../../data/localAccounts';
import { closeSessions } from '../../data/localSessions';
import { Table } from '../Table/Table';
import './AccountManager.css';

const common = [
  ['name', 'Ism va familiya', 'text', true], ['login', 'Login', 'text', true],
  ['phone', 'Telefon', 'tel'], ['email', 'Email', 'email'],
];
const fields = {
  teacher: [...common, ['subject', 'Fan'], ['experience', 'Tajriba'], ['bio', 'O‘zi haqida'],
    ['plan', 'Tarif'], ['subscriptionEnd', 'Obuna tugash sanasi', 'date']],
  student: [...common, ['course', 'Kurs'], ['group', 'Guruh'], ['coursePrice', 'Kurs narxi', 'number'],
    ['discount', 'Chegirma', 'number'], ['paymentType', 'To‘lov turi'], ['dueDate', 'To‘lov muddati', 'date'],
    ['startDate', 'Kurs boshlanishi', 'date']],
};

export function AccountManager({ type, owner, startNew = false }) {
  const { t } = useLocale();
  const [records, setRecords] = useState(listAccounts);
  const [editor, setEditor] = useState(startNew ? {} : null);
  const [deletion, setDeletion] = useState(null);
  const [credentials, setCredentials] = useState(null);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const teachers = records.filter(record => record.role === 'teacher');
  const accounts = records.filter(record => record.role === type && (!owner || record.owner === owner));
  const rows = accounts.map(record => [record.name, record.login || '—',
    record.subject || record.course || '—', record.group || record.plan || '—', record.status, '']);
  const label = type === 'teacher' ? 'O‘qituvchi' : 'O‘quvchi';

  function refresh() { setRecords(listAccounts()); }

  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries([...new FormData(event.currentTarget)].map(([key, value]) => [key, value.trim()]));
    setPending(true);
    setError('');
    try {
      if (!values.name || !/^[a-z0-9._-]{3,40}$/i.test(values.login)) {
        throw new Error('Ismni kiriting. Login 3–40 ta lotin harfi, raqam yoki . _ - belgilaridan iborat bo‘lsin.');
      }
      let record = {
        ...editor, ...values, role: type, id: editor.id ?? crypto.randomUUID(),
        login: values.login.toLowerCase(), createdAt: editor.createdAt ?? new Date().toISOString(),
      };
      if (owner) record.owner = owner;
      if (type === 'student' && !listAccounts().some(item => item.role === 'teacher' && item.id === record.owner)) {
        throw new Error('O‘qituvchini tanlang.');
      }
      const password = values.temporary || (!record.passwordHash ? temporaryPassword() : '');
      delete record.temporary;
      if (password) record = await withPassword(record, password);
      saveAccount(record);
      if (password || record.status !== 'Faol' || (editor.id && editor.owner !== record.owner)) {
        closeSessions(item => item.userId === record.id);
      }
      setCredentials(password ? { login: record.login, password } : null);
      refresh();
      setEditor(null);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  async function reset(record) {
    setPending(true);
    setCredentials(null);
    setError('');
    try {
      if (!record.login) throw new Error('Avval akkauntga login kiriting.');
      const password = temporaryPassword();
      saveAccount(await withPassword(record, password));
      closeSessions(item => item.userId === record.id);
      setCredentials({ login: record.login, password });
      refresh();
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  function remove() {
    setError('');
    try {
      removeAccount(deletion.id);
      closeSessions(item => item.userId === deletion.id);
      refresh();
      setDeletion(null);
    } catch (failure) {
      setError(failure.message);
    }
  }

  return <section className="account-manager">
    <button type="button" className="button primary" disabled={pending} onClick={() => { setEditor({}); setDeletion(null); setError(''); setCredentials(null); }}><Plus size={17} /> {t(label + ' qo‘shish')}</button>
    {error && <p className="account-alert" role="alert">{t(error)}</p>}
    {credentials && <section className="card account-editor" aria-label={t('Kirish ma’lumotlari')}>
      <h2>{t('Kirish ma’lumotlari')}</h2>
      <p>{t('Login')}: <code>{credentials.login}</code></p>
      <p>{t('Vaqtinchalik parol')}: <code>{credentials.password}</code></p>
      <p>{t('Parol shu yerda bir marta ko‘rsatiladi. Birinchi kirishda yangilanadi.')}</p>
      <button type="button" className="button secondary" onClick={() => setCredentials(null)}>{t('Yopish')}</button>
    </section>}
    {editor && <form className="card account-editor" onSubmit={submit} key={editor.id ?? 'new'}>
      <h2>{t(label + (editor.id ? ' ma’lumotlarini tahrirlash' : ' qo‘shish'))}</h2>
      <div className="account-fields">
        {fields[type].map(([name, title, inputType = 'text', required]) => <label key={name}>{t(title)}<input name={name} type={inputType} required={required} defaultValue={editor[name] ?? ''} min={inputType === 'number' ? 0 : undefined} maxLength={180} /></label>)}
        {type === 'student' && !owner && <label>{t('O‘qituvchi')}<select aria-label={t('O‘qituvchi')} name="owner" defaultValue={editor.owner ?? ''} required><option value="">{t('Tanlang')}</option>{teachers.map(teacher => <option key={teacher.id} value={teacher.id}>{teacher.name}</option>)}</select></label>}
        <label>{t('Status')}<select aria-label={t('Status')} name="status" defaultValue={editor.status ?? 'Faol'}><option value="Faol">{t('Faol')}</option><option value="Bloklangan">{t('Bloklangan')}</option><option value="Arxivlangan">{t('Arxivlangan')}</option></select></label>
        <label>{t('Qurilmalar limiti')}<input name="deviceLimit" type="number" min="1" max="10" required defaultValue={editor.deviceLimit ?? 3} /></label>
        {!editor.passwordHash && <label>{t('Vaqtinchalik parol')}<input name="temporary" type="password" autoComplete="new-password" minLength="10" maxLength="128" placeholder={t('Bo‘sh qolsa avtomatik yaratiladi')} /></label>}
      </div>
      <div className="account-actions"><button className="button primary" disabled={pending}>{t('Saqlash')}</button><button type="button" className="button secondary" disabled={pending} onClick={() => { setEditor(null); setError(''); }}>{t('Bekor qilish')}</button></div>
    </form>}
    {deletion && <div className="card account-editor" role="group" aria-label={t('O‘chirishni tasdiqlash')}>
      <p><strong>{deletion.name}</strong> — {t('Akkaunt o‘chirilsinmi?')}</p>
      <div className="account-actions"><button className="button danger" type="button" onClick={remove}>{t('O‘chirishni tasdiqlash')}</button><button type="button" className="button secondary" onClick={() => { setDeletion(null); setError(''); }}>{t('Bekor qilish')}</button></div>
    </div>}
    <Table columns={['Ism', 'Login', type === 'teacher' ? 'Fan' : 'Kurs', type === 'teacher' ? 'Tarif' : 'Guruh', 'Holat', 'Amallar']} rows={rows} renderCell={(value, column, row) => {
      const record = accounts[rows.indexOf(row)];
      if (column === 0 && type === 'teacher') return <Link className="account-name" to={'/admin/teachers/' + record.id}>{value}</Link>;
      if (column === 4) return t(value);
      if (column !== 5) return value;
      return <div className="account-actions">
        <button type="button" className="icon-button" aria-label={t('Tahrirlash') + ': ' + record.name} title={t('Tahrirlash')} disabled={pending} onClick={() => { setEditor(record); setDeletion(null); setCredentials(null); setError(''); }}><Pencil size={16} /></button>
        <button type="button" className="icon-button" aria-label={t('Parolni tiklash') + ': ' + record.name} title={t('Vaqtinchalik parol berish')} disabled={pending} onClick={() => reset(record)}><KeyRound size={16} /></button>
        <button type="button" className="icon-button" aria-label={t('O‘chirish') + ': ' + record.name} title={t('O‘chirish')} disabled={pending} onClick={() => { setDeletion(record); setEditor(null); setCredentials(null); setError(''); }}><Trash2 size={16} /></button>
      </div>;
    }} />
  </section>;
}
