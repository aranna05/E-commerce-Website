import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../../data/categories';

export default function CategoryGrid() {
  const displayCategories = categories.filter((c) => c.id !== 'all');

  return (
    <section className="section-padding bg-[var(--bg-surface-1)]/50 border-y border-[var(--border)]">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-[var(--brand)] font-semibold text-sm uppercase tracking-widest">
            ✦ Explore Categories
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[var(--text-primary)]">
            Shop by Department
          </h2>
          <p className="text-[var(--text-secondary)] text-sm">
            Curated collections of premium electronics, fashion, home essentials, and more.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {displayCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="group relative block rounded-2xl overflow-hidden aspect-[4/5] bg-[var(--bg-surface-2)] border border-[var(--border)] hover:border-[var(--brand)]/50 transition-all duration-300 shadow-md hover:shadow-[var(--shadow-brand)]"
              >
                {/* Background Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col justify-between">
                  {/* Top Icon Badge */}
                  <div className="flex justify-between items-start">
                    <span className="text-2xl p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
                      {cat.icon}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[var(--brand)] group-hover:scale-110 transition-all">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  {/* Bottom Details */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-1 block">
                      {cat.count} Items
                    </span>
                    <h3 className="font-display font-bold text-xl text-white mb-1">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-gray-300 line-clamp-1">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
