import './App.css';

import { useState } from 'react';

import { motion } from 'framer-motion';

const personal = {
  name: "Sindhu Ganji",
  fullName: "Ganji Pushpa Sri Sindhu",
  role: "Computer Science Engineering Student",
  email: "pushpasrisindhuganji@gmail.com",
  github: "https://github.com/Sindhuganji",
  linkedin:
    "https://www.linkedin.com/in/pushpa-sri-sindhu-ganji-7a5225316/",
  profileImage: "/profile.jpeg",
  resume: "/resume.pdf",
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
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "Java"],
  },
  {
    number: "02",
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    number: "03",
    title: "Data Science & ML",
    skills: [
      "Machine Learning",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TensorFlow",
      "XGBoost",
    ],
  },
  {
    number: "04",
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Streamlit",
      "MySQL",
    ],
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
    title: "AML Intelligence",
    subtitle: "Anti-Money Laundering Detection System",
    category: "FEATURED PROJECT · MACHINE LEARNING",
    description:
      "An end-to-end machine learning platform designed to identify suspicious financial transactions. Developed using IBM AML and Elliptic Bitcoin datasets, incorporating feature engineering, class imbalance analysis, model evaluation and an interactive Streamlit dashboard.",
    technologies: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "TensorFlow",
      "Pandas",
      "Streamlit",
    ],
    accent: "lilac",
    featured: true,
    github:
      "https://github.com/Sindhuganji/Anti-Money-Laundering",
    demo:
      "https://anti-money-laundering-uzftwee26zbenkk2q4hf9t.streamlit.app/",
    highlights: [
      "31.89M+ transactions analyzed",
      "Random Forest, Isolation Forest & Autoencoder",
      "Interactive risk analysis dashboard",
    ],
  },
  {
    number: "02",
    title: "CMOS Circuit Defect Analysis",
    subtitle: "ML-driven Research Project",
    category: "RESEARCH · MACHINE LEARNING",
    description:
      "Explored machine learning techniques for identifying patterns in CMOS circuit defect data through preprocessing, Bayesian learning, dimensionality reduction and clustering.",
    technologies: [
      "Python",
      "PyMC",
      "Scikit-learn",
      "UMAP",
      "LDA",
      "t-SNE",
    ],
    accent: "peach",
  },
  {
    number: "03",
    title: "AI-Powered Intelligent Excuse Generator",
    subtitle: "Artificial Intelligence Application",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "Developed an AI-powered application that generates contextual and creative excuses based on user-provided situations.",
    technologies: [
      "Python",
      "AI",
      "Application Development",
    ],
    accent: "blue",
  },
  {
    number: "04",
    title: "AI Crop Prediction System",
    subtitle: "Agricultural Machine Learning",
    category: "MACHINE LEARNING · AGRICULTURE",
    description:
      "Worked on a machine learning-based crop prediction application designed to support agricultural decision-making using input data and predictive techniques.",
    technologies: [
      "Python",
      "Machine Learning",
      "Data Analysis",
    ],
    accent: "green",
  },
  {
    number: "05",
    title: "Daily Standup Tool",
    subtitle: "Team Productivity Application",
    category: "WEB DEVELOPMENT",
    description:
      "Developed a tool to support daily team standups and organize updates, helping teams communicate progress and track their work.",
    technologies: [
      "JavaScript",
      "React",
      "Web Development",
    ],
    accent: "lavender",
  },
];

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const heroItem = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const photoAnimation = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    y: 30,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1,
      delay: 0.3,
      ease: "easeOut",
    },
  },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function AnimatedSection({ children, className = "", id }) {
  return (
    <motion.section
      className={`section ${className}`}
      id={id}
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={`project-card project-${project.accent} ${
        project.featured ? "featured-project" : ""
      }`}
      key={project.number}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: (index % 2) * 0.15,
      }}
      whileHover={{ y: -8 }}
    >
      <div className="project-top">
        <span className="project-number">
          {project.number}
        </span>

        {project.featured && (
          <span className="featured-badge">
            ✦ FEATURED
          </span>
        )}

        <span className="project-mark">↗</span>
      </div>

      <div className="project-content">
        <span className="project-category">
          {project.category}
        </span>

        <h3>{project.title}</h3>

        {project.subtitle && (
          <h4 className="project-subtitle">
            {project.subtitle}
          </h4>
        )}

        <p>{project.description}</p>

        {project.highlights && (
          <div className="project-highlights">
            {project.highlights.map((item) => (
              <div key={item}>
                <span>✦</span>
                {item}
              </div>
            ))}
          </div>
        )}

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

        {(project.github || project.demo) && (
          <div className="project-actions">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="button button-dark"
              >
                Live Demo <span>↗</span>
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                GitHub <span>↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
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
          <a
            href="#home"
            className="brand"
            onClick={closeMenu}
          >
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

          <nav
            className={`navigation ${
              menuOpen ? "navigation-open" : ""
            }`}
          >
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
          <motion.div
            className="hero-content"
            variants={heroContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className="hero-label"
              variants={heroItem}
            >
              <span className="availability-dot"></span>
              COMPUTER SCIENCE ENGINEERING STUDENT
            </motion.span>

            <motion.h1 variants={heroItem}>
              Hello, I'm
              <br />
              <span>{personal.name}.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              variants={heroItem}
            >
              I am a Computer Science Engineering student
              passionate about Artificial Intelligence,
              Machine Learning and Software Development.
              I enjoy transforming ideas into practical
              solutions through technology, experimentation
              and continuous learning.
            </motion.p>

            <motion.div
              className="hero-actions"
              variants={heroItem}
            >
              <a
                href="#projects"
                className="button button-dark"
              >
                Explore my work <span>↗</span>
              </a>

              <a
                href={personal.resume}
                className="button button-outline"
                download
              >
                Download Resume ↓
              </a>
            </motion.div>

            <motion.div
              className="hero-socials"
              variants={heroItem}
            >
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
            </motion.div>
          </motion.div>

          {/* PROFILE IMAGE */}

          <motion.div
            className="hero-visual"
            variants={photoAnimation}
            initial="hidden"
            animate="visible"
          >
            <div className="photo-frame animated-photo">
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

            <motion.div
              className="decorative-circle"
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>
        </section>

        {/* INTRO STRIP */}

        <div className="intro-strip">
          <div className="section-wrap intro-inner">
            <span>CURIOUS MIND.</span>
            <span>CONTINUOUS LEARNING.</span>
            <span>MEANINGFUL WORK.</span>
          </div>
        </div>

        {/* ABOUT */}

        <AnimatedSection
          className="section-wrap"
          id="about"
        >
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
                I'm {personal.name}, a Computer Science
                Engineering student interested in software
                development, data science and artificial
                intelligence.
              </p>

              <p>
                My academic journey has given me opportunities
                to explore programming, machine learning and
                real-world problem solving. I enjoy understanding
                how things work and applying what I learn through
                practical projects.
              </p>

              <p>
                I believe in continuous learning, consistency
                and building solutions that are useful and
                meaningful.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">NAME</span>
                <strong>{personal.name}</strong>
              </div>

              <div className="detail-item">
                <span className="detail-label">FIELD</span>
                <strong>
                  Computer Science & Engineering
                </strong>
              </div>

              <div className="detail-item">
                <span className="detail-label">INTERESTS</span>
                <strong>
                  AI · ML · Software Development
                </strong>
              </div>

              <div className="detail-item">
                <span className="detail-label">LOCATION</span>
                <strong>India</strong>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* EDUCATION */}

        <AnimatedSection
          className="education-section"
          id="education"
        >
          <div className="section-wrap">
            <SectionHeading
              eyebrow="02 — EDUCATION"
              title="Academic background."
              description="My learning journey across computer science and data science."
            />

            <div className="education-list">
              <motion.article
                className="education-card"
                whileHover={{ x: 8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="education-year">
                  2024 — 2028
                </div>

                <div className="education-info">
                  <span className="education-type">
                    UNDERGRADUATE DEGREE
                  </span>

                  <h3>
                    B.Tech — Computer Science and Engineering
                  </h3>

                  <p>SRM University–AP</p>
                </div>

                <span className="education-arrow">↗</span>
              </motion.article>

              <motion.article
                className="education-card"
                whileHover={{ x: 8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="education-year">
                  ONGOING
                </div>

                <div className="education-info">
                  <span className="education-type">
                    DUAL DEGREE PROGRAMME
                  </span>

                  <h3>
                    BS in Data Science and Applications
                  </h3>

                  <p>
                    Indian Institute of Technology Madras
                  </p>
                </div>

                <span className="education-arrow">↗</span>
              </motion.article>
            </div>
          </div>
        </AnimatedSection>

        {/* SKILLS */}

        <AnimatedSection
          className="section-wrap"
          id="skills"
        >
          <SectionHeading
            eyebrow="03 — SKILLS"
            title="Tools I work with."
            description="Technologies and concepts I have explored through coursework and projects."
          />

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-card"
                key={group.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -7 }}
              >
                <span className="skill-number">
                  {group.number}
                </span>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        {/* EXPERIENCE */}

        <AnimatedSection
          className="experience-section"
          id="experience"
        >
          <div className="section-wrap">
            <SectionHeading
              eyebrow="04 — EXPERIENCE"
              title="Where I've applied my learning."
              description="Research and practical experience."
            />

            <div className="experience-list">
              {experiences.map((experience, index) => (
                <motion.article
                  className="experience-card"
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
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
                </motion.article>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* PROJECTS */}

        <AnimatedSection
          className="section-wrap"
          id="projects"
        >
          <SectionHeading
            eyebrow="05 — SELECTED PROJECTS"
            title="Things I've worked on."
            description="A selection of academic, research and personal projects."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={index}
              />
            ))}
          </div>
        </AnimatedSection>

        {/* CONTACT */}

        <motion.section
          className="contact-section"
          id="contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-wrap contact-inner">
            <div>
              <span className="eyebrow">
                06 — CONTACT
              </span>

              <h2>
                Have an opportunity
                <br />
                or an idea?
              </h2>

              <p>
                I'm open to connecting, learning and exploring
                opportunities in technology.
              </p>
            </div>

            <div className="contact-details">
              <span className="detail-label">
                GET IN TOUCH
              </span>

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
        </motion.section>
      </main>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a
            href="#home"
            className="footer-brand"
          >
            {personal.name}
          </a>

          <span>
            © 2026 {personal.name.toUpperCase()}.
            ALL RIGHTS RESERVED.
          </span>

          <a
            href="#home"
            className="back-to-top"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;