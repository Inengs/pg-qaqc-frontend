import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  IdCardIcon,
  LockIcon,
  MailIcon,
  ShieldCheckIcon,
} from '../../components/icons';
import { ApiError } from '../../lib/api';
import { cn } from '../../lib/cn';
import { useAuth } from './AuthContext';
import { validateEmail, validatePassword } from './validators';

function messageFor(err: unknown): string {
  if (err instanceof ApiError) {
    // Deliberately vague for 400/401/403 so we never reveal whether an account exists.
    if (err.status === 400 || err.status === 401 || err.status === 403) {
      return 'Incorrect email or password.';
    }
    if (err.status === 422) return 'Please check your details and try again.';
    if (err.status === 429) return 'Too many attempts. Please wait a moment and try again.';
    return 'Something went wrong on our side. Please try again.';
  }
  // fetch() rejects with a TypeError on network failure.
  return 'Unable to reach the server. Check your connection and try again.';
}

const fieldClass =
  'flex min-h-[66px] items-center gap-4.5 rounded-[10px] border-2 bg-white px-5 py-2.5 transition focus-within:ring-4 focus-within:ring-brand-700/12';
const fieldState = (hasError: boolean) =>
  hasError
    ? 'border-danger focus-within:border-danger'
    : 'border-blush-300 focus-within:border-brand-700';
const inputClass =
  'w-full min-w-0 bg-transparent p-0 text-ink outline-none disabled:opacity-70';
const errorClass = 'mt-1.5 pl-1 text-[0.8rem] text-danger';

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth();
  const ids = { email: useId(), password: useId(), emailErr: useId(), passErr: useId() };

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const emailError = touched.email ? validateEmail(email) : null;
  const passwordError = touched.password ? validatePassword(password) : null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (loading) return;

    setTouched({ email: true, password: true });
    if (validateEmail(email) || validatePassword(password)) return;

    setSubmitError(null);
    setLoading(true);
    try {
      await login(email.trim().toLowerCase(), password);
      onSuccess();
    } catch (err) {
      setSubmitError(messageFor(err));
      setLoading(false);
    }
  }

  return (
    <form className="grid gap-4.5 text-left" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div
          role="alert"
          className="rounded-[10px] border border-[#e6a19c] bg-[#fdecea] px-4 py-3 text-[0.9rem] text-danger"
        >
          {submitError}
        </div>
      )}

      <div>
        <div className={cn(fieldClass, fieldState(!!emailError))}>
          <MailIcon className="size-6.5 flex-none" />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <label className="text-base leading-tight" htmlFor={ids.email}>
              Work email address
            </label>
            <input
              id={ids.email}
              className={cn(inputClass, 'text-[0.8rem] placeholder:text-muted')}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="e.g. name@pivotgis.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              aria-invalid={emailError ? true : undefined}
              aria-describedby={emailError ? ids.emailErr : undefined}
              disabled={loading}
            />
          </div>
        </div>
        {emailError && (
          <p id={ids.emailErr} className={errorClass}>
            {emailError}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4.5 rounded-[10px] border border-blush-200 bg-blush-100 px-5 py-3.5 text-[0.9rem] leading-[1.4]">
        <IdCardIcon className="size-7.5 flex-none" />
        <p>
          We’ll automatically identify <strong>your role</strong>
          <br />
          (Supervisor or Team Member) based on your account.
        </p>
      </div>

      <div>
        <div className={cn(fieldClass, fieldState(!!passwordError))}>
          <LockIcon className="size-6.5 flex-none" />
          <label className="sr-only" htmlFor={ids.password}>
            Password
          </label>
          <input
            id={ids.password}
            className={cn(inputClass, 'flex-1 text-base placeholder:text-brand-700')}
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            aria-invalid={passwordError ? true : undefined}
            aria-describedby={passwordError ? ids.passErr : undefined}
            disabled={loading}
          />
          <button
            type="button"
            className="grid size-9 flex-none cursor-pointer place-items-center rounded-lg text-brand-700 hover:bg-blush-100"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeIcon className="size-6" /> : <EyeOffIcon className="size-6" />}
          </button>
        </div>
        {passwordError && (
          <p id={ids.passErr} className={errorClass}>
            {passwordError}
          </p>
        )}
        <div className="mt-1.5 text-right text-[0.82rem] font-semibold text-ink">
          <Link to="/forgot-password" className="hover:underline">Forgot Password?</Link>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="relative mt-2 flex h-14 w-full cursor-pointer items-center justify-center rounded-lg bg-brand-600 text-[1.05rem] font-semibold text-white transition enabled:hover:bg-brand-500 enabled:active:translate-y-px disabled:cursor-progress disabled:opacity-85"
      >
        <span>{loading ? 'Signing in…' : 'Sign in'}</span>
        {loading ? (
          <span
            aria-hidden="true"
            className="absolute right-6 size-5.5 animate-spin rounded-full border-[2.5px] border-white/35 border-t-white motion-reduce:animate-none"
          />
        ) : (
          <ArrowRightIcon className="absolute right-6 size-5.5" />
        )}
      </button>

      <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[0.68rem]">
        <ShieldCheckIcon className="size-3.25" />
        Your access is secured with enterprise-grade encryption.
      </p>
    </form>
  );
}