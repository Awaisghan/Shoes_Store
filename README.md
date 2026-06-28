# SoleVerse 👟 — Premium 3D Shoe Store

A premium eCommerce shoe store built with **React + Vite** featuring stunning 3D effects, dark/light mode, and a complete shopping experience.

---

## 🚀 Live Demo
[View Live Site](https://soleverse.vercel.app) <!-- Update with your live URL -->

## 📁 GitHub Repository
[github.com/yourusername/soleverse](https://github.com/yourusername/soleverse) <!-- Update with your repo -->

---

## ✨ Features

### Required Features ✅
- **Responsive Design** — Works perfectly on mobile, tablet, and desktop
- **Clean Modern UI** — White/Silver (light) + Orange Neon (dark) color system
- **Product Search** — Real-time search across name, brand, category, and tags
- **Navigation** — Smooth animated navbar with glassmorphism effect
- **Contact Form** — Fully validated contact form with success animation
- **Footer** — Complete footer with links, newsletter, and social icons

### Bonus Features ✅
- **🛒 Shopping Cart** — Slide-in drawer with quantity control, remove items, and checkout
- **❤️ Wishlist** — Heart toggle to save favorite products with dedicated drawer
- **🔍 Product Filtering** — Filter by category, brand, price range + sort options
- **🌙 Dark Mode** — Full dark/light mode toggle with smooth transitions
- **✨ 3D Animations** — 3D floating shoe hero, card flip on hover, mouse tilt, parallax
- **🔎 SEO Optimized** — Meta tags, Open Graph, Twitter Card, semantic HTML

---

## 🏗️ Pages

| Page | Description |
|------|-------------|
| **Home** | 3D floating shoe hero, featured products, promo banner, stats counters |
| **Shop** | Full product grid with search, filters, sort, view modes |
| **Product Detail** | Image gallery, size/color selector, zoom effect, related products |
| **About** | Brand story, team cards with 3D hover, values grid, parallax images |
| **Contact** | Info cards, validated form, FAQ section |

---

## 🎨 Design System

### Colors
| Mode | Background | Primary | Accent | Text |
|------|-----------|---------|--------|------|
| Light | `#F8F9FA` | `#FFFFFF` | `#FF6B00` | `#1A1A1A` |
| Dark | `#0D0D1A` | `#1A1A2E` | `#FF9A4A` | `#FFFFFF` |

### 3D Effects
- **Hero Shoe** — Mouse parallax + floating animation
- **Promo Banner 3D** — Tilt-responsive mouse interactive 3D layout
- **Product Cards** — 3D tilt on hover + full flip to reveal back
- **Team Cards** — 3D perspective on hover
- **Scroll Animations** — Framer Motion whileInView transitions

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 + Vite | Core framework |
| React Router DOM | Client-side routing |
| Framer Motion | Animations & 3D effects |
| Lucide React | Icons |
| Context API | Cart, Wishlist, Theme state |
| CSS Custom Properties | Design tokens & theming |

---

## 📂 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── Footer.jsx / .css
│   ├── ProductCard.jsx / .css
│   ├── CartDrawer.jsx / .css
│   └── WishlistDrawer.jsx / .css
├── pages/
│   ├── Home.jsx / .css
│   ├── Shop.jsx / .css
│   ├── ProductDetail.jsx / .css
│   ├── About.jsx / .css
│   └── Contact.jsx / .css
├── context/
│   ├── ThemeContext.jsx
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── data/
│   └── products.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚡ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Size Range | Description |
|-----------|------------|-------------|
| Mini Mobile | `< 375px` | iPhone SE, small screens |
| Standard Mobile | `375px - 480px` | Modern phones |
| Large Mobile / Small Tablet | `480px - 768px` | Phablets |
| Tablet Portrait / iPad | `768px - 1023px` | Tablets |
| Tablet Landscape / Laptop | `1024px - 1279px` | Netbooks / Medium laptops |
| Desktop / Wide | `>= 1280px` | Large laptops, screens |
| Ultra-wide | `>= 1440px` | Big monitors |

---

## 🌐 Deployment

Deployed on **Vercel** — automatic deployments from GitHub.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

---

Built with ❤️ for the XdevFlow Web Development Internship Assessment.
