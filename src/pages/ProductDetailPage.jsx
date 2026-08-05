import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Box } from 'lucide-react';
import ProductViewer3D from '../components/product/ProductViewer3D';
import ProductInfo from '../components/product/ProductInfo';
import ReviewsSection from '../components/product/ReviewsSection';
import RelatedProducts from '../components/product/RelatedProducts';
import { useProduct } from '../hooks/useProducts';
import { Spinner } from '../components/ui/Spinner';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { data: product, isLoading } = useProduct(id);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container pt-32 text-center space-y-4">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <Link to="/products" className="text-[var(--brand)] underline">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="container pt-28 pb-16"
    >
      {/* Back button */}
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to Products
      </Link>

      {/* Main product showcase grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Signature 3D Product Viewer */}
        <div className="lg:col-span-7 space-y-4">
          <ProductViewer3D
            modelUrl={product.modelUrl}
            fallbackImages={product.images}
            productName={product.name}
          />
        </div>

        {/* Right Column: Product Info & Actions */}
        <div className="lg:col-span-5">
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Customer Reviews Section */}
      <ReviewsSection rating={product.rating} reviewCount={product.reviewCount} />

      {/* Related Products */}
      <RelatedProducts currentProduct={product} />
    </motion.div>
  );
}
