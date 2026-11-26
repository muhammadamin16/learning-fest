import './Subscription.css';
import { useState } from 'react';
import { useSession } from '../../../features/auth/Session';
import { listAccounts } from '../../../data/localAccounts';
import { availablePlans } from '../../../data/localPlans';
import { listRecords, recordKey, updateRecords } from '../../../data/localRecords';

export function Subscription() {
  const { session } = useSession();
  const account = listAccounts().find(item => item.id === session.userId);
  const plans = availablePlans();
  const [status, setStatus] = useState('');

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const plan = plans.find(item => item.id === data.get('plan'));
    if (!plan) return setStatus('Tarifni tanlang.');
    const key = recordKey('subscription-requests', 'admin');
    try {
      updateRecords(key, [...listRecords(key), {
        id: crypto.randomUUID(), name: session.name, teacher: session.userId, plan: plan.name,
        action: data.get('action'), date: new Date().toISOString().slice(0, 10), status: 'Yangi',
      }]);
      setStatus('So‘rov shu brauzerdagi Super Admin bo‘limiga yuborildi.');
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error.message);
    }
  }

  return <section className="teacher-subscription">
    <div className="card account-editor"><h2>Joriy obuna</h2><p>Tarif: {account?.plan || 'Belgilanmagan'}</p><p>Amal qilish muddati: {account?.subscriptionEnd || 'Belgilanmagan'}</p></div>
    <form className="card account-editor" onSubmit={submit}>
      <h2>Obuna bo‘yicha so‘rov</h2>
      <div className="account-fields">
        <label>Tarif<select name="plan" required><option value="">Tanlang</option>{plans.map(plan => <option key={plan.id} value={plan.id}>{plan.name}</option>)}</select></label>
        <label>Amal<select name="action"><option>Tarifni almashtirish</option><option>Obunani uzaytirish</option></select></label>
      </div>
      <button className="button primary">So‘rov yuborish</button>
      {status && <p role="status">{status}</p>}
    </form>
  </section>;
}
