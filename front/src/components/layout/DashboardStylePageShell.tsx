import React from 'react';
import NavBar from '../NavBar';
import { appPageShell } from './pageShell';

type DashboardStylePageShellProps = {
  children: React.ReactNode;
  maxWidthClass?: string;
  contentClassName?: string;
  mainClassName?: string;
};

export function DashboardStylePageShell({
  children,
  maxWidthClass = 'max-w-6xl',
  contentClassName = 'space-y-8',
  mainClassName = 'pb-20',
}: DashboardStylePageShellProps) {
  return (
    <div
      className={`${appPageShell} pb-[env(safe-area-inset-bottom)] ${mainClassName}`}
    >
      <div
        className={`mx-auto ${maxWidthClass} ${contentClassName} px-4 pt-4 sm:px-6 sm:pt-6`}
      >
        <NavBar />
        {children}
      </div>
    </div>
  );
}
