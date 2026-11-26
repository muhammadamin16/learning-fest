import { listRecords, recordKey, updateRecords } from './localRecords.js';
import { studentRecords } from './studentRecords.js';

export const firstLesson = { id: 'lesson-1', name: 'Present Simple', course: 'Ingliz tili A2', format: 'Matn', module: 'Grammar', position: '1', description: 'Present Simple kundalik ishlar va odatlar haqida gapirish uchun ishlatiladi. Misol: I study every day.' };
export const firstExam = { id: 'exam-1', name: 'Grammar quiz', course: 'Ingliz tili A2', duration: '10', pass: '60' };
export const firstQuestions = [
  { id: 'question-1', exam: firstExam.id, prompt: 'She ___ English every day.', type: 'Variantli', choices: 'study\nstudies\nstudying', correct: 'studies' },
  { id: 'question-2', exam: firstExam.id, prompt: '“They play football” Present Simple shaklida.', type: 'To‘g‘ri yoki noto‘g‘ri', correct: 'To‘g‘ri' },
];

export function lessonProgress(session) {
  return listRecords(recordKey('lesson-progress', session.userId));
}

export function finishLesson(session, lesson) {
  const key = recordKey('lesson-progress', session.userId);
  const prior = listRecords(key);
  const next = prior.some(item => item.id === lesson.id && item.owner === session.owner) ? prior
    : [...prior, { id: lesson.id, owner: session.owner, name: lesson.name, course: lesson.course, at: new Date().toISOString() }];
  updateRecords(key, next);
  return next;
}

export function courseLessons(session) {
  const groups = new Map();
  for (const lesson of studentRecords(session, 'lessons', [firstLesson])) {
    const module = lesson.module || '';
    if (!groups.has(module)) groups.set(module, []);
    groups.get(module).push(lesson);
  }
  return [...groups.values()].flatMap(lessons => lessons.sort((a, b) => (Number(a.position) || 0) - (Number(b.position) || 0)));
}

export function courseCompletion(session) {
  const lessons = courseLessons(session);
  const ids = new Set(lessons.map(lesson => lesson.id));
  const completed = lessonProgress(session).filter(item => item.owner === session.owner && ids.has(item.id));
  return { total: lessons.length, completed: completed.length, topic: completed.at(-1)?.name ?? '' };
}

export function questionChoices(question) {
  if (question.type === 'To‘g‘ri yoki noto‘g‘ri') return ['To‘g‘ri', 'Noto‘g‘ri'];
  if (question.type !== 'Variantli') return [];
  return [...new Set((question.choices ?? '').split('\n').map(option => option.trim()).filter(Boolean))];
}

export function gradeExam(questions, answers) {
  let correct = 0;
  let graded = 0;
  let review = 0;
  for (const question of questions) {
    const actual = (answers[question.id] ?? '').trim();
    if (!questionChoices(question).length) {
      review += 1;
      continue;
    }
    graded += 1;
    if (actual && actual.toLocaleLowerCase() === (question.correct ?? '').trim().toLocaleLowerCase()) correct += 1;
  }
  return { correct, graded, review, score: graded ? Math.round(correct / graded * 100) : 0 };
}

export function examAttempts(session) {
  return listRecords(recordKey('exam-attempts', session.owner)).filter(attempt => attempt.studentId === session.userId);
}
