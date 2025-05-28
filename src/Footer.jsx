import React from 'react';
import { Link } from 'react-router-dom';
import './App.css'; // Assuming your footer styles will be in App.css

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/Comp2">About Us</Link> {/* Assuming Comp2 is About Us */}
          <Link to="/Comp3">Contact</Link> {/* Assuming Comp3 is Contact Us */}
          {/* Add more links as needed, e.g., Privacy Policy, Terms of Service */}
          {/* <Link to="/privacy-policy">Privacy Policy</Link> */}
          {/* <Link to="/terms-of-service">Terms of Service</Link> */}
        </div>
        <div className="footer-social">
          {/* Replace with your actual social media links and icons */}
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            {/* Placeholder for Facebook Icon - Use an icon library like FontAwesome or SVGs */}
            FB
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            {/* Placeholder for Twitter Icon */}
            TW
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            {/* Placeholder for LinkedIn Icon */}
            LI
          </a>
        </div>
        <div className="footer-copyright">
          <p>&copy; {currentYear} InnovationHUb. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;