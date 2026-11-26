import { plans } from './demo.js';
import { listRecords, recordKey } from './localRecords.js';

export const planKey = recordKey('plans', 'admin');
export const initialPlans = plans.map((plan, index) => ({
  id: ['trial', 'basic', 'pro', 'business'][index],
  name: plan.name,
  price: ['0', '99000', '199000', ''][index],
  duration: ['14', '30', '30', ''][index],
  students: ['5', '30', '100', ''][index],
  features: plan.features.join('\n'),
}));

export function availablePlans() {
  return listRecords(planKey, initialPlans);
}
