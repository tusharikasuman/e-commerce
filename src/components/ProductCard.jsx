import { useState, useRef, useCallback, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Scene3D from './Scene3D'
import ProductModel from './ProductModel'
import useCartStore from '../store'

export default function ProductCard({ product, index = 0 }) {
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)
  const addToCart = useCartStore((s) => s.addToCart)

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -6, y: x * 6 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0 })
  }, [])

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div
          ref={cardRef}
          className="relative overflow-hidden cursor-pointer"
          style={{
            borderRadius: '16px',
            background: isHovered ? 'rgba(31,31,33,0.7)' : 'rgba(31,31,33,0.4)',
            backdropFilter: isHovered ? 'blur(30px)' : 'blur(20px)',
            WebkitBackdropFilter: isHovered ? 'blur(30px)' : 'blur(20px)',
            border: `1px solid rgba(255,255,255,${isHovered ? '0.12' : '0.06'})`,
            boxShadow: isHovered ? `0 0 40px ${product.color}22, 0 20px 60px rgba(0,0,0,0.4)` : '0 4px 20px rgba(0,0,0,0.2)',
            transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.02 : 1})`,
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          id={`product-card-${product.id}`}
        >
          {/* Tag Badge */}
          {product.tags?.[0] && (
            <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 20 }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  padding: '5px 12px',
                  borderRadius: '9999px',
                  background: product.tags[0] === 'Flagship' ? 'linear-gradient(135deg, #f7be1d, #ffd700)' : 'rgba(77,142,255,0.2)',
                  color: product.tags[0] === 'Flagship' ? '#000' : '#4d8eff',
                  border: product.tags[0] === 'Flagship' ? 'none' : '1px solid rgba(77,142,255,0.3)',
                }}
              >
                {product.tags[0]}
              </span>
            </div>
          )}

          {/* 3D Preview Canvas */}
          <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
            {/* Glow behind model */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${product.color}30 0%, transparent 70%)`,
                opacity: isHovered ? 1 : 0.4,
                filter: 'blur(25px)',
                transition: 'opacity 0.5s',
                pointerEvents: 'none',
              }}
            />
            <Suspense fallback={
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: `2px solid ${product.color}`, borderTopColor: 'transparent', animation: 'rotate-slow 1s linear infinite' }} />
              </div>
            }>
              <Scene3D cameraPosition={[0, 0, 4]} fov={40} style={{ width: '100%', height: '100%' }}>
                <ProductModel geometryType={product.geometryType} geometryArgs={product.geometryArgs} materialProps={product.materialProps} isHovered={isHovered} autoRotate floatAnimation />
              </Scene3D>
            </Suspense>
          </div>

          {/* Product Info */}
          <div style={{ padding: '20px 24px 24px' }}>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: product.color,
              marginBottom: '8px',
            }}>
              {product.category}
            </div>

            <h3 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.15rem',
              fontWeight: 700,
              color: 'var(--on-surface)',
              marginBottom: '8px',
              lineHeight: 1.3,
            }}>
              {product.name}
            </h3>

            <p style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '0.85rem',
              color: 'var(--on-surface-variant)',
              lineHeight: 1.5,
              marginBottom: '20px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.55em',
            }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--on-surface)',
              }}>
                ${product.price.toFixed(2)}
              </span>
              <button
                className="btn-primary"
                onClick={handleAddToCart}
                id={`add-to-cart-${product.id}`}
                style={{ padding: '8px 20px', fontSize: '0.7rem', gap: '6px' }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
