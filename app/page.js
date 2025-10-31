'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const skills = {
    frontend: ['React', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'],
    backend: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'GraphQL'],
    tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Vercel']
  };

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with user authentication, product management, and payment integration.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#'
    },
    {
      title: 'Task Management App',
      description: 'Real-time collaborative task management system with drag-and-drop functionality.',
      tech: ['Next.js', 'Express', 'PostgreSQL', 'Socket.io'],
      github: '#'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics with interactive charts and data visualization.',
      tech: ['React', 'Node.js', 'Chart.js', 'MongoDB'],
      github: '#'
    },
    {
      title: 'Weather Forecast App',
      description: 'Weather application with geolocation, 7-day forecast, and responsive design.',
      tech: ['JavaScript', 'REST API', 'CSS3', 'HTML5'],
      github: '#'
    }
  ];

  return (
    <div className={styles.container}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>Meet.</div>
        <ul className={styles.navLinks}>
          <li><a href="#home" onClick={() => setActiveSection('home')}>Home</a></li>
          <li><a href="#about" onClick={() => setActiveSection('about')}>About</a></li>
          <li><a href="#skills" onClick={() => setActiveSection('skills')}>Skills</a></li>
          <li><a href="#projects" onClick={() => setActiveSection('projects')}>Projects</a></li>
          <li><a href="#contact" onClick={() => setActiveSection('contact')}>Contact</a></li>
        </ul>
      </nav>

      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Hi, I'm <span className={styles.highlight}>Meet</span>
          </h1>
          <h2 className={styles.heroSubtitle}>Full Stack Developer</h2>
          <p className={styles.heroDescription}>
            Passionate about creating elegant solutions to complex problems.
            Specialized in building modern web applications with cutting-edge technologies.
          </p>
          <div className={styles.heroButtons}>
            <a href="#projects" className={styles.primaryBtn}>View Projects</a>
            <a href="#contact" className={styles.secondaryBtn}>Get In Touch</a>
          </div>
        </div>
        <div className={styles.heroAnimation}>
          <div className={styles.codeBlock}>
            <div className={styles.codeLine}>
              <span className={styles.keyword}>const</span> developer = {'{'}
            </div>
            <div className={styles.codeLine}>
              &nbsp;&nbsp;name: <span className={styles.string}>'Meet'</span>,
            </div>
            <div className={styles.codeLine}>
              &nbsp;&nbsp;role: <span className={styles.string}>'Full Stack Developer'</span>,
            </div>
            <div className={styles.codeLine}>
              &nbsp;&nbsp;skills: [<span className={styles.string}>'React'</span>, <span className={styles.string}>'Node.js'</span>, <span className={styles.string}>'MongoDB'</span>],
            </div>
            <div className={styles.codeLine}>
              &nbsp;&nbsp;passion: <span className={styles.string}>'Building great apps'</span>
            </div>
            <div className={styles.codeLine}>
              {'}'};
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={styles.about}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <div className={styles.titleUnderline}></div>
        </div>
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <p>
              I'm a passionate Full Stack Developer with a strong foundation in modern web technologies.
              As a fresher, I bring fresh perspectives and enthusiasm to every project I work on.
            </p>
            <p>
              My journey in web development began with a curiosity about how things work on the internet.
              Since then, I've dedicated myself to learning and mastering both frontend and backend technologies.
            </p>
            <p>
              I believe in writing clean, maintainable code and creating user experiences that are both
              functional and delightful. I'm always eager to learn new technologies and take on challenging projects.
            </p>
          </div>
          <div className={styles.aboutStats}>
            <div className={styles.statCard}>
              <h3>10+</h3>
              <p>Projects Completed</p>
            </div>
            <div className={styles.statCard}>
              <h3>15+</h3>
              <p>Technologies</p>
            </div>
            <div className={styles.statCard}>
              <h3>100%</h3>
              <p>Dedication</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className={styles.skills}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Technical Skills</h2>
          <div className={styles.titleUnderline}></div>
        </div>
        <div className={styles.skillsGrid}>
          <div className={styles.skillCategory}>
            <h3>Frontend Development</h3>
            <div className={styles.skillTags}>
              {skills.frontend.map((skill, index) => (
                <span key={index} className={styles.skillTag}>{skill}</span>
              ))}
            </div>
          </div>
          <div className={styles.skillCategory}>
            <h3>Backend Development</h3>
            <div className={styles.skillTags}>
              {skills.backend.map((skill, index) => (
                <span key={index} className={styles.skillTag}>{skill}</span>
              ))}
            </div>
          </div>
          <div className={styles.skillCategory}>
            <h3>Tools & Technologies</h3>
            <div className={styles.skillTags}>
              {skills.tools.map((skill, index) => (
                <span key={index} className={styles.skillTag}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.projects}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <div className={styles.titleUnderline}></div>
        </div>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={styles.projectTech}>
                {project.tech.map((tech, i) => (
                  <span key={i} className={styles.techBadge}>{tech}</span>
                ))}
              </div>
              <a href={project.github} className={styles.projectLink}>View Code →</a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <div className={styles.titleUnderline}></div>
        </div>
        <div className={styles.contactContent}>
          <p className={styles.contactText}>
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
            I'll try my best to get back to you!
          </p>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:meet.dev@example.com">meet.dev@example.com</a>
            </div>
            <div className={styles.contactItem}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
              </svg>
              <a href="https://github.com/meet" target="_blank" rel="noopener noreferrer">github.com/meet</a>
            </div>
            <div className={styles.contactItem}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <a href="https://linkedin.com/in/meet" target="_blank" rel="noopener noreferrer">linkedin.com/in/meet</a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© 2024 Meet. Built with Next.js & passion.</p>
      </footer>
    </div>
  );
}
