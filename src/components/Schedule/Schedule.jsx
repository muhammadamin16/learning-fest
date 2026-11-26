import './Schedule.css';
import { CalendarDays } from 'lucide-react';
import { demoLessons } from '../../data/demo';

export function Schedule() {
  return <div className="card schedule"><h2>Haftalik darslar</h2>{demoLessons.map(lesson => <div className="lesson" key={lesson.title}><span className="feature-icon"><CalendarDays size={19} /></span><div><strong>{lesson.title}</strong><small>{lesson.day} · {lesson.group}</small></div><span>{lesson.time}</span></div>)}</div>;
}
