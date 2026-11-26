import { readStorage, writeStorage } from '../lib/storage';

const studentKey = 'learning-fest.demo-students';

export function readDemoStudents() {
  const students = readStorage(studentKey, []);
  if (!Array.isArray(students)) return [];
  return students.filter(student => student && typeof student.name === 'string' && typeof student.group === 'string');
}

export function addDemoStudent(student) {
  return writeStorage(studentKey, [...readDemoStudents(), student]);
}
