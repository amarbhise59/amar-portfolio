
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <h2 className="contact-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-subtitle">
          Have an opportunity or project in mind?
          Let's connect and build something great.
        </p>

        <div className="contact-card">

          <div className="contact-info">
            <h3>Let's Work Together!</h3>

            <p>
              I am currently looking for Java Developer
              and Full Stack Developer opportunities.
              Feel free to connect with me.
            </p>

            <div className="contact-links">
              <a
                href="https://github.com/amarbhise59"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub →
              </a>

              <a href="mailto:amarbhise59@gmail.com">
                Email Me →
              </a>
            </div>
          </div>

          <div className="contact-icon">
            <span>📩</span>
            <h2>Let's Connect</h2>
            <p>I'm just one message away.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
