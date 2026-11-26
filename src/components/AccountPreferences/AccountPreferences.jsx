import { useLocale } from '../../features/locale/Locale';
import './AccountPreferences.css';
import { useState } from 'react';
import { Bell, ContactRound, ImagePlus } from 'lucide-react';
import { useSession } from '../../features/auth/Session';
import { readStorage, writeStorage } from '../../lib/storage';
import { listAccounts } from '../../data/localAccounts';

const fields = [['classes', 'Dars eslatmalari'], ['assignments', 'Vazifa va baholar'], ['payments', 'To‘lov va obuna xabarlari']];
const defaults = { classes: true, assignments: true, payments: true };

async function avatarData(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
    throw new Error('5 MB gacha PNG, JPG yoki WebP rasm tanlang.');
  }
  const image = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const size = Math.min(image.width, image.height);
    canvas.getContext('2d').drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 256, 256);
    return canvas.toDataURL('image/jpeg', 0.84);
  } finally {
    image.close();
  }
}

export function AccountPreferences({ avatar, onAvatar }) {
  const { t } = useLocale();
  const { session } = useSession();
  const id = session.userId;
  const avatarKey = 'learning-fest.avatar.' + id;
  const preferenceKey = 'learning-fest.preferences.' + id;
  const requestKey = 'learning-fest.contact-verification.' + id;
  const [preferences, setPreferences] = useState(() => ({ ...defaults, ...readStorage(preferenceKey, {}) }));
  const [request, setRequest] = useState(() => readStorage(requestKey, null));
  const [avatarStatus, setAvatarStatus] = useState('');
  const [notificationStatus, setNotificationStatus] = useState('');
  const [contactStatus, setContactStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const account = listAccounts().find(item => item.id === id);

  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setAvatarStatus('');
    try {
      const data = await avatarData(file);
      if (!writeStorage(avatarKey, data)) throw new Error('Rasmni saqlab bo‘lmadi.');
      onAvatar(data);
      setAvatarStatus('Profil rasmi yangilandi.');
    } catch (failure) {
      setAvatarStatus(failure.message);
    } finally {
      setBusy(false);
      event.target.value = '';
    }
  }

  function removeAvatar() {
    if (!writeStorage(avatarKey, null)) {
      setAvatarStatus('Rasmni olib tashlab bo‘lmadi.');
      return;
    }
    onAvatar(null);
    setAvatarStatus('Profil rasmi olib tashlandi.');
  }

  function toggle(key, checked) {
    const next = { ...preferences, [key]: checked };
    if (writeStorage(preferenceKey, next)) {
      setPreferences(next);
      setNotificationStatus('Sozlamalar saqlandi.');
    } else setNotificationStatus('Sozlamalarni saqlab bo‘lmadi.');
  }

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = { email: data.get('email').trim(), phone: data.get('phone').trim() };
    if (!next.email && !next.phone) return setContactStatus('Email yoki telefon raqamini kiriting.');
    if (!writeStorage(requestKey, next)) return setContactStatus('So‘rov saqlanmadi.');
    setRequest(next);
    setContactStatus('Tasdiqlash so‘rovi shu brauzerda saqlandi.');
  }

  return <section className="account-preferences">
    <article className="card preference-card">
      <span className="feature-icon"><ImagePlus size={20} /></span><h2>{t('Profil rasmi')}</h2>
      <label>{t('Rasm tanlash')}<input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={upload} /></label>
      {avatar && <button type="button" className="button secondary" onClick={removeAvatar} disabled={busy}>{t('Rasmni olib tashlash')}</button>}
      {avatarStatus && <p role="status">{t(avatarStatus)}</p>}
    </article>
    <article className="card preference-card">
      <span className="feature-icon"><Bell size={20} /></span><h2>{t('Bildirishnoma sozlamalari')}</h2>
      {fields.map(([key, label]) => <label className="preference-switch" key={key}>
        <input type="checkbox" checked={preferences[key]} onChange={event => toggle(key, event.target.checked)} />{t(label)}
      </label>)}
      {notificationStatus && <p role="status">{t(notificationStatus)}</p>}
    </article>
    <article className="card preference-card">
      <span className="feature-icon"><ContactRound size={20} /></span><h2>{t('Email va telefonni tasdiqlash')}</h2>
      <p>{t('Email yoki SMS kodi server ulanganda yuboriladi.')}</p>
      <form onSubmit={submit}>
        <label>{t('Email')}<input name="email" type="email" defaultValue={request?.email ?? account?.email ?? ''} maxLength={254} /></label>
        <label>{t('Telefon')}<input name="phone" type="tel" defaultValue={request?.phone ?? account?.phone ?? ''} maxLength={30} /></label>
        <button className="button secondary">{t('So‘rovni saqlash')}</button>
      </form>
      {request && <p>{t('Tasdiqlash kutilmoqda.')}</p>}
      {contactStatus && <p role="status">{t(contactStatus)}</p>}
    </article>
  </section>;
}
