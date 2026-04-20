import React from 'react'

export default function Button({ label, href, variant }) {
  const styles = {
    primary: { background: '#0071e3', color: '#fff', borderRadius: '980px', padding: '12px 24px', fontSize: '17px', textDecoration: 'none', display: 'inline-block' },
    secondary: { color: '#2997ff', borderRadius: '980px', padding: '12px 24px', fontSize: '17px', textDecoration: 'none', display: 'inline-block' },
    link: { color: '#2997ff', fontSize: '15px', textDecoration: 'none', display: 'inline-block' },
  }
  return (
    <a href={href || '#'} style={styles[variant] || styles.link}>{label}</a>
  )
}