import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap, Target, Heart, Users, Award, Leaf } from 'lucide-react';
import './About.css';

const teamMembers = [
  { name: 'Alex Rivera', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80', quote: 'Shoes are the foundation of every great journey.' },
  { name: 'Maya Chen', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80', quote: 'Design is how it works, not just how it looks.' },
  { name: 'Jordan Lee', role: 'Lead Developer', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80', quote: 'Building the future of digital retail.' },
  { name: 'Priya Patel', role: 'Marketing Director', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&q=80', quote: 'Every shoe has a story waiting to be told.' },
];

const values = [
  { icon: <Target size={28} />, title: 'Quality First', desc: 'Every shoe in our collection passes our rigorous quality standards before reaching you.' },
  { icon: <Heart size={28} />, title: 'Customer Love', desc: 'We genuinely care about our customers. Your satisfaction is our greatest achievement.' },
  { icon: <Leaf size={28} />, title: 'Sustainability', desc: 'We partner with eco-conscious brands committed to reducing environmental impact.' },
  { icon: <Award size={28} />, title: 'Excellence', desc: 'We hold ourselves to the highest standards in every aspect of our business.' },
  { icon: <Users size={28} />, title: 'Community', desc: 'We build connections between sneakerheads, athletes, and fashion lovers.' },
  { icon: <Zap size={28} />, title: 'Innovation', desc: 'Constantly evolving to bring you the best shopping experience possible.' },
];

const About = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imgParallax = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
  };

  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero" ref={heroRef}>
        <div className="about-hero-bg-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
        </div>
        <div className="container about-hero-inner">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-tag"><Zap size={14} /> Our Story</div>
            <h1 className="about-hero-title">
              We're Passionate About<br />
              <span className="gradient-text">Great Footwear</span>
            </h1>
            <p className="about-hero-text">
              SHOES was born from a simple belief — that everyone deserves access to premium footwear that combines performance, style, and authenticity. Founded in 2019, we've grown from a small startup to a trusted destination for sneaker lovers worldwide.
            </p>
          </motion.div>

          <motion.div
            className="about-hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <motion.div className="about-img-3d-wrapper" style={{ y: imgParallax }}>
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85"
                alt="Our story"
                className="about-hero-img"
              />
              <div className="about-hero-img-glow" />
              <motion.div
                className="about-floating-card card-a"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <strong>50K+</strong><span>Happy Customers</span>
              </motion.div>
              <motion.div
                className="about-floating-card card-b"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              >
                <strong>2019</strong><span>Founded</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container mission-grid">
          <motion.div
            className="mission-img-col"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mission-img-stack">
              <img
                src="/src/assets/compressed/NIKEAIRMAXISHOD.jpg"
                alt="Our mission"
                className="mission-img mission-img-main"
              />
              <img
                src="/src/assets/compressed/NIKEFREEMETCON7.jpg"
                alt="Our mission 2"
                className="mission-img mission-img-secondary"
              />
              <div className="mission-img-accent" />
            </div>
          </motion.div>

          <motion.div
            className="mission-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-tag"><Target size={14} /> Mission</div>
            <h2 className="section-title">Built for Sneaker Lovers,<br />by Sneaker Lovers</h2>
            <p className="mission-text">
              Our mission is to create a seamless, premium shopping experience for footwear enthusiasts. We curate only the finest shoes from the world's most trusted brands — ensuring every pair you buy is 100% authentic.
            </p>
            <p className="mission-text">
              We believe in the power of shoes to transform an outfit, boost confidence, and express personality. That's why we put so much care into every product we offer and every interaction we have with our customers.
            </p>
            <div className="mission-highlights">
              <div className="mission-highlight">
                <div className="highlight-num gradient-text">5+</div>
                <div className="highlight-label">Years of Experience</div>
              </div>
              <div className="mission-highlight">
                <div className="highlight-num gradient-text">200+</div>
                <div className="highlight-label">Products Available</div>
              </div>
              <div className="mission-highlight">
                <div className="highlight-num gradient-text">15+</div>
                <div className="highlight-label">Top Brands</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-tag"><Heart size={14} /> Core Values</div>
            <h2 className="section-title">What We Stand For</h2>
            <p className="section-subtitle">These principles guide everything we do at SHOES.</p>
          </motion.div>

          <motion.div
            className="values-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {values.map((v, i) => (
              <motion.div key={i} className="value-card card" variants={itemVariants}>
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-tag"><Users size={14} /> Team</div>
            <h2 className="section-title">Meet the Team</h2>
            <p className="section-subtitle">The passionate people behind SHOES.</p>
          </motion.div>

          <motion.div
            className="team-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                className="team-card"
                variants={itemVariants}
                whileHover={{ y: -8, rotateY: 5 }}
                style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
              >
                <div className="team-img-wrapper">
                  <img src={member.img} alt={member.name} className="team-img" />
                  <div className="team-img-overlay">
                    <p className="team-quote">"{member.quote}"</p>
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-sm about-cta-section">
        <div className="container">
          <motion.div
            className="about-cta-banner"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-cta-orb" />
            <div className="section-tag" style={{ justifyContent: 'center' }}><Zap size={14} /> Join Us</div>
            <h2 className="about-cta-title">Ready to Find Your Perfect Pair?</h2>
            <p className="about-cta-text">Browse our curated collection and discover footwear that matches your lifestyle.</p>
            <a href="/shop" className="btn-primary">Explore Collection</a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;
