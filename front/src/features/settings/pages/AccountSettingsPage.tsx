import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { UserRound, Mail, CreditCard } from 'lucide-react';
import { InternationalPhoneInput } from '../../../components/forms/InternationalPhoneInput';
import { DashboardStylePageShell } from '../../../components/layout/DashboardStylePageShell';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../components/ui/toast/ToastProvider';
import { API } from '../../../lib/axios-client';
import type { User } from '../../auth/types/user';
import {
  settingsBtnGhost,
  settingsBtnPrimary,
  settingsCard,
  settingsEyebrow,
  settingsFieldLabel,
  settingsInput,
  settingsInputReadonly,
  settingsPageLead,
  settingsPageTitle,
  settingsSectionLead,
  settingsSectionTitle,
} from '../settingsUi';
import { AccountSettingsPageSkeleton } from '../../../components/skeletons';

function formatPlanLabel(plan?: User['billingPlan']): string {
  if (plan === 'premium') return 'Premium';
  if (plan === 'free') return 'Free';
  return 'Not selected';
}

function formatMemberSince(iso?: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function AccountSettingsPage() {
  const navigate = useNavigate();
  const { user, refreshUser, setUser } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const toast = useToast();

  const { data: profile, isPending } = useQuery({
    queryKey: ['users-me'],
    queryFn: async () => {
      const { data } = await API.get<User>('/users/me');
      return data;
    },
    enabled: !!user?._id,
  });

  const display = profile ?? user;

  useEffect(() => {
    if (!display) return;
    setName(display.name || '');
    setPhone(display.phone || '');
  }, [display?._id, display?.name, display?.phone]);

  const dirty = useMemo(() => {
    if (!display) return false;
    return (
      name.trim() !== (display.name || '').trim() ||
      phone.trim() !== (display.phone || '').trim()
    );
  }, [display, name, phone]);

  const phoneInvalid =
    phone.trim().length > 0 && !isValidPhoneNumber(phone.trim());

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!user?._id) throw new Error('Not signed in');
      const trimmedPhone = phone.trim();
      if (trimmedPhone && !isValidPhoneNumber(trimmedPhone)) {
        throw new Error('Please enter a valid international phone number.');
      }
      const payload: { name?: string; phone?: string } = {
        name: name.trim(),
      };
      if (trimmedPhone) payload.phone = trimmedPhone;
      const { data } = await API.patch<User>(`/users/${user._id}`, payload);
      return data;
    },
    onSuccess: async (updated) => {
      setUser(updated);
      await refreshUser();
      toast.success('Your account details were saved.');
    },
    onError: (e: unknown) => {
      if (e instanceof Error && e.message) {
        toast.error(e.message);
        return;
      }
      toast.error('Could not save your changes. Please try again.');
    },
  });

  const memberSince = formatMemberSince(display?.createdAt);

  if (isPending && !display) return <AccountSettingsPageSkeleton />;

  return (
    <DashboardStylePageShell mainClassName="pb-20">
      <div className="mx-auto max-w-2xl space-y-8">
        <header className="space-y-2">
          <div className="flex items-center gap-2 text-amber-500">
            <UserRound className="h-5 w-5" aria-hidden />
            <p className={settingsEyebrow}>Account</p>
          </div>
          <h1 className={settingsPageTitle}>Account settings</h1>
          <p className={settingsPageLead}>
            Update your profile. Email is managed by your sign-in provider.
          </p>
        </header>

        <div className={settingsCard}>
          <h2 className={settingsSectionTitle}>Your details</h2>
          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="account-email"
                className={`${settingsFieldLabel} flex items-center gap-2`}
              >
                <Mail className="h-4 w-4 text-zinc-500" aria-hidden />
                Email
              </label>
              <input
                id="account-email"
                type="email"
                readOnly
                value={display?.email || ''}
                className={settingsInputReadonly}
              />
            </div>
            <div>
              <label htmlFor="account-name" className={settingsFieldLabel}>
                Display name
              </label>
              <input
                id="account-name"
                type="text"
                maxLength={50}
                disabled={saveMutation.isPending}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={settingsInput}
              />
            </div>
            <div>
              <label htmlFor="account-phone" className={settingsFieldLabel}>
                Phone <span className="font-normal text-zinc-500">(optional)</span>
              </label>
              <InternationalPhoneInput
                id="account-phone"
                disabled={saveMutation.isPending}
                value={phone}
                onChange={setPhone}
                aria-invalid={phoneInvalid}
              />
              {phoneInvalid ? (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                  Enter a valid phone number for the selected country.
                </p>
              ) : null}
            </div>
            {memberSince ? (
              <p className="text-xs text-zinc-500">Member since {memberSince}</p>
            ) : null}
          </div>
          <div className="mt-6">
            <button
              type="button"
              disabled={!dirty || saveMutation.isPending || phoneInvalid}
              onClick={() => saveMutation.mutate()}
              className={settingsBtnPrimary}
            >
              {saveMutation.isPending ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </div>

        <div className={settingsCard}>
          <h2 className={settingsSectionTitle}>Plan</h2>
          <p className={settingsSectionLead}>
            Current plan:{' '}
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              {formatPlanLabel(display?.billingPlan)}
            </span>
          </p>
          <button
            type="button"
            onClick={() => navigate('/settings/payment')}
            className={`${settingsBtnGhost} mt-4 inline-flex items-center gap-2`}
          >
            <CreditCard className="h-4 w-4" aria-hidden />
            Plan & billing
          </button>
        </div>
      </div>
    </DashboardStylePageShell>
  );
}
