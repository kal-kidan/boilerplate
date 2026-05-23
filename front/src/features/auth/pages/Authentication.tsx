import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GoogleSignIn from '../components/GoogleSignIn';
import { useAuth } from '../../../hooks/useAuth';
import { AppLoader } from '../../../components/loaders/AppLoader';
import NavBar from '../../../components/NavBar';
import { MarketingSiteFooter } from '../../../components/layout/MarketingSiteFooter';
import { appPageShell } from '../../../components/layout/pageShell';
import { needsBillingPlanChoice } from '../utils/onboarding-status';

export function AuthenticationPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (isLoading || !isAuthenticated) return;
    if (needsBillingPlanChoice(user)) {
      navigate('/plan', { replace: true });
    } else {
      navigate('/settings/account', { replace: true });
    }
  }, [isAuthenticated, isLoading, user, navigate]);

  if (isLoading) {
    return <AppLoader headline="Checking your session…" />;
  }

  if (isAuthenticated) {
    return (
      <AppLoader
        headline={
          needsBillingPlanChoice(user)
            ? 'Almost there — choose a plan…'
            : 'Signed in — opening your account…'
        }
      />
    );
  }

  return (
    <div className={appPageShell}>
      <header className="relative z-10 mx-auto max-w-5xl px-6 pt-4 sm:pt-6">
        <NavBar />
      </header>

      <main className="relative z-10 mx-auto flex max-w-md flex-col items-center px-6 py-16 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Sign in
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          Continue with Google to access account settings and billing.
        </p>
        <div className="mt-8 w-full">
          <GoogleSignIn />
        </div>
      </main>

      <MarketingSiteFooter />
    </div>
  );
}
