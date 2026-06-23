import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">ApexFlow</h2>
          <p className="footer-tagline">Redefining Market Momentum</p>
        </div>
        
        <div className="footer-links">
          <div className="link-column">
            <h4>Technology</h4>
            <a href="#">Infrastructure</a>
            <a href="#">Algorithms</a>
            <a href="#">Latency Stats</a>
          </div>
          <div className="link-column">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>
          <div className="link-column">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Compliance</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-divider"></div>
        <p>&copy; {new Date().getFullYear()} ApexFlow HFT. All rights reserved.</p>
        
        {/* Subtle background light trails */}
        <div className="footer-trails">
          <div className="trail t-1"></div>
          <div className="trail t-2"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
