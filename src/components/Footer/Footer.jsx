import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="reception-footer app-footer" style={{ backgroundColor: '#2C190A' }}>
      <span className="footer-brand">
        <span className="brand-bold">Urban</span> <span className="brand-light">Knots</span>
      </span>
      <a 
        href="https://www.urbanknotsllp.com" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="footer-link footer-link-website"
        aria-label="Visit Urban Knots website"
      >
        <svg className="footer-icon globe-icon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span>www.urbanknotsllp.com</span>
      </a>
    </footer>
  );
}
