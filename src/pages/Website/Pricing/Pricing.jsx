import { useLocale } from '../../../features/locale/Locale';
import './Pricing.css';
import { Check } from 'lucide-react';
import { availablePlans } from '../../../data/localPlans';

export function Pricing({ jump }) {
  const { t } = useLocale();
  const plans = availablePlans();
  return <section id="plans" className="section container">
    <div className="section-intro"><h2>{t('Tariflar')}</h2><p>{t('Guruhingiz hajmiga mos tarifni tanlang.')}</p></div>
    <div className="pricing-grid">{plans.map(plan => <article className="card price" key={plan.id}>
      <h3>{plan.name}</h3>
      <strong>{plan.price ? Number(plan.price).toLocaleString('uz-UZ') + ' so‘m' : t('Kelishuv asosida')}</strong>
      {plan.duration && <small>{plan.duration} {t('kun')}</small>}
      <ul>{(plan.features ?? '').split('\n').filter(Boolean).map((feature, index) => <li key={index}><Check size={16} />{feature}</li>)}</ul>
      <button className="button secondary" onClick={() => jump('contact')}>{t('So‘rov yuborish')}</button>
    </article>)}</div>
  </section>;
}
