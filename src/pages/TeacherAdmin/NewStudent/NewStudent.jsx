import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addDemoStudent } from '../../../data/demoStudents';
import './NewStudent.css';

export function NewStudent() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function saveStudent(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const group = data.get('group').trim();
    if (!name || !group) {
      setError('Ism va guruhni kiriting.');
      return;
    }
    if (!addDemoStudent({ name, group })) {
      setError('Saqlashda xato yuz berdi.');
      return;
    }
    navigate('/teacher/students');
  }

  return <form className="card new-student" onSubmit={saveStudent}>
    <p>Demo o‘quvchi shu brauzerdagi ro‘yxatga qo‘shiladi. Login va parol server ulanganda yaratiladi.</p>
    <label>Ism va familiya<input name="name" required maxLength={100} /></label>
    <label>Guruh<input name="group" required maxLength={50} /></label>
    <div className="new-student-actions">
      <button className="button primary">Ro‘yxatga qo‘shish</button>
      <Link className="button secondary" to="/teacher/students">Bekor qilish</Link>
    </div>
    {error && <p role="alert">{error}</p>}
  </form>;
}
