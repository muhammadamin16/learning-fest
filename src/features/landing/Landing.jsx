import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, BookOpen, CalendarDays, Check, ClipboardList, Coins, GraduationCap, LayoutDashboard, Menu, Play, Users, Video } from 'lucide-react';
import { Badge, Brand, ThemeButton } from '../../components/UI';
import { readStorage, writeStorage } from '../../lib/storage';
import { demoLessons, metrics, plans } from '../workspace/data';

const navigation = [['top', 'Bosh sahifa'], ['features', 'Imkoniyatlar'], ['teachers', 'O‘qituvchilar uchun'], ['plans', 'Tariflar'], ['about', 'Biz haqimizda'], ['contact', 'Aloqa']];

const features = [
  [CalendarDays, 'Dars jadvali', 'Guruhlar va onlayn darslar jadvalini bitta sahifada boshqaring.'],
  [Video, 'Onlayn darslar', 'O‘quvchilar dars jadvalidan Zoom havolasiga o‘tishi mumkin.'],
  [ClipboardList, 'Uyga vazifalar', 'Vazifalarni bering, topshiriqlarni kuzating va fikr bildiring.'],
  [Coins, 'To‘lovlar', 'Tushumlar, to‘lov muddatlari va qarzdorliklarni kuzating.'],
  [BarChart3, 'Ta’lim statistikasi', 'Davomat, baholar va kurs progressini ko‘rib boring.'],
  [GraduationCap, 'O‘quvchi kabineti', 'Darslar, vazifalar va natijalarni telefon orqali ham ko‘ring.'],
];

