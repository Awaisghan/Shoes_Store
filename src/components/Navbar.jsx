import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Search, Sun, Moon, Menu, X, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './Navbar.css';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlistItems, setIsWishlistOpen } = useWishlist();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsMenuOpen(false); }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const isActive = (path) => location.pathname === path;

  const rightNavLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <motion.div className="logo-icon" whileHover={{ scale: 1.1, rotate: 10 }} transition={{ type: 'spring', stiffness: 300 }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff' }}>S</span>
          </motion.div>
          <span className="logo-text" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 900 }}>SHOES<span className="logo-accent">.</span></span>
        </Link>

        {/* Left: Search bar */}
        <div className="navbar-left-group">
          <form className="navbar-search-bar" onSubmit={handleSearch}>
            <span className="search-btn-icon"><Search size={15} /></span>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
          </form>
        </div>

        {/* Right: Category Links */}
        <ul className="nav-links">
          {rightNavLinks.map(link => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`nav-link ${isActive(link.path) ? 'active-link' : ''}`}
              >
                {link.name}
                <span className="nav-link-underline" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="nav-actions">
          {/* Dark Mode */}
          <motion.button
            onClick={toggleTheme}
            className="nav-icon-btn theme-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9, rotate: 180 }}
            transition={{ duration: 0.3 }}
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Sun size={18} />
                </motion.span>
              ) : (
                <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Moon size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Wishlist */}
          <motion.button
            onClick={() => setIsWishlistOpen(true)}
            className="nav-icon-btn icon-badge-wrapper"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Wishlist"
          >
            <Heart size={18} />
            <AnimatePresence>
              {wishlistItems.length > 0 && (
                <motion.span className="icon-badge" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500 }}>
                  {wishlistItems.length}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Cart */}
          <motion.button
            onClick={() => setIsCartOpen(true)}
            className="nav-icon-btn icon-badge-wrapper"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Shopping cart"
          >
            <ShoppingCart size={18} />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span className="icon-badge cart-badge" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500 }}>
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Toggle */}
          <motion.button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)} whileTap={{ scale: 0.9 }} aria-label="Toggle menu">
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="mobile-nav-links">
              {rightNavLinks.map((link, i) => (
                <motion.li key={link.name} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}>
                  <Link to={link.path} className="mobile-nav-link">{link.name}</Link>
                </motion.li>
              ))}
            </ul>
            <form onSubmit={handleSearch} className="mobile-search">
              <input type="text" placeholder="Search shoes..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="input-field" />
              <button type="submit" className="btn-primary"><Search size={16} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
