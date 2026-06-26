import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">⚡ Postify</span>
          <p className="footer-tagline">Build your LinkedIn presence, one post at a time.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Postify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
