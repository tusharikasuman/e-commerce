import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductViewer from '../components/ProductViewer'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', paddingTop: '72px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: '24px' }}>Product Not Found</h1>
          <Link to="/shop" className="btn-primary" style={{ textDecoration: 'none' }}>Back to Shop</Link>
        </div>
      </div>
    )
  }

  const related = products.filter((p) => p.id !== id).slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Breadcrumb */}
      <div style={{ paddingTop: '88px', paddingBottom: '8px' }}>
        <div className="container-main">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'var(--outline)', transition: 'color 0.2s' }}>Home</Link>
            <span style={{ color: 'var(--outline-variant)' }}>/</span>
            <Link to="/shop" style={{ textDecoration: 'none', color: 'var(--outline)', transition: 'color 0.2s' }}>Shop</Link>
            <span style={{ color: 'var(--outline-variant)' }}>/</span>
            <span style={{ color: 'var(--on-surface-variant)' }}>{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Viewer */}
      <ProductViewer product={product} />

      {/* Related Products */}
      <section style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div className="container-main">
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
            fontWeight: 700,
            color: 'var(--on-surface)',
            marginBottom: '40px',
          }}>
            Related <span className="gradient-text">Products</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '32px' }}>
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
