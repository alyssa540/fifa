import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer">
      <div className="footer-top">
        <div className="footer-section">
          <h4>About FIFA</h4>
          <p>All the latest news, results, and updates from the world of football.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/matches">Matches</a></li>
            <li><a href="/players">Players</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">FB</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">TW</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FIFA-like Website. All rights reserved.</p>
      </div>
    </footer>
        </div>
    );
}

export default Footer;
