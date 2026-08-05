import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Check } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { useProducts, useCategories } from '../hooks/useProducts';

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState(30000);
  const [inStockOnly, setInStockOnly] = useState(false);

  const { data: categories = [] } = useCategories();
  const { data: products = [], isLoading } = useProducts({
    category: activeCategory,
    search: searchQuery,
    maxPrice: priceRange,
    inStockOnly,
  });

  const handleCategorySelect = (catId) => {
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="container pt-28 pb-16 min-h-[85vh]"
    >
      {/* Title */}
      <div className="mb-8 space-y-2">
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-[var(--text-primary)]">
          Explore Product Catalog
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Browse items with interactive 3D model previews and fast nationwide delivery.
        </p>
      </div>

      {/* Main Layout: Filters Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <h3 className="font-display font-bold text-base text-[var(--text-primary)] flex items-center gap-2">
                <SlidersHorizontal size={18} className="text-[var(--brand)]" /> Filters
              </h3>
            </div>

            {/* Search Input */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Search</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">Category</label>
              <div className="space-y-1">
                {categories.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        active
                          ? 'bg-[var(--brand)] text-white shadow-sm'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{cat.icon}</span> {cat.name}
                      </span>
                      {active && <Check size={14} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                <span>Max Price</span>
                <span className="font-mono text-[var(--accent)] font-bold">৳ {priceRange.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={500}
                max={30000}
                step={500}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[var(--brand)] cursor-pointer"
              />
            </div>

            {/* In Stock Only */}
            <label className="flex items-center gap-2 cursor-pointer pt-2 border-t border-[var(--border)]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded accent-[var(--brand)]"
              />
              <span className="text-xs text-[var(--text-secondary)] font-medium">In-Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="lg:col-span-9">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="p-12 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] text-center space-y-3">
              <p className="text-lg font-bold text-[var(--text-primary)]">No products match your filter criteria.</p>
              <p className="text-xs text-[var(--text-muted)]">Try resetting your search query or price slider.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </motion.div>
  );
}
