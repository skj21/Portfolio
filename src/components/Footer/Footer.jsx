import React from "react";
import "./Footer.css";
import {  FaLinkedin, FaInstagram,FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      {/* Name */}
      <h3 className="footer-name">Shashank Jha</h3>

      {/* Navigation links */}
      <ul className="footer-nav">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* Social Media Icons */}
      <div className="footer-socials">
        <a href="https://www.linkedin.com/in/shashankjha21/" target="_blank" rel="noopener noreferrer"><FaLinkedin size={30}/></a>
        <a href="https://www.instagram.com/theshashankjha/" target="_blank" rel="noopener noreferrer"><FaInstagram size={30}/></a>
       <a href="https://github.com/skj21" target="_blank" rel="noopener noreferrer"><FaGithub size={30}/></a>
      </div>

      {/* Copyright */}
      <p className="footer-copy">© 2025 Shashank Jha. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
