
import React from "react";
import "./Skill.css";

function Skills() {
  const skills = [
    { name: "Java", icon: "☕", level: "Core Java" },
    { name: "Spring Boot", icon: "🍃", level: "Backend Development" },
    { name: "React.js", icon: "⚛️", level: "Frontend Development" },
    { name: "MySQL", icon: "🗄️", level: "Database Management" },
    { name: "HTML & CSS", icon: "🎨", level: "Web Development" },
    { name: "Git & GitHub", icon: "🔗", level: "Version Control" },
    { name: "REST API", icon: "🔌", level: "API Development" },
    { name: "JavaScript", icon: "📜", level: "Programming" }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <h2 className="skills-title">
          My <span>Skills</span>
        </h2>

        <p className="skills-subtitle">
          Technologies and tools I use to build applications.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
