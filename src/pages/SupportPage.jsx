import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import SupportTicketWidget from '../components/support/SupportTicketWidget';

const faqs = [
  {
    q: 'How does the 3D Product Viewer work?',
    a: 'Our 3D viewer renders interactive GLTF/GLB models using WebGL. You can click & drag to rotate 360°, scroll to zoom in/out, and inspect product details before placing an order.',
  },
  {
    q: 'Which payment methods are supported?',
    a: 'We accept bKash, Nagad, Rocket, Visa/MasterCard/Amex credit & debit cards, and Cash on Delivery (COD). COD lets you pay cash directly to the delivery rider.',
  },
  {
    q: 'What is the delivery timeline within Bangladesh?',
    a: 'Inside Dhaka City: 24 to 48 hours. Outside Dhaka: 2 to 4 business days via SA Paribahan, Sundarban, or Steadfast courier.',
  },
  {
    q: 'What if a product fails to render in 3D on my browser?',
    a: 'Our platform automatically detects browser WebGL support. If your device or browser cannot load 3D models, it seamlessly falls back to a high-resolution image gallery with lightbox zoom.',
  },
  {
    q: 'What is your return & refund policy?',
    a: 'We offer a 7-day hassle-free return policy for unused items in original packaging. Refunds for bKash/Nagad/Card payments are processed within 3-5 business days.',
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container pt-28 pb-16 min-h-[85vh] space-y-16"
    >
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-[var(--brand)] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--brand-glow)]">
          ✦ 24/7 Support Center
        </span>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-[var(--text-primary)]">
          How Can We Help You Today?
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Browse our frequently asked questions, get in touch with support, or submit a help ticket.
        </p>
      </div>

      {/* Quick Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[var(--brand-glow)] text-[var(--brand)] flex items-center justify-center mx-auto">
            <Phone size={24} />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">Customer Hotline</h3>
          <p className="text-xs text-[var(--text-muted)]">Available Sat-Thu (9 AM - 10 PM)</p>
          <p className="font-mono font-bold text-sm text-[var(--brand)]">+880 1700-000000</p>
        </div>

        <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mx-auto">
            <Mail size={24} />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">Email Support</h3>
          <p className="text-xs text-[var(--text-muted)]">We reply within 2 hours</p>
          <p className="font-mono font-bold text-sm text-[var(--accent)]">support@abrobromart.com</p>
        </div>

        <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[var(--success-soft)] text-[var(--success)] flex items-center justify-center mx-auto">
            <MapPin size={24} />
          </div>
          <h3 className="font-bold text-base text-[var(--text-primary)]">Headquarters</h3>
          <p className="text-xs text-[var(--text-muted)]">Dhaka Tech District</p>
          <p className="font-mono text-xs text-[var(--text-primary)]">Gulshan-2, Dhaka 1212</p>
        </div>
      </div>

      {/* Support Ticket Form */}
      <SupportTicketWidget />

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-4">
        <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] text-center mb-8 flex items-center justify-center gap-2">
          <HelpCircle size={24} className="text-[var(--brand)]" /> Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full p-5 text-left font-semibold text-sm text-[var(--text-primary)] flex justify-between items-center gap-4 hover:text-[var(--brand)]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 text-[var(--text-muted)] ${
                      isOpen ? 'rotate-180 text-[var(--brand)]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-5 pb-5 text-xs text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border)]/50 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
