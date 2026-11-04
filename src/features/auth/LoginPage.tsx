import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { HexMark } from '../../components/Logo';
import { useAuth } from './AuthContext';
import { HeroPanel } from './HeroPanel';
import { LoginForm } from './LoginForm';

export function LoginPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  if (isAuthenticated) return <Navigate to={from} replace />;

  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,59fr)_minmax(0,41fr)] max-[900px]:grid-cols-1">
      <HeroPanel />

      <main className="flex min-h-dvh flex-col bg-surface px-[clamp(20px,4vw,56px)] py-[clamp(24px,4vh,40px)] text-brand-700">
        <p className="self-end text-[0.7rem] tracking-[0.2em]">
          PIVOT GIS <span aria-hidden="true">|</span> QA/QC PORTAL
        </p>

        <div className="m-auto w-full max-w-130 py-6 text-center">
          <HexMark className="mx-auto mb-6 w-19" />
          <h2 className="text-[clamp(1.9rem,2.4vw,2.3rem)] font-bold tracking-[-0.01em]">Welcome Back</h2>
          <p className="mt-4.5 mb-9 text-base">Sign in to access your QA/QC portal</p>
          <LoginForm onSuccess={() => navigate(from, { replace: true })} />
        </div>

        <p className="self-center text-[0.7rem] tracking-[0.16em]">
          <strong>PIVOT GIS</strong> <span aria-hidden="true">|</span> QA/QC PORTAL
        </p>
      </main>
    </div>
  );
}