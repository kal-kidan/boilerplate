import type { User } from '../types/user';

/** User must pick Free or Premium before using protected app areas. */
export function needsBillingPlanChoice(
  user: User | null | undefined,
): boolean {
  const p = user?.billingPlan;
  return p !== 'free' && p !== 'premium';
}
