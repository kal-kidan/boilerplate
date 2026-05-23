import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Check } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { DashboardStylePageShell } from '../../../components/layout/DashboardStylePageShell';
import { API } from '../../../lib/axios-client';
import { needsBillingPlanChoice } from '../../auth/utils/onboarding-status';
import {
  settingsBtnGhost,
  settingsBtnPrimary,
  settingsPageLead,
  settingsPageTitle,
  settingsPlanCardHighlight,
  settingsPlanCard,
  settingsErrorBox,
} from '../../settings/settingsUi';

export default function PlanPage() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [busy, setBusy] = useState<'free' | 'premium' | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (user?.billingPlan === 'premium') {
    navigate('/settings/account', { replace: true });
    return null;
  }

  const choosingRequired = needsBillingPlanChoice(user);

  const onFree = async () => {
    setError(null);
    setBusy('free');
    try {
      await API.post('/billing/choose-free');
      await refreshUser();
      navigate('/settings/account', { replace: true });
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(
        err?.response?.data?.message ||
          'Could not activate the free plan. Try again.',
      );
    } finally {
      setBusy(null);
    }
  };

  const onPremium = async () => {
    setError(null);
    setBusy('premium');
    try {
      const { data } = await API.post<{
        alreadyPremium?: boolean;
        url?: string;
      }>('/billing/checkout');
      if (data?.alreadyPremium) {
        await refreshUser();
        navigate('/settings/account', { replace: true });
        return;
      }
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      setError('Checkout could not be started. Please try again.');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(
        err?.response?.data?.message ||
          'Could not start checkout. Try again or contact support.',
      );
    } finally {
      setBusy(null);
    }
  };

  return (
    <DashboardStylePageShell mainClassName="pb-20">
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            {choosingRequired ? 'Choose your plan' : 'Upgrade'}
          </p>
          <h1 className={settingsPageTitle}>
            {choosingRequired ? 'How do you want to use this app?' : 'Free plan'}
          </h1>
          <p className={`mx-auto max-w-lg ${settingsPageLead}`}>
            {choosingRequired
              ? 'Start free or subscribe to Premium for full access.'
              : 'Upgrade to Premium for unlimited usage.'}
          </p>
        </header>

        {error ? <div className={settingsErrorBox}>{error}</div> : null}

        <div className="grid gap-6 md:grid-cols-2">
          <div className={`${settingsPlanCard} flex flex-col`}>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Free</h2>
            <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">$0</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Core app access
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                Limited usage (configure in your product)
              </li>
            </ul>
            {choosingRequired ? (
              <button
                type="button"
                disabled={busy !== null}
                onClick={onFree}
                className={`${settingsBtnGhost} mt-6 w-full disabled:opacity-60`}
              >
                {busy === 'free' ? 'Saving…' : 'Continue with Free'}
              </button>
            ) : (
              <p className="mt-6 text-sm text-zinc-500">You are on the Free plan.</p>
            )}
          </div>

          <div className={settingsPlanCardHighlight}>
            <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-semibold uppercase text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              <Sparkles className="h-3 w-3" />
              Premium
            </div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Premium</h2>
            <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">Paid</p>
            <p className="text-xs text-zinc-500">
              Secure checkout via Polar. Manage billing from account settings.
            </p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                Unlimited usage (configure in your product)
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                Priority features
              </li>
            </ul>
            <button
              type="button"
              disabled={busy !== null}
              onClick={onPremium}
              className={`${settingsBtnPrimary} mt-6 w-full disabled:opacity-60`}
            >
              {busy === 'premium' ? 'Redirecting…' : 'Subscribe to Premium'}
            </button>
          </div>
        </div>

        {!choosingRequired ? (
          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate('/settings/account')}
              className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
            >
              Back to account
            </button>
          </div>
        ) : null}
      </div>
    </DashboardStylePageShell>
  );
}
