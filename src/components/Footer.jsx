import { Link } from 'react-router-dom'

export default function Footer() {
  const sections = [
    { title: 'Shop', links: [{ label: 'All Products', to: '/shop' }, { label: 'Neural', to: '/shop' }, { label: 'Optics', to: '/shop' }, { label: 'Hardware', to: '/shop' }] },
    { title: 'Company', links: [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/about' }, { label: 'Careers', to: '/about' }] },
    { title: 'Legal', links: [{ label: 'Privacy Policy', to: '/about' }, { label: 'Terms of Service', to: '/about' }, { label: 'Shipping', to: '/about' }] },
  ]

  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.04)', marginTop: '40px' }}>
      <div className="container-main" style={{ paddingTop: '56px', paddingBottom: '56px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #4d8eff, #a956f8)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                </svg>
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--on-surface)' }}>AETHERIS</span>
            </div>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.85rem', color: 'var(--outline)', lineHeight: 1.6, maxWidth: '280px' }}>
              Precision-engineered products for the next generation of digital pioneers.
            </p>
          </div>

          {/* Link Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.7rem', fontWeight: 600,
                letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', marginBottom: '20px',
              }}>
                {section.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} style={{
                      textDecoration: 'none', fontFamily: "'Manrope', sans-serif",
                      fontSize: '0.85rem', color: 'var(--outline)', transition: 'color 0.3s',
                    }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: '48px', paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
        }}>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '0.8rem', color: 'var(--outline-variant)' }}>
            © 2026 Aetheris Prime. All rights reserved.
          </p>
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.65rem', fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--outline-variant)',
          }}>
            Built with React • Three.js • Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
