import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CreditCard, ExternalLink, Sparkles } from 'lucide-react';
import { DashboardStylePageShell } from '../../../components/layout/DashboardStylePageShell';
import { useAuth } from '../../../hooks/useAuth';
import { API } from '../../../lib/axios-client';
import {
  settingsBtnGhost,
  settingsBtnPrimary,
  settingsCard,
  settingsEyebrow,
  settingsErrorBox,
  settingsLinkBack,
  settingsPageTitle,
} from '../../settings/settingsUi';
import { PaymentSettingsPageSkeleton } from '../../../components/skeletons';

type BillingSummary = {
  billingPlan: 'free' | 'premium' | null;
  planLabel: 'not_selected' | 'free' | 'premium';
  polarConfigured: boolean;
  canOpenCustomerPortal: boolean;
};

export default function PaymentSettingsPage() {
  const { user, refreshUser } = useAuth();
  const [portalBusy, setPortalBusy] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data: summary, refetch, isPending } = useQuery({
    queryKey: ['billing-summary'],
    queryFn: async () => {
      const { data } = await API.get<BillingSummary>('/billing/summary');
      return data;
    },
  });

  useEffect(() => {
    void refreshUser();
    void refetch();
  }, []);

  if (isPending && !summary) return <PaymentSettingsPageSkeleton />;

  const planLabelText =
    summary?.planLabel === 'premium'
      ? 'Premium'
      : summary?.planLabel === 'free'
        ? 'Free'
        : 'Not selected';

  const openCustomerPortal = async () => {
    setError(null);
    setPortalBusy(true);
    try {
      const { data } = await API.post<{ url: string }>('/billing/customer-portal');
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      setError('Billing portal could not be opened.');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(err?.response?.data?.message || 'Could not open billing portal.');
    } finally {
      setPortalBusy(false);
    }
  };

  const startCheckout = async () => {
    setError(null);
    setCheckoutBusy(true);
    try {
      const { data } = await API.post<{ alreadyPremium?: boolean; url?: string }>(
        '/billing/checkout',
      );
      if (data?.alreadyPremium) {
        await refreshUser();
        await refetch();
        return;
      }
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      setError('Checkout could not be started.');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(err?.response?.data?.message || 'Could not start checkout.');
    } finally {
      setCheckoutBusy(false);
    }
  };

  return (
    <DashboardStylePageShell mainClassName="pb-20">
      <div className="mx-auto max-w-2xl space-y-8">
        <Link to="/settings/account" className={settingsLinkBack}>
          ← Account settings
        </Link>

        <header className="space-y-2">
          <div className="flex items-center gap-2 text-amber-500">
            <CreditCard className="h-5 w-5" aria-hidden />
            <p className={settingsEyebrow}>Billing</p>
          </div>
          <h1 className={settingsPageTitle}>Plan & billing</h1>
        </header>

        {error ? <div className={settingsErrorBox}>{error}</div> : null}

        <div className={settingsCard}>
          <p className="text-sm text-zinc-500">Current plan</p>
          <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">{planLabelText}</p>
          <p className="mt-2 text-sm text-zinc-500">
            Signed in as {user?.email}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {summary?.canOpenCustomerPortal ? (
              <button
                type="button"
                className={`${settingsBtnGhost} inline-flex items-center gap-2`}
                disabled={portalBusy}
                onClick={openCustomerPortal}
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                {portalBusy ? 'Opening…' : 'Manage subscription'}
              </button>
            ) : null}
            {summary?.billingPlan !== 'premium' ? (
              <button
                type="button"
                className={`${settingsBtnPrimary} inline-flex items-center gap-2`}
                disabled={checkoutBusy || !summary?.polarConfigured}
                onClick={startCheckout}
              >
                <Sparkles className="h-4 w-4" aria-hidden />
                {checkoutBusy ? 'Redirecting…' : 'Upgrade to Premium'}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </DashboardStylePageShell>
  );
}
