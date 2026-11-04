import { HexMark } from '../../components/Logo';
import { useAuth } from '../auth/AuthContext';

const ROLE_LABEL = { supervisor: 'Supervisor', team_member: 'Team Member' } as const;

/** Placeholder landing page until the dashboards are designed. */
export function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-3 text-center text-brand-700">
      <HexMark className="w-18" />
      <h1 className="text-2xl font-semibold">Signed in</h1>
      <p>
        {user?.full_name} · {user ? ROLE_LABEL[user.role] : ''}
      </p>
      <button
        type="button"
        onClick={logout}
        className="mt-3 cursor-pointer rounded-lg border-2 border-brand-700 px-5.5 py-2.5 font-semibold text-brand-700 hover:bg-blush-100"
      >
        Sign out
      </button>
    </main>
  );
}