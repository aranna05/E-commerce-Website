import { useState } from 'react';
import { Tag, Check } from 'lucide-react';
import PropTypes from 'prop-types';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../ui/Button';

export default function OrderSummary({ items = [], onPlaceOrder, isSubmitting = false }) {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 120;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AROBRO35') {
      const disc = Math.round(subtotal * 0.35);
      setDiscount(disc);
      setAppliedCode('AROBRO35');
    } else if (promoCode.trim().toUpperCase() === 'FREESHIP') {
      setDiscount(shipping);
      setAppliedCode('FREESHIP');
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-6 h-fit sticky top-24">
      <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
        Order Summary ({items.length})
      </h3>

      {/* Items list summary */}
      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 min-w-0 pr-2">
              <span className="w-5 h-5 rounded-full bg-[var(--bg-surface-2)] text-[var(--text-secondary)] text-xs flex items-center justify-center font-bold">
                {item.quantity}
              </span>
              <span className="truncate text-[var(--text-primary)] font-medium">{item.name}</span>
            </div>
            <span className="font-mono text-[var(--accent)] font-semibold">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Promo Code Form */}
      <form onSubmit={handleApplyPromo} className="flex gap-2 pt-4 border-t border-[var(--border)]">
        <div className="relative flex-1">
          <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Promo code (e.g. AROBRO35)"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            disabled={!!appliedCode}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-xs text-[var(--text-primary)] uppercase focus:outline-none focus:border-[var(--brand)] font-mono"
          />
        </div>
        {appliedCode ? (
          <span className="px-3 py-2 rounded-xl bg-[var(--success-soft)] text-[var(--success)] text-xs font-bold flex items-center gap-1">
            <Check size={14} /> Applied
          </span>
        ) : (
          <Button type="submit" variant="secondary" size="sm">
            Apply
          </Button>
        )}
      </form>

      {/* Calculations */}
      <div className="space-y-2 pt-4 border-t border-[var(--border)] text-sm">
        <div className="flex justify-between text-[var(--text-secondary)]">
          <span>Subtotal</span>
          <span className="font-mono">{formatCurrency(subtotal)}</span>
        </div>

        <div className="flex justify-between text-[var(--text-secondary)]">
          <span>Delivery Charge</span>
          <span className="font-mono">{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-[var(--success)] font-medium">
            <span>Discount ({appliedCode})</span>
            <span className="font-mono">- {formatCurrency(discount)}</span>
          </div>
        )}

        <div className="flex justify-between items-center text-base font-bold text-[var(--text-primary)] pt-3 border-t border-[var(--border)]">
          <span>Total Payable</span>
          <span className="font-mono text-xl text-[var(--accent)]">{formatCurrency(total)}</span>
        </div>
      </div>

      {/* Place Order CTA */}
      <Button
        onClick={onPlaceOrder}
        loading={isSubmitting}
        variant="primary"
        size="lg"
        className="w-full shadow-lg hover:shadow-[var(--shadow-brand)]"
      >
        Confirm Order ({formatCurrency(total)})
      </Button>
    </div>
  );
}

OrderSummary.propTypes = {
  items: PropTypes.array,
  onPlaceOrder: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool,
};
