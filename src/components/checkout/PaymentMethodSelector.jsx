import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Banknote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import PropTypes from 'prop-types';

export const PAYMENT_METHODS = [
  {
    id: 'bkash',
    name: 'bKash',
    badge: 'Instant 5% Cashback',
    type: 'mobile_banking',
    color: '#D12053',
    logo: (
      <svg viewBox="0 0 40 40" className="w-8 h-8">
        <rect width="40" height="40" rx="8" fill="#D12053" />
        <path d="M12 28L28 12M12 12L28 28" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    description: 'Pay directly using your bKash wallet number & OTP.',
    fields: ['mobileNumber', 'transactionId'],
  },
  {
    id: 'nagad',
    name: 'Nagad',
    badge: 'Popular',
    type: 'mobile_banking',
    color: '#F7941D',
    logo: (
      <svg viewBox="0 0 40 40" className="w-8 h-8">
        <rect width="40" height="40" rx="8" fill="#F7941D" />
        <circle cx="20" cy="20" r="10" fill="white" />
      </svg>
    ),
    description: 'Fast mobile payment via Nagad gateway.',
    fields: ['mobileNumber', 'transactionId'],
  },
  {
    id: 'rocket',
    name: 'Rocket',
    badge: null,
    type: 'mobile_banking',
    color: '#8C3494',
    logo: (
      <svg viewBox="0 0 40 40" className="w-8 h-8">
        <rect width="40" height="40" rx="8" fill="#8C3494" />
        <polygon points="20,8 30,30 10,30" fill="white" />
      </svg>
    ),
    description: 'DBBL Rocket mobile wallet payment.',
    fields: ['mobileNumber', 'transactionId'],
  },
  {
    id: 'card',
    name: 'Bank / Debit / Credit Card',
    badge: 'Visa / MasterCard / Amex',
    type: 'card',
    color: '#3B82F6',
    logo: <CreditCard className="w-7 h-7 text-blue-500" />,
    description: 'Secure credit or debit card transaction with SSLCommerz.',
    fields: ['cardNumber', 'cardExpiry', 'cardCvc', 'cardName'],
  },
  {
    id: 'cod',
    name: 'Cash on Delivery (COD)',
    badge: 'Zero Gateway Step',
    type: 'cod',
    color: '#10B981',
    logo: <Banknote className="w-7 h-7 text-emerald-500" />,
    description: 'Pay cash directly to the delivery agent upon receiving your order.',
    fields: [], // COD skips credential entry step!
  },
];

export default function PaymentMethodSelector({ selectedMethod, onSelect, formData, onFormChange }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
          Select Payment Method
        </h3>
        <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
          <ShieldCheck size={14} className="text-[var(--success)]" /> 256-Bit SSL Encrypted
        </span>
      </div>

      {/* Radio options list */}
      <div className="space-y-3">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = selectedMethod === method.id;

          return (
            <div
              key={method.id}
              onClick={() => onSelect(method.id)}
              className={`relative rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden ${
                isSelected
                  ? 'bg-[var(--bg-surface-2)] border-[var(--brand)] shadow-md ring-2 ring-[var(--brand)]/20'
                  : 'bg-[var(--bg-surface-1)] border-[var(--border)] hover:border-[var(--brand)]/40'
              }`}
            >
              <div className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  {/* Radio circle */}
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      isSelected
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                        : 'border-[var(--text-muted)] bg-transparent'
                    }`}
                  >
                    {isSelected && <CheckCircle2 size={14} />}
                  </div>

                  {/* Logo */}
                  <div className="flex-shrink-0">{method.logo}</div>

                  {/* Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[var(--text-primary)]">
                        {method.name}
                      </span>
                      {method.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--brand-glow)] text-[var(--brand)]">
                          {method.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{method.description}</p>
                  </div>
                </div>
              </div>

              {/* Accordion content for selected method */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-[var(--border)] bg-[var(--bg-surface-1)]/50 p-4 space-y-3"
                  >
                    {method.id === 'cod' ? (
                      <div className="p-3 rounded-xl bg-[var(--success-soft)] border border-[var(--success)]/30 text-xs text-[var(--success)] flex items-center gap-2">
                        <CheckCircle2 size={16} />
                        <span>
                          <strong>COD Selected:</strong> You will pay cash to the rider when your package arrives. No credential input needed!
                        </span>
                      </div>
                    ) : method.type === 'mobile_banking' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-[var(--text-secondary)] mb-1">
                            {method.name} Account Number
                          </label>
                          <input
                            type="text"
                            placeholder="017XXXXXXXX"
                            value={formData.mobileNumber || ''}
                            onChange={(e) => onFormChange('mobileNumber', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[var(--text-secondary)] mb-1">
                            Transaction ID / Reference
                          </label>
                          <input
                            type="text"
                            placeholder="TRX-984210"
                            value={formData.transactionId || ''}
                            onChange={(e) => onFormChange('transactionId', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] font-mono uppercase"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs text-[var(--text-secondary)] mb-1">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            placeholder="Nafis Chowdhury"
                            value={formData.cardName || ''}
                            onChange={(e) => onFormChange('cardName', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[var(--text-secondary)] mb-1">
                            Card Number
                          </label>
                          <input
                            type="text"
                            placeholder="4532 •••• •••• 8912"
                            value={formData.cardNumber || ''}
                            onChange={(e) => onFormChange('cardNumber', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] font-mono"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-[var(--text-secondary)] mb-1">
                              Expiry (MM/YY)
                            </label>
                            <input
                              type="text"
                              placeholder="08/28"
                              value={formData.cardExpiry || ''}
                              onChange={(e) => onFormChange('cardExpiry', e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-[var(--text-secondary)] mb-1">
                              CVC / CVV
                            </label>
                            <input
                              type="password"
                              maxLength={4}
                              placeholder="•••"
                              value={formData.cardCvc || ''}
                              onChange={(e) => onFormChange('cardCvc', e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

PaymentMethodSelector.propTypes = {
  selectedMethod: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  formData: PropTypes.object.isRequired,
  onFormChange: PropTypes.func.isRequired,
};
