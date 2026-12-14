
import React, { useState, useEffect } from "react";
import "./Navbar.css";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (
          section &&
          window.scrollY >= section.offsetTop - 150
        ) {
          current = link.id;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (id) => {
    setActiveLink(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar-container">
      <nav className="navbar">

        {/* Logo */}
        <a
          href="#home"
          className="logo"
          onClick={() => handleNavClick("home")}
        >
          Amar<span>.</span>
        </a>

        {/* Navigation Links */}
        <ul
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={
                  activeLink === link.id ? "active-link" : ""
                }
                onClick={() => handleNavClick(link.id)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="nav-right">

          {/* Resume Button */}
          <a
            href="/Amar-Resume.pdf"
            className="nav-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
          Resume 
          </a>

          {/* Mobile Menu Button */}
          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            type="button"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;
