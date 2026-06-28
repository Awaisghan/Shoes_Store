import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Globe, Rss, Mail, Phone, MapPin, ArrowRight, Heart, Share2 } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Shop: [
      { name: 'Running Shoes', path: '/shop?category=Running' },
      { name: 'Trail Shoes', path: '/shop?category=Trail' },
      { name: 'Casual Shoes', path: '/shop?category=Casual' },
      { name: 'New Arrivals', path: '/shop?filter=new' },
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Blog', path: '#' },
      { name: 'Careers', path: '#' },
    ],
    Support: [
      { name: 'FAQ', path: '#' },
      { name: 'Size Guide', path: '#' },
      { name: 'Returns', path: '#' },
      { name: 'Track Order', path: '#' },
    ],
  };

  const socials = [
    { icon: <Heart size={18} />, href: '#', label: 'Instagram' },
    { icon: <Share2 size={18} />, href: '#', label: 'Twitter' },
    { icon: <Globe size={18} />, href: '#', label: 'Website' },
    { icon: <Rss size={18} />, href: '#', label: 'Blog' },
  ];

  return (
    <footer className="footer">
      {/* Wave Top */}
      <div className="footer-wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--bg-primary)" />
        </svg>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <div className="footer-logo-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '1.05rem', fontWeight: 900, color: 'var(--text-primary)' }}>S</span>
                </div>
                <span style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 900 }}>SHOES<span style={{ color: 'var(--accent)' }}>.</span></span>
              </Link>
              <p className="footer-tagline">
                Step into the future of footwear. Premium shoes crafted for performance and style.
              </p>
              <div className="footer-contact-items">
                <div className="footer-contact-item">
                  <Mail size={15} />
                  <span>hello@shoes.store</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={15} />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="footer-contact-item">
                  <MapPin size={15} />
                  <span>123 Shoe St, New York, NY</span>
                </div>
              </div>
              <div className="footer-socials">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    className="social-link"
                    aria-label={s.label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="footer-col">
                <h4 className="footer-col-title">{title}</h4>
                <ul className="footer-links-list">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link to={link.path} className="footer-link">
                        <ArrowRight size={13} />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter */}
            <div className="footer-col footer-newsletter">
              <h4 className="footer-col-title">Newsletter</h4>
              <p className="newsletter-text">Get the latest drops and exclusive offers straight to your inbox.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="newsletter-input"
                  aria-label="Email for newsletter"
                />
                <motion.button
                  type="submit"
                  className="newsletter-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>&copy; {currentYear} SHOES. All rights reserved.</p>
            <div className="footer-legal-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
