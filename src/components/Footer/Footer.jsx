import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      {/* Social Media Icons */}
      <div className="social-icons">
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>
        <a href="https://www.youtube.com/@debugdreams-nitin" target="_blank" rel="noreferrer">
          <FaYoutube />
        </a>
      </div>

      {/* Footer Links in 4 columns */}
      <div className="footer-links">
        <ul>
          <li>Audio Description</li>
          <li>Investor Relations</li>
          <li>Legal Notices</li>
        </ul>
        <ul>
          <li>Help Centre</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
        </ul>
        <ul>
          <li>Gift Cards</li>
          <li>Terms of Use</li>
          <li>Corporate Information</li>
        </ul>
        <ul>
          <li>Media Centre</li>
          <li>Privacy</li>
          <li>Contact Us</li>
        </ul>
      </div>

      {/* Copyright */}
      <p className="copyright-text">© 1997-2023 Netflix, Inc.</p>
    </footer>
  );
}

export default Footer;
