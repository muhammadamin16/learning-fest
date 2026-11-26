import { readStorage, writeStorage } from '../lib/storage.js';
import { demoTeachers } from './demoTeachers.js';
import { listRecords, recordKey } from './localRecords.js';

export const accountKey = 'learning-fest.accounts.v1';
const legacyStudents = 'learning-fest.demo-students';

function seedAccounts() {
  const saved = readStorage(legacyStudents, []);
  const teachers = demoTeachers.map(teacher => ({
    id: teacher.slug, role: 'teacher', name: teacher.name, subject: teacher.subject,
    experience: teacher.experience, plan: teacher.plan, status: 'Faol',
  }));
  const students = [
    { id: 'aziz-rustamov', name: 'Aziz Rustamov', group: 'A2-01', course: 'Ingliz tili A2' },
    ...(Array.isArray(saved) ? saved.filter(item => item?.name && item?.group).map((item, index) => ({
      id: 'legacy-student-' + index, name: item.name, group: item.group,
    })) : []),
  ].map(student => ({ ...student, role: 'student', owner: 'madina-karimova', status: 'Faol' }));
  return [...teachers, ...students];
}

export function listAccounts() {
  const data = readStorage(accountKey, null);
  return Array.isArray(data) ? data : seedAccounts();
}

export function saveAccount(record) {
  const records = listAccounts();
  if (record.login && records.some(item => item.login === record.login && item.id !== record.id)) {
    throw new Error('Bu login band.');
  }
  const exists = records.some(item => item.id === record.id);
  const next = exists ? records.map(item => item.id === record.id ? record : item) : [...records, record];
  if (!writeStorage(accountKey, next)) throw new Error('Brauzerga saqlab bo‘lmadi.');
}

export function removeAccount(id) {
  const records = listAccounts();
  if (records.some(item => item.owner === id)) {
    throw new Error('Avval shu o‘qituvchiga biriktirilgan o‘quvchilarni boshqa o‘qituvchiga o‘tkazing yoki o‘chiring.');
  }
  if (!writeStorage(accountKey, records.filter(item => item.id !== id))) throw new Error('Akkauntni o‘chirib bo‘lmadi.');
}

function hex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

async function passwordHash(password, salt) {
  if (!globalThis.crypto?.subtle) throw new Error('Parol amallari uchun localhost yoki HTTPS orqali oching.');
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000 }, key, 256);
  return hex(new Uint8Array(bits));
}

export function temporaryPassword() {
  return 'Lf-' + hex(crypto.getRandomValues(new Uint8Array(12)));
}

export async function withPassword(account, password) {
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  return { ...account, salt, passwordHash: await passwordHash(password, salt), mustChangePassword: true };
}

export async function authenticate(login, password) {
  const account = listAccounts().find(item => item.login === login.trim().toLowerCase() && item.status === 'Faol');
  if (!account?.passwordHash || await passwordHash(password, account.salt) !== account.passwordHash) return null;
  return account;
}

export function teacherProfile(slug) {
  const teacher = listAccounts().find(item => item.id === slug && item.role === 'teacher');
  if (!teacher) return null;
  const historical = demoTeachers.find(item => item.slug === slug);
  const blank = {
    courses: 0, groups: 0, lessons: [], attended: 0, missed: 0, submitted: 0, pending: 0,
    progress: [], totalIncome: 0, monthlyIncome: 0, courseDebt: 0, subscriptionPaid: 0,
    subscriptionDebt: 0, transactions: [], activity: [],
  };
  const students = listAccounts().filter(item => item.owner === slug && item.role === 'student');
  const details = { ...blank, ...historical };
  const records = collection => listRecords(recordKey(collection, slug), null);
  const courses = records('courses');
  const groups = records('groups');
  const progress = records('progress');
  const attendance = records('attendance');
  const schedule = records('schedule');
  const finance = records('finance');
  const submissions = records('submissions');

  if (courses) details.courses = courses.length;
  if (groups) details.groups = groups.length;
  if (progress) details.progress = progress.map(item => [
    item.name, item.course || '—',
    item.total > 0 ? Math.min(100, Math.round(100 * item.completed / item.total)) : 0,
  ]);
  if (attendance) {
    details.attended = attendance.filter(item => ['Qatnashdi', 'Kechikdi'].includes(item.status)).length;
    details.missed = attendance.length - details.attended;
  }
  if (schedule) details.lessons = schedule.filter(item => item.date).map(item => ({
    date: item.date, title: item.name, group: item.group || '—', time: [item.start, item.end].filter(Boolean).join(' – '),
    day: new Date(item.date + 'T12:00:00').toLocaleDateString('uz-UZ', { weekday: 'long' }),
    format: item.url ? 'Onlayn' : 'Jadval', status: item.status, url: item.url, subject: item.subject,
  }));
  if (finance) {
    const paid = finance.filter(item => item.type !== 'Xarajat' && item.status === 'To‘langan');
    const sum = items => items.reduce((total, item) => total + (Number(item.amount) || 0), 0);
    const month = new Date().toISOString().slice(0, 7);
    details.totalIncome = sum(paid);
    details.monthlyIncome = sum(paid.filter(item => item.date?.startsWith(month)));
    details.courseDebt = sum(finance.filter(item => ['To‘lanmagan', 'Muddati o‘tgan'].includes(item.status)));
    details.transactions = finance.map(item => [item.date || '—', item.name, Number(item.amount) || 0, item.status]);
  }
  if (submissions) {
    details.submitted = new Set(submissions.map(item => item.id.split(':')[0])).size;
    details.pending = Math.max(0, students.length - details.submitted);
  }

  return {
    ...details, ...teacher, slug, students: students.length,
    initials: teacher.name.split(/\s+/).slice(0, 2).map(word => word[0]).join(''),
  };
}
