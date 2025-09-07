import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Jobsika</h3>
          <p>Connecting talented professionals with amazing opportunities worldwide.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/jobs">Jobs</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <ul className="footer-links">
            <li>Email: jobsikakenya@gmail.com</li>
            <li>Phone: +254115362706</li>
            <li>Address: Nairobi, Kenya</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul className="footer-links">
            <li><a href="https://whatsapp.com/channel/0029Vb6pOnfEVccErKv1eW0d">Whatsapp</a></li>
            <li><a href="https://www.linkedin.com/company/menees/">LinkedIn</a></li>
            <li><a href="https://www.facebook.com/profile.php?id=61579227271059">Facebook</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Jobsika. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer; 