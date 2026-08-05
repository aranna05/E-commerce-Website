import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, Check, Minus, Plus, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, discountPercent } from '../../utils/formatCurrency';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import Rating from '../ui/Rating';

/**
 * Full product information panel for the product detail page.
 * @param {object} props.product - Product object from data/products.js
 */
export default function ProductInfo({ product }) {
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();

  if (!product) return null;

  const { name, price, originalPrice, rating, reviewCount, stock, badge, description, features, category } = product;
  const discount = discountPercent(originalPrice, price);
  const inStock = stock > 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) { navigate('/account'); return; }
    for (let i = 0; i < qty; i++) addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Category + Badge */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest">
          {category}
        </span>
        {badge && <Badge variant="accent">{badge}</Badge>}
        {!inStock && <Badge variant="error">Out of Stock</Badge>}
      </div>

      {/* Name */}
      <h1 className="font-display font-bold text-3xl text-[var(--text-primary)] leading-tight">
        {name}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <Rating value={rating} />
        <span className="text-sm text-[var(--text-secondary)]">
          {rating} ({reviewCount.toLocaleString()} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="flex items-end gap-3">
        <span className="font-mono font-bold text-4xl text-[var(--accent)]">
          {formatCurrency(price)}
        </span>
        {originalPrice > price && (
          <>
            <span className="font-mono text-xl text-[var(--text-muted)] line-through">
              {formatCurrency(originalPrice)}
            </span>
            <Badge variant="success">{discount}% OFF</Badge>
          </>
        )}
      </div>

      {/* Description */}
      <p className="text-[var(--text-secondary)] leading-relaxed">{description}</p>

      {/* Features */}
      <div className="flex flex-wrap gap-2">
        {features.map((f) => (
          <span
            key={f}
            className="text-xs px-3 py-1.5 rounded-full bg-[var(--bg-surface-2)] border border-[var(--border)] text-[var(--text-secondary)] font-medium"
          >
            {f}
          </span>
        ))}
      </div>

      {/* Quantity + Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Quantity */}
        <div className="flex items-center gap-1 bg-[var(--bg-surface-2)] rounded-lg border border-[var(--border)] p-1">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-[var(--bg-surface-3)] text-[var(--text-secondary)] transition-colors disabled:opacity-40"
            disabled={qty <= 1}
            aria-label="Decrease quantity"
          >
            <Minus size={14} />
          </button>
          <span className="w-10 text-center font-mono font-semibold text-[var(--text-primary)]">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(stock, q + 1))}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-[var(--bg-surface-3)] text-[var(--text-secondary)] transition-colors disabled:opacity-40"
            disabled={qty >= stock}
            aria-label="Increase quantity"
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Add to Cart */}
        <Button
          onClick={handleAddToCart}
          disabled={!inStock}
          variant={added ? 'secondary' : 'primary'}
          size="lg"
          className="flex-1 gap-2"
        >
          {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          {added ? 'Added to Cart!' : 'Add to Cart'}
        </Button>

        {/* Wishlist */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setWishlisted((w) => !w)}
          className={`w-12 h-12 flex items-center justify-center rounded-xl border transition-all ${
            wishlisted
              ? 'bg-[var(--error-soft)] border-[var(--error)] text-[var(--error)]'
              : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--error)] hover:text-[var(--error)]'
          }`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
        </motion.button>

        {/* Share */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 flex items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-all"
          aria-label="Share product"
          onClick={() => navigator.share?.({ title: name, url: window.location.href })}
        >
          <Share2 size={18} />
        </motion.button>
      </div>

      {/* Stock info */}
      {inStock && stock <= 10 && (
        <p className="text-sm text-[var(--warning)] font-medium">
          ⚠️ Only {stock} left in stock — order soon!
        </p>
      )}

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[var(--border)]">
        {[
          { icon: Truck, label: 'Free Delivery', sub: 'Orders above ৳999' },
          { icon: ShieldCheck, label: 'Genuine Product', sub: '100% Authentic' },
          { icon: RotateCcw, label: 'Easy Returns', sub: '7-day policy' },
        ].map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex flex-col items-center text-center gap-1 p-3 rounded-xl bg-[var(--bg-surface-2)]">
            <Icon size={20} className="text-[var(--brand)]" />
            <span className="text-xs font-semibold text-[var(--text-primary)]">{label}</span>
            <span className="text-[10px] text-[var(--text-muted)]">{sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

ProductInfo.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string,
    price: PropTypes.number,
    originalPrice: PropTypes.number,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
    stock: PropTypes.number,
    badge: PropTypes.string,
    description: PropTypes.string,
    features: PropTypes.arrayOf(PropTypes.string),
    category: PropTypes.string,
  }),
};
