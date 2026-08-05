import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Tag, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

export default function PromoBanner() {
  return (
    <section className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[var(--brand)] via-[#5b21b6] to-[var(--bg-surface-2)] p-8 sm:p-12 border border-[var(--brand)]/30 text-white shadow-[var(--shadow-brand)]"
        >
          {/* Background decoration */}
          <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
                <Tag size={14} className="text-[var(--accent)]" /> Limited Time Sale
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Get Up To <span className="text-[var(--accent)]">35% OFF</span> On Selected 3D Tech Gear
              </h2>

              <p className="text-white/80 text-sm sm:text-base max-w-xl">
                Use promo code <span className="font-mono font-bold text-white bg-black/40 px-2 py-0.5 rounded border border-white/20">AROBRO35</span> at checkout for instant discount on orders above ৳5,000.
              </p>

              {/* Timer Pill */}
              <div className="flex items-center gap-4 text-xs font-medium text-white/90 pt-2">
                <div className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg border border-white/10">
                  <Clock size={14} className="text-[var(--accent)]" /> Ends in 02d : 14h : 45m
                </div>
                <span>* Terms & conditions apply</span>
              </div>
            </div>

            {/* Right CTA */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link to="/products?category=electronics">
                <Button variant="accent" size="xl" className="gap-2 shadow-xl hover:scale-105">
                  Claim Discount Now <ArrowRight size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
