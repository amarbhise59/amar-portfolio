
import React from "react";
import "./Education.css";

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <h2 className="education-title">
          My <span>Education</span>
        </h2>

        <p className="education-subtitle">
          My academic journey and qualifications.
        </p>

        <div className="education-card">
          <div className="education-icon">🎓</div>

          <div className="education-content">
            <span className="education-tag">Graduation</span>

            <h3>B.Tech - Information Technology</h3>

            <h4>Aditya Engineering College</h4>

            <p>
              Completed my graduation in Information Technology.
              Developed a strong foundation in programming,
              software development and database management.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;
