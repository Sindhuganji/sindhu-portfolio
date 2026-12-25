import './App.css';

import { useState } from 'react';

const personal = {
  name: "Sindhu Ganji",
  fullName: "Ganji Pushpa Sri Sindhu",
  role: "Computer Science Engineering Student",
  email: "pushpasrisindhuganji@gmail.com",
  github: "https://github.com/Sindhuganji",
  linkedin:
    "https://www.linkedin.com/in/pushpa-sri-sindhu-ganji-7a5225316/",
  profileImage: "/profile.jpeg",
};

const navigation = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    skills: ["C", "C++", "Python", "Java"],
  },
  {
    number: "02",
    title: "Web & Database",
    skills: ["HTML", "CSS", "JavaScript", "React", "MySQL"],
  },
  {
    number: "03",
    title: "Data Science & ML",
    skills: [
      "Machine Learning",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
    ],
  },
  {
    number: "04",
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Streamlit"],
  },
];

const experiences = [
  {
    period: "2026",
    role: "Machine Learning Research Intern",
    organization: "SRM University–AP",
    description:
      "Worked on an ML-driven approach to understand and analyze defects in CMOS circuits. Explored data preprocessing, dimensionality reduction, Bayesian learning and clustering techniques.",
    tags: ["Machine Learning", "Python", "Data Analysis"],
  },
];

