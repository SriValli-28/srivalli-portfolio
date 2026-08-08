import { useEffect, useRef, useState } from "react";
import "./App.css";
import profileImage from "./assets/profile.jpeg";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaDownload,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

/* ========================================
   INTRO SCREEN
======================================== */

function IntroScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="intro-screen">
      <div className="intro-panel intro-left"></div>
      <div className="intro-panel intro-right"></div>

      <div className="intro-name">
        SRIVALLI<span>.</span>
      </div>
    </div>
  );
}

/* ========================================
   MOUSE PARTICLES
======================================== */

function MouseParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let animationFrame;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    const createParticles = (event) => {
      for (let i = 0; i < 4; i++) {
        particles.push({
          x: event.clientX,
          y: event.clientY,
          size: Math.random() * 2.5 + 1,
          speedX: (Math.random() - 0.5) * 2,
          speedY: (Math.random() - 0.5) * 2,
          opacity: 1,
          color:
            Math.random() > 0.5
              ? "#ff6b35"
              : "#ffffff",
        });
      }

      if (particles.length > 300) {
        particles = particles.slice(-300);
      }
    };

    const animate = () => {
      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.opacity -= 0.025;

        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.globalAlpha = Math.max(
          particle.opacity,
          0
        );

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 10;
        ctx.shadowColor = particle.color;

        ctx.fill();
      });

      particles = particles.filter(
        (particle) => particle.opacity > 0
      );

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationFrame =
        requestAnimationFrame(animate);
    };

    window.addEventListener(
      "mousemove",
      createParticles
    );

    window.addEventListener(
      "resize",
      resizeCanvas
    );

    animate();

    return () => {
      window.removeEventListener(
        "mousemove",
        createParticles
      );

      window.removeEventListener(
        "resize",
        resizeCanvas
      );

      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="mouse-particles"
    />
  );
}

/* ========================================
   PROJECTS
======================================== */

const projects = [
  {
    title: "Skin Cancer Detection using CNN",

    description:
      "CNN-based image classification project for identifying skin lesion images as benign or malignant, with image preprocessing, augmentation and Grad-CAM visualization.",

    tech: [
      "Python",
      "TensorFlow",
      "Keras",
      "Flask",
      "CNN",
      "Grad-CAM",
    ],

    github:
      "https://github.com/Srivalli-28/cnn-skin-cancer-classifier",
  },

  {
    title:
      "Residential Energy Analytics Platform",

    description:
      "Machine learning platform that analyzes household energy consumption and predicts daily and weekly energy usage from historical data.",

    tech: [
      "Python",
      "Scikit-learn",
      "Streamlit",
      "Pandas",
    ],
  },

  {
    title:
      "Agentic AI Workflow Automation Platform",

    description:
      "Multi-agent AI platform designed to automate software delivery and enterprise workflows with orchestration, event processing and AI-assisted decision support.",

    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Gemini API",
      "Docker",
      "REST API",
    ],
  },

  {
    title:
      "Real-Time Sign Language Translator",

    description:
      "Webcam-based sign-language recognition system with FastAPI prediction endpoints, React interface and multilingual translated subtitles.",

    tech: [
      "Python",
      "FastAPI",
      "React",
      "Computer Vision",
    ],
  },
];

/* ========================================
   SKILLS
======================================== */

const skillGroups = [
  {
    title: "Programming",
    skills: [
      "Python",
      "Java",
      "C",
      "SQL",
    ],
  },

  {
    title: "AI / Machine Learning",

    skills: [
      "Machine Learning",
      "CNN",
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "Data Preprocessing",
    ],
  },

  {
    title: "Web Development",

    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Flask",
      "Java",
    ],
  },

  {
    title: "Database & Tools",

    skills: [
      "MySQL",
      "GitHub",
      "VS Code",
      "Streamlit",
      "Figma",
    ],
  },
];

/* ========================================
   CERTIFICATIONS
======================================== */

const certifications = [
  "Oracle Cloud Infrastructure 2024 AI Foundations Associate",
  "Oracle Cloud Infrastructure 2024 Data Foundations Associate",
  "Oracle Cloud Infrastructure 2024 Foundations Associate",
  "NPTEL - Programming in Java",
  "Cisco - Advanced C",
  "Cisco - Cybersecurity",
  "Cisco - C Programming",
  "Cisco - CCNA",
  "UI/UX Design - LearnTube",
  "Mobile App Development Workshop - COIGN Consultants",
  "Cambridge English Certification",
];

/* ========================================
   APP
======================================== */

