import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyAuth } from '../../auth/utils/auth-client';
import { useAuth } from '../../../hooks/useAuth';
import { DashboardStylePageShell } from '../../../components/layout/DashboardStylePageShell';

export default function PlanSuccessPage() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [status, setStatus] = useState<'polling' | 'done' | 'timeout'>('polling');
  const attempts = useRef(0);

  useEffect(() => {
    const id = window.setInterval(async () => {
      attempts.current += 1;
      try {
        const u = await verifyAuth();
        if (u?.billingPlan === 'premium') {
          setUser(u);
          setStatus('done');
          window.clearInterval(id);
          navigate('/settings/account', { replace: true });
          return;
        }
      } catch {
        /* ignore */
      }
      if (attempts.current >= 45) {
        setStatus('timeout');
        window.clearInterval(id);
      }
    }, 1500);
    return () => window.clearInterval(id);
  }, [navigate, setUser]);

  return (
    <DashboardStylePageShell mainClassName="pb-20">
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Confirming payment</h1>
        {status === 'polling' ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Hang tight while we activate Premium on your account…
          </p>
        ) : null}
        {status === 'timeout' ? (
          <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
            <p>
              We could not confirm Premium yet. If you completed payment, wait a
              moment and try again.
            </p>
            <button
              type="button"
              onClick={() => navigate('/plan', { replace: true })}
              className="font-semibold text-amber-700 hover:underline"
            >
              Return to plan page
            </button>
          </div>
        ) : null}
      </div>
    </DashboardStylePageShell>
  );
}
