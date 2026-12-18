'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError('Invalid email or password.');
      return;
    }

    // Use window.location.href to force a full page load through the proxy middleware,
    // which will correctly route admins to /admin and students to /dashboard.
    window.location.href = '/dashboard';
  }

  return (
    <div className="card">
      <div className="mb-4">
        <Link href="/" className="text-xs text-muted hover:underline">
          ← Back to Home
        </Link>
      </div>
      <h1
        className="text-2xl font-bold mb-1"
        style={{ color: 'var(--text-primary)' }}
      >
        Welcome back
      </h1>
      <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
        Sign in to continue learning
      </p>

      {error && <div className="alert-error mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
            Email
          </label>
          <input
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs"
              style={{ color: 'var(--brand-400)' }}
            >
              Forgot password?
            </Link>
          </div>
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn-primary mt-2" type="submit" disabled={loading}>
          {loading ? <span className="spinner" /> : null}
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-5 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
        Don&apos;t have an account?{' '}
        <Link href="/register" style={{ color: 'var(--brand-400)' }} className="hover:underline font-medium">
          Register
        </Link>
      </p>

      <div
        className="mt-5 rounded-lg p-4 text-xs"
        style={{ background: 'var(--surface-2)', border: '1px solid var(--border, #e2e8f0)' }}
      >
        <p className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
          Demo credentials — click to fill
        </p>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => { setEmail('admin@gmail.com'); setPassword('Admin@1234'); setError(''); }}
            className="text-left px-3 py-2 rounded-md transition-colors hover:opacity-80"
            style={{ background: 'var(--surface-1, #fff)', border: '1px solid var(--border, #e2e8f0)', color: 'var(--text-secondary)' }}
          >
            <span className="font-medium" style={{ color: 'var(--brand-500, #f59e0b)' }}>Admin</span>
            {' '}admin@gmail.com / Admin@1234
          </button>
          <button
            type="button"
            onClick={() => { setEmail('ahmed@example.com'); setPassword('Student@123'); setError(''); }}
            className="text-left px-3 py-2 rounded-md transition-colors hover:opacity-80"
            style={{ background: 'var(--surface-1, #fff)', border: '1px solid var(--border, #e2e8f0)', color: 'var(--text-secondary)' }}
          >
            <span className="font-medium" style={{ color: 'var(--brand-500, #f59e0b)' }}>Student</span>
            {' '}ahmed@example.com / Student@123
          </button>
        </div>
        <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
          More students: fatima@, bilal@, usman@example.com — password Student@123
        </p>
      </div>
    </div>
  );
}