function App() {
  return (
    <>
      {/* INTRO */}
      <IntroScreen />

      {/* MOUSE PARTICLES */}
      <MouseParticles />

      {/* NAVBAR */}

      <nav className="navbar">
        <a
          href="#home"
          className="logo"
        >
          SRIVALLI<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>

          <a href="#experience">
            Experience
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#skills">
            Skills
          </a>

          <a href="#certifications">
            Certifications
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}

        <section
          className="hero"
          id="home"
        >
          <div className="hero-content">
            <p className="eyebrow">
              WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              Hi, I'm{" "}
              <span>
                Thota Srivalli
              </span>
            </h1>

            <h2>
              Aspiring AI/ML Engineer
            </h2>

            <p className="hero-description">
              B.Tech Computer Science student
              passionate about machine learning,
              intelligent applications, backend
              development and building practical
              software solutions.
            </p>

            <div className="hero-buttons">
              <a
                href="#projects"
                className="primary-btn"
              >
                View My Projects
              </a>

              <a
                href="/Thota_Srivalli_Resume.pdf"
                className="secondary-btn"
                download
              >
                <FaDownload />
                Resume
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Srivalli-28"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/thota-sri-valli-280177283"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:sriv5711@gmail.com"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="image-glow"></div>

            <img
              src={profileImage}
              alt="Thota Srivalli"
              className="profile-image"
            />
          </div>
        </section>

        {/* ABOUT */}

        <section
          id="about"
          className="section"
        >
          <p className="section-label">
            ABOUT ME
          </p>

          <h2 className="section-title">
            Who <span>I Am</span>
          </h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm Thota Srivalli, a B.Tech
                Computer Science and Engineering
                student at Malla Reddy Engineering
                College for Women, Hyderabad.
              </p>

              <p>
                My career goal is to become an
                AI/ML Engineer. I am interested
                in machine learning, computer
                vision, backend development and
                data-driven applications.
              </p>

              <p>
                I enjoy converting technical
                concepts into practical projects,
                from CNN-based medical image
                analysis to intelligent workflow
                automation and real-time computer
                vision applications.
              </p>
            </div>

            <div className="education-card">
              <span>
                Education
              </span>

              <h3>
                B.Tech - Computer Science &
                Engineering
              </h3>

              <p>
                Malla Reddy Engineering College
                for Women
              </p>

              <div className="education-info">
                <span>
                  2023 - 2027
                </span>

                <span>
                  CGPA: 7.80 / 10
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}

        <section
          id="experience"
          className="section"
        >
          <p className="section-label">
            EXPERIENCE
          </p>

          <h2 className="section-title">
            My <span>Journey</span>
          </h2>

          <div className="experience-card">
            <div className="experience-top">
              <div>
                <p className="company">
                  Kobud
                </p>

                <h3>
                  AI/ML Intern
                </h3>
              </div>

              <span className="date">
                June 2026 - July 2026
              </span>
            </div>

            <ul>
              <li>
                Developed and tested AI
                chatbot workflows for
                interactive user support.
              </li>

              <li>
                Worked on AI/ML model
                experimentation, testing
                and result analysis.
              </li>
            </ul>
          </div>
        </section>

        {/* PROJECTS */}

        <section
          id="projects"
          className="section"
        >
          <p className="section-label">
            PORTFOLIO
          </p>

          <h2 className="section-title">
            Featured{" "}
            <span>Projects</span>
          </h2>

          <p className="section-description">
            Projects focused on artificial
            intelligence, machine learning,
            computer vision and software
            engineering.
          </p>

          <div className="project-grid">
            {projects.map(
              (project, index) => (
                <article
                  className="project-card"
                  key={project.title}
                >
                  <div className="project-number">
                    {String(
                      index + 1
                    ).padStart(2, "0")}
                  </div>

                  <h3>
                    {project.title}
                  </h3>

                  <p>
                    {project.description}
                  </p>

                  <div className="tech-stack">
                    {project.tech.map(
                      (tech) => (
                        <span key={tech}>
                          {tech}
                        </span>
                      )
                    )}
                  </div>

                  {project.github && (
                    <a
                      href={
                        project.github
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <FaGithub />
                      View Source
                    </a>
                  )}
                </article>
              )
            )}
          </div>
        </section>

        {/* SKILLS */}

        <section
          id="skills"
          className="section"
        >
          <p className="section-label">
            TECH STACK
          </p>

          <h2 className="section-title">
            My <span>Skills</span>
          </h2>

          <div className="skills-grid">
            {skillGroups.map(
              (group) => (
                <div
                  className="skill-card"
                  key={group.title}
                >
                  <h3>
                    {group.title}
                  </h3>

                  <div className="skill-list">
                    {group.skills.map(
                      (skill) => (
                        <span key={skill}>
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section
          id="certifications"
          className="section"
        >
          <p className="section-label">
            LEARNING
          </p>

          <h2 className="section-title">
            Certifications &{" "}
            <span>
              Credentials
            </span>
          </h2>

          <div className="cert-grid">
            {certifications.map(
              (certification, index) => (
                <div
                  className="cert-card"
                  key={certification}
                >
                  <span className="cert-number">
                    {String(
                      index + 1
                    ).padStart(2, "0")}
                  </span>

                  <p>
                    {certification}
                  </p>
                </div>
              )
            )}
          </div>
        </section>

        {/* CONTACT */}

        <section
          id="contact"
          className="section contact-section"
        >
          <p className="section-label">
            CONTACT
          </p>

          <h2 className="contact-title">
            Let's build something
            <span> meaningful.</span>
          </h2>

          <p>
            I'm currently interested in
            AI/ML, Data Science and Software
            Development internship opportunities.
          </p>

          <div className="contact-details">
            <a href="mailto:sriv5711@gmail.com">
              <FaEnvelope />
              sriv5711@gmail.com
            </a>

            <a href="tel:+9190xxxxxx60">
              <FaPhoneAlt />
              +91 90xxxxxx60
            </a>

            <span>
              <FaMapMarkerAlt />
              Hyderabad, Telangana
            </span>
          </div>

          <a
            href="mailto:sriv5711@gmail.com"
            className="primary-btn contact-button"
          >
            Say Hello
          </a>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <p>
          Designed & Built by
          Thota Srivalli
        </p>

        <div>
          <a
            href="https://github.com/Srivalli-28"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/thota-sri-valli-280177283"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;