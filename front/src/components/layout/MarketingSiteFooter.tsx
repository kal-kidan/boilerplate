import { APP_TITLE } from '../../config/app';
import {
  PRIVACY_POLICY_URL,
  TERMS_OF_SERVICE_URL,
} from '../branding/site-urls';

const legalLinkClass =
  'font-medium text-violet-700 underline decoration-violet-300/80 underline-offset-2 transition hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-100';

export function MarketingSiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="relative z-20 mt-4 border-t border-zinc-200 px-4 py-9 text-center dark:border-zinc-800 md:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
        <nav
          aria-label="Legal and policies"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400"
        >
          <a href={PRIVACY_POLICY_URL} className={legalLinkClass}>
            Privacy Policy
          </a>
          <span className="text-zinc-300 dark:text-zinc-600" aria-hidden>
            |
          </span>
          <a href={TERMS_OF_SERVICE_URL} className={legalLinkClass}>
            Terms of Service
          </a>
        </nav>
        <p className="text-sm font-normal leading-relaxed text-zinc-500 dark:text-zinc-500">
          Copyright © {year} {APP_TITLE}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
