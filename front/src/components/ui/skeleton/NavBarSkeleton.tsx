import { Skeleton } from './Skeleton';

export function NavBarSkeleton({ appearance = 'light' }: { appearance?: 'light' | 'dark' }) {
  const light = appearance === 'light';
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <Skeleton className={`h-8 w-28 rounded-lg ${light ? '' : 'bg-white/20'}`} />
      <Skeleton className={`h-9 w-9 rounded-full ${light ? '' : 'bg-white/20'}`} />
    </div>
  );
}
