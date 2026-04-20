import React from 'react'

export default function Section({ eyebrow, title, subtitle, theme, img }) {
  const isDark = theme === 'dark' || theme === 'blue'
  const bg = theme === 'dark' ? '#1d1d1f' : theme === 'blue' ? '#0a2a4a' : '#f5f5f7'
  const textColor = isDark ? '#f5f5f7' : '#1d1d1f'
  const subColor = isDark ? '#86868b' : '#6e6e73'

  return (
    <div style={{ background: bg, borderRadius: '18px', overflow: 'hidden', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '50px 30px 0', textAlign: 'center' }}>
      <div>
        <p style={{ fontSize: '15px', fontWeight: 600, color: textColor, marginBottom: '4px' }}>{eyebrow}</p>
        <h2 style={{ fontSize: '44px', fontWeight: 700, color: textColor, letterSpacing: '-1.5px', marginBottom: '8px' }}>{title}</h2>
        <p style={{ fontSize: '17px', fontWeight: 300, color: subColor, marginBottom: '16px' }}>{subtitle}</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <a href="#" style={{ color: '#2997ff', fontSize: '17px', textDecoration: 'none' }}>Learn more</a>
          <a href="#" style={{ color: '#2997ff', fontSize: '17px', textDecoration: 'none' }}>Buy</a>
        </div>
      </div>
      <img
        src={img}
        alt={title}
        style={{ width: '100%', maxWidth: '380px', marginTop: '30px', display: 'block', objectFit: 'contain' }}
      />
    </div>
  )
}