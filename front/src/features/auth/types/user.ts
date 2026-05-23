export interface User {
  _id: string;
  name: string;
  email: string;
  role?: string;
  image?: string;
  phone?: string;
  isDeleted?: boolean;
  onboarded?: boolean;
  /** From `/users/me` — `free`, `premium`, or unset until the user picks a plan */
  billingPlan?: 'free' | 'premium';
  createdAt?: string;
  updatedAt?: string;
}
