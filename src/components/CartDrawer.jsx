import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

const CartDrawer = () => {
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="drawer-header">
              <div className="drawer-title">
                <ShoppingCart size={22} />
                <span>Your Cart</span>
                {totalItems > 0 && <span className="drawer-count">{totalItems}</span>}
              </div>
              <motion.button
                onClick={() => setIsCartOpen(false)}
                className="drawer-close"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Items */}
            <div className="drawer-body">
              {cartItems.length === 0 ? (
                <motion.div
                  className="drawer-empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="empty-icon">🛒</div>
                  <h3>Your cart is empty</h3>
                  <p>Add some amazing shoes to get started!</p>
                  <button onClick={() => setIsCartOpen(false)} className="btn-primary">
                    <Link to="/shop" style={{ color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      Shop Now <ArrowRight size={16} />
                    </Link>
                  </button>
                </motion.div>
              ) : (
                <ul className="cart-items-list">
                  <AnimatePresence>
                    {cartItems.map((item, i) => (
                      <motion.li
                        key={item.cartId}
                        className="cart-item"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0 }}
                        transition={{ delay: i * 0.05 }}
                        layout
                      >
                        <img src={item.image} alt={item.name} className="cart-item-img" />
                        <div className="cart-item-info">
                          <div className="cart-item-brand">{item.brand}</div>
                          <div className="cart-item-name">{item.name}</div>
                          <div className="cart-item-meta">
                            <span>Size: {item.size}</span>
                            <span className="color-dot-sm" style={{ background: item.color }} />
                          </div>
                          <div className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                        <div className="cart-item-actions">
                          <motion.button onClick={() => removeFromCart(item.cartId)} className="cart-remove" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Trash2 size={14} />
                          </motion.button>
                          <div className="qty-control">
                            <motion.button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} whileTap={{ scale: 0.8 }}>
                              <Minus size={12} />
                            </motion.button>
                            <span>{item.quantity}</span>
                            <motion.button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} whileTap={{ scale: 0.8 }}>
                              <Plus size={12} />
                            </motion.button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <motion.div
                className="drawer-footer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <span className="cart-total-price">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="cart-shipping">Free shipping on orders over $100</div>
                <button className="btn-primary checkout-btn">
                  Checkout <ArrowRight size={18} />
                </button>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
