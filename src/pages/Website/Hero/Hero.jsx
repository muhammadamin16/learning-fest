import './Hero.css';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, GraduationCap, Play } from 'lucide-react';
import { Badge } from '../../../components/UI/UI';
import { DashboardPreview } from '../DashboardPreview/DashboardPreview';


export function Hero({ jump }) {
  return <section className="hero"><div className="container hero-grid">
        <div className="hero-copy"><Badge><GraduationCap size={16} /> Onlayn ta’lim platformasi</Badge>
          <h1>Onlayn ta’limingizni <em>yangi darajaga</em> olib chiqing</h1>
          <p>Learning Fest — darslar, o‘quvchilar, uyga vazifalar, to‘lovlar va ta’lim jarayonini bitta platformada boshqarish imkoniyati.</p>
          <div className="hero-actions"><button className="button primary" onClick={() => jump('contact')}>Bepul boshlash <ArrowRight size={18} /></button><Link className="button secondary" to="/login"><Play size={17} /> Kabinetlarni ko‘rish</Link></div>
          <div className="hero-note"><Check size={16} /> Sinov muddati 14 kun</div>
        </div>
        <DashboardPreview />
      </div></section>;
}
