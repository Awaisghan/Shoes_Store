import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck, RotateCcw, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

const MotionLink = motion(Link);

/* ──────────────────────────────────────────────────
   HERO SLIDES DATA
────────────────────────────────────────────────── */
const heroSlides = [
  {
    id: 1,
    bgText1: 'SOLE',
    bgText2: 'VERSE',
    subtitle: 'SOLEVERSE – ELITE RUNNER',
    img: '/src/assets/WhatsApp_Image_2026-06-28_at_05.33.54-removebg-preview.png',
    productId: 1,
    scale: 1.2,
    x: 0,
    y: 0,
    borderColor: '#ffeb3b', // Yellow
  },
  {
    id: 2,
    bgText1: 'TRAIL',
    bgText2: 'BLAZE',
    subtitle: 'SOLEVERSE – TRAIL MASTER',
    img: '/src/assets/photo-1747691875590-14db938e42d4-removebg-preview.png',
    productId: 5,
    scale: 2,
    x: 0,
    y: 0,
    borderColor: '#4caf50', // Green
  },
  {
    id: 3,
    bgText1: 'URBAN',
    bgText2: 'GLIDE',
    subtitle: 'SOLEVERSE – STREET CLASSIC',
    img: '/src/assets/photo-1525966222134-fcfa99b8ae77-removebg-preview.png',
    productId: 2,
    scale: 2,
    x: 2.7,
    y: 3.90,
    borderColor: '#ff9800', // Orange
  },
];

/* ──────────────────────────────────────────────────
   ANIMATED COUNTER
────────────────────────────────────────────────── */
const Counter = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true);
        let current = 0;
        const step = end / 60;
        const timer = setInterval(() => {
          current += step;
          if (current >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, 22);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, started]);

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">{count.toLocaleString()}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

