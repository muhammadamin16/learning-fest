import './Login.css';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { Brand, ThemeButton } from '../../components/UI/UI';
import { accounts } from '../../features/auth/roles';
import { useSession } from '../../features/auth/Session';

const icons = { admin: ShieldCheck, teacher: BookOpen, student: GraduationCap };

export function Login() {
  const { setDemoRole } = useSession();
  const navigate = useNavigate();
  return <main className="auth-page">
    <div className="auth-header"><Brand /><ThemeButton /></div>
    <section className="card auth-card">
      <h1>Learning Fest’ga kirish</h1>
      <p>Demo kabinetini tanlang. Demo uchun parol kerak emas.</p>
      <div className="stack">
        {Object.entries(accounts).map(([role, account]) => {
          const Icon = icons[role];
          return <button key={role} className="role-choice" onClick={() => {
            setDemoRole(role);
            navigate(account.home);
          }}><span className="feature-icon"><Icon size={20} /></span><strong>{account.label}</strong><ArrowRight size={18} /></button>;
        })}
      </div>
    </section>
  </main>;
}
