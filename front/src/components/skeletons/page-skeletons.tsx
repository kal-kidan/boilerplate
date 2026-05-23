import { Skeleton } from '../ui/skeleton/Skeleton';
import { DashboardStylePageShell } from '../layout/DashboardStylePageShell';

function SettingsShellSkeleton({ label }: { label: string }) {
  return (
    <DashboardStylePageShell mainClassName="pb-20">
      <div
        className="mx-auto max-w-2xl space-y-6"
        role="status"
        aria-busy="true"
        aria-label={label}
      >
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </div>
    </DashboardStylePageShell>
  );
}

export function AccountSettingsPageSkeleton() {
  return <SettingsShellSkeleton label="Loading account settings" />;
}

export function PaymentSettingsPageSkeleton() {
  return <SettingsShellSkeleton label="Loading billing settings" />;
}

export function PlanPageSkeleton() {
  return <SettingsShellSkeleton label="Loading plans" />;
}

export function PlanSuccessPageSkeleton() {
  return <SettingsShellSkeleton label="Confirming payment" />;
}

export function AuthPageSkeleton() {
  return (
    <div
      className="flex min-h-dvh items-center justify-center bg-zinc-950 px-6"
      role="status"
      aria-busy="true"
      aria-label="Loading sign in"
    >
      <Skeleton className="h-64 w-full max-w-md rounded-2xl" />
    </div>
  );
}

export function HomePageSkeleton() {
  return (
    <div className="min-h-dvh bg-zinc-950 px-6 py-20" role="status" aria-busy="true">
      <Skeleton className="mx-auto h-12 w-48" />
      <Skeleton className="mx-auto mt-8 h-6 w-full max-w-lg" />
    </div>
  );
}

export function LegalPageSkeleton() {
  return <SettingsShellSkeleton label="Loading page" />;
}
