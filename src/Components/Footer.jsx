import React from 'react'

const cols = [
  { heading: 'Shop and Learn', links: ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods', 'Accessories'] },
  { heading: 'Services', links: ['Apple Music', 'Apple TV+', 'Apple Arcade', 'iCloud', 'Apple One'] },
  { heading: 'Account', links: ['Manage Apple Account', 'Apple Store Account', 'iCloud.com'] },
  { heading: 'About Apple', links: ['Newsroom', 'Leadership', 'Careers', 'Investors', 'Contact Apple'] },
]

export default function Footer() {
  return (
    <footer style={{ background: '#f5f5f7', borderTop: '1px solid #d2d2d7', marginTop: '40px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px 20px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
        {cols.map(col => (
          <div key={col.heading}>
            <h4 style={{ fontSize: '12px', fontWeight: 600, color: '#1d1d1f', marginBottom: '12px' }}>{col.heading}</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {col.links.map(link => (
                <li key={link} style={{ marginBottom: '8px' }}>
                  <a href="#" style={{ fontSize: '12px', color: '#6e6e73', textDecoration: 'none' }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '16px 20px', borderTop: '1px solid #d2d2d7' }}>
        <p style={{ fontSize: '12px', color: '#6e6e73' }}>Copyright 2025 Apple Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}