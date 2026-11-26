import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gradeExam, questionChoices } from './learning.js';
import { paymentSummary, studentPayment } from './finance.js';

test('choice and boolean answers are scored while open responses await review', () => {
  const choice = { id: 'one', type: 'Variantli', choices: 'Yes\n No\nYes\n ', correct: 'Yes' };
  const boolean = { id: 'two', type: 'To‘g‘ri yoki noto‘g‘ri', correct: 'Noto‘g‘ri' };
  const open = { id: 'three', type: 'Amaliy' };
  assert.deepEqual(questionChoices(choice), ['Yes', 'No']);
  assert.deepEqual(gradeExam([choice, boolean, open], { one: ' yes ', three: 'Answer' }), {
    graded: 2, review: 1, correct: 1, score: 50,
  });
});

test('student payment balance uses discounts, partial payments and no expenses', () => {
  const account = { id: 'a', name: 'A', coursePrice: '1000', discount: '100' };
  const records = [
    { name: 'A', status: 'To‘langan', amount: '100' },
    { studentId: 'a', status: 'Qisman to‘langan', amount: '300', paidAmount: '200' },
    { name: 'A', type: 'Xarajat', status: 'To‘langan', amount: '100' },
    { name: 'A', studentId: 'b', status: 'To‘langan', amount: '500' },
  ];
  assert.deepEqual(paymentSummary(account, records.filter(item => studentPayment(item, account))), {
    price: 900, received: 300, remaining: 600,
  });
});
