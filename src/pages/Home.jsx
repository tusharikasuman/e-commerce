import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import products from '../data/products'

export default function Home() {
  const featured = products.slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />

      {/* Featured Products Section */}
      <section id="featured-section" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '56px' }}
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
              ◆ CURATED SELECTION
            </div>

            <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: '16px' }}>
              Featured <span className="gradient-text">Collection</span>
            </h2>

            <p style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '1.1rem',
              lineHeight: 1.6,
              color: 'var(--on-surface-variant)',
              maxWidth: '600px',
              margin: '0 auto',
            }}>
              Hyper-performance neural interfaces. Precision engineered modules for the next generation of digital symbiosis.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '32px' }}>
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container-main">
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, var(--outline-variant), transparent)' }} />
      </div>

      {/* Graphics Concepts Section */}
      <section id="concepts-section" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '56px' }}
          >
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--tertiary)',
              marginBottom: '16px',
            }}>
              ◆ TECHNOLOGY
            </div>

            <h2 className="text-headline-lg" style={{ color: 'var(--on-surface)', marginBottom: '0' }}>
              Powered by <span style={{ color: 'var(--tertiary)' }}>Advanced Graphics</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {[
              { icon: '⟐', title: '3D Transformations', desc: 'Real-time rotation, translation, and scaling with matrix operations.', color: '#4d8eff' },
              { icon: '◎', title: 'Perspective Projection', desc: 'Realistic depth rendering through configurable perspective camera pipeline.', color: '#44e2cd' },
              { icon: '◈', title: 'Phong Illumination', desc: 'Ambient, diffuse, and specular lighting with PBR material shading.', color: '#ddb7ff' },
              { icon: '▣', title: 'Hidden Surface Removal', desc: 'Depth buffer and back-face culling for optimal rendering.', color: '#f7be1d' },
              { icon: '◇', title: 'Texture Mapping', desc: 'PBR materials with metalness, roughness, and environment reflections.', color: '#03c6b2' },
              { icon: '△', title: 'Animation Pipeline', desc: 'Keyframing, spring interpolation, and easing functions at 60fps.', color: '#a956f8' },
            ].map((concept, i) => (
              <motion.div
                key={concept.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  padding: '28px',
                  borderRadius: '16px',
                  background: 'rgba(31,31,33,0.4)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
                }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '16px', color: concept.color }}>{concept.icon}</div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--on-surface)',
                  marginBottom: '8px',
                }}>
                  {concept.title}
                </h3>
                <p style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                  color: 'var(--on-surface-variant)',
                }}>
                  {concept.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
