import { useRef, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import Scene3D from './Scene3D'
import ProductModel from './ProductModel'

function HeroModel() {
  return (
    <ProductModel
      geometryType="torusKnot"
      geometryArgs={[1.2, 0.4, 200, 40]}
      materialProps={{
        color: '#4d8eff',
        emissive: '#1a2a5a',
        roughness: 0.1,
        metalness: 0.95,
      }}
      autoRotate
      floatAnimation
    />
  )
}

export default function Hero() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section
      ref={ref}
      className="relative flex items-center overflow-hidden"
      id="hero-section"
      style={{ paddingTop: '72px', minHeight: '100vh' }}
    >
      {/* Background gradient layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: '900px',
            height: '900px',
            background: 'radial-gradient(circle, rgba(77,142,255,0.25) 0%, transparent 70%)',
            opacity: 0.3,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: '25%',
            right: '15%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(169,86,248,0.3) 0%, transparent 70%)',
            opacity: 0.15,
          }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.03,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: '48px', minHeight: 'calc(100vh - 72px)' }}>
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ paddingTop: '40px', paddingBottom: '40px' }}
          >
            <div className="text-label-caps" style={{ color: 'var(--secondary)', marginBottom: '20px' }}>
              ◆ IMMERSIVE 3D EXPERIENCE
            </div>

            <h1 className="text-display-xl" style={{ color: 'var(--on-surface)', marginBottom: '24px' }}>
              Experience Products{' '}
              <span className="gradient-text">in 3D</span>
            </h1>

            <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: '40px', maxWidth: '520px', lineHeight: '1.7' }}>
              Manipulate, customize, and explore every detail of our precision-engineered
              collection through our immersive spatial interface.
            </p>

            <div className="flex flex-wrap" style={{ gap: '16px', marginBottom: '56px' }}>
              <Link to="/shop" className="btn-primary no-underline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                </svg>
                Explore Collection
              </Link>
              <Link to="/shop" className="btn-secondary no-underline">
                View in 3D
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex" style={{ gap: '48px' }}>
              {[
                { value: '120+', label: 'PRODUCTS' },
                { value: '60FPS', label: 'RENDERING' },
                { value: '4K', label: 'TEXTURES' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--on-surface)', marginBottom: '4px' }}>
                    {stat.value}
                  </div>
                  <div className="text-label-caps" style={{ color: 'var(--outline)', fontSize: '0.65rem' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative"
            style={{ height: '560px' }}
          >
            {/* Glow behind canvas */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                width: '380px',
                height: '380px',
                background: 'radial-gradient(circle, rgba(77,142,255,0.25) 0%, transparent 70%)',
                filter: 'blur(50px)',
              }}
            />

            <Suspense fallback={null}>
              <Scene3D cameraPosition={[0, 0, 4.5]} fov={50} style={{ width: '100%', height: '100%' }}>
                <HeroModel />
              </Scene3D>
            </Suspense>

            {/* Floating HUD elements */}
            <div
              className="absolute glass animate-float rounded-full"
              style={{ top: '24px', right: '24px', padding: '8px 16px', color: 'var(--secondary)', fontSize: '11px', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              ● LIVE 3D
            </div>
            <div
              className="absolute glass animate-float rounded-lg"
              style={{ bottom: '32px', left: '24px', padding: '8px 16px', color: 'var(--outline)', fontSize: '10px', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', animationDelay: '1.5s' }}
            >
              DRAG TO ROTATE
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
