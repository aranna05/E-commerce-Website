import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Zustand cart store with localStorage persistence.
 * Handles add, remove, update quantity, and clear operations.
 */
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      /** Add item to cart. If already exists, increments quantity. */
      addItem: (product) => {
        const { items } = get();
        const existing = items.find((i) => i.id === product.id);
        if (existing) {
          set({
            items: items.map((i) =>
              i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...items, { ...product, quantity: 1 }] });
        }
      },

      /** Remove an item completely from the cart. */
      removeItem: (productId) => {
        set({ items: get().items.filter((i) => i.id !== productId) });
      },

      /** Update quantity of a specific item. Removes if quantity < 1. */
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === productId ? { ...i, quantity } : i
          ),
        });
      },

      /** Clear all items from the cart. */
      clearCart: () => set({ items: [] }),

      /** Open/close the cart drawer. */
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),

      /** Computed: total item count. */
      get totalItems() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },

      /** Computed: subtotal before tax/shipping. */
      get subtotal() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },
    }),
    { name: 'arobro-cart' }
  )
);
