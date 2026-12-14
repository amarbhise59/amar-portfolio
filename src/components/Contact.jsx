
import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaCopy
} from "react-icons/fa";
import "./Contact.css";
import { FaPhoneAlt } from "react-icons/fa";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("amarbhise59@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <span className="contact-label">CONTACT</span>

        <h2 className="contact-title">
          Let's talk about a <span>Java role</span>
        </h2>

        <p className="contact-subtitle">
          I'm open to Java Backend and Full Stack openings in Pune
          and can join immediately. The fastest way to reach me
          is email or phone.
        </p>

        <div className="contact-list">

          {/* Email */}
          <div className="contact-item">
            <div className="contact-item-icon">
              <FaEnvelope />
            </div>

            <div className="contact-item-content">
              <span>Email</span>
              <a href="mailto:amarbhise59@gmail.com">
                amarbhise59@gmail.com
              </a>
            </div>

            <button
              className="copy-button"
              onClick={copyEmail}
              aria-label="Copy email"
            >
              <FaCopy />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

         {/* Phone */}
<div className="contact-item">
  <div className="contact-item-icon">
    <FaPhoneAlt style={{ transform: "rotate(90deg)" }} />
  </div>

  <div className="contact-item-content">
    <span>Phone</span>
    <a href="tel:+919284229409">
      +91 92842 29409
    </a>
  </div>
</div>

          {/* LinkedIn */}
          <div className="contact-item">
            <div className="contact-item-icon">
              <FaLinkedin />
            </div>

            <div className="contact-item-content">
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/amarbhise"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/amarbhise
              </a>
            </div>
          </div>

          {/* GitHub */}
          <div className="contact-item">
            <div className="contact-item-icon">
              <FaGithub />
            </div>

            <div className="contact-item-content">
              <span>GitHub</span>
              <a
                href="https://github.com/amarbhise59"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/amarbhise59
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
