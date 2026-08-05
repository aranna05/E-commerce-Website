import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import CartItem from '../components/cart/CartItem';
import { formatCurrency } from '../utils/formatCurrency';
import { Button } from '../components/ui/Button';

export default function CartPage() {
  const { items, clearCart, subtotal } = useCartStore();

  const shipping = subtotal > 1000 ? 0 : 120;
  const total = subtotal + shipping;

  if (!items.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container pt-32 pb-20 text-center space-y-4 max-w-md mx-auto"
      >
        <div className="w-20 h-20 rounded-full bg-[var(--bg-surface-2)] flex items-center justify-center mx-auto text-[var(--text-muted)]">
          <ShoppingBag size={40} />
        </div>
        <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">Your Shopping Cart is Empty</h2>
        <p className="text-sm text-[var(--text-secondary)]">Explore our catalog and find amazing 3D product deals.</p>
        <Link to="/products">
          <Button variant="primary" size="lg" className="mt-4 gap-2">
            Start Shopping <ArrowRight size={18} />
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container pt-28 pb-16 min-h-[80vh]"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-[var(--text-primary)]">Shopping Cart</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">{items.length} items in your bag</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-[var(--error)] hover:underline flex items-center gap-1 font-semibold"
        >
          <Trash2 size={14} /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Item List */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-2">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <div className="pt-4 flex justify-between items-center">
            <Link to="/products" className="text-xs font-semibold text-[var(--brand)] hover:underline flex items-center gap-1">
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4">
          <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">Summary</h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Subtotal</span>
              <span className="font-mono">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Estimated Shipping</span>
              <span className="font-mono">{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between items-center text-base font-bold text-[var(--text-primary)] pt-3 border-t border-[var(--border)]">
              <span>Total</span>
              <span className="font-mono text-xl text-[var(--accent)]">{formatCurrency(total)}</span>
            </div>
          </div>

          <Link to="/checkout">
            <Button variant="primary" size="lg" className="w-full mt-2 gap-2">
              Proceed to Checkout <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
