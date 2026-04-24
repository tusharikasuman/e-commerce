import { motion } from 'framer-motion'
import ProductGrid from '../components/ProductGrid'
import products from '../data/products'

export default function Shop() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{ minHeight: '100vh', paddingTop: '72px' }}
    >
      <section style={{ paddingTop: '56px', paddingBottom: '80px' }}>
        <div className="container-main">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: '48px' }}
          >
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--secondary)',
              marginBottom: '16px',
            }}>
              ◆ FULL COLLECTION
            </div>

            <h1 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: '16px' }}>
              Aether Apparel <span className="gradient-text">& Gear</span>
            </h1>

            <p style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '1.1rem',
              lineHeight: 1.6,
              color: 'var(--on-surface-variant)',
              maxWidth: '640px',
            }}>
              High-performance technical wear and neural accessories designed for the urban pioneer.
              Merge aesthetic with augmented utility.
            </p>
          </motion.div>

          {/* Product Grid */}
          <ProductGrid products={products} />
        </div>
      </section>
    </motion.div>
  )
}
