import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [tiltStyle, setTiltStyle] = useState({});
  const [isAdded, setIsAdded] = useState(false);
  const cardRef = useRef(null);
  const wished = isInWishlist(product.id);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04,1.04,1.04)`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
    });
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, product.sizes[0], product.colors[0]);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        {/* FRONT */}
        <div
          ref={cardRef}
          className="flip-card-front product-card-front"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ ...tiltStyle, transition: tiltStyle.transition || 'transform 0.15s ease' }}
        >
          {/* Badges */}
          <div className="card-badges">
            {product.isNew && <span className="badge badge-new">New</span>}
            {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
            {product.stock <= 6 && <span className="badge badge-low">Low Stock</span>}
          </div>

          {/* Wishlist */}
          <motion.button
            className={`wishlist-btn ${wished ? 'wished' : ''}`}
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            aria-label="Toggle wishlist"
          >
            <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
          </motion.button>

          {/* Product Image */}
          <Link to={`/product/${product.id}`} className="card-image-link">
            <div className="card-image-wrapper">
              <img
                src={product.image}
                alt={product.name}
                className="card-image"
                loading="lazy"
              />
              <div className="card-image-overlay">
                <Eye size={20} />
                <span>Quick View</span>
              </div>
            </div>
          </Link>

          {/* Product Info */}
          <div className="card-info">
            <div className="card-brand">{product.brand}</div>
            <Link to={`/product/${product.id}`}>
              <h3 className="card-name">{product.name}</h3>
            </Link>
            <div className="card-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'} stroke="#F59E0B" />
                ))}
              </div>
              <span className="card-reviews">({product.reviews})</span>
            </div>
            <div className="card-price-row">
              <span className="card-price">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span className="card-original-price">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            {/* Color Swatches */}
            <div className="card-colors">
              {product.colors.slice(0, 4).map((color, i) => (
                <span key={i} className="color-dot" style={{ background: color }} title={color} />
              ))}
            </div>
          </div>
        </div>

        {/* BACK — 3D Flip Back */}
        <div className="flip-card-back">
          <div className="flip-back-content">
            <img src={product.image} alt={product.name} className="flip-back-image" />
            <h3 className="flip-back-name">{product.name}</h3>
            <p className="flip-back-desc">{product.description.slice(0, 90)}...</p>
            <div className="flip-back-price">${product.price.toFixed(2)}</div>
            <div className="flip-back-sizes">
              {product.sizes.slice(0, 5).map(size => (
                <span key={size} className="flip-size-chip">{size}</span>
              ))}
            </div>
            <div className="flip-back-actions">
              <motion.button
                onClick={handleAddToCart}
                className="flip-add-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait">
                  {isAdded ? (
                    <motion.span key="added" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                      ✓ Added!
                    </motion.span>
                  ) : (
                    <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="btn-inner">
                      <ShoppingCart size={16} /> Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
              <Link to={`/product/${product.id}`} className="flip-view-btn">
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
