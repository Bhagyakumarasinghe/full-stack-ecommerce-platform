import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">🛍️ Shop<span>Hub</span></div>
            <p>Your one-stop destination for all your shopping needs. Quality products at unbeatable prices.</p>
          </div>
          <div className="footer-section">
            <h4>Shop</h4>
            <div className="footer-links">
              <Link to="/?category=Electronics">Electronics</Link>
              <Link to="/?category=Clothing">Clothing</Link>
              <Link to="/?category=Books">Books</Link>
              <Link to="/?category=Home+%26+Kitchen">Home & Kitchen</Link>
            </div>
          </div>
          <div className="footer-section">
            <h4>Account</h4>
            <div className="footer-links">
              <Link to="/profile">My Profile</Link>
              <Link to="/orders">My Orders</Link>
              <Link to="/cart">Shopping Cart</Link>
            </div>
          </div>
          <div className="footer-section">
            <h4>Help</h4>
            <div className="footer-links">
              <span>FAQ</span>
              <span>Shipping Policy</span>
              <span>Returns & Refunds</span>
              <span>Contact Us</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ShopHub. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
