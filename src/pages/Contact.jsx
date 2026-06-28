import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Check, MessageSquare, Clock, Zap } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const contactInfo = [
    { icon: <Mail size={22} />, title: 'Email Us', value: 'hello@shoes.store', sub: 'We reply within 24 hours' },
    { icon: <Phone size={22} />, title: 'Call Us', value: '+1 (555) 123-4567', sub: 'Mon–Fri, 9am–6pm EST' },
    { icon: <MapPin size={22} />, title: 'Visit Us', value: '123 Shoe Street', sub: 'New York, NY 10001' },
    { icon: <Clock size={22} />, title: 'Business Hours', value: 'Mon–Fri: 9am–6pm', sub: 'Sat: 10am–4pm' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main className="contact-page">
      {/* Header */}
      <section className="contact-header">
        <div className="contact-header-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
        </div>
        <div className="container">
          <motion.div
            className="contact-header-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-tag"><MessageSquare size={14} /> Contact</div>
            <h1 className="contact-title">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="contact-subtitle">
              Have a question about a product, your order, or just want to say hello? We'd love to hear from you!
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container contact-main">
        {/* Info Cards */}
        <motion.div
          className="contact-info-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {contactInfo.map((info, i) => (
            <motion.div key={i} className="contact-info-card card" variants={itemVariants} whileHover={{ y: -6 }}>
              <div className="contact-info-icon">{info.icon}</div>
              <div>
                <div className="contact-info-title">{info.title}</div>
                <div className="contact-info-value">{info.value}</div>
                <div className="contact-info-sub">{info.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Form + Map */}
        <div className="contact-bottom-grid">
          {/* Form */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="form-header">
              <Zap size={20} />
              <h2>Send Us a Message</h2>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  className="success-state"
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <motion.div
                    className="success-icon"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
                  >
                    <Check size={36} />
                  </motion.div>
                  <h3>Message Sent! 🎉</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-outline">
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                >
                  <div className="form-row">
                    {/* Name */}
                    <div className={`form-group ${focused === 'name' ? 'focused' : ''} ${errors.name ? 'error' : ''}`}>
                      <label htmlFor="contact-name" className="form-label">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={e => handleChange('name', e.target.value)}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused('')}
                        className="input-field"
                        aria-required="true"
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && <span id="name-error" className="form-error" role="alert">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className={`form-group ${focused === 'email' ? 'focused' : ''} ${errors.email ? 'error' : ''}`}>
                      <label htmlFor="contact-email" className="form-label">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={e => handleChange('email', e.target.value)}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused('')}
                        className="input-field"
                        aria-required="true"
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && <span id="email-error" className="form-error" role="alert">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className={`form-group ${focused === 'subject' ? 'focused' : ''} ${errors.subject ? 'error' : ''}`}>
                    <label htmlFor="contact-subject" className="form-label">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="How can we help you?"
                      value={form.subject}
                      onChange={e => handleChange('subject', e.target.value)}
                      onFocus={() => setFocused('subject')}
                      onBlur={() => setFocused('')}
                      className="input-field"
                      aria-required="true"
                    />
                    {errors.subject && <span className="form-error" role="alert">{errors.subject}</span>}
                  </div>

                  {/* Message */}
                  <div className={`form-group ${focused === 'message' ? 'focused' : ''} ${errors.message ? 'error' : ''}`}>
                    <label htmlFor="contact-message" className="form-label">
                      Message
                      <span className="char-count">{form.message.length}/500</span>
                    </label>
                    <textarea
                      id="contact-message"
                      placeholder="Tell us more about your inquiry..."
                      value={form.message}
                      onChange={e => handleChange('message', e.target.value.slice(0, 500))}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused('')}
                      className="input-field textarea-field"
                      rows={5}
                      aria-required="true"
                    />
                    {errors.message && <span className="form-error" role="alert">{errors.message}</span>}
                  </div>

                  <motion.button
                    type="submit"
                    className="submit-btn"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                  >
                    {loading ? (
                      <span className="loading-inner">
                        <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
                        Sending...
                      </span>
                    ) : (
                      <span className="submit-inner"><Send size={18} /> Send Message</span>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Map / Extra Info */}
          <motion.div
            className="contact-map-col"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="map-placeholder">
              <div className="map-pin-icon"><MapPin size={32} /></div>
              <strong>SHOES HQ</strong>
              <p>123 Shoe Street, New York, NY 10001</p>
            </div>

            <div className="faq-section">
              <h3 className="faq-title">Quick Answers</h3>
              {[
                { q: 'How long does shipping take?', a: '2-3 business days for standard delivery.' },
                { q: 'What is your return policy?', a: '30-day hassle-free returns on all orders.' },
                { q: 'Are all products authentic?', a: 'Yes, 100% genuine products from authorized retailers.' },
              ].map((faq, i) => (
                <div key={i} className="faq-item">
                  <div className="faq-q">{faq.q}</div>
                  <div className="faq-a">{faq.a}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
