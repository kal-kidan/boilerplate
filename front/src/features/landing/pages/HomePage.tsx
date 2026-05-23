import { Link } from 'react-router-dom';
import NavBar from '../../../components/NavBar';
import { MarketingSiteFooter } from '../../../components/layout/MarketingSiteFooter';
import { appPageShell } from '../../../components/layout/pageShell';
import { APP_TAGLINE, APP_TITLE } from '../../../config/app';
import { useAuth } from '../../../hooks/useAuth';

export function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className={appPageShell}>
      <header className="mx-auto max-w-5xl px-6 pt-4 sm:pt-6">
        <NavBar />
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          {APP_TITLE}
        </h1>
        <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">
          {APP_TAGLINE}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to={isAuthenticated ? '/settings/account' : '/auth'}
            className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-zinc-950 hover:bg-amber-400"
          >
            {isAuthenticated ? 'Open settings' : 'Get started'}
          </Link>
          <Link
            to="/terms"
            className="rounded-xl border border-zinc-300 px-6 py-3 text-zinc-700 hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/50"
          >
            Terms
          </Link>
        </div>

        <ul className="mt-16 grid gap-4 text-left text-sm text-zinc-600 dark:text-zinc-400 sm:grid-cols-3">
          <li className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-none">
            Google OAuth + JWT cookies
          </li>
          <li className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-none">
            Polar billing (free / premium)
          </li>
          <li className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:shadow-none">
            Account & payment settings
          </li>
        </ul>
      </main>

      <MarketingSiteFooter />
    </div>
  );
}