const projects = [
  {
    number: "01",
    title: "Anti-Money Laundering Detection System",
    category: "Machine Learning · Financial Analytics",
    description:
      "Developed a machine learning-based system to identify suspicious financial transactions. Worked with IBM AML and Elliptic Bitcoin datasets, focusing on feature engineering, imbalanced classification and model evaluation.",
    technologies: ["Python", "XGBoost", "Random Forest", "Streamlit"],
    accent: "lilac",
  },
  {
    number: "02",
    title: "CMOS Circuit Defect Analysis",
    category: "Research · Machine Learning",
    description:
      "Explored machine learning techniques for identifying patterns in CMOS circuit defect data through preprocessing, Bayesian learning, dimensionality reduction and clustering.",
    technologies: ["Python", "PyMC", "Scikit-learn", "UMAP"],
    accent: "peach",
  },
  {
    number: "03",
    title: "AI-Powered Intelligent Excuse Generator",
    category: "Artificial Intelligence · Application Development",
    description:
      "Developed an AI-powered application that generates contextual and creative excuses based on user-provided situations.",
    technologies: ["Python", "AI", "Application Development"],
    accent: "blue",
  },
  {
    number: "04",
    title: "AI Crop Prediction System",
    category: "Machine Learning · Agriculture",
    description:
      "Worked on a machine learning-based crop prediction application designed to support agricultural decision-making using input data and predictive techniques.",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    accent: "green",
  },
  {
    number: "05",
    title: "Daily Standup Tool",
    category: "Web Development · Productivity",
    description:
      "Developed a tool to support daily team standups and organize updates, helping teams communicate progress and track their work.",
    technologies: ["JavaScript", "React", "Web Development"],
    accent: "lavender",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="brand" onClick={closeMenu}>
  Sindhu Ganji<span>.</span>
</a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}

            <a
              href={`mailto:${personal.email}`}
              className="nav-contact"
              onClick={closeMenu}
            >
              Let's Connect <span>↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <span className="hero-label">
              <span className="availability-dot"></span>
              COMPUTER SCIENCE ENGINEERING STUDENT
            </span>

            <h1>
              Hello, I'm
              <br />
              <span>{personal.name}.</span>
            </h1>

            <p className="hero-description">
              I enjoy exploring technology, building meaningful applications
              and solving problems through programming and machine learning.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-dark">
                Explore my work <span>↗</span>
              </a>

              <a href="#contact" className="button button-outline">
                Get in touch
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href={`mailto:${personal.email}`}>
                Email ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-frame">
              <img
                src={personal.profileImage}
                alt="Sindhu Ganji"
                className="profile-image"
              />
            </div>

            <div className="photo-caption">
              <span>01 / PROFILE</span>
              <span>Based in India</span>
            </div>

            <div className="decorative-circle"></div>
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="intro-strip">
          <div className="section-wrap intro-inner">
            <span>CURIOUS MIND.</span>
            <span>CONTINUOUS LEARNING.</span>
            <span>MEANINGFUL WORK.</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section section-wrap" id="about">
          <SectionHeading
            eyebrow="01 — ABOUT ME"
            title="A little about myself."
            description="An introduction to my academic journey and interests."
          />

          <div className="about-grid">
            <div className="about-main">
              <h3>
                Learning, building and
                <br />
                growing through technology.
              </h3>

              <p>
                I'm {personal.name}, a Computer Science Engineering student
                interested in software development, data science and
                artificial intelligence.
              </p>

              <p>
                My academic journey has given me opportunities to explore
                programming, machine learning and real-world problem solving.
                I enjoy understanding how things work and applying what I
                learn through practical projects.
              </p>

              <p>
                I believe in continuous learning, consistency and building
                solutions that are useful and meaningful.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">NAME</span>
                <strong>{personal.name}</strong>
              </div>

              <div className="detail-item">
                <span className="detail-label">FIELD</span>
                <strong>Computer Science & Engineering</strong>
              </div>

              <div className="detail-item">
                <span className="detail-label">INTERESTS</span>
                <strong>AI · ML · Software Development</strong>
              </div>

              <div className="detail-item">
                <span className="detail-label">LOCATION</span>
                <strong>India</strong>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section education-section" id="education">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="02 — EDUCATION"
              title="Academic background."
              description="My learning journey across computer science and data science."
            />

            <div className="education-list">
              <article className="education-card">
                <div className="education-year">2024 — 2028</div>

                <div className="education-info">
                  <span className="education-type">
                    UNDERGRADUATE DEGREE
                  </span>

                  <h3>B.Tech — Computer Science and Engineering</h3>

                  <p>SRM University–AP</p>
                </div>

                <span className="education-arrow">↗</span>
              </article>

              <article className="education-card">
                <div className="education-year">ONGOING</div>

                <div className="education-info">
                  <span className="education-type">
                    DUAL DEGREE PROGRAMME
                  </span>

                  <h3>BS in Data Science and Applications</h3>

                  <p>Indian Institute of Technology Madras</p>
                </div>

                <span className="education-arrow">↗</span>
              </article>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section section-wrap" id="skills">
          <SectionHeading
            eyebrow="03 — SKILLS"
            title="Tools I work with."
            description="Technologies and concepts I have explored through coursework and projects."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.number}>
                <span className="skill-number">{group.number}</span>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section experience-section" id="experience">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="04 — EXPERIENCE"
              title="Where I've applied my learning."
              description="Research and practical experience."
            />

            <div className="experience-list">
              {experiences.map((experience, index) => (
                <article className="experience-card" key={index}>
                  <div className="experience-period">
                    {experience.period}
                  </div>

                  <div className="experience-content">
                    <span className="experience-organization">
                      {experience.organization}
                    </span>

                    <h3>{experience.role}</h3>

                    <p>{experience.description}</p>

                    <div className="skill-tags">
                      {experience.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section section-wrap" id="projects">
          <SectionHeading
            eyebrow="05 — SELECTED PROJECTS"
            title="Things I've worked on."
            description="A selection of academic, research and personal projects."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card project-${project.accent}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <span className="project-mark">↗</span>
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <span className="eyebrow">06 — CONTACT</span>

              <h2>
                Have an opportunity
                <br />
                or an idea?
              </h2>

              <p>
                I'm open to connecting, learning and exploring opportunities
                in technology.
              </p>
            </div>

            <div className="contact-details">
              <span className="detail-label">GET IN TOUCH</span>

              <a
                href={`mailto:${personal.email}`}
                className="contact-email"
              >
                {personal.email} ↗
              </a>

              <div className="contact-socials">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a href="#home" className="footer-brand">
            {personal.name}
          </a>

          <span>© 2026 {personal.name.toUpperCase()}. ALL RIGHTS RESERVED.</span>

          <a href="#home" className="back-to-top">
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;