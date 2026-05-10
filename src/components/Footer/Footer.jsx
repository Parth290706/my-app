import "./Footer.css";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo Section */}
        <div className="footer-section">
          <h1 className="footer-logo">Cash N' Crush</h1>
          <p className="footer-tagline">
            Premium Cafe Experience
          </p>

          <div className="social-icons">
            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaFacebook />
            </a>

            <a href="#">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h2>Quick Links</h2>

          <a href="/">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h2>Contact Us</h2>

          <p>
            <FaLocationDot />
            Ahmedabad, Gujarat
          </p>

          <p>
            <FaPhone />
            +91 6353853077
          </p>

          <p>
            <FaEnvelope />
            cashncrush@gmail.com
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Cash N' Crush. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;