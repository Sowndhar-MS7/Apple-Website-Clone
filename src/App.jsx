import React from 'react'
import Nav from './Components/Nav.jsx'
import Hero from './Components/Hero.jsx'
import Section from './Components/Section.jsx'
import Footer from './Components/Footer.jsx'

const products = [
  {
    id: 1,
    eyebrow: 'New',
    title: 'iPhone 16 Pro',
    subtitle: 'Hello, Apple Intelligence.',
    theme: 'dark',
    img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone16pro-digitalmat-gallery-1-202409?wid=728&hei=666&fmt=p-jpg&qlt=95&.v=1725478228284',
  },
  {
    id: 2,
    eyebrow: 'New',
    title: 'MacBook Air',
    subtitle: 'Supercharged by M3.',
    theme: 'light',
    img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-config-20220606?wid=820&hei=498&fmt=jpeg&qlt=90&.v=1654122880566',
  },
  {
    id: 3,
    eyebrow: 'New',
    title: 'iPad Pro',
    subtitle: 'Impossibly thin. Incredibly powerful.',
    theme: 'blue',
    img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202405?wid=470&hei=556&fmt=png-alpha&.v=1713920820145',
  },
  {
    id: 4,
    eyebrow: 'Apple Watch',
    title: 'Series 10',
    subtitle: 'Thinnest Apple Watch ever.',
    theme: 'light',
    img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDY3ref_VW_34FR+watch-45-alum-midnight-nc-s10_VW_34FR_WF_CO+watch-face-45-nike-pride-s10_VW_34FR?wid=750&hei=712&trim=1&fmt=p-jpg&qlt=95&.v=1724174144468',
  },
]

export default function App() {
  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif' }}>
      <Nav />
      <Hero />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        {products.map(p => <Section key={p.id} {...p} />)}
      </div>
      <Footer />
    </div>
  )
}