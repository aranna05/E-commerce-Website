import { useState } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import PropTypes from 'prop-types';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export default function LoginForm({ onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="max-w-md mx-auto p-8 rounded-3xl bg-[var(--bg-surface-1)] border border-[var(--border)] shadow-[var(--shadow-lg)] space-y-6">
      <div className="text-center space-y-2">
        <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Welcome Back</h2>
        <p className="text-sm text-[var(--text-secondary)]">Sign in to track orders and manage your account</p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-[var(--error-soft)] border border-[var(--error)]/30 text-xs text-[var(--error)] font-medium">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Email Address</label>
          <div className="relative">
            <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Password</label>
          <div className="relative">
            <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
        </div>

        <Button type="submit" loading={isLoading} variant="primary" size="lg" className="w-full gap-2">
          <LogIn size={18} /> Sign In
        </Button>
      </form>

      <p className="text-center text-xs text-[var(--text-muted)]">
        Don't have an account?{' '}
        <button onClick={onSwitchToSignup} className="text-[var(--brand)] font-bold hover:underline">
          Create one
        </button>
      </p>
    </div>
  );
}

LoginForm.propTypes = {
  onSwitchToSignup: PropTypes.func.isRequired,
};
