
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <span>GET TO KNOW ME</span>
        <h2>About <span>Me</span></h2>
        <p>A little introduction about myself</p>
      </div>

      <div className="about-container">

        <div className="about-image">
          <img src="/amar.jpg" alt="Amar Bhise" />
          <div className="image-border"></div>
        </div>

        <div className="about-content">

          <h3>
            I'm Amar Bhise,
            <span> Java Full Stack Developer</span>
          </h3>

          <p>
            I am a B.Tech graduate in Information Technology
            with a strong interest in software development.
            I enjoy building web applications using Java,
            Spring Boot, React.js and MySQL.
          </p>

          <p>
            I have developed a Digital Wallet application
            featuring wallet management, money transfers,
            transaction history and REST API integration.
            I am passionate about learning new technologies
            and improving my programming skills.
          </p>

          <div className="about-details">

            <div>
              <strong>Name:</strong>
              <span>Amar Bhise</span>
            </div>

            <div>
              <strong>Degree:</strong>
              <span>B.Tech (Information Technology)</span>
            </div>

            <div>
              <strong>Role:</strong>
              <span>Java Developer Fresher</span>
            </div>

            <div>
              <strong>Location:</strong>
              <span>Pune, Maharashtra</span>
            </div>

          </div>

          <a
            href="/Amar-Resume.pdf"
            className="about-btn"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume ↗
          </a>

        </div>
      </div>

    </section>
  );
}

export default About;
