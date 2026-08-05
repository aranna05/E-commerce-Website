import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import PropTypes from 'prop-types';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { formatCurrency, discountPercent } from '../../utils/formatCurrency';
import { Badge } from '../ui/Badge';

/**
 * Product card for listing grids.
 * @param {object} props.product - Product object
 */
export default function ProductCard({ product }) {
  const { addItem } = useCartStore();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();

  if (!product) return null;

  const { id, name, price, originalPrice, rating, reviewCount, images, badge, stock } = product;
  const discount = discountPercent(originalPrice, price);
  const inStock = stock > 0;

  const badgeVariantMap = {
    'Best Seller': 'accent',
    'Premium': 'brand',
    'New': 'info',
    'Hot Deal': 'error',
    'New Arrival': 'info',
    "Editor's Pick": 'brand',
    'Trending': 'warning',
    'Popular': 'warning',
    'Eco': 'success',
    'Gift Pick': 'accent',
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] overflow-hidden hover:border-[var(--brand)]/40 hover:shadow-[var(--shadow-brand)] transition-all duration-300"
    >
      {/* Image */}
      <Link to={`/products/${id}`} className="block relative overflow-hidden aspect-square bg-[var(--bg-surface-2)]">
        <img
          src={images[0]}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {badge && (
            <Badge variant={badgeVariantMap[badge] || 'brand'}>{badge}</Badge>
          )}
          {discount > 0 && (
            <Badge variant="success">-{discount}%</Badge>
          )}
        </div>

        {!inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <Star size={12} fill="var(--accent)" className="text-[var(--accent)]" />
          <span className="text-xs font-semibold text-[var(--accent)]">{rating}</span>
          <span className="text-xs text-[var(--text-muted)]">({reviewCount})</span>
        </div>

        {/* Name */}
        <Link to={`/products/${id}`}>
          <h3 className="font-display font-semibold text-[var(--text-primary)] text-sm leading-snug mb-3 hover:text-[var(--brand)] transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono font-bold text-lg text-[var(--accent)]">
              {formatCurrency(price)}
            </div>
            {originalPrice > price && (
              <div className="font-mono text-xs text-[var(--text-muted)] line-through">
                {formatCurrency(originalPrice)}
              </div>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              if (!inStock) return;
              if (!isAuthenticated) { navigate('/account'); return; }
              addItem(product);
            }}
            disabled={!inStock}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-[var(--shadow-brand)]"
            aria-label={`Add ${name} to cart`}
          >
            <ShoppingCart size={16} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    originalPrice: PropTypes.number,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
    images: PropTypes.arrayOf(PropTypes.string),
    badge: PropTypes.string,
    stock: PropTypes.number,
  }).isRequired,
};
