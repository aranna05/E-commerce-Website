import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import { getRelatedProducts } from '../../data/products';

export default function RelatedProducts({ currentProduct }) {
  if (!currentProduct) return null;

  const related = getRelatedProducts(currentProduct, 4);
  if (!related.length) return null;

  return (
    <div className="mt-16 pt-12 border-t border-[var(--border)]">
      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-8">
        You Might Also Like
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {related.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
}

RelatedProducts.propTypes = {
  currentProduct: PropTypes.object,
};
