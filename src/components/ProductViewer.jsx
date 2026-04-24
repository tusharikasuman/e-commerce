import { useState, useRef, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import useCartStore from '../store'

function CursorLight({ intensity }) {
  const lightRef = useRef()
  const { viewport } = useThree()
  useFrame(({ pointer }) => {
    if (lightRef.current) {
      lightRef.current.position.x = (pointer.x * viewport.width) / 2
      lightRef.current.position.y = (pointer.y * viewport.height) / 2
    }
  })
  return <pointLight ref={lightRef} position={[0, 0, 4]} intensity={intensity} color="#4d8eff" distance={12} />
}

function DetailModel({ geometryType, geometryArgs, materialProps, wireframe, materialColor, autoRotate }) {
  const meshRef = useRef()
  const geometry = (() => {
    switch (geometryType) {
      case 'torusKnot': return new THREE.TorusKnotGeometry(...geometryArgs)
      case 'octahedron': return new THREE.OctahedronGeometry(...geometryArgs)
      case 'icosahedron': return new THREE.IcosahedronGeometry(...geometryArgs)
      case 'dodecahedron': return new THREE.DodecahedronGeometry(...geometryArgs)
      case 'torus': return new THREE.TorusGeometry(...geometryArgs)
      case 'sphere': return new THREE.SphereGeometry(...geometryArgs)
      default: return new THREE.TorusKnotGeometry(...geometryArgs)
    }
  })()
  useFrame((state, delta) => {
    if (!meshRef.current) return
    if (autoRotate) meshRef.current.rotation.y += delta * 0.3
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.1
  })
  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={materialColor || materialProps.color} emissive={materialProps.emissive} emissiveIntensity={0.4} roughness={materialProps.roughness} metalness={materialProps.metalness} wireframe={wireframe} side={THREE.FrontSide} />
    </mesh>
  )
}

