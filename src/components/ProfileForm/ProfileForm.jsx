import { useLocale } from '../../features/locale/Locale';
import { useState } from 'react';
import { useSession } from '../../features/auth/Session';
import { listAccounts, saveAccount } from '../../data/localAccounts';
import './ProfileForm.css';

const labels = {
  name: 'Ism va familiya',
  subject: 'Fan',
  experience: 'Ish tajribasi',
  phone: 'Telefon',
  email: 'Email',
  birthday: 'Tug‘ilgan sana',
  bio: 'O‘zim haqimda',
};

export function ProfileForm({ role, fields, onSave }) {
  const { t } = useLocale();
  const { session } = useSession();
  const [values, setValues] = useState(() => {
    const account = listAccounts().find(item => item.id === session.userId);
    return Object.fromEntries(fields.map(field => [field, account?.[field] ?? (field === 'name' ? session.name : '')]));
  });
  const [status, setStatus] = useState('');

  function save(event) {
    event.preventDefault();
    const details = Object.fromEntries(fields.map(field => [field, (values[field] ?? '').trim()]));
    if (!details.name) {
      setStatus('Ismingizni kiriting.');
      return;
    }
    try {
      const account = listAccounts().find(item => item.id === session.userId && item.role === role);
      if (!account) throw new Error('Akkaunt topilmadi.');
      saveAccount({ ...account, ...details });
      setValues(details);
      onSave?.(details);
      setStatus('Profil saqlandi.');
    } catch (error) {
      setStatus(error.message);
    }
  }

  return <form className="card profile-form" onSubmit={save}>
    <h2>{t('Shaxsiy ma’lumotlar')}</h2>
    <p className="profile-form-intro">{t('O‘zgarishlar shu brauzerda saqlanadi.')}</p>
    {fields.map(field => {
      const props = {
        value: values[field] ?? '',
        onChange: event => {
          setValues({ ...values, [field]: event.target.value });
          setStatus('');
        },
      };
      const type = { email: 'email', phone: 'tel', birthday: 'date' }[field] ?? 'text';
      return <label key={field} className={field === 'bio' ? 'profile-form-bio' : undefined}>{t(labels[field])}
        {field === 'bio'
          ? <textarea {...props} rows={3} maxLength={600} />
          : <input {...props} type={type} maxLength={100} required={field === 'name'} />}
      </label>;
    })}
    <button className="button primary">{t('Saqlash')}</button>
    {status && <p role="status">{t(status)}</p>}
  </form>;
}
