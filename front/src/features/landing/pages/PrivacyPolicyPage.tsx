import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DashboardStylePageShell } from '../../../components/layout/DashboardStylePageShell';
import { APP_TITLE } from '../../../config/app';

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Last updated: May 13, 2026
          </p>
        </header>

        <div className="space-y-4 pt-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <p>
            This Privacy Policy describes how {APP_TITLE} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
            collects, uses, and shares information when you use our websites,
            applications, and related services (collectively, the &quot;Service&quot;). It also
            explains your choices and rights. Our{' '}
            <Link
              to="/terms"
              className="font-medium text-violet-700 underline decoration-violet-200 underline-offset-2 hover:text-violet-900"
            >
              Terms of Service
            </Link>{' '}
            govern use of the Service.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            1. Information we collect
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong className="text-zinc-900 dark:text-zinc-100">Account information:</strong> when
              you sign in (for example, with Google), we may receive identifiers,
              name, email address, and profile image from your identity provider as
              permitted by that sign-in flow.
            </li>
            <li>
              <strong className="text-zinc-900 dark:text-zinc-100">Content you provide:</strong> text,
              files, screenshots, or other materials you upload or generate while using
              the Service, including prompts and outputs.
            </li>
            <li>
              <strong className="text-zinc-900 dark:text-zinc-100">Technical data:</strong> device type,
              browser, approximate location derived from IP, log data, and cookies or
              similar technologies used to operate and secure the Service.
            </li>
          </ul>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            2. How we use information
          </h2>
          <p>We use information to:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Provide, maintain, and improve the Service and its features.</li>
            <li>Authenticate you, prevent fraud, and protect security.</li>
            <li>
              Process content you submit to generate suggestions, summaries, or
              drafts as part of the product experience.
            </li>
            <li>Comply with law and enforce our terms and policies.</li>
          </ul>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            3. AI and automated processing
          </h2>
          <p>
            Parts of the Service use machine learning or third-party model providers
            to process your inputs and produce outputs. Providers may process data
            according to their documentation and our agreements with them. We do not
            sell your personal information as traditionally defined in privacy laws.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            4. Sharing
          </h2>
          <p>We may share information:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              With service providers who assist us (for example, hosting, analytics,
              or AI inference), subject to confidentiality and use limitations.
            </li>
            <li>
              If required by law, legal process, or to protect rights, safety, and
              security.
            </li>
            <li>
              In connection with a merger, acquisition, or sale of assets, with notice
              as required by law.
            </li>
          </ul>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            5. Retention
          </h2>
          <p>
            We retain information for as long as needed to provide the Service and for
            legitimate business purposes such as security, backups, and legal
            compliance. Retention periods may vary by data type.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            6. Your choices and rights
          </h2>
          <p>
            Depending on where you live, you may have rights to access, correct,
            delete, or export certain personal data, or to object to or restrict certain
            processing. You can contact us to exercise these rights where applicable.
            You may also control cookies through your browser settings where
            technically feasible.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            7. Children
          </h2>
          <p>
            The Service is not directed to children under 16 (or the age required in
            your jurisdiction). We do not knowingly collect personal information from
            children.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            8. International transfers
          </h2>
          <p>
            We may process information in countries other than where you live. Where
            required, we use appropriate safeguards for cross-border transfers.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            9. Changes to this policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will post the
            updated policy with a new &quot;Last updated&quot; date. Material changes may be
            communicated through the Service or by email where appropriate.
          </p>

          <h2 className="mt-8 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            10. Contact
          </h2>
          <p>
            For privacy-related questions or requests, contact us at the support
            channel provided in the product or on our website.
          </p>
        </div>
      </article>
    </DashboardStylePageShell>
  );
}