export default function ProductViewer({ product }) {
  const addToCart = useCartStore((s) => s.addToCart)
  const [lightIntensity, setLightIntensity] = useState(1)
  const [wireframe, setWireframe] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)
  const [activeColor, setActiveColor] = useState(null)

  const colorOptions = [
    { label: 'Default', value: null },
    { label: 'Neon Blue', value: '#4d8eff' },
    { label: 'Teal', value: '#44e2cd' },
    { label: 'Purple', value: '#a956f8' },
    { label: 'Gold', value: '#f7be1d' },
  ]

  const panelStyle = {
    borderRadius: '16px',
    padding: '28px',
    background: 'rgba(31,31,33,0.5)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.06)',
  }

  const labelStyle = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '0.65rem',
    fontWeight: 600,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--outline)',
  }

  return (
    <div style={{ background: 'var(--surface)' }}>
      <div className="container-main" style={{ paddingTop: '16px', paddingBottom: '32px' }}>
        <div className="viewer-grid">
          {/* 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="viewer-canvas-wrapper"
          >
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: '300px', height: '300px', borderRadius: '50%', pointerEvents: 'none',
              background: `radial-gradient(circle, ${product.color}20 0%, transparent 70%)`, filter: 'blur(50px)',
            }} />

            <Suspense fallback={
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: `2px solid ${product.color}`, borderTopColor: 'transparent', animation: 'rotate-slow 1s linear infinite' }} />
              </div>
            }>
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }} shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }} style={{ width: '100%', height: '100%' }}>
                <ambientLight intensity={0.25} color="#bec6e0" />
                <directionalLight position={[5, 5, 5]} intensity={lightIntensity} color="#ffffff" castShadow />
                <directionalLight position={[-3, 2, -3]} intensity={0.3} color="#4d8eff" />
                <CursorLight intensity={lightIntensity * 0.5} />
                <Environment preset="city" environmentIntensity={0.3} />
                <OrbitControls enablePan enableZoom enableRotate dampingFactor={0.08} enableDamping minDistance={2.5} maxDistance={10} />
                <DetailModel geometryType={product.geometryType} geometryArgs={product.geometryArgs} materialProps={product.materialProps} wireframe={wireframe} materialColor={activeColor} autoRotate={autoRotate} />
              </Canvas>
            </Suspense>

            <div className="viewer-hud-top">● INTERACTIVE 3D</div>
            <div className="viewer-hud-bottom">SCROLL TO ZOOM • DRAG TO ROTATE</div>
          </motion.div>

          {/* Info + Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {/* Product Info */}
            <div style={panelStyle}>
              <div style={{ ...labelStyle, color: product.color, marginBottom: '12px' }}>{product.category}</div>
              <h1 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700, lineHeight: 1.2, color: 'var(--on-surface)', marginBottom: '12px' }}>
                {product.name}
              </h1>
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.925rem', lineHeight: 1.6, color: 'var(--on-surface-variant)', marginBottom: '24px' }}>
                {product.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div>
                  <div style={{ ...labelStyle, marginBottom: '4px' }}>TOTAL PRICE</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '2rem', fontWeight: 800, color: 'var(--on-surface)' }}>${product.price.toFixed(2)}</div>
                </div>
                {product.tags?.[0] && (
                  <span style={{ ...labelStyle, fontSize: '0.6rem', padding: '6px 16px', borderRadius: '9999px', background: `${product.color}15`, color: product.color, border: `1px solid ${product.color}30` }}>{product.tags[0]}</span>
                )}
              </div>
              <button className="btn-primary" onClick={() => addToCart(product)} id="detail-add-to-cart" style={{ width: '100%', justifyContent: 'center', padding: '14px 28px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></svg>
                Add to Cart
              </button>
            </div>

            {/* 3D Controls */}
            <div style={panelStyle}>
              <div style={{ ...labelStyle, marginBottom: '20px' }}>3D CONTROLS</div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.875rem', color: 'var(--on-surface-variant)' }}>Light Intensity</span>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.8rem', fontWeight: 600, color: 'var(--on-surface)' }}>{(lightIntensity * 100).toFixed(0)}%</span>
                </div>
                <input type="range" min="0" max="3" step="0.1" value={lightIntensity} onChange={(e) => setLightIntensity(parseFloat(e.target.value))} className="range-slider" id="light-slider" />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                {[
                  { label: 'Wireframe', active: wireframe, onClick: () => setWireframe(!wireframe), id: 'wireframe-toggle' },
                  { label: 'Auto Rotate', active: autoRotate, onClick: () => setAutoRotate(!autoRotate), id: 'autorotate-toggle' },
                ].map((btn) => (
                  <button key={btn.label} onClick={btn.onClick} id={btn.id} style={{
                    flex: 1, padding: '10px 0', borderRadius: '8px', cursor: 'pointer',
                    fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                    background: btn.active ? 'rgba(77,142,255,0.15)' : 'rgba(31,31,33,0.6)',
                    border: `1px solid ${btn.active ? '#4d8eff' : 'var(--outline-variant)'}`,
                    color: btn.active ? '#4d8eff' : 'var(--on-surface-variant)',
                    transition: 'all 0.3s',
                  }}>{btn.label}</button>
                ))}
              </div>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.875rem', color: 'var(--on-surface-variant)' }}>Material Color</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {colorOptions.map((c) => (
                  <button key={c.label} onClick={() => setActiveColor(c.value)} title={c.label} id={`color-${c.label.toLowerCase().replace(' ', '-')}`} style={{
                    width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer',
                    background: c.value || product.materialProps.color,
                    border: `2px solid ${(activeColor === c.value) ? '#fff' : 'rgba(255,255,255,0.1)'}`,
                    boxShadow: (activeColor === c.value) ? `0 0 16px ${c.value || product.color}60` : 'none',
                    transition: 'all 0.3s',
                  }} />
                ))}
              </div>
            </div>

            {/* Specs */}
            <div style={panelStyle}>
              <div style={{ ...labelStyle, marginBottom: '16px' }}>SPECIFICATIONS</div>
              {[
                { label: 'Rendering', value: 'PBR Standard' },
                { label: 'Shading', value: 'Phong + PBR' },
                { label: 'Projection', value: 'Perspective' },
                { label: 'Hidden Surface', value: 'Depth Buffer + Back-face Culling' },
              ].map((spec, i, arr) => (
                <div key={spec.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0',
                  borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                }}>
                  <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.85rem', color: 'var(--on-surface-variant)' }}>{spec.label}</span>
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.8rem', fontWeight: 600, color: 'var(--on-surface)' }}>{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
