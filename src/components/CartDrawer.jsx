import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store'

export default function CartDrawer() {
  const { cartItems, isCartOpen, closeCart, removeFromCart, updateQuantity, getCartTotal } = useCartStore()

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '420px', zIndex: 70,
              display: 'flex', flexDirection: 'column',
              background: 'rgba(19,19,21,0.97)', backdropFilter: 'blur(30px)',
              borderLeft: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '24px 28px', borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--on-surface)' }}>Your Cart</h2>
              <button onClick={closeCart} id="close-cart" style={{
                padding: '8px', borderRadius: '8px', cursor: 'pointer',
                background: 'transparent', border: 'none', color: 'var(--on-surface-variant)',
                transition: 'background 0.3s',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
              {cartItems.length === 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ color: 'var(--outline-variant)', marginBottom: '16px' }}>
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                  </svg>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '1rem', color: 'var(--on-surface-variant)', marginBottom: '4px' }}>Your cart is empty</p>
                  <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.85rem', color: 'var(--outline)' }}>Explore our collection to add items</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '16px', padding: '16px',
                        borderRadius: '12px', background: 'rgba(31,31,33,0.5)', border: '1px solid rgba(255,255,255,0.04)',
                      }}
                    >
                      {/* Color indicator */}
                      <div style={{
                        width: '48px', height: '48px', borderRadius: '10px', flexShrink: 0,
                        background: `radial-gradient(circle, ${item.color || '#4d8eff'}60 0%, ${item.color || '#4d8eff'}20 100%)`,
                      }} />

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 700, color: 'var(--on-surface)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</h4>
                        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>${item.price.toFixed(2)}</p>
                      </div>

                      {/* Quantity Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{
                          width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', background: 'rgba(31,31,33,0.8)', border: '1px solid var(--outline-variant)', color: 'var(--on-surface)',
                          fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 500,
                        }}>−</button>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.85rem', fontWeight: 600, width: '24px', textAlign: 'center', color: 'var(--on-surface)' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{
                          width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', background: 'rgba(31,31,33,0.8)', border: '1px solid var(--outline-variant)', color: 'var(--on-surface)',
                          fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 500,
                        }}>+</button>
                      </div>

                      {/* Delete */}
                      <button onClick={() => removeFromCart(item.id)} style={{
                        padding: '6px', borderRadius: '6px', cursor: 'pointer',
                        background: 'transparent', border: 'none', color: 'var(--error)', transition: 'background 0.2s',
                      }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div style={{ padding: '24px 28px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: '1rem', color: 'var(--on-surface-variant)' }}>Subtotal</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.5rem', fontWeight: 800, color: 'var(--on-surface)' }}>${getCartTotal().toFixed(2)}</span>
                </div>
                <button className="btn-primary" id="checkout-button" style={{ width: '100%', justifyContent: 'center', padding: '14px 28px' }}>
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
