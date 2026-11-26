import './Contact.css';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { readStorage, writeStorage } from '../../../lib/storage';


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

export function Contact() {
  return <section id="contact" className="section container split"><div><h2>Learning Fest’ga qo‘shiling</h2><p>O‘qituvchi sifatida ariza qoldiring yoki savolingizni yozing.</p></div><Application /></section>;
}
