import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={[
        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition',
        'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100',
        'dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden strokeWidth={2} />
      ) : (
        <Moon className="h-4 w-4" aria-hidden strokeWidth={2} />
      )}
    </button>
  );
}
