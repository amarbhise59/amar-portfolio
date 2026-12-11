
import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope  } from "react-icons/fa";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Amar Bhise</span>
        </h1>

        <h2>Java Full Stack Developer</h2>

        <p className="description">
          I am a passionate developer skilled in Java,
          Spring Boot, React.js and MySQL.
          I enjoy building modern web applications
          and solving real-world problems.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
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
    </section>
  );
}

export default Home;
