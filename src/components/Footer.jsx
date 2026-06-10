import { useState } from 'react';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Company: ['Home', 'Studio', 'Service', 'Blog'],
  'Terms & Policies': ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  'Follow Us': ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer} id="contact">
      {/* Newsletter */}
      <div className={styles.newsletter}>
        {/* Decorative arrows */}
        <svg className={styles.arrowDeco} viewBox="0 0 120 60" fill="none" aria-hidden="true">
          <path d="M20 30 Q50 10, 80 30 Q95 38, 110 20" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="round" markerEnd="url(#arrow)" />
          <path d="M30 42 Q60 22, 90 42" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <defs>
            <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6" fill="none" stroke="#111" strokeWidth="1" />
            </marker>
          </defs>
        </svg>

        <div className={`${styles.newsletterContent} reveal`}>
          <h2 className={styles.newsletterTitle}>
            Subscribe to<br />our newsletter
          </h2>
          <p className={styles.newsletterSub}>
            To make your stay special and even more memorable
          </p>

          {submitted ? (
            <p className={styles.successMsg}>Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <button type="submit" className={styles.subscribeBtn}>
                Subscribe Now
              </button>
            </form>
          )}
        </div>

        {/* Purple teardrop decoration */}
        <div className={styles.tearDrop} aria-hidden="true" />
      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Links grid */}
      <div className={`${styles.linksGrid} reveal-children`}>
        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading} className={styles.linkCol}>
            <h3 className={styles.colHeading}>{heading}</h3>
            <ul className={styles.linkList}>
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.footerLink}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Address column */}
        <div className={styles.linkCol}>
          <h3 className={styles.colHeading}>Terms &amp; Policies</h3>
          <address className={styles.address}>
            <p>1498w Fluton sto, STE</p>
            <p>2D Chicago, IL 63867.</p>
            <br />
            <p>(123) 4567890000</p>
            <br />
            <a href="mailto:info@elementum.com" className={styles.emailLink}>
              info@elementum.com
            </a>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <p className={styles.copyright}>©2023 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}
