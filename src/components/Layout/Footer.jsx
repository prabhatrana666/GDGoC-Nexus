import React from 'react';
import './Footer.css';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import {
  FaGithub,
  FaLinkedin,
  FaGlobe,
} from "react-icons/fa";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🚀 GDGoC PSIT</h3>
         <p>Empowering innovators through technology, collaboration, and impactful learning.
          
         </p>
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
            <a
              href="https://github.com/prabhatrana666"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/prabhat-rana"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://prabhatrana.online"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Portfolio"
            >
              <FaGlobe />
            </a>

            <a
              href="mailto:prabhatrana.dev@gmail.com"
              className="social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 gdgoc@psit.ac.in</p>
          <p>📍 PSIT, Kanpur</p>
        </div> */}
        <div className="footer-section">
          <h4>Contact</h4>

          <p>
            <FaEnvelope className="contact-icon" />
            <a href="mailto:prabhatrana.dev@gmail.com">prabhatrana.dev@gmail.com</a>
          </p>

          <p>
            <FaPhoneAlt className="contact-icon" />
            <a href="tel:+919876543210">+91 88515 22173</a>
          </p>

          <p>
            <FaMapMarkerAlt className="contact-icon" />
            Noida, Uttar Pradesh, India
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} GDGoC PSIT. All rights reserved.</p>
        {/* <p>Built with ❤️ by PRABHAT RANA</p> */}
        <p>
          Built with ❤️ by{" "}
          <a
            href="https://prabhatrana.online"
            target="_blank"
            rel="noopener noreferrer"
            style={{color:"white", textDecoration:'none'}}
            className="portfolio-link text-white text-decoration-none fw-semibold"
          >
            Prabhat Rana
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;