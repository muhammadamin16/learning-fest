import { LanguageSwitcher } from '../../components/LanguageSwitcher/LanguageSwitcher';
import { useLocale } from '../../features/locale/Locale';
import './Login.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { Brand, ThemeButton } from '../../components/UI/UI';
import { accounts } from '../../features/auth/roles';
import { useSession } from '../../features/auth/Session';
import { authenticate, listAccounts, saveAccount, withPassword } from '../../data/localAccounts';

const icons = { admin: ShieldCheck, teacher: BookOpen, student: GraduationCap };

export function Login() {
  const { t } = useLocale();
  const { signIn, openLocalWorkspace } = useSession();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [change, setChange] = useState(null);

  function enter(account) {
    signIn(account);
    navigate(accounts[account.role].home);
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setError('');
    setPending(true);
    try {
      if (change) {
        const account = { ...await withPassword(change, data.get('password')), mustChangePassword: false };
        const current = listAccounts().find(item => item.id === change.id);
        if (!current || current.status !== 'Faol' || current.passwordHash !== change.passwordHash) {
          throw new Error('Akkaunt holati o‘zgardi. Qayta kiring.');
        }
        saveAccount({ ...current, salt: account.salt, passwordHash: account.passwordHash, mustChangePassword: false });
        enter(current);
      } else {
        const account = await authenticate(data.get('login'), data.get('password'));
        if (!account) throw new Error('Login yoki parol noto‘g‘ri, yoxud akkaunt bloklangan.');
        if (account.mustChangePassword) {
          form.reset();
          setChange(account);
        } else enter(account);
      }
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  return <main className="auth-page">
    <div className="auth-header"><Brand /><LanguageSwitcher /><ThemeButton /></div>
    <section className="card auth-card">
      <h1>{t(change ? 'Yangi parol o‘rnating' : 'Learning Fest’ga kirish')}</h1>
      <form className="login-fields" onSubmit={submit} key={change ? 'change' : 'login'}>
        {!change && <label>{t('Login')}<input name="login" required autoComplete="username" /></label>}
        <label>{t(change ? 'Yangi parol' : 'Parol')}<input name="password" type="password" minLength={change ? 10 : undefined} maxLength={128} required autoComplete={change ? 'new-password' : 'current-password'} /></label>
        <button className="button primary" disabled={pending}>{t(change ? 'Parolni saqlash' : 'Kirish')}</button>
      </form>
      {error && <p role="alert">{t(error)}</p>}
      {!change && <details className="local-access"><summary>{t('Mahalliy ish maydonini ochish')}</summary>
        <p>{t('Faqat joriy brauzerdagi ma’lumotlar bilan ishlaydi.')}</p>
        <div className="stack">
          {Object.entries(accounts).map(([role, account]) => {
            const Icon = icons[role];
            return <button type="button" key={role} className="role-choice" onClick={() => {
              try {
                openLocalWorkspace(role);
                navigate(account.home);
              } catch (failure) {
                setError(failure.message);
              }
            }}><span className="feature-icon"><Icon size={20} /></span><strong>{t(account.label)}</strong><ArrowRight size={18} /></button>;
          })}
        </div>
      </details>}
    </section>
  </main>;
}
