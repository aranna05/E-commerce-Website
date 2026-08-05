import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import Rating from '../ui/Rating';

export default function Testimonials() {
  return (
    <section className="section-padding bg-[var(--bg-surface-1)]/30 border-t border-[var(--border)]">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-[var(--brand)] font-semibold text-sm uppercase tracking-widest">
            ✦ Social Proof
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--text-primary)]">
            Trusted by Buyers & Sellers Across BD
          </h2>
          <p className="text-[var(--text-secondary)] text-sm">
            Read real feedback from verified customers who love our 3D product preview and fast delivery.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] hover:border-[var(--brand)]/40 transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Top Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <Rating value={t.rating} />
                  <Quote size={24} className="text-[var(--brand)]/30" />
                </div>

                {/* Review Body */}
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed italic mb-6">
                  "{t.text}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full bg-[var(--bg-surface-2)] p-0.5 border border-[var(--brand)]/30"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-[var(--text-primary)]">
                    {t.name}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">
                    {t.role} · <span className="text-[var(--brand)] font-medium">{t.product}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
