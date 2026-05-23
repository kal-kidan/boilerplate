import type { ReactElement } from 'react';
import { Skeleton } from '../ui/skeleton/Skeleton';
import {
  AccountSettingsPageSkeleton,
  AuthPageSkeleton,
  HomePageSkeleton,
  LegalPageSkeleton,
  PaymentSettingsPageSkeleton,
  PlanPageSkeleton,
  PlanSuccessPageSkeleton,
} from './page-skeletons';

export {
  AccountSettingsPageSkeleton,
  AuthPageSkeleton,
  HomePageSkeleton,
  LegalPageSkeleton,
  PaymentSettingsPageSkeleton,
  PlanPageSkeleton,
  PlanSuccessPageSkeleton,
};

function GenericSettingsSkeleton() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-32 w-full rounded-2xl" />
    </div>
  );
}

export function getProtectedRouteSkeleton(pathname: string): ReactElement {
  if (pathname.startsWith('/plan/success')) return <PlanSuccessPageSkeleton />;
  if (pathname.startsWith('/plan')) return <PlanPageSkeleton />;
  if (pathname.startsWith('/settings/payment')) {
    return <PaymentSettingsPageSkeleton />;
  }
  if (pathname.startsWith('/settings/account')) {
    return <AccountSettingsPageSkeleton />;
  }
  if (pathname.startsWith('/settings/gemini')) {
    return <GenericSettingsSkeleton />;
  }
  return <GenericSettingsSkeleton />;
}
