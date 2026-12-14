
import React from "react";

import {
  FaServer,
  FaDatabase,
  FaCode,
  FaShieldAlt,
  FaCubes,
  FaCheckCircle,
  FaJava
} from "react-icons/fa";

import {
  SiSpring,
  SiHibernate,
  SiJsonwebtokens,
  SiApachemaven,
  SiReact,
  SiJavascript,
  SiHtml5,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiSwagger,
  SiEclipseide
} from "react-icons/si";

import "./Skill.css";

const skillGroups = [
  {
    title: "Backend",
    icon: <FaServer />,
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "Spring Boot", icon: <SiSpring /> },
      { name: "Spring Data JPA", icon: <SiSpring /> },
      { name: "Hibernate", icon: <SiHibernate /> },
      { name: "JWT Security", icon: <SiJsonwebtokens /> },
      { name: "REST APIs", icon: <FaServer /> },
      { name: "Maven", icon: <SiApachemaven /> }
    ]
  },
  {
    title: "Frontend",
    icon: <FaCode />,
    skills: [
      { name: "React.js", icon: <SiReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <FaCode /> }
    ]
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    skills: [
      { name: "MySQL", icon: <SiMysql /> }
    ]
  },
  {
    title: "Tools",
    icon: <FaCubes />,
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Swagger", icon: <SiSwagger /> },
      { name: "STS 4", icon: <SiEclipseide /> }
    ]
  }
];

const concepts = [
  "Object-Oriented Programming",
  "MVC Architecture",
  "Core Java & J2EE",
  "Validation & Exception Handling"
];

function Skill() {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-heading">
        <span>MY TECHNICAL EXPERTISE</span>

        <h2>
          Tech I <span>Work With</span>
        </h2>

        <p>
          Technologies and concepts I use across my development projects.
        </p>
      </div>

      <div className="skills-container">

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-card-heading">
                <div className="skill-category-icon">
                  {group.icon}
                </div>

                <h3>{group.title}</h3>
              </div>

              <div className="skill-items">
                {group.skills.map((skill, skillIndex) => (
                  <div className="skill-item" key={skillIndex}>

                    <span className="skill-logo">
                      {skill.icon}
                    </span>

                    <span>{skill.name}</span>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        <div className="concepts-card">

          <div className="concepts-heading">
            <div className="skill-category-icon">
              <FaShieldAlt />
            </div>

            <h3>Concepts</h3>
          </div>

          <div className="concepts-list">
            {concepts.map((concept, index) => (
              <div className="concept-item" key={index}>
                <FaCheckCircle />
                <span>{concept}</span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skill;
