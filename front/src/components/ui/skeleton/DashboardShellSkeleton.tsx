import type { ReactNode } from 'react';
import { DashboardPageBackground } from './backgrounds';
import { NavBarSkeleton } from './NavBarSkeleton';
import { Skeleton } from './Skeleton';

type DashboardShellSkeletonProps = {
  children: ReactNode;
  showBackToDashboard?: boolean;
  maxWidthClass?: string;
  contentClassName?: string;
  mainClassName?: string;
};

export function DashboardShellSkeleton({
  children,
  showBackToDashboard = false,
  maxWidthClass = 'max-w-6xl',
  contentClassName = 'space-y-8',
  mainClassName = 'pb-28',
}: DashboardShellSkeletonProps) {
  return (
    <div
      className={`relative min-h-dvh overflow-x-hidden bg-[#FAFAF9] pb-[env(safe-area-inset-bottom)] ${mainClassName}`}
      role="status"
      aria-busy="true"
      aria-label="Loading page"
    >
      <DashboardPageBackground />
      <div
        className={`relative z-10 mx-auto ${maxWidthClass} ${contentClassName} px-4 pt-3 sm:px-6`}
      >
        <NavBarSkeleton appearance="light" />
        {showBackToDashboard ? (
          <Skeleton className="mb-3 h-7 w-28 rounded-md" />
        ) : null}
        {children}
      </div>
    </div>
  );
}
