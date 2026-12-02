

import React from "react";
import "./App.css";

function App() {
  const skills = [
    "HTML5", "CSS3", "JavaScript", "React",
    "Python", "Git", "GitHub"
  ];

  const projects = [
    {
    
  title: "Calculator App",
  description: "A responsive calculator application with a clean and attractive design. Supports basic arithmetic operations like addition, subtraction, multiplication, and division.",
  tech: "React • JavaScript • CSS",
  link: "https://github.com/EswarChandra25/My_Calculator"

    },
    {
      title: "Personal Portfolio",
      description: "A personal portfolio to showcase my skills, projects and experience.",
      tech: "React • HTML • CSS",
      link: "https://github.com/EswarChandra25/My_Portfolio"
    },
    {
     
  title: "Weather App",
  description: "A responsive weather application that displays real-time weather information, temperature, humidity, wind speed, and weather conditions for different cities.",
  tech: "HTML • CSS • JavaScript • Weather API",
  link: "https://github.com/EswarChandra25/weather_app"

    }
  ];

  return (
    <div className="portfolio">

      <nav className="navbar">
        <a href="#home" className="logo">Eswar Chandra<span>!</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">Hire Me</a>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Eswar Chandra Chadulla</span>
          </h1>

          <h2>Frontend Developer</h2>

          <p className="hero-description">
            I am a passionate Frontend Developer and
            BSc Computer Applications graduate.
            I enjoy creating modern, responsive and
            user-friendly websites.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/EswarChandra25" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="www.linkedin.com/in/eswar-chandra-chadulla" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">EC</div>
          <h2>Eswar Chandra Chadulla</h2>
          <p>Frontend Developer</p>
          <div className="available">
            <span></span> Open to opportunities
          </div>
          </div>

      </section>

      <section id="about" className="section">
        <p className="section-tag">GET TO KNOW ME</p>
        <h2 className="section-title">About <span>Me</span></h2>

        <div className="about-content">
          <div>
            <h3>Passionate Developer</h3>
            <p>
              I recently completed my Bachelor's degree in
              Computer Applications. I have practical experience
              in web development through an internship.
              I enjoy learning new technologies and building
              creative websites.
            </p>
            <p>
              My goal is to become a successful software
              developer and create useful digital products.
            </p>
          </div>

          <div className="about-info">
            <p><strong>Name:</strong> Eswar Chandra</p>
            <p><strong>Degree:</strong> BSc Computer Applications</p>
            <p><strong>Role:</strong> Frontend Developer</p>
            <p><strong>Location:</strong> Andhra Pradesh, India</p>
            <p><strong>Experience:</strong> Fresher</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <p className="section-tag">WHAT I KNOW</p>
        <h2 className="section-title">My <span>Skills</span></h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-tag">MY RECENT WORK</p>
        <h2 className="section-title">My <span>Projects</span></h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-number">0{index + 1}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech">{project.tech}</div>
              <a href={project.link} className="project-link">
                View Project ↗
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <p className="section-tag">LET'S CONNECT</p>
        <h2 className="section-title">Contact <span>Me</span></h2>
        <p>8688297671</p>
        

        <p>
          I am looking for opportunities to start my career
          as a Frontend Developer. Let's work together!
        </p>

        <a href="mailto:chadullaeswar678@gmail.com" className="primary-btn">
          Send Me an Email ↗
        </a>
      </section>

      <footer>
        <p>© 2026 Eswar Chandra. All Rights Reserved.</p>
        <a href="#home">Back to Top ↑</a>
      </footer>

    </div>
  );
}

export default App;
