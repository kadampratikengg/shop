import React from 'react';
import './styles.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Shop</h3>
          <ul className="footer-links">
            <li><a href="/about" className="footer-link">About Us</a></li>
            <li><a href="/contact" className="footer-link">Contact</a></li>
            <li><a href="/careers" className="footer-link">Careers</a></li>
            <li><a href="/terms" className="footer-link">Terms & Conditions</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="footer-title">Customer Service</h3>
          <ul className="footer-links">
            <li><a href="/faq" className="footer-link">FAQ</a></li>
            <li><a href="/returns" className="footer-link">Returns</a></li>
            <li><a href="/shipping" className="footer-link">Shipping</a></li>
            <li><a href="/support" className="footer-link">Support</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="footer-title">Connect With Us</h3>
          <ul className="footer-links">
            <li><a href="https://facebook.com" className="footer-link">Facebook</a></li>
            <li><a href="https://twitter.com" className="footer-link">Twitter</a></li>
            <li><a href="https://instagram.com" className="footer-link">Instagram</a></li>
            <li><a href="https://linkedin.com" className="footer-link">LinkedIn</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3 className="footer-title">Newsletter</h3>
          <p className="footer-text">Subscribe to get the latest offers and updates.</p>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-text">&copy; 2025 Shop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;