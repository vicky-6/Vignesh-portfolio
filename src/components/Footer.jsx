import React from "react";
import { Container } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const Footer = () => {
  return (
    <footer className="footer-custom py-3 mt-5">
      <Container className="d-flex justify-content-between align-items-center">
        
        {/* Left side - Icons */}
        <div className="d-flex gap-3">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="footer-icon">
            <FaGithub size={24} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="footer-icon">
            <FaLinkedin size={24} />
          </a>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="footer-icon">
            <FaWhatsapp size={24} />
          </a>
        </div>

        {/* Right side - Address */}
        <div className="text-light small">
          📍 Chennai, Tamil Nadu, India
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
