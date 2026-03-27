import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';
import toast from 'react-hot-toast';

const normalizeCartItems = (items = []) =>
  items.map((item) => ({
    id: item.id ?? null,
    quantity: item.quantity ?? 1,
    product: item.product ?? item,
  }));

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,
      isOpen: false,

      setCart: (items) => set({ items: normalizeCartItems(items) }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      syncCart: async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        set({ isLoading: true });

        try {
          const guestItems = get().items.filter((item) => !item.id && item.product?.id);

          for (const item of guestItems) {
            await api.post('/cart', {
              product_id: item.product.id,
              quantity: item.quantity,
            });
          }

          const { data } = await api.get('/cart');
          set({ items: normalizeCartItems(data.data?.items || []) });
        } catch (error) {
          console.error('Failed to sync cart', error);
        } finally {
          set({ isLoading: false });
        }
      },

      addItem: async (product, quantity = 1) => {
        try {
          const token = localStorage.getItem('token');

          if (token) {
            await api.post('/cart', { product_id: product.id, quantity });
            await get().syncCart();
          } else {
            const currentItems = get().items;
            const existing = currentItems.find((item) => item.product.id === product.id);

            if (existing) {
              set({
                items: currentItems.map((item) =>
                  item.product.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
                ),
              });
            } else {
              set({ items: [...currentItems, { product, quantity, id: null }] });
            }
          }

          toast.success('Added to bag');
        } catch (error) {
          console.error(error);
          toast.error('Failed to add item');
        }
      },

      updateQuantity: async (productId, quantity) => {
        if (quantity < 1) return;

        try {
          const token = localStorage.getItem('token');
          const item = get().items.find((entry) => entry.product.id === productId);

          if (token && item?.id) {
            await api.put(`/cart/${item.id}`, { quantity });
            await get().syncCart();
            return;
          }

          set((state) => ({
            items: state.items.map((entry) =>
              entry.product.id === productId ? { ...entry, quantity } : entry
            ),
          }));
        } catch (error) {
          console.error(error);
          toast.error('Failed to update quantity');
        }
      },

      removeItem: async (productId, cartItemId = null) => {
        try {
          const token = localStorage.getItem('token');
          const item = get().items.find((entry) => entry.product.id === productId);
          const remoteItemId = cartItemId || item?.id;

          if (token && remoteItemId) {
            await api.delete(`/cart/${remoteItemId}`);
          }

          set((state) => ({
            items: state.items.filter((entry) => entry.product.id !== productId),
          }));

          toast.success('Removed from bag');
        } catch (error) {
          console.error(error);
          toast.error('Failed to remove item');
        }
      },

      clearCart: async () => {
        try {
          const token = localStorage.getItem('token');

          if (token) {
            await api.delete('/cart');
          }

          set({ items: [] });
        } catch (error) {
          console.error(error);
          toast.error('Failed to clear cart');
        }
      },

      getTotal: () => {
        return get().items.reduce(
          (sum, item) =>
            sum + item.quantity * parseFloat(item.product?.discount_price || item.product?.price || 0),
          0
        );
      },

      getCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    { name: 'scentara-cart' }
  )
);
