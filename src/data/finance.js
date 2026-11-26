export function paymentReceived(record) {
  if (record.type === 'Xarajat' || record.type === 'Qaytarim') return 0;
  if (record.status === 'To‘langan') return Number(record.amount) || 0;
  if (record.status === 'Qisman to‘langan') return Number(record.paidAmount) || 0;
  return 0;
}

export function paymentSummary(account, records) {
  const price = account?.coursePrice ? Math.max(0, Number(account.coursePrice) - (Number(account.discount) || 0)) : null;
  const received = records.reduce((sum, record) => sum + paymentReceived(record), 0);
  return { price, received, remaining: price === null ? null : Math.max(0, price - received) };
}

export function studentPayment(record, student) {
  if (record.type === 'Xarajat' || record.type === 'Qaytarim') return false;
  return record.studentId ? record.studentId === student.id : record.name === student.name;
}
