
import React from "react";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <h2 className="experience-title">
          My <span>Experience</span>
        </h2>

        <p className="experience-subtitle">
          My professional journey and development experience.
        </p>

        <div className="experience-card">
          <div className="experience-icon">💻</div>

          <div>
            <span className="experience-tag">
              Career Status
            </span>

            <h3>Fresher</h3>

            <h4>Java Full Stack Developer</h4>

            <p>
              I am a passionate fresher with knowledge of
              Java, Spring Boot, React.js and MySQL.
              I have developed a Digital Wallet application
              and continuously improve my technical skills
              through practical projects and learning.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;
