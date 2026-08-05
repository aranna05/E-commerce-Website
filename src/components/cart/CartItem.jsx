import { Minus, Plus, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCartStore } from '../../store/cartStore';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCartStore();

  if (!item) return null;

  const { id, name, price, quantity, images } = item;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-[var(--border)] last:border-0">
      {/* Thumbnail */}
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[var(--bg-surface-2)] flex-shrink-0 border border-[var(--border)]">
        <img src={images?.[0]} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Item info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm text-[var(--text-primary)] truncate">{name}</h4>
        <p className="font-mono text-sm text-[var(--accent)] font-bold">{formatCurrency(price)}</p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-2">
          <div className="inline-flex items-center gap-1 bg-[var(--bg-surface-2)] rounded-md border border-[var(--border)] p-0.5">
            <button
              onClick={() => updateQuantity(id, quantity - 1)}
              className="w-6 h-6 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Decrease quantity"
            >
              <Minus size={12} />
            </button>
            <span className="w-6 text-center font-mono text-xs font-semibold">{quantity}</span>
            <button
              onClick={() => updateQuantity(id, quantity + 1)}
              className="w-6 h-6 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Increase quantity"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Total & Remove */}
      <div className="text-right flex flex-col items-end gap-2">
        <span className="font-mono font-bold text-sm text-[var(--text-primary)]">
          {formatCurrency(price * quantity)}
        </span>
        <button
          onClick={() => removeItem(id)}
          className="text-[var(--text-muted)] hover:text-[var(--error)] transition-colors p-1"
          aria-label="Remove item"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
};
