import { useLocale } from '../../../features/locale/Locale';
import './Lessons.css';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Lock, PlayCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useSession } from '../../../features/auth/Session';
import { courseLessons, finishLesson, lessonProgress } from '../../../data/learning';
import { Empty, Progress } from '../../../components/UI/UI';

const webUrl = value => /^https?:\/\//i.test(value ?? '');

export function Lessons() {
  const { t } = useLocale();
  const { session } = useSession();
  const [params, setParams] = useSearchParams();
  const [finished, setFinished] = useState(() => lessonProgress(session));
  const [error, setError] = useState('');
  const lessons = courseLessons(session);
  const complete = new Set(finished.filter(item => item.owner === session.owner).map(item => item.id));
  const firstIncomplete = lessons.findIndex(item => !complete.has(item.id));
  const unlocked = firstIncomplete < 0 ? lessons.length - 1 : firstIncomplete;
  const requested = lessons.findIndex(item => item.id === params.get('lesson'));
  const index = requested >= 0 && requested <= unlocked ? requested : Math.max(0, unlocked);
  const lesson = lessons[index];
  if (!lesson) return <Empty title={t('Kursda darslar yo‘q')}>{t('O‘qituvchi dars qo‘shganda shu yerda ko‘rinadi.')}</Empty>;

  function open(nextIndex) {
    setParams({ lesson: lessons[nextIndex].id });
    setError('');
  }

  function finish() {
    try {
      setFinished(finishLesson(session, lesson));
      setParams({ lesson: lesson.id }, { replace: true });
      setError('');
    } catch (failure) {
      setError(failure.message);
    }
  }

  let lastModule = null;
  const percent = Math.round(lessons.filter(item => complete.has(item.id)).length / lessons.length * 100);
  return <section className="lesson-workspace">
    <aside className="card lesson-outline">
      <div><h2>{t('Kurs dasturi')}</h2><p>{lesson.course} · {percent}%</p><Progress value={percent} label={t('Kurs tugatilishi')} /></div>
      <ol>{lessons.map((item, itemIndex) => {
        const module = item.module || 'Darslar';
        const heading = module !== lastModule;
        lastModule = module;
        const Icon = complete.has(item.id) ? CheckCircle2 : itemIndex > unlocked ? Lock : PlayCircle;
        return <li key={item.id}>{heading && <h3>{module}</h3>}
          <button type="button" disabled={itemIndex > unlocked} aria-current={index === itemIndex ? 'step' : undefined} onClick={() => open(itemIndex)}>
            <Icon size={17} aria-hidden="true" /><span>{item.name}</span>
          </button>
        </li>;
      })}</ol>
    </aside>
    <article className="card lesson-detail">
      <small>{index + 1} / {lessons.length} · {lesson.module || 'Dars'}</small>
      <h2>{lesson.name}</h2>
      {webUrl(lesson.video) && <video key={lesson.video} controls playsInline preload="metadata" src={lesson.video} aria-label={lesson.name} />}
      {lesson.description && <p className="lesson-description">{lesson.description}</p>}
      {webUrl(lesson.material) && <a className="button secondary" href={lesson.material} target="_blank" rel="noreferrer"><FileText size={17} /> {t('Materialni ochish')}</a>}
      {error && <p role="alert">{t(error)}</p>}
      <div className="lesson-controls">
        <button type="button" className="button secondary" disabled={index === 0} onClick={() => open(index - 1)}><ArrowLeft size={16} /> {t('Oldingi')}</button>
        {complete.has(lesson.id) ? <span className="lesson-done"><CheckCircle2 size={17} /> {t('Tugatilgan')}</span>
          : <button type="button" className="button primary" onClick={finish}>{t('Darsni tugatish')}</button>}
        <button type="button" className="button secondary" disabled={index >= unlocked} onClick={() => open(index + 1)}>{t('Keyingi')} <ArrowRight size={16} /></button>
      </div>
    </article>
  </section>;
}
