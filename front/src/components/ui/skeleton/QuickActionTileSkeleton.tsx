import { Skeleton } from './Skeleton';

const tileSurface =
  'rounded-2xl border border-gray-200/75 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ring-1 ring-gray-950/[0.03]';

export function QuickActionTileSkeleton() {
  return (
    <div className={`${tileSurface} flex w-full items-start gap-3`}>
      <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="mt-1 h-5 w-24 rounded-md" />
      </div>
    </div>
  );
}