function jump(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function Preview() {
  const bars = [42, 58, 49, 75, 61, 89, 79];
  return <div className="preview" aria-label="O‘qituvchi kabineti namunasi">
    <div className="preview-top"><div className="dots"><i /><i /><i /></div><span>learningfest / kabinet</span><span className="preview-online">● Demo</span></div>
    <div className="preview-body">
      <div className="preview-rail" aria-hidden="true"><LayoutDashboard /><Users /><BookOpen /><CalendarDays /></div>
      <div className="preview-content">
        <div className="preview-heading"><div><small>O‘qituvchi kabineti</small><h2>Xush kelibsiz, Madina!</h2></div><span className="avatar">MK</span></div>
        <div className="preview-metrics">{metrics.teacher.slice(0, 3).map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
        <div className="preview-chart"><div><strong>Haftalik faollik</strong><small>Davomat</small></div><div className="bars" role="img" aria-label="Hafta davomida davomat o‘sishi">{bars.map((height, index) => <span key={index} style={{ height: height + '%' }} />)}</div><div className="chart-labels"><span>Du</span><span>Se</span><span>Ch</span><span>Pa</span><span>Ju</span><span>Sh</span><span>Ya</span></div></div>
        <div className="preview-lesson"><span className="feature-icon"><Video size={17} /></span><div><strong>Keyingi dars</strong><small>{demoLessons[0].title}</small></div><span>10:00</span></div>
      </div>
    </div>
  </div>;
}

function Application() {
  const [status, setStatus] = useState('');
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const prior = readStorage('learning-fest.requests', []);
    const saved = writeStorage('learning-fest.requests', [...(Array.isArray(prior) ? prior : []), values]);
    setStatus(saved ? 'Ariza demo kabinetida saqlandi.' : 'Arizani saqlab bo‘lmadi. Qayta urinib ko‘ring.');
    if (saved) form.reset();
  }
  return <form className="card contact-form" onSubmit={submit}>
    <label>Ism va familiya<input name="name" maxLength="100" required autoComplete="name" /></label>
    <label>Email<input name="email" type="email" maxLength="254" required autoComplete="email" /></label>
    <label>Xabar<textarea name="message" rows="3" maxLength="1000" required /></label>
    <button className="button primary" type="submit">Ariza qoldirish <ArrowRight size={17} /></button>
    <small>Demo shakli. Sinov ma’lumotlaridan foydalaning.</small>
    <p role="status" className="form-status">{status}</p>
  </form>;
}

export function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="site-header" id="top"><div className="container site-nav">
      <Brand />
      <nav aria-label="Asosiy navigatsiya" className={menuOpen ? 'site-links open' : 'site-links'}>
        {navigation.map(([id, label]) => <button type="button" key={id} onClick={() => { setMenuOpen(false); jump(id); }}>{label}</button>)}
      </nav>
      <div className="nav-actions"><ThemeButton /><Link className="login-link" to="/login">Kirish</Link><button className="button primary nav-start" onClick={() => jump('contact')}>Boshlash</button><button className="icon-button menu-toggle" aria-label="Menyu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button></div>
    </div></header>
    <main>
      <section className="hero"><div className="container hero-grid">
        <div className="hero-copy"><Badge><GraduationCap size={16} /> Onlayn ta’lim platformasi</Badge>
          <h1>Onlayn ta’limingizni <em>yangi darajaga</em> olib chiqing</h1>
          <p>Learning Fest — darslar, o‘quvchilar, uyga vazifalar, to‘lovlar va ta’lim jarayonini bitta platformada boshqarish imkoniyati.</p>
          <div className="hero-actions"><button className="button primary" onClick={() => jump('contact')}>Bepul boshlash <ArrowRight size={18} /></button><Link className="button secondary" to="/login"><Play size={17} /> Demoni ko‘rish</Link></div>
          <div className="hero-note"><Check size={16} /> Sinov muddati 14 kun</div>
        </div>
        <Preview />
      </div></section>
      <section id="features" className="section container"><div className="section-intro"><h2>Ta’lim jarayonini bir joydan boshqaring</h2><p>Kursni rejalashtirishdan o‘quvchilar natijalarigacha.</p></div>
        <div className="feature-grid">{features.map(([Icon, title, description]) => <article className="card feature" key={title}><span className="feature-icon"><Icon size={22} /></span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section id="teachers" className="section tinted"><div className="container split"><div><h2>Kursni qanday boshlash mumkin?</h2><p>Mustaqil o‘qituvchilar va o‘quv markazlari uchun.</p><Link className="button primary" to="/teachers/madina-karimova">O‘qituvchi profili namunasi <ArrowRight size={17} /></Link></div><ol className="steps"><li>Kurs va guruh yarating.</li><li>O‘quvchilarni taklif qiling va dars jadvalini belgilang.</li><li>Vazifalar, davomat va to‘lovlarni kuzating.</li></ol></div></section>
      <section id="plans" className="section container"><div className="section-intro"><h2>Tariflar</h2><p>Guruhingiz hajmiga mos tarifni tanlang. Narxlar demo uchun.</p></div><div className="pricing-grid">{plans.map(plan => <article className="card price" key={plan.name}><h3>{plan.name}</h3><strong>{plan.price}</strong><small>{plan.period}</small><ul>{plan.features.map(feature => <li key={feature}><Check size={16} />{feature}</li>)}</ul><button className="button secondary" onClick={() => jump('contact')}>So‘rov yuborish</button></article>)}</div></section>
      <section id="about" className="section tinted"><div className="container split"><div><h2>Learning Fest haqida</h2><p>Learning Fest repetitorlar, mustaqil o‘qituvchilar va o‘quv markazlariga onlayn ta’limni tashkil qilishga yordam beradi.</p></div><div className="faq"><h3>Ko‘p beriladigan savollar</h3><details><summary>Demo kabinetni qanday ochaman?</summary><p>Kirish sahifasidan kerakli rolni tanlang.</p></details><details><summary>Telefon orqali ishlatish mumkinmi?</summary><p>Ha. Sayt va kabinetlar kichik ekranlarga ham moslashadi.</p></details></div></div></section>
      <section id="contact" className="section container split"><div><h2>Learning Fest’ga qo‘shiling</h2><p>O‘qituvchi sifatida ariza qoldiring yoki savolingizni yozing.</p></div><Application /></section>
    </main>
    <footer className="site-footer"><div className="container"><Brand /><span>© {new Date().getFullYear()} Learning Fest</span><button onClick={() => jump('top')}>Yuqoriga ↑</button></div></footer>
  </>;
}
