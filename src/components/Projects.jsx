
import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Digital Wallet",
      description:
        "A secure digital wallet application that allows users to create accounts, check balances, transfer money, view transaction history and make QR payments.",
      technologies: ["Java", "Spring Boot", "React.js", "MySQL"],
      github: "https://github.com/amarbhise59/digital-wallet",
      type: "Full Stack Project"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <h2 className="projects-title">
          My <span>Projects</span>
        </h2>

        <p className="projects-subtitle">
          Some projects I have developed using modern technologies.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <span className="project-type">
                {project.type}
              </span>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn"
              >
                View GitHub →
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
