import { useEffect, useState } from 'react';
import { LockKeyhole, ShieldAlert, UserPlus } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import CrmPage from './CrmPage';

export default function AdminPage() {
  const { user, isAuthenticated, login, isLoading, error } = useAuthStore();
  const [needsSetup, setNeedsSetup] = useState(false);
  const [checked, setChecked] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/auth/admin-setup-status').then((response) => response.json()).then((result) => setNeedsSetup(result.needsSetup)).catch(() => setMessage('Unable to reach the server.')).finally(() => setChecked(true));
  }, []);
  if (isAuthenticated && user?.role === 'admin') return <CrmPage />;
  if (isAuthenticated) return <main className="container pt-32 min-h-screen max-w-lg text-center space-y-4"><ShieldAlert size={42} className="mx-auto text-[var(--error)]"/><h1 className="font-display font-bold text-2xl">Administrator access only</h1><p className="text-[var(--text-secondary)]">This customer account cannot access the business console.</p></main>;
  const submit = async (event) => {
    event.preventDefault(); setMessage('');
    if (!needsSetup) return login(email, password);
    try {
      const response = await fetch('/api/auth/bootstrap-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Setup failed.');
      useAuthStore.setState({ user: result.user, token: result.token, isAuthenticated: true });
    } catch (setupError) { setMessage(setupError.message); }
  };
  return <main className="container pt-32 min-h-screen"><form onSubmit={submit} className="max-w-md mx-auto p-8 rounded-3xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4"><div className="text-center">{needsSetup ? <UserPlus size={32} className="mx-auto text-[var(--brand)]"/> : <LockKeyhole size={32} className="mx-auto text-[var(--brand)]"/>}<h1 className="font-display font-bold text-2xl mt-3">{needsSetup ? 'Create first administrator' : 'Admin sign in'}</h1><p className="text-xs text-[var(--text-muted)] mt-1">{needsSetup ? 'This protected one-time setup disappears after the first admin account is created.' : 'Customer accounts cannot access this dashboard.'}</p></div>{(message || error) && <p className="text-sm text-[var(--error)]">{message || error}</p>}{needsSetup && <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Administrator name" className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)]"/>}<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Admin email" className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)]"/><input required type="password" minLength={needsSetup ? 10 : 1} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={needsSetup ? 'Password (at least 10 characters)' : 'Password'} className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)]"/><Button type="submit" loading={isLoading || !checked} className="w-full">{needsSetup ? 'Create secure admin account' : 'Sign in securely'}</Button></form></main>;
}
