import { useState } from 'react';
import { accounts } from '../../features/auth/roles';
import { readStorage, writeStorage } from '../../lib/storage';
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
  const key = 'learning-fest.profile.' + role;
  const [values, setValues] = useState(() => {
    const saved = readStorage(key, null);
    const defaults = { name: accounts[role].name };
    if (typeof saved === 'string') return { name: saved };
    if (!saved || typeof saved !== 'object') return defaults;
    for (const field of fields) {
      if (typeof saved[field] === 'string') defaults[field] = saved[field];
    }
    return defaults;
  });
  const [status, setStatus] = useState('');

  function save(event) {
    event.preventDefault();
    const details = Object.fromEntries(fields.map(field => [field, (values[field] ?? '').trim()]));
    if (!details.name) {
      setStatus('Ismingizni kiriting.');
      return;
    }
    if (writeStorage(key, details)) {
      setValues(details);
      onSave?.(details);
      setStatus('Profil saqlandi.');
    } else {
      setStatus('Profilni saqlab bo‘lmadi.');
    }
  }

  return <form className="card profile-form" onSubmit={save}>
    <h2>Shaxsiy ma’lumotlar</h2>
    <p className="profile-form-intro">O‘zgarishlar shu brauzerda saqlanadi. Demo uchun namunaviy ma’lumot kiriting.</p>
    {fields.map(field => {
      const props = {
        value: values[field] ?? '',
        onChange: event => {
          setValues({ ...values, [field]: event.target.value });
          setStatus('');
        },
      };
      const type = { email: 'email', phone: 'tel', birthday: 'date' }[field] ?? 'text';
      return <label key={field} className={field === 'bio' ? 'profile-form-bio' : undefined}>{labels[field]}
        {field === 'bio'
          ? <textarea {...props} rows={3} maxLength={600} />
          : <input {...props} type={type} maxLength={100} required={field === 'name'} />}
      </label>;
    })}
    <button className="button primary">Saqlash</button>
    {status && <p role="status">{status}</p>}
  </form>;
}
