import { useEffect, useState } from 'react';

type AppLoaderProps = {
  headline?: string;
  subline?: string;
};

export function AppLoader({
  headline = 'Loading…',
  subline,
}: AppLoaderProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-6 text-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-amber-500/25 border-t-amber-500 dark:border-amber-400/30 dark:border-t-amber-400"
        aria-hidden
      />
      <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">{headline}</p>
      {subline ? (
        <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">{subline}</p>
      ) : null}
    </div>
  );
}

/** Avoid flash of loader shorter than ~300ms */
export function useMinBootDisplay(active: boolean, minMs = 320): boolean {
  const [show, setShow] = useState(active);

  useEffect(() => {
    if (active) {
      setShow(true);
      return;
    }
    const t = window.setTimeout(() => setShow(false), minMs);
    return () => window.clearTimeout(t);
  }, [active, minMs]);

  return show;
}
