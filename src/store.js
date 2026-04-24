import { create } from 'zustand'

const useCartStore = create((set, get) => ({
  cartItems: [],
  isCartOpen: false,

  addToCart: (product) => {
    set((state) => {
      const existing = state.cartItems.find((item) => item.id === product.id)
      if (existing) {
        return {
          cartItems: state.cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return {
        cartItems: [...state.cartItems, { ...product, quantity: 1 }],
      }
    })
  },

  removeFromCart: (id) => {
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== id),
    }))
  },

  updateQuantity: (id, quantity) => {
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item
      ).filter((item) => item.quantity > 0),
    }))
  },

  clearCart: () => set({ cartItems: [] }),

  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),

  get cartCount() {
    return get().cartItems.reduce((sum, item) => sum + item.quantity, 0)
  },

  getCartTotal: () => {
    return get().cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
  },

  getCartCount: () => {
    return get().cartItems.reduce((sum, item) => sum + item.quantity, 0)
  },
}))

export default useCartStore
