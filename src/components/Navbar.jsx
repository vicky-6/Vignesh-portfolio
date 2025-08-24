import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { motion } from "framer-motion"; // for smooth animation
import "bootstrap/dist/css/bootstrap.min.css";

const MyNavbar = () => {
  return (
    <motion.div
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <Navbar expand="lg" className="custom-navbar shadow-sm" fixed="top">
        <Container>
          {/* Left side - Logo / Name */}
          <Navbar.Brand href="#home" className="fw-bold text-dark fs-4">
            🚀 Vignesh S
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-light" />
          <Navbar.Collapse id="basic-navbar-nav">
            {/* Right side - Nav Links */}
            <Nav className="ms-auto">
              <Nav.Link href="#about" className="nav-link-custom">About</Nav.Link>
              <Nav.Link href="#projects" className="nav-link-custom">Projects</Nav.Link>
              <Nav.Link href="#resume" className="nav-link-custom">Resume</Nav.Link>
              <Nav.Link href="#contact" className="nav-link-custom">Contact Me</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.div>
  );
};

export default MyNavbar;
