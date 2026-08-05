import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Box, Shield, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const welcomeLine = 'Welcome to AroBroMart — where every discovery feels personal.';

export default function WelcomePage() {
  const navigate = useNavigate();
  const { login, isLoading, error, user, isAuthenticated, clearError } = useAuthStore();
  const [typed, setTyped] = useState('');
  const [mode, setMode] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accessError, setAccessError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setTyped(welcomeLine.slice(0, typed.length + 1)), 34);
    return () => clearTimeout(timer);
  }, [typed]);
  useEffect(() => {
    if (!isAuthenticated) return;
    if (user?.role === 'admin') navigate('/admin');
    else if (mode !== 'admin') navigate('/shop');
  }, [isAuthenticated, mode, navigate, user?.role]);

  const openLogin = (nextMode) => { clearError(); setAccessError(''); setMode(nextMode); };
  const submit = async (event) => {
    event.preventDefault();
    const result = await login(email, password);
    if (result.success && mode === 'admin' && useAuthStore.getState().user?.role !== 'admin') {
      useAuthStore.getState().logout();
      setAccessError('This is a customer account. Please use administrator credentials.');
    }
  };
  const modalTitle = mode === 'admin' ? 'Command center access' : 'Welcome back, shopper';

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center">
      <div className="absolute inset-0 opacity-80" style={{ background: 'radial-gradient(circle at 20% 20%, var(--brand-glow), transparent 32%), radial-gradient(circle at 84% 74%, var(--accent-soft), transparent 30%)' }} />
      <div className="container relative grid lg:grid-cols-2 gap-12 items-center py-16">
        <section className="space-y-7 max-w-xl">
          <div className="inline-flex gap-2 items-center px-3 py-1.5 rounded-full text-xs font-bold tracking-wide bg-[var(--brand-glow)] text-[var(--brand)]"><Sparkles size={14}/> DISCOVER MORE, EFFORTLESSLY</div>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl">Hello, <span className="gradient-text">good taste.</span></h1>
          <p className="min-h-14 text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed">{typed}<span className="inline-block w-0.5 h-5 ml-1 align-middle bg-[var(--brand)] animate-pulse" /></p>
          <p className="text-sm text-[var(--text-muted)]">Choose how you would like to enter. Guests may browse freely; only signed-in customers can add products or place orders.</p>
          <div className="grid sm:grid-cols-3 gap-3">
            <RoleCard icon={ShoppingBag} title="Customer" text="Sign in & shop" onClick={() => openLogin('customer')} />
            <RoleCard icon={Box} title="Guest" text="Browse only" onClick={() => navigate('/shop')} />
            <RoleCard icon={Shield} title="Admin" text="Business console" onClick={() => openLogin('admin')} admin />
          </div>
        </section>
        <section className="relative min-h-[360px] grid place-items-center" aria-label="Animated AroBroMart welcome object">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} className="absolute w-72 h-72 rounded-full border border-[var(--brand)]/30" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }} className="absolute w-52 h-52 rounded-full border border-dashed border-[var(--accent)]/50" />
          <motion.div animate={{ y: [-12, 12, -12], rotate: [-5, 5, -5] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} className="relative z-10 w-40 h-40 rounded-[2.2rem] bg-gradient-brand shadow-[var(--shadow-brand)] grid place-items-center">
            <Box size={76} strokeWidth={1.25} className="text-white" />
          </motion.div>
          <motion.span animate={{ x: [0, 25, 0], y: [0, -18, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-16 right-8 text-[var(--accent)]"><Sparkles size={30}/></motion.span>
          <motion.span animate={{ x: [0, -18, 0], y: [0, 20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute bottom-16 left-8 text-[var(--brand)]"><Sparkles size={24}/></motion.span>
        </section>
      </div>

      <AnimatePresence>{mode && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[500] grid place-items-center p-4 bg-black/60 backdrop-blur-sm"><motion.form initial={{ y: 30, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: .96 }} onSubmit={submit} className={`relative w-full max-w-md p-7 rounded-3xl border shadow-[var(--shadow-lg)] space-y-4 ${mode === 'admin' ? 'bg-[var(--bg-surface-2)] border-[var(--accent)]/50' : 'bg-[var(--bg-surface-1)] border-[var(--border)]'}`}><button type="button" onClick={() => setMode(null)} className="absolute top-4 right-4 text-[var(--text-muted)]"><X size={20}/></button><div className="pr-8"><p className="text-xs font-bold tracking-widest text-[var(--accent)] uppercase">{mode === 'admin' ? 'AroBroMart control room' : 'Your personal storefront'}</p><h2 className="font-display font-bold text-2xl mt-2">{modalTitle}</h2></div>{(error || accessError) && <p className="text-sm text-[var(--error)]">{accessError || error}</p>}<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="w-full p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border)]"/><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border)]"/><button disabled={isLoading} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-brand text-white font-bold disabled:opacity-60">{isLoading ? 'Checking access…' : mode === 'admin' ? 'Open command center' : 'Enter AroBroMart'} <ArrowRight size={17}/></button>{mode === 'customer' && <button type="button" onClick={() => navigate('/account')} className="w-full text-sm text-[var(--brand)]">Need an account? Create one</button>}{mode === 'admin' && <button type="button" onClick={() => navigate('/admin')} className="w-full text-sm text-[var(--brand)]">First admin? Set up the protected admin account</button>}</motion.form></motion.div>}</AnimatePresence>
    </main>
  );
}

function RoleCard({ icon: Icon, title, text, onClick, admin = false }) {
  return <motion.button whileHover={{ y: -5 }} whileTap={{ scale: .98 }} onClick={onClick} className={`text-left p-4 rounded-2xl border transition-colors ${admin ? 'bg-[var(--accent-soft)] border-[var(--accent)]/30 hover:border-[var(--accent)]' : 'bg-[var(--bg-surface-1)] border-[var(--border)] hover:border-[var(--brand)]'}`}><Icon size={21} className={admin ? 'text-[var(--accent)]' : 'text-[var(--brand)]'} /><strong className="block mt-3 text-sm">{title}</strong><span className="text-xs text-[var(--text-muted)]">{text}</span></motion.button>;
}
