
import React from "react";
import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaHeart
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" id="footer">

      <div className="footer-content">

        <div className="footer-main">

          <div className="footer-brand">
            <h2 className="footer-logo">
              Amar<span>.</span>
            </h2>

            <p className="footer-description">
              Java Full Stack Developer passionate about
              building modern, responsive and user-friendly
              web applications.
            </p>
          </div>

          <div className="footer-connect">
            <h3>Let's Connect</h3>

            <div className="footer-socials">
              <a
                href="https://github.com/amarbhise59"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/amarbhise"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:amarbhise59@gmail.com"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Amar Bhise. All Rights Reserved.
        </p>

        <p className="footer-made">
          Made with <FaHeart /> by Amar Bhise
        </p>

        <a href="#home" className="back-to-top">
          Back to Top <FaArrowUp />
        </a>
      </div>

    </footer>
  );
}

export default Footer;
