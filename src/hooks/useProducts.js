import { useQuery } from '@tanstack/react-query';
import { products as localProducts } from '../data/products';
import { categories as localCategories } from '../data/categories';

/**
 * Fetch products from Express backend with fallback to local mock data.
 */
export function useProducts(filters = {}) {
  const { category, search, minPrice, maxPrice, inStockOnly } = filters;

  return useQuery({
    queryKey: ['products', category, search, minPrice, maxPrice, inStockOnly],
    queryFn: async () => {
      try {
        const params = new URLSearchParams();
        if (category && category !== 'all') params.append('category', category);
        if (search) params.append('search', search);
        if (minPrice) params.append('minPrice', minPrice);
        if (maxPrice) params.append('maxPrice', maxPrice);
        if (inStockOnly) params.append('inStockOnly', 'true');

        const res = await fetch(`/api/products?${params.toString()}`);
        if (!res.ok) throw new Error('API server error');
        const json = await res.json();
        return json.data;
      } catch (err) {
        console.warn('Backend API unreachable, using local data fallback');
        let filtered = [...localProducts];
        if (category && category !== 'all') {
          filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
        }
        if (search) {
          const q = search.toLowerCase();
          filtered = filtered.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
        }
        if (minPrice) filtered = filtered.filter((p) => p.price >= Number(minPrice));
        if (maxPrice) filtered = filtered.filter((p) => p.price <= Number(maxPrice));
        if (inStockOnly) filtered = filtered.filter((p) => p.stock > 0);
        return filtered;
      }
    },
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error('Product fetch error');
        const json = await res.json();
        return json.data;
      } catch (err) {
        return localProducts.find((p) => p.id === id) || null;
      }
    },
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      try {
        const res = await fetch('/api/categories');
        if (!res.ok) throw new Error('Categories fetch error');
        const json = await res.json();
        return json.data;
      } catch (err) {
        return localCategories;
      }
    },
  });
}
