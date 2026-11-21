"use client";

import type { FormEvent } from "react";

const GITHUB_URL = "https://github.com/siaabianx03";
const EMAIL = "sophiabianca.licayan@hcdc.edu.ph";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Resume" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const facts = [
  { title: "Location", text: "Davao City, Philippines" },
  { title: "Studying", text: "BS Information Technology" },
  { title: "Interests", text: "Gaming, web design, new tech" },
  { title: "Status", text: "Open to internships" },
];

const softSkills = [
  "Quick learner",
  "Problem solving",
  "Teamwork",
  "Attention to detail",
  "Time management",
];

const languages = ["English", "Filipino"];

// Replace each url with the real repo link and write a real description
const projects = [
  {
    title: "Project One",
    description: "A short description of what this project does.",
    tags: ["HTML", "CSS"],
    url: GITHUB_URL,
  },
  {
    title: "Project Two",
    description: "A short description of what this project does.",
    tags: ["HTML", "JavaScript"],
    url: GITHUB_URL,
  },
  {
    title: "Project Three",
    description: "A short description of what this project does.",
    tags: ["HTML", "CSS", "JavaScript"],
    url: GITHUB_URL,
  },
];

export default function Home() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const mobile = data.get("mobile");
    const email = data.get("email");
    const message = data.get("message");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <strong>Sophia</strong>
          <span>Web Developer</span>
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="home-section">
        <div className="hero-content">
          <p>Hello, I&apos;m</p>
          <h1>Sophia Bianca Licayan</h1>
          <h2>Web Developer &amp; Designer</h2>
          <p className="intro">
            I build simple, clean websites with <code>HTML</code>,{" "}
            <code>CSS</code> and <code>JavaScript</code>. Passionate about
            learning and creating.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn secondary-btn">
              View work &rarr;
            </a>
            <a href="#resume" className="btn secondary-btn">
              View resume
            </a>
            <a href="#contact" className="btn primary-btn">
              Contact me
            </a>
          </div>
        </div>
        <div className="hero-image">
          <span className="badge">Open to internships</span>
          <div className="circle-frame">SBL</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            Hi! I&apos;m Sophia Bianca Licayan, a student and aspiring BSIT
            graduate at Holy Cross of Davao College. I love gaming and learning
            new technologies. I work with HTML, CSS, and JavaScript, and I&apos;m
            currently exploring more about web development and design.
          </p>
          <p>
            My goal is to build projects that are simple, user-friendly, and
            helpful. I believe in learning by doing and continuously improving
            my skills.
          </p>

          <div className="about-facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.title}>
                <h4>{fact.title}</h4>
                <p>{fact.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="resume-section">
        <h2>My Resume</h2>
        <p className="subtitle">
          A quick look at my education, skills, and experience
        </p>

        <div className="resume-content">
          <div className="resume-box resume-summary">
            <h3>Profile Summary</h3>
            <p>
              Motivated BSIT student with hands-on practice in front-end web
              development. Comfortable building responsive pages with HTML, CSS,
              and JavaScript, and eager to grow into full web applications. A
              fast learner who enjoys turning ideas into clean, usable
              interfaces.
            </p>
          </div>

          <div className="resume-columns">
            <div className="resume-box">
              <h3>Education</h3>
              <div className="resume-item">
                <h4>BS in Information Technology</h4>
                <p>Holy Cross of Davao College</p>
                {/* TODO: put your real start year, e.g. "2022 - Present" */}
                <p className="meta">2025 - Present</p>
                <ul>
                  <li>
                    Coursework in programming, web development, and information
                    systems
                  </li>
                  <li>
                    Building portfolio projects to practice what I learn in
                    class
                  </li>
                </ul>
              </div>
            </div>

            <div className="resume-box">
              <h3>Experience</h3>
              <div className="resume-item">
                <h4>Personal &amp; Academic Web Projects</h4>
                <p>Self-directed | Student</p>
                {/* TODO: put your real year */}
                <p className="meta">2025 - Present</p>
                <ul>
                  <li>
                    Designed and coded responsive websites with HTML, CSS, and
                    JavaScript
                  </li>
                  <li>Published code on GitHub and practiced version control</li>
                  <li>Built this portfolio from scratch</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="resume-box resume-summary">
            <h3>Soft Skills &amp; Languages</h3>
            <p className="label">Soft Skills</p>
            <div className="tags">
              {softSkills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>

            <p className="label">Languages</p>
            <div className="tags">
              {languages.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          </div>

          {/* Put your resume PDF in /public and name it resume.pdf */}
          <div className="resume-download">
            <a href="/resume.pdf" className="btn primary-btn" download>
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <h2>My Projects</h2>
        <p className="subtitle">
          Here are 3 of my recent works - click to visit them on GitHub
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub &rarr;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Contact Me</h2>
            <p>Phone: 09067709707</p>
            <p>
              Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>Location: Davao City</p>
            <p>
              GitHub:{" "}
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                github.com/siaabianx03
              </a>
            </p>
          </div>

          <div className="contact-form">
            <h2>Get in Touch</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Full Name" required />
              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Contact"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                required
              />
              <textarea name="message" placeholder="Your message" required />
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

    </>
  );
}