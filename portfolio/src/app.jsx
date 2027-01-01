
import React from "react";
import "./App.css";

const projects = [
  {
    title: "Project One",
    category: "Web Development",
    description:
      "A modern and responsive web application built with React.",
    tech: "React · CSS · JavaScript",
    link: "https://github.com/"
  },
  {
    title: "Project Two",
    category: "UI / UX Design",
    description:
      "A clean and intuitive interface focused on user experience.",
    tech: "Figma · HTML · CSS",
    link: "https://github.com/"
  },
  {
    title: "Project Three",
    category: "Full Stack",
    description:
      "A dynamic application designed to solve real-world problems.",
    tech: "React · Node.js · MongoDB",
    link: "https://github.com/"
  }
];

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          PORT<span>FOLIO.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            ✦ HELLO, I'M
          </p>

          <h1>
            Firas Khurshid<span>.</span>
          </h1>

          <h2>
            Creative Developer &
            <span> Designer</span>
          </h2>

          <p className="hero-description">
            I create beautiful digital experiences through
            clean code, creative thinking and modern design.
            Welcome to my personal portfolio.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Get In Touch
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank">
              GitHub ↗
            </a>
            <a href="https://linkedin.com/" target="_blank">
              LinkedIn ↗
            </a>
            <a href="https://instagram.com/" target="_blank">
              Instagram ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow"></div>
          <div className="profile-card">
            <div className="profile-icon">✦</div>
            <p>DESIGN. BUILD. CREATE.</p>
            <h3>Turning ideas into digital reality.</h3>
            <span>Available for opportunities ●</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <p className="section-label">01 / ABOUT ME</p>

        <h2>
          A little bit <span>about me.</span>
        </h2>

        <p className="about-text">
          I'm a passionate developer who loves building
          creative, functional and visually appealing
          digital experiences. I enjoy exploring new
          technologies, solving problems and continuously
          improving my skills.
          <br /><br />
          My goal is to turn ideas into meaningful
          products that make a difference.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <p className="section-label">02 / MY EXPERTISE</p>

        <h2>Skills & <span>Technologies.</span></h2>

        <div className="skills-grid">
          {[
            "HTML5",
            "CSS3",
            "JavaScript",
            "React",
            "Node.js",
            "Python",
            "Git & GitHub",
            "Figma"
          ].map((skill) => (
            <div className="skill-card" key={skill}>
              <span>✦</span> {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <p className="section-label">03 / SELECTED WORK</p>

        <h2>Featured <span>Projects.</span></h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.title}>
              <div className="project-number">
                0{index + 1}
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <p className="project-tech">
                {project.tech}
              </p>

              <a href={project.link} target="_blank">
                View Project ↗
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <p className="section-label">04 / GET IN TOUCH</p>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p>
          I'm always interested in new opportunities,
          collaborations and creative ideas.
        </p>

        <a
          href="mailto:yourmail@example.com"
          className="primary-btn"
        >
          Let's Work Together ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2027 Your Name. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  );
}

export default App;
