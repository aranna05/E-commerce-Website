import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { LockKeyhole, ShieldAlert } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import CrmPage from './CrmPage';

export default function AdminPage() {
  const { user, isAuthenticated, login, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  if (isAuthenticated && user?.role === 'admin') return <CrmPage />;
  if (isAuthenticated) return <main className="container pt-32 min-h-screen max-w-lg text-center space-y-4"><ShieldAlert size={42} className="mx-auto text-[var(--error)]"/><h1 className="font-display font-bold text-2xl">Administrator access only</h1><p className="text-[var(--text-secondary)]">This account is a customer account. Sign out from Account, then sign in with an administrator account.</p></main>;
  const submit = async (event) => { event.preventDefault(); await login(email, password); };
  return <main className="container pt-32 min-h-screen"><form onSubmit={submit} className="max-w-md mx-auto p-8 rounded-3xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4"><div className="text-center"><LockKeyhole size={32} className="mx-auto text-[var(--brand)]"/><h1 className="font-display font-bold text-2xl mt-3">Admin sign in</h1><p className="text-xs text-[var(--text-muted)] mt-1">Customer accounts cannot access this dashboard.</p></div>{error && <p className="text-sm text-[var(--error)]">{error}</p>}<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Admin email" className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)]"/><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)]"/><Button type="submit" loading={isLoading} className="w-full">Sign in securely</Button></form></main>;
}
