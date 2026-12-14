
import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaWallet,
  FaTicketAlt,
  FaUserGraduate,
  FaBox
} from "react-icons/fa";

import "./Projects.css";

const projects = [
  {
    category: "FULL STACK",
    duration: "1 Month",
    title: "Digital Wallet",
    icon: <FaWallet />,
    description:
      "A wallet application where users can create accounts, deposit money, transfer funds and make QR code payments.",
    features: [
      "Spring Boot REST APIs for wallet creation, deposits and transfers.",
      "QR code generation and QR payment functionality.",
      "Email and SMS notification services.",
      "React frontend with MySQL database and JPA."
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "JPA",
      "MySQL",
      "React.js"
    ],
    links: [
      {
        label: "Backend Code",
        url: "https://github.com/amarbhise59/digital-wallet"
      },
      {
        label: "Frontend Code",
        url: "https://github.com/amarbhise59/digital-wallet-ui"
      }
    ]
  },
  {
    category: "BACKEND + MVC",
    duration: "4 Months",
    title: "BookMyShow Ticket Booking",
    icon: <FaTicketAlt />,
    description:
      "A ticket booking application that allows users to register, browse movies and events, select seats and book tickets.",
    features: [
      "MVC architecture with controller, service and repository layers.",
      "User registration, login and booking endpoints.",
      "Spring Data JPA entities for users, events and bookings.",
      "Input validation and exception handling with MySQL."
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "JPA",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    links: [
      {
        label: "View Code",
        url: "https://github.com/amarbhise59/BookMyShow-Demo"
      }
    ]
  },
  {
    category: "FULL STACK",
    duration: "1 Month",
    title: "Student Management System",
    icon: <FaUserGraduate />,
    description:
      "A web application for managing student and academic records with complete CRUD functionality.",
    features: [
      "Spring Boot and Hibernate/JPA backend.",
      "MySQL database integration.",
      "React frontend for managing student records.",
      "Create, read, update and delete operations."
    ],
    technologies: [
      "React.js",
      "Spring Boot",
      "Hibernate",
      "JPA",
      "MySQL"
    ],
    links: [
      {
        label: "GitHub Repositories",
        url: "https://github.com/amarbhise59?tab=repositories"
      }
    ]
  },
  {
    category: "BACKEND API",
    duration: "GitHub Project",
    title: "Products REST API",
    icon: <FaBox />,
    description:
      "A secured product catalogue API with JWT authentication and role-based access control.",
    features: [
      "JWT authentication with register, login and refresh endpoints.",
      "ADMIN and USER roles using Spring Security.",
      "Paginated product listing with DTOs and validation.",
      "Swagger/OpenAPI documentation."
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "JPA",
      "MySQL",
      "Swagger"
    ],
    links: [
      {
        label: "View Code",
        url: "https://github.com/amarbhise59/productsAPI"
      }
    ]
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="projects-container">

        <div className="projects-heading">
          <span>MY PORTFOLIO</span>
          <h2>
            What I've <span>Built</span>
          </h2>
          <p>
            Projects where I apply my skills to build practical
            applications and backend solutions.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-top">

                <div className="project-icon">
                  {project.icon}
                </div>

                <div className="project-meta">
                  <span className="project-category">
                    {project.category}
                  </span>
                  <span className="project-duration">
                    {project.duration}
                  </span>
                </div>

              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <ul className="project-features">
                {project.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>

              <div className="project-tech">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                {project.links.map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub />
                    {link.label}
                    <FaExternalLinkAlt className="external-icon" />
                  </a>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
