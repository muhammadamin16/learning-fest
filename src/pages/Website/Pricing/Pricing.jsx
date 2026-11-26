import './Pricing.css';
import { Check } from 'lucide-react';
import { plans } from '../../../data/demo';


export function Pricing({ jump }) {
  return <section id="plans" className="section container"><div className="section-intro"><h2>Tariflar</h2><p>Guruhingiz hajmiga mos tarifni tanlang. Narxlar demo uchun.</p></div><div className="pricing-grid">{plans.map(plan => <article className="card price" key={plan.name}><h3>{plan.name}</h3><strong>{plan.price}</strong><small>{plan.period}</small><ul>{plan.features.map(feature => <li key={feature}><Check size={16} />{feature}</li>)}</ul><button className="button secondary" onClick={() => jump('contact')}>So‘rov yuborish</button></article>)}</div></section>;
}
