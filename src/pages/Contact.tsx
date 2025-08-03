import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';
import styles from './Contact.module.css';
import layoutStyles from '../components/Layout.module.css';

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validate form data
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error('Please fill in all required fields');
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error('Please enter a valid email address');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderContent = () => (
    <>
      <div className={styles.contactInfo}>
        <h2 className={styles.contactSubtitle}>Get in Touch</h2>
        <p className={styles.contactText}>
          Have a question or want to learn more about our theming system? 
          We'd love to hear from you! Fill out the form below and we'll get back to you as soon as possible.
        </p>
        
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <h3>📍 Address</h3>
            <p>123 Hipster Street<br />Design District, CA 90210</p>
          </div>
          <div className={styles.infoCard}>
            <h3>📧 Email</h3>
            <p>hello@hipster.com<br />support@hipster.com</p>
          </div>
          <div className={styles.infoCard}>
            <h3>📞 Phone</h3>
            <p>+1 (555) 123-4567<br />Mon-Fri 9AM-6PM</p>
          </div>
        </div>
      </div>

      <form className={styles.contactForm} onSubmit={handleSubmit}>
        {submitStatus === 'success' && (
          <div className={styles.successMessage}>Thank you! Your message has been sent successfully.</div>
        )}
        {submitStatus === 'error' && (
          <div className={styles.errorMessage}>Oops! Something went wrong. Please try again.</div>
        )}

        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your full name"
            required
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="your.email@example.com"
            required
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="subject" className={styles.label}>Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder="What's this about?"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Tell us more about your inquiry..."
            required
            className={styles.textArea}
          />
        </div>

        <button type="submit" disabled={isSubmitting} className={styles.submitButton}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </>
  );

  switch (theme.layout) {
    case 'sidebar':
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.sidebarLayout}>
            <aside className={layoutStyles.sidebar}>
              <h2>Contact Info</h2>
              <nav>
                <ul>
                  <li>General Inquiry</li>
                  <li>Technical Support</li>
                  <li>Partnership</li>
                  <li>Press</li>
                  <li>Careers</li>
                </ul>
              </nav>
            </aside>
            <main className={layoutStyles.mainContent}>
              <h1 className={styles.contactTitle}>Contact Us</h1>
              {renderContent()}
            </main>
          </div>
        </div>
      );

    case 'grid':
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.gridLayout}>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemHero}`}>
              <h1 className={styles.contactTitle}>Contact Us</h1>
              <p>Get in touch with our team</p>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemFeature}`}>
              <h2 className={styles.contactSubtitle}>Contact Information</h2>
              <div className={styles.infoGrid}>
                <div className={styles.infoCard}>
                  <h3>📍 Address</h3>
                  <p>123 Hipster Street<br />Design District, CA 90210</p>
                </div>
                <div className={styles.infoCard}>
                  <h3>📧 Email</h3>
                  <p>hello@hipster.com</p>
                </div>
              </div>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemInfo}`}>
              <h2 className={styles.contactSubtitle}>Get in Touch</h2>
              <p className={styles.contactText}>
                Have a question or want to learn more about our theming system? 
                We'd love to hear from you!
              </p>
            </div>
            <div className={`${layoutStyles.gridItem} ${layoutStyles.gridItemFooter}`}>
              <form className={styles.contactForm} onSubmit={handleSubmit}>
                {submitStatus === 'success' && (
                  <div className={styles.successMessage}>Thank you! Your message has been sent successfully.</div>
                )}
                {submitStatus === 'error' && (
                  <div className={styles.errorMessage}>Oops! Something went wrong. Please try again.</div>
                )}

                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more about your inquiry..."
                    required
                    className={styles.textArea}
                  />
                </div>

                <button type="submit" disabled={isSubmitting} className={styles.submitButton}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      );

    default: // minimalist
      return (
        <div className={layoutStyles.pageContainer}>
          <div className={layoutStyles.minimalistContent}>
            <h1 className={styles.contactTitle}>Contact Us</h1>
            {renderContent()}
          </div>
        </div>
      );
  }
};

export default Contact; 