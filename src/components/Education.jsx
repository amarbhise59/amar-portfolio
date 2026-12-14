
import React from "react";
import { FaGraduationCap, FaUniversity, FaBookOpen } from "react-icons/fa";
import "./Education.css";

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-container">

        <div className="education-heading">
          <span>ACADEMIC BACKGROUND</span>

          <h2>
            My <span>Education</span>
          </h2>

          <p>
            My academic journey and educational qualifications.
          </p>
        </div>

        <div className="education-timeline">

          <div className="education-card">

            <div className="education-icon">
              <FaGraduationCap />
            </div>

            <div className="education-content">

              <div className="education-top">
                <span className="education-tag">
                  Graduation
                </span>

                <span className="education-status">
                  Completed
                </span>
              </div>

              <h3>B.Tech - Information Technology</h3>

              <h4>
                <FaUniversity />
                Aditya Engineering College
              </h4>

              <p>
                Completed my graduation in Information Technology.
                Developed a strong foundation in programming,
                software development, database management and
                problem-solving.
              </p>

              <div className="education-highlight">
                <FaBookOpen />
                <span>Focus: Java Programming, Software Development & Databases</span>
              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;
