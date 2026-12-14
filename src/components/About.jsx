
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-left">
          <span className="about-label">ABOUT</span>

          <h2>
            Entry-level Java developer,
            <span> backend-first.</span>
          </h2>

          <p className="about-description">
            I have a B.Tech in Information Technology (2022–2025)
            and completed a Java Full Stack Development course
            at Veracity Software in Pune. I have built four
            projects covering REST APIs, JPA persistence,
            a React UI and JWT security.
          </p>

          <p className="about-goal">
            I'm looking for my first full-time role as a
            Java Backend or Full Stack developer.
          </p>

        </div>

        <div className="about-right">

          <div className="about-info-card">
            <span>LOOKING FOR</span>
            <h3>Java Backend / Full Stack Developer</h3>
            <p>Entry Level</p>
          </div>

          <div className="about-info-card">
            <span>AVAILABILITY</span>
            <h3 className="about-highlight">Immediate Joiner</h3>
          </div>

          <div className="about-info-card">
            <span>LOCATION</span>
            <h3>Pune, Maharashtra</h3>
          </div>

          <div className="about-info-card">
            <span>EDUCATION</span>
            <h3>B.Tech, Information Technology</h3>
            <p>2022 – 2025</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
