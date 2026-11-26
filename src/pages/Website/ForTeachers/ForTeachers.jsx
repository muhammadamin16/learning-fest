import './ForTeachers.css';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';


export function ForTeachers() {
  return <section id="teachers" className="section tinted"><div className="container split"><div><h2>Kursni qanday boshlash mumkin?</h2><p>Mustaqil o‘qituvchilar va o‘quv markazlari uchun.</p><Link className="button primary" to="/teachers/madina-karimova">O‘qituvchi profili namunasi <ArrowRight size={17} /></Link></div><ol className="steps"><li>Kurs va guruh yarating.</li><li>O‘quvchilarni taklif qiling va dars jadvalini belgilang.</li><li>Vazifalar, davomat va to‘lovlarni kuzating.</li></ol></div></section>;
}
