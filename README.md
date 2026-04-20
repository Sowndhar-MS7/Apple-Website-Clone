🍎 Apple India Website Clone
A pixel-perfect static clone of the Apple India website built with React, Vite, and Tailwind CSS. This project replicates the component-based architecture, visual design, and layout of Apple's official homepage.
---

📸 Preview
> A static, visually accurate clone featuring the Apple navbar, hero section, product cards, services section, and footer — all built as reusable React components.
---

🚀 Tech Stack
Technology	Purpose
React 18	     - UI component library
Vite 4	         - Build tool and dev server
Tailwind CSS 3   - Utility-first styling
JavaScript (JSX) -	Component logic
---

📁 Project Structure
```
apple-clone/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── Components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── Section.jsx
        ├── Button.jsx
        └── Footer.jsx
```
---
🧩 Components
`Nav.jsx`
Replicates the Apple sticky navigation bar with:
Apple logo SVG
All navigation links (Store, Mac, iPad, iPhone, Watch, Vision, AirPods, etc.)
Search and Bag icons
Frosted-glass dark background effect

`Hero.jsx`
Full-width hero section featuring:
Product headline and subtitle
Primary "Learn more" and secondary "Buy" CTA buttons
Real Apple product image from Apple's CDN

`Section.jsx`
Reusable product card component with:
Support for `dark`, `light`, and `blue` themes
Eyebrow text, title, subtitle, and CTA links
Real Apple product photography
Rounded card layout matching Apple's grid

`Button.jsx`
Reusable button component with multiple variants:
`primary` — Blue filled pill button
`secondary` — Ghost/text style
`link` — Inline text link
`white` — White text for dark backgrounds
`dark` — Dark text for light backgrounds

`Footer.jsx`
Multi-column footer matching Apple's layout with:
Shop and Learn, Services, Account, About Apple columns
Copyright notice and legal links
---

🎨 Design Highlights
Typography: Uses `-apple-system, BlinkMacSystemFont, Helvetica Neue` — the same font stack as Apple.com
Color Palette: Apple's exact colors — `#1d1d1f` (dark), `#f5f5f7` (light gray), `#0071e3` (blue), `#86868b` (muted gray)
Layout: CSS Grid-based two-column product card layout with `18px` border radius
Images: Real Apple product images served from Apple's official Store CDN
Navigation: Sticky navbar with `rgba(22,22,23,0.92)` frosted glass background
---

📌 Features
[x] Sticky navigation bar
[x] Hero section with product image
[x] 2-column product card grid (iPhone, MacBook Air, iPad Pro, Apple Watch)
[x] Real Apple CDN product images
[x] Reusable Button component with multiple variants
[x] Multi-column footer
[x] Component-based architecture
[x] Responsive layout
---

🔮 Future Improvements
[ ] Add mobile responsive navigation (hamburger menu)
[ ] Implement React Router for multiple pages
[ ] Add scroll animations and transitions
[ ] Build out individual product pages
[ ] Add an accessories and services section
[ ] Dark/light mode toggle
---
link- https://sowndhar-ms7.github.io/Apple-Website-Clone/

