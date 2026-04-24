import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useCartStore from '../store'

export default function Navbar() {
  const location = useLocation()
  const cartCount = useCartStore((s) => s.getCartCount())
  const toggleCart = useCartStore((s) => s.toggleCart)
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
  ]

  return (
    <nav className="glass-nav" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50 }}>
      <div className="container-main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, #4d8eff, #a956f8)',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
            </svg>
          </div>
          <span style={{
            fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 700,
            letterSpacing: '0.12em', color: '#fff',
          }}>
            AETHERIS
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div style={{ display: 'none', alignItems: 'center', gap: '36px' }} className="md:!flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                textDecoration: 'none',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: location.pathname === link.to ? '#4d8eff' : 'var(--on-surface-variant)',
                transition: 'color 0.3s',
                position: 'relative',
                paddingBottom: '4px',
              }}
            >
              {link.label}
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: '2px', borderRadius: '9999px',
                    background: 'linear-gradient(90deg, #4d8eff, #a956f8)',
                  }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Cart + Mobile Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={toggleCart}
            id="cart-button"
            style={{
              position: 'relative', padding: '10px', borderRadius: '10px',
              background: 'transparent', border: 'none', color: 'var(--on-surface)',
              cursor: 'pointer', transition: 'background 0.3s',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  style={{
                    position: 'absolute', top: '4px', right: '4px',
                    width: '18px', height: '18px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '10px', fontWeight: 700, color: '#fff',
                    background: 'linear-gradient(135deg, #4d8eff, #a956f8)',
                  }}
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            id="mobile-menu-toggle"
            style={{
              display: 'none', padding: '10px',
              background: 'transparent', border: 'none', color: 'var(--on-surface)', cursor: 'pointer',
            }}
            className="md:!hidden !flex"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', background: 'rgba(31,31,33,0.9)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.04)' }}
          >
            <div className="container-main" style={{ padding: '16px var(--gutter)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    textDecoration: 'none', padding: '8px 0',
                    fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.75rem', fontWeight: 600,
                    letterSpacing: '0.15em', textTransform: 'uppercase',
                    color: location.pathname === link.to ? '#4d8eff' : 'var(--on-surface-variant)',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
