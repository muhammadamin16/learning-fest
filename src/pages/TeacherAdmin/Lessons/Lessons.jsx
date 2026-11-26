import './Lessons.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';
import { firstLesson } from '../../../data/learning';

const fields = [
  ['name', 'Mavzu'], ['course', 'Kurs'], ['module', 'Modul'], ['position', 'Tartib raqami', 'number'],
  ['format', 'Format', ['Video', 'Onlayn', 'Matn']], ['video', 'Video fayl havolasi', 'url'],
  ['material', 'Material havolasi', 'url'], ['description', 'Dars matni', 'multiline'], ['duration', 'Daqiqa', 'number'],
];

export function Lessons() {
  return <section className="teacheradmin-lessons"><RecordManager collection="lessons" fields={fields} seed={[firstLesson]} /></section>;
}
