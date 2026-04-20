import React from 'react'

export default function Nav() {
  const links = ['Store','Mac','iPad','iPhone','Watch','Vision','AirPods','Entertainment','Accessories','Support']
  return (
    <nav style={{background:'rgba(22,22,23,0.92)',position:'sticky',top:0,zIndex:50}}>
      <div style={{maxWidth:'980px',margin:'0 auto',padding:'0 16px',height:'44px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <a href="#" style={{display:'flex'}}>
          <svg viewBox="0 0 814 1000" style={{width:'18px',height:'22px',fill:'#f5f5f7'}}>
            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-127.4C55.7 744.6 20 594.5 20 452.4c0-214.1 139.6-327.3 276.8-327.3 70.7 0 129.5 46.4 173.1 46.4 42.8 0 109.2-49 187.9-49 30.1 0 108.2 2.6 164.5 103.2zm-234.4-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
          </svg>
        </a>
        <ul style={{display:'flex',listStyle:'none',margin:0,padding:0}}>
          {links.map(link => (
            <li key={link}>
              <a href="#" style={{color:'#f5f5f7',fontSize:'12px',padding:'0 10px',lineHeight:'44px',display:'block',textDecoration:'none',whiteSpace:'nowrap'}}>
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div style={{display:'flex',gap:'16px'}}>
          <a href="#" style={{color:'#f5f5f7',textDecoration:'none',fontSize:'14px'}}>Search</a>
          <a href="#" style={{color:'#f5f5f7',textDecoration:'none',fontSize:'14px'}}>Bag</a>
        </div>
      </div>
    </nav>
  )
}