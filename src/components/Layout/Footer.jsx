import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🚀 GDGoC PSIT</h3>
          <p>Building the next generation of tech leaders</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/events">Events</a></li>
            <li><a href="/members">Members</a></li>
            <li><a href="/leaderboard">Leaderboard</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#" className="social-link">📱</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">💼</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 gdgoc@psit.ac.in</p>
          <p>📍 PSIT, Kanpur</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {currentYear} GDGoC PSIT. All rights reserved.</p>
        <p>Built with ❤️ by GDGoC Team</p>
      </div>
    </footer>
  );
};

export default Footer;