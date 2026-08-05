import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, User, LogOut, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import LoginForm from '../components/account/LoginForm';
import SignupForm from '../components/account/SignupForm';
import OrderHistory from '../components/account/OrderHistory';
import ProfileSettings from '../components/account/ProfileSettings';
import { Button } from '../components/ui/Button';

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'profile'

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="container pt-32 pb-20 min-h-[80vh]"
      >
        {authMode === 'login' ? (
          <LoginForm onSwitchToSignup={() => setAuthMode('signup')} />
        ) : (
          <SignupForm onSwitchToLogin={() => setAuthMode('login')} />
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container pt-28 pb-16 min-h-[85vh]"
    >
      {/* Account Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[var(--shadow-md)]">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-16 h-16 rounded-full bg-[var(--bg-surface-2)] p-1 border-2 border-[var(--brand)] shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                {user?.name}
              </h1>
              <span className="p-1 rounded-full bg-[var(--success-soft)] text-[var(--success)]" title="Verified Customer">
                <ShieldCheck size={16} />
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] font-mono">{user?.email}</p>
          </div>
        </div>

        <Button onClick={logout} variant="secondary" size="md" className="gap-2 text-xs">
          <LogOut size={16} /> Sign Out
        </Button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-3 mb-8 border-b border-[var(--border)] pb-3">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'orders'
              ? 'bg-[var(--brand)] text-white shadow-md'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]'
          }`}
        >
          <Package size={16} /> Order History
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'profile'
              ? 'bg-[var(--brand)] text-white shadow-md'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]'
          }`}
        >
          <User size={16} /> Profile Settings
        </button>
      </div>

      {/* Tab Content */}
      <div className="max-w-4xl">
        {activeTab === 'orders' ? <OrderHistory /> : <ProfileSettings />}
      </div>
    </motion.div>
  );
}
