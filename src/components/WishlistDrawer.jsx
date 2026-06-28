import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import './WishlistDrawer.css';

const WishlistDrawer = () => {
  const { wishlistItems, removeFromWishlist, isWishlistOpen, setIsWishlistOpen } = useWishlist();
  const { addToCart } = useCart();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
          />
          <motion.div
            className="wishlist-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="drawer-header">
              <div className="drawer-title">
                <Heart size={22} />
                <span>Wishlist</span>
                {wishlistItems.length > 0 && <span className="drawer-count">{wishlistItems.length}</span>}
              </div>
              <motion.button
                onClick={() => setIsWishlistOpen(false)}
                className="drawer-close"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="drawer-body">
              {wishlistItems.length === 0 ? (
                <div className="drawer-empty">
                  <div className="empty-icon">💕</div>
                  <h3>Your wishlist is empty</h3>
                  <p>Save your favorite shoes here!</p>
                  <button onClick={() => setIsWishlistOpen(false)} className="btn-primary">
                    <Link to="/shop" style={{ color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      Browse Shoes
                    </Link>
                  </button>
                </div>
              ) : (
                <ul className="wishlist-items-list">
                  <AnimatePresence>
                    {wishlistItems.map((item, i) => (
                      <motion.li
                        key={item.id}
                        className="wishlist-item"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0 }}
                        transition={{ delay: i * 0.05 }}
                        layout
                      >
                        <Link to={`/product/${item.id}`} onClick={() => setIsWishlistOpen(false)}>
                          <img src={item.image} alt={item.name} className="wishlist-item-img" />
                        </Link>
                        <div className="wishlist-item-info">
                          <div className="wishlist-item-brand">{item.brand}</div>
                          <Link to={`/product/${item.id}`} onClick={() => setIsWishlistOpen(false)}>
                            <div className="wishlist-item-name">{item.name}</div>
                          </Link>
                          <div className="wishlist-item-price">${item.price.toFixed(2)}</div>
                          <motion.button
                            onClick={() => { addToCart(item, item.sizes[0], item.colors[0]); setIsWishlistOpen(false); }}
                            className="wishlist-add-btn"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <ShoppingCart size={14} /> Add to Cart
                          </motion.button>
                        </div>
                        <motion.button
                          onClick={() => removeFromWishlist(item.id)}
                          className="wishlist-remove"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label="Remove from wishlist"
                        >
                          <Trash2 size={14} />
                        </motion.button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
