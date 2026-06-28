import React, { useState, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, ArrowLeft, Star, Truck, Shield, RotateCcw, ChevronLeft, ChevronRight, Share2, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
  const imgRef = useRef(null);

  if (!product) {
    return (
      <div className="not-found-page">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const wished = isInWishlist(product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    if (!selectedSize) {
      const sizeSection = document.getElementById('size-select');
      sizeSection?.scrollIntoView({ behavior: 'smooth' });
      sizeSection?.classList.add('shake');
      setTimeout(() => sizeSection?.classList.remove('shake'), 600);
      return;
    }
    addToCart(product, selectedSize, product.colors[selectedColor]);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const handleImgMouseMove = (e) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y, show: true });
  };

  const prevImg = () => setActiveImg(i => (i - 1 + product.images.length) % product.images.length);
  const nextImg = () => setActiveImg(i => (i + 1) % product.images.length);

  return (
    <main className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <motion.div className="breadcrumb" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={() => navigate(-1)} className="back-btn">
            <ArrowLeft size={16} /> Back
          </button>
          <span className="breadcrumb-sep">/</span>
          <Link to="/shop" className="breadcrumb-link">Shop</Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </motion.div>

        {/* Product Main */}
        <div className="product-main-grid">
          {/* Images */}
          <motion.div className="product-images" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            {/* Main Image */}
            <div
              className="main-img-wrapper"
              ref={imgRef}
              onMouseMove={handleImgMouseMove}
              onMouseLeave={() => setZoomPos(z => ({ ...z, show: false }))}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="main-product-img"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  style={zoomPos.show ? {
                    transform: `scale(1.15) translate(${(50 - zoomPos.x) * 0.2}px, ${(50 - zoomPos.y) * 0.2}px)`,
                    transition: 'transform 0.1s ease',
                  } : {}}
                />
              </AnimatePresence>

              {/* Badges */}
              <div className="detail-badges">
                {product.isNew && <span className="badge badge-new">New</span>}
                {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
              </div>

              {/* Nav Arrows */}
              {product.images.length > 1 && (
                <>
                  <button onClick={prevImg} className="img-nav-btn prev"><ChevronLeft size={20} /></button>
                  <button onClick={nextImg} className="img-nav-btn next"><ChevronRight size={20} /></button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="thumbnails">
                {product.images.map((img, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`thumb-btn ${activeImg === i ? 'active' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img src={img} alt={`View ${i + 1}`} />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div className="product-info" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="product-info-brand">{product.brand}</div>

            <h1 className="product-info-name">{product.name}</h1>

            <div className="product-rating-row">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'} stroke="#F59E0B" />
                ))}
              </div>
              <span className="product-rating-val">{product.rating}</span>
              <span className="product-reviews-count">({product.reviews} reviews)</span>
            </div>

            <div className="product-price-row">
              <span className="product-price">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="product-original-price">${product.originalPrice.toFixed(2)}</span>
                  <span className="product-discount-badge">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            {/* Color Selector */}
            <div className="selector-group">
              <label className="selector-label">
                Color: <span className="selector-value">{product.colors[selectedColor]}</span>
              </label>
              <div className="color-selector">
                {product.colors.map((color, i) => (
                  <motion.button
                    key={i}
                    className={`color-btn ${selectedColor === i ? 'active' : ''}`}
                    style={{ background: color }}
                    onClick={() => setSelectedColor(i)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Select color ${color}`}
                  >
                    {selectedColor === i && <Check size={12} color="#fff" />}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="selector-group" id="size-select">
              <div className="size-label-row">
                <label className="selector-label">
                  Size (US): {!selectedSize && <span className="size-hint">Please select a size</span>}
                </label>
              </div>
              <div className="size-selector">
                {product.sizes.map(size => (
                  <motion.button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="selector-group">
              <label className="selector-label">Quantity</label>
              <div className="qty-row">
                <div className="detail-qty-control">
                  <motion.button onClick={() => setQuantity(q => Math.max(1, q - 1))} whileTap={{ scale: 0.8 }} className="qty-btn">−</motion.button>
                  <span className="qty-val">{quantity}</span>
                  <motion.button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} whileTap={{ scale: 0.8 }} className="qty-btn">+</motion.button>
                </div>
                <span className="stock-info">{product.stock} left in stock</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="product-cta">
              <motion.button
                onClick={handleAddToCart}
                className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                disabled={isAdded}
              >
                <AnimatePresence mode="wait">
                  {isAdded ? (
                    <motion.span key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="cta-inner">
                      <Check size={20} /> Added to Cart!
                    </motion.span>
                  ) : (
                    <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="cta-inner">
                      <ShoppingCart size={20} /> Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                onClick={() => toggleWishlist(product)}
                className={`wishlist-cta-btn ${wished ? 'wished' : ''}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle wishlist"
              >
                <Heart size={22} fill={wished ? 'currentColor' : 'none'} />
              </motion.button>

              <motion.button className="share-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }} aria-label="Share product">
                <Share2 size={20} />
              </motion.button>
            </div>

            {/* Features */}
            <div className="product-features">
              {product.features.map((f, i) => (
                <div key={i} className="feature-tag">
                  <Check size={14} /> {f}
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="trust-item"><Truck size={18} /><span>Free Shipping</span></div>
              <div className="trust-item"><RotateCcw size={18} /><span>30-day Returns</span></div>
              <div className="trust-item"><Shield size={18} /><span>Authentic</span></div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="related-section">
            <div className="section-header">
              <div className="section-tag">You May Also Like</div>
              <h2 className="section-title">Related Products</h2>
            </div>
            <motion.div
              className="products-grid"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </motion.div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetail;
