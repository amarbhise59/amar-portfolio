
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload
} from "react-icons/fa";
import "./Home.css";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-container">

        <div className="home-content">

          <span className="availability">
            <span className="availability-dot"></span>
            Open to Java Backend / Full Stack roles · Pune · Immediate joiner
          </span>

          <h1>
            Hi, I'm <span>Amar Bhise</span>
          </h1>

          <h2>Java Full Stack Developer</h2>

          <p className="description">
            I build REST APIs with Spring Boot, JPA/Hibernate
            and MySQL, and put React front-ends on top.
            Four projects built end to end, from database
            schema to UI.
          </p>

          <div className="home-buttons">
            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a
              href="/Amar-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              Download Resume <FaDownload />
            </a>
          </div>

          <div className="home-social-links">

            <a
              href="https://github.com/amarbhise59"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/amarbhise"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:amarbhise59@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
              <span>Email</span>
            </a>

          </div>
        </div>

        <div className="home-image">
          <div className="profile-image-wrapper">
            <img
              src="/amar.jpg"
              alt="Amar Bhise - Java Full Stack Developer"
              className="profile-image"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;
