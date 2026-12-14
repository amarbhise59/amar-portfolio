
import React from "react";
import {
  FaBriefcase,
  FaCode,
  FaCheckCircle,
  FaLaptopCode,
  FaGraduationCap,
  FaCertificate
} from "react-icons/fa";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="experience-heading">
          <span className="experience-label">CAREER JOURNEY</span>
          <h2>
            My <span>Experience</span>
          </h2>
          <p>
            My professional journey, internship and technical training.
          </p>
        </div>

        <div className="experience-timeline">

          {/* Career Status */}
          <div className="experience-card">
            <div className="experience-icon">
              <FaBriefcase />
            </div>

            <div className="experience-content">
              <span className="experience-tag">CAREER STATUS</span>
              <h3>Java Full Stack Developer</h3>
              <h4>Fresher | Immediate Joiner</h4>

              <p>
                Looking for an opportunity to start my career as a
                Java Developer and contribute to real-world software
                development projects.
              </p>

              <div className="experience-skills">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>React.js</span>
                <span>MySQL</span>
              </div>

              <div className="experience-highlight">
                <FaCheckCircle />
                Open to Java Developer Opportunities
              </div>
            </div>
          </div>

          {/* Internship */}
          <div className="experience-card">
            <div className="experience-icon">
              <FaLaptopCode />
            </div>

            <div className="experience-content">
              <span className="experience-tag">INTERNSHIP</span>
              <h3>Java Full Stack Development Intern</h3>
              <h4>6 Months Internship Experience</h4>

              <p>
                Gained practical exposure to Java, Spring Boot,
                REST APIs, CRUD operations, React.js and MySQL.
                Worked on backend development, database integration
                and application development.
              </p>

              <div className="experience-skills">
                <span>Core Java</span>
                <span>Spring Boot</span>
                <span>REST APIs</span>
                <span>MySQL</span>
                <span>React.js</span>
              </div>
            </div>
          </div>

          {/* Training and Certification */}
          <div className="experience-card">
            <div className="experience-icon">
              <FaGraduationCap />
            </div>

            <div className="experience-content">
              <span className="experience-tag">
                TRAINING & CERTIFICATION
              </span>

              <h3>Java Full Stack Development</h3>
              <h4>Veracity Software Pvt. Ltd. | Pune</h4>

              <p>
                Completed training in Java Full Stack Development,
                covering Core Java, Spring Boot, REST API development,
                React.js and MySQL.
              </p>

              <p>
                Gained practical knowledge of backend development,
                frontend integration, database management and
                application development through hands-on exercises
                and project-based learning.
              </p>

              <div className="experience-skills">
                <span>Core Java</span>
                <span>Spring Boot</span>
                <span>React.js</span>
                <span>MySQL</span>
              </div>

              <div className="experience-highlight">
                <FaCertificate />
                Java Full Stack Development Training
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
