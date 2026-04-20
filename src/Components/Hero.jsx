import React from 'react'

export default function Hero() {
  return (
    <section style={{ background: '#000', textAlign: 'center', padding: '60px 20px 0', overflow: 'hidden' }}>
      <p style={{ fontSize: '17px', color: '#86868b', marginBottom: '6px' }}>Introducing</p>
      <h1 style={{ fontSize: '72px', fontWeight: 700, color: '#f5f5f7', letterSpacing: '-3px', lineHeight: 1, marginBottom: '8px' }}>
        iPhone 16 Pro
      </h1>
      <p style={{ fontSize: '28px', fontWeight: 300, color: '#86868b', marginBottom: '24px' }}>
        Hello, Apple Intelligence.
      </p>
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '40px' }}>
        <a href="#" style={{ background: '#0071e3', color: '#fff', borderRadius: '980px', padding: '12px 24px', fontSize: '17px', textDecoration: 'none' }}>
          Learn more
        </a>
        <a href="#" style={{ color: '#2997ff', borderRadius: '980px', padding: '12px 24px', fontSize: '17px', textDecoration: 'none' }}>
          Buy
        </a>
      </div>
      <img
        src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone16pro-digitalmat-gallery-1-202409?wid=728&hei=666&fmt=p-jpg&qlt=95&.v=1725478228284"
        alt="iPhone 16 Pro"
        style={{ width: '100%', maxWidth: '600px', display: 'block', margin: '0 auto' }}
      />
    </section>
  )
}