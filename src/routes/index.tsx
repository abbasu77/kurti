import { createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: JoyVibeHome,
})

function JoyVibeHome() {
  return (
    <div style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', minHeight: '100vh' }}>
      {/* Sticky Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'white',
          boxShadow: '0 2px 16px rgba(255,107,107,0.12)',
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 64,
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 800, color: '#ff6b6b', letterSpacing: '-0.5px' }}>
            🎉 KURTi
          </span>
          <nav style={{ display: 'flex', gap: 28 }}>
            {['Home', 'Shop', 'About', 'Contact'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: '#555',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: 15,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = '#ff6b6b')}
                onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = '#555')}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        style={{
          textAlign: 'center',
          padding: '80px 24px 64px',
        }}
      >
        <div className="animate-bounce-slow" style={{ display: 'inline-block', marginBottom: 24 }}>
          <span style={{ fontSize: 64 }}>🎉</span>
        </div>
        <h1
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            color: 'white',
            textShadow: '0 2px 12px rgba(255,107,107,0.4)',
            marginBottom: 16,
            lineHeight: 1.15,
          }}
        >
          Animate Your Joy! ✨
        </h1>
        <p
          style={{
            fontSize: 18,
            color: 'rgba(255,255,255,0.9)',
            maxWidth: 520,
            margin: '0 auto 32px',
            lineHeight: 1.7,
          }}
        >
          Discover playful products designed to spark creativity, spread smiles, and bring color to your everyday life.
        </p>
        <a
          href="#products"
          className="btn-coral"
          style={{
            display: 'inline-block',
            padding: '14px 36px',
            borderRadius: 50,
            fontWeight: 700,
            fontSize: 17,
            textDecoration: 'none',
            boxShadow: '0 6px 24px rgba(255,107,107,0.35)',
          }}
        >
          Shop Now 🚀
        </a>
      </section>

      {/* Featured Products */}
      <section id="products" style={{ padding: '16px 24px 80px' }}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: 32,
            fontWeight: 800,
            color: 'white',
            marginBottom: 40,
            textShadow: '0 2px 8px rgba(255,107,107,0.3)',
          }}
        >
          Featured Products 🛍️
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 28,
            maxWidth: 1000,
            margin: '0 auto',
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              style={{
                background: 'white',
                borderRadius: 20,
                padding: 28,
                boxShadow: '0 8px 24px rgba(255,107,107,0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div className="animate-float" style={{ fontSize: 56, marginBottom: 16 }}>
                {product.emoji}
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#333', marginBottom: 10 }}>
                {product.name}
              </h3>
              <p style={{ color: '#777', fontSize: 14, lineHeight: 1.6, marginBottom: 20, flexGrow: 1 }}>
                {product.shortDescription}
              </p>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#ff6b6b', marginBottom: 18 }}>
                ${(product.price / 100).toFixed(2)}
              </div>
              <button
                className="btn-coral"
                style={{
                  width: '100%',
                  padding: '12px 0',
                  borderRadius: 12,
                  border: 'none',
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: 'pointer',
                }}
              >
                Add to Cart 🛒
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: '#1a1a2e',
          color: '#aaa',
          textAlign: 'center',
          padding: '28px 24px',
          fontSize: 14,
        }}
      >
        <span style={{ color: '#ff6b6b', fontWeight: 700 }}>🎉 KURTi</span>
        {' — '}© {new Date().getFullYear()} All rights reserved. Spread the joy! ✨
      </footer>
    </div>
  )
}