/* ──────────────────────────────────────────────────
   MAIN HOME
────────────────────────────────────────────────── */
const Home = () => {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const slide = heroSlides[activeSlide];

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => goNext(), 5000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  const goPrev = () => {
    setDirection(-1);
    setActiveSlide(i => (i - 1 + heroSlides.length) % heroSlides.length);
  };
  const goNext = () => {
    setDirection(1);
    setActiveSlide(i => (i + 1) % heroSlides.length);
  };

  // 3D Promo Banner Tilt State
  const bannerRef = useRef(null);
  const [bannerTilt, setBannerTilt] = useState({});

  const handleBannerMouseMove = (e) => {
    const card = bannerRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;
    setBannerTilt({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out',
    });
  };

  const handleBannerMouseLeave = () => {
    setBannerTilt({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
    });
  };

  const featured = products.filter(p => p.isFeatured).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  const categories = [
    { name: 'Running', tag: 'Performance', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', link: '/shop?category=Running' },
    { name: 'Casual', tag: 'Everyday Style', img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80', link: '/shop?category=Casual' },
    { name: 'Trail', tag: 'Adventure', img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80', link: '/shop?category=Trail' },
    { name: 'Lifestyle', tag: 'Street Fashion', img: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&q=80', link: '/shop?category=Lifestyle' },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? 120 : -120, opacity: 0, scale: 0.85 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d) => ({ x: d > 0 ? -120 : 120, opacity: 0, scale: 0.85 }),
  };

  const textVariants = {
    enter: (d) => ({ y: d > 0 ? 40 : -40, opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (d) => ({ y: d > 0 ? -40 : 40, opacity: 0 }),
  };

  return (
    <main className="home-page">

      {/* ═══════════════════════════════════════
          HERO SECTION — Reference Image Style
      ═══════════════════════════════════════ */}
      <section className="hero-section">
        {/* Big background watermark text */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`bg-${activeSlide}`}
            className="hero-bg-text"
            custom={direction}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <span className="bg-text-line1" style={{ WebkitTextStroke: `4.5px ${slide.borderColor}` }}>{slide.bgText1}</span>
            <span className="bg-text-line2" style={{ WebkitTextStroke: `4.5px ${slide.borderColor}` }}>{slide.bgText2}</span>
          </motion.div>
        </AnimatePresence>

        {/* Nike-style logo watermark */}
        <div className="hero-swoosh-watermark" aria-hidden="true">
          <svg viewBox="0 0 400 150" fill="none">
            <path d="M10,120 Q100,0 390,60" stroke="currentColor" strokeWidth="28" strokeLinecap="round" fill="none" opacity="0.08" />
          </svg>
        </div>

        {/* Center: Floating Shoe */}
        <div className="hero-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`shoe-${activeSlide}`}
              className="hero-shoe-container"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <motion.img
                src={slide.img}
                alt={slide.title}
                className="hero-shoe-img"
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  scale: slide.scale || 1,
                  marginLeft: slide.x || 0,
                  marginTop: slide.y || 0,
                }}
              />
              {/* Shoe glow */}
              <motion.div
                className="shoe-glow"
                animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Product Name + CTA */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`info-${activeSlide}`}
              className="hero-product-info"
              custom={direction}
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="hero-product-subtitle">{slide.subtitle}</p>
              <button
                className="hero-buy-btn"
                onClick={() => navigate(`/product/${slide.productId}`)}
              >
                SHOP NOW
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Arrow */}
        <motion.button
          className="hero-nav-btn hero-nav-prev"
          onClick={goPrev}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </motion.button>

        {/* Right Arrow */}
        <motion.button
          className="hero-nav-btn hero-nav-next"
          onClick={goNext}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </motion.button>

        {/* Dot indicators */}
        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === activeSlide ? 'active' : ''}`}
              onClick={() => { setDirection(i > activeSlide ? 1 : -1); setActiveSlide(i); }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CATEGORIES STRIP
      ═══════════════════════════════════════ */}
      <section className="categories-strip section-sm">
        <div className="container">
          <motion.div
            className="categories-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((cat, i) => {
              const isTouch = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
              return (
                <MotionLink
                  key={i}
                  to={cat.link}
                  className="category-card"
                  variants={cardVariants}
                  whileHover={isTouch ? {} : { y: -8, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="category-img-wrapper">
                    <img src={cat.img} alt={cat.name} className="category-img" />
                    <div className="category-overlay" />
                  </div>
                  <div className="category-info">
                    <span className="category-tag">{cat.tag}</span>
                    <h3 className="category-name">{cat.name}</h3>
                  </div>
                </MotionLink>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED PRODUCTS
      ═══════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-tag"><Star size={13} fill="currentColor" /> Featured</div>
            <h2 className="section-title">Best Sellers</h2>
            <p className="section-subtitle">Handpicked favorites loved by thousands of sneakerheads worldwide.</p>
          </motion.div>
          <motion.div className="products-grid" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
            {featured.map(product => (
              <motion.div key={product.id} variants={cardVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
          <div className="section-cta">
            <Link to="/shop" className="btn-outline">View All Products <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PROMO BANNER 3D
      ═══════════════════════════════════════ */}
      <section className="banner-section">
        <div className="container">
          <motion.div
            ref={bannerRef}
            className="promo-banner card promo-banner-3d"
            onMouseMove={handleBannerMouseMove}
            onMouseLeave={handleBannerMouseLeave}
            style={bannerTilt}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* 3D Background Watermark & Lighting */}
            <div className="promo-3d-bg-text" aria-hidden="true">30% OFF</div>
            <div className="promo-3d-ring ring-1" />
            <div className="promo-3d-ring ring-2" />
            <div className="promo-glow" />

            <div className="promo-content promo-3d-layer-fg">
              <div className="section-tag promo-tag-3d">
                <Zap size={14} className="tag-icon-pulse" /> Limited Flash Sale
              </div>
              <h2 className="promo-title">
                Up to <span className="promo-highlight-3d">30% Off</span><br />
                New Season Drops
              </h2>
              <p className="promo-text">
                Upgrade your rotation with precision engineering and iconic style. Unbeatable prices for a limited time only.
              </p>
              <div className="promo-actions-3d">
                <Link to="/shop" className="btn-primary promo-btn-3d">
                  Explore Sale <ArrowRight size={18} />
                </Link>
                <span className="promo-countdown-badge">🔥 Ends Soon</span>
              </div>
            </div>

            <div className="promo-visual promo-3d-layer-shoe">
              {/* Floating 3D Badge */}
              <motion.div
                className="promo-badge-3d"
                animate={{ y: [0, -10, 0], rotate: [-2, 3, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="badge-percent">30%</span>
                <span className="badge-label">OFF NOW</span>
              </motion.div>

              <motion.img
                src="/src/assets/photo-1525966222134-fcfa99b8ae77-removebg-preview.png"
                alt="3D Sale Sneaker"
                className="promo-img-3d"
                animate={{
                  y: [0, -18, 0],
                  rotateZ: [-3, 2, -3],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="promo-shoe-shadow-3d" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NEW ARRIVALS
      ═══════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <motion.div className="section-header" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="section-tag"><Zap size={13} /> Fresh Drops</div>
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">The latest additions to our collection, just landed.</p>
          </motion.div>
          <motion.div className="products-grid" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
            {newArrivals.map(product => (
              <motion.div key={product.id} variants={cardVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          STATS
      ═══════════════════════════════════════ */}
      <section className="stats-section section-sm">
        <div className="container">
          <div className="stats-grid">
            <Counter end={50000} suffix="+" label="Happy Customers" />
            <Counter end={200} suffix="+" label="Shoe Styles" />
            <Counter end={15} suffix="+" label="Premium Brands" />
            <Counter end={98} suffix="%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BRANDS
      ═══════════════════════════════════════ */}
      <section className="brands-section section-sm">
        <div className="container">
          <p className="brands-label">Trusted brands in our collection</p>
          <div className="brands-strip">
            {['Nike', 'Adidas', 'New Balance', 'Puma', 'Reebok', 'Vans', 'Salomon', 'On Running'].map(brand => (
              <motion.span key={brand} className="brand-name" whileHover={{ scale: 1.08 }}>
                {brand}
              </motion.span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
