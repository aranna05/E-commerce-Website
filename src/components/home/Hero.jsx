import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Box, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden bg-[var(--gradient-hero)]">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[var(--brand)]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--accent)]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--brand-glow)] border border-[var(--brand)]/30 text-[var(--brand)] text-xs font-bold tracking-wide uppercase">
            <Sparkles size={14} className="animate-spin-slow" />
            Next-Gen Multi-Tenant Platform
          </div>

          {/* Headline */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.1]">
            Be  bold  to  be <span className="gradient-text">Seen catchy</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Inspect products from every angle in real-time 3D, enjoy seamless checkout with bKash, Nagad, Rocket, or Card, and get lightning-fast delivery across Bangladesh.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Link to="/products">
              <Button variant="primary" size="xl" className="gap-3 shadow-lg hover:shadow-[var(--shadow-brand)]">
                Explore Catalog <ArrowRight size={20} />
              </Button>
            </Link>

            <Link to="/products/p001">
              <Button variant="secondary" size="xl" className="gap-2">
                <Box size={20} className="text-[var(--brand)]" /> Try 3D Viewer
              </Button>
            </Link>
          </div>

          {/* Key Value Props */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[var(--border)] max-w-xl">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[var(--bg-surface-2)] text-[var(--brand)]">
                <Box size={18} />
              </div>
              <div>
                <p className="font-bold text-sm text-[var(--text-primary)]">3D Interactive</p>
                <p className="text-xs text-[var(--text-muted)]">WebGL Powered</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[var(--bg-surface-2)] text-[var(--accent)]">
                <Zap size={18} />
              </div>
              <div>
                <p className="font-bold text-sm text-[var(--text-primary)]">5 Payments</p>
                <p className="text-xs text-[var(--text-muted)]">bKash, Nagad +</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[var(--bg-surface-2)] text-[var(--success)]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="font-bold text-sm text-[var(--text-primary)]">Verified</p>
                <p className="text-xs text-[var(--text-muted)]">100% Authentic</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl p-6 bg-[var(--glass-bg)] backdrop-blur-2xl border border-[var(--glass-border)] shadow-[var(--shadow-lg)]">
            {/* 3D Badge */}
            <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[var(--brand)] text-white text-xs font-bold shadow-md">
              ★ Signature 3D
            </div>

            {/* Featured Product Preview Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--bg-surface-2)] mb-4 group">
              <img
                src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=800"
                alt="DamagedHelmet Pro 3D Product"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4">
                <p className="text-xs text-white/80 uppercase font-semibold">Featured 3D Asset</p>
                <h3 className="text-lg font-bold text-white">DamagedHelmet Pro X1</h3>
              </div>
            </div>

            {/* Card Details */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[var(--text-muted)]">Starting from</p>
                <p className="font-mono text-2xl font-bold text-[var(--accent)]">৳ 12,999</p>
              </div>
              <Link to="/products/p001">
                <Button variant="primary" size="md" className="gap-2">
                  View in 3D <Box size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
