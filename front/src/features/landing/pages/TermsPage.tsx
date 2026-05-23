import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DashboardStylePageShell } from '../../../components/layout/DashboardStylePageShell';
import { APP_TITLE } from '../../../config/app';

export default function TermsPage() {
  return (
    <DashboardStylePageShell mainClassName="pb-14" contentClassName="space-y-8">
      <div className="mb-2">
        <Link
          to="/home"
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
          Back to home
        </Link>
      </div>

      <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-none md:p-8">
        <header className="border-b border-zinc-100 pb-6 dark:border-zinc-800">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Legal
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Last updated: May 13, 2026
          </p>
        </header>

        <div className="space-y-4 pt-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <p>
            These Terms of Service (&quot;Terms&quot;) govern your access to and use of
            {APP_TITLE} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) websites, applications, and related
            services (collectively, the &quot;Service&quot;). By creating an account or using
            the Service, you agree to these Terms.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            1. The Service
          </h2>
          <p>
            {APP_TITLE} provides tools to help you prepare outreach, analyze context
            about people and organizations you may contact, and draft or refine
            messages. Features may change over time. We do not guarantee any
            particular outcome (for example, replies, meetings, or investments).
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            2. Eligibility and accounts
          </h2>
          <p>
            You must be able to form a binding contract in your jurisdiction to use
            the Service. You are responsible for safeguarding your account
            credentials and for activity under your account. Notify us promptly if
            you suspect unauthorized access.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            3. Acceptable use
          </h2>
          <p>You agree not to:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Use the Service in violation of law, third-party rights, or platform
              policies (including anti-spam or messaging rules).
            </li>
            <li>
              Upload or process content you do not have rights to use, or that is
              unlawful, fraudulent, or harmful.
            </li>
            <li>
              Attempt to probe, scan, or test the vulnerability of our systems, or
              interfere with the Service or other users.
            </li>
          </ul>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            4. User content
          </h2>
          <p>
            You retain rights to content you submit. You grant us a limited license
            to host, process, and display that content solely to operate and improve
            the Service, as described in our{' '}
            <Link
              to="/privacy"
              className="font-medium text-violet-700 underline decoration-violet-200 underline-offset-2 hover:text-violet-900"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            5. Third-party services
          </h2>
          <p>
            The Service may integrate with third-party sign-in or APIs. Your use of
            those services may be subject to separate terms from those providers.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            6. Disclaimers
          </h2>
          <p>
            The Service is provided &quot;as is&quot; and &quot;as available.&quot; To the fullest extent
            permitted by law, we disclaim warranties of merchantability, fitness for
            a particular purpose, and non-infringement. Outputs may be inaccurate or
            incomplete; you are responsible for reviewing content before you rely on
            or send it.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            7. Limitation of liability
          </h2>
          <p>
            To the fullest extent permitted by law, we will not be liable for any
            indirect, incidental, special, consequential, or punitive damages, or any
            loss of profits, data, or goodwill, arising from your use of the Service.
            Our aggregate liability for claims arising out of the Service is limited
            to the greater of (a) the amount you paid us for the Service in the twelve
            months before the claim or (b) fifty U.S. dollars (USD $50), if you have
            not paid us.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            8. Termination
          </h2>
          <p>
            You may stop using the Service at any time. We may suspend or terminate
            access if you violate these Terms or if we need to protect the Service or
            other users.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            9. Changes
          </h2>
          <p>
            We may update these Terms from time to time. We will post the updated
            Terms with a new &quot;Last updated&quot; date. Continued use after changes become
            effective constitutes acceptance of the revised Terms.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            10. Contact
          </h2>
          <p>
            For questions about these Terms, contact us at the support channel
            provided in the product or on our website.
          </p>
        </div>
      </article>
    </DashboardStylePageShell>
  );
}
