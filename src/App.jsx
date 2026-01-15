import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  Terminal, 
  Database, 
  Cpu, 
  Moon, 
  Sun,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  MapPin,
  Award
} from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= 0 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setActiveSection(id);
    }
  };

  const personalInfo = {
    name: "Battula Dhanush Sai Pavan",
    role: "CS Student & Developer",
    tagline: "Building full-stack solutions and exploring IoT innovations.",
    bio: "I am a second-year Computer Science student with a 9.93 CGPA, dedicated to building a strong technical foundation. With experience in full-stack web development and IoT, I enjoy exploring software engineering and project coordination to contribute to team-based solutions.",
    email: "dhanushspb29@gmail.com",
    location: "Vijayawada, AP",
    social: {
      github: "https://github.com/dhanush290707",
      linkedin: "https://linkedin.com/in/dhanushb29",
    }
  };

  const skills = [
    { 
      category: "Languages", 
      icon: <Terminal size={24} />,
      items: ["Java", "Python", "C", "JavaScript", "SQL"] 
    },
    { 
      category: "Web Development", 
      icon: <Code size={24} />,
      items: ["React", "Vite", "Node.js", "REST APIs", "Map API Integration"] 
    },
    { 
      category: "Databases", 
      icon: <Database size={24} />,
      items: ["MongoDB", "PostgreSQL"] 
    },
    { 
      category: "Tools & IoT", 
      icon: <Cpu size={24} />,
      items: ["Git/GitHub", "VS Code", "Render", "Blynk IoT", "GitHub Copilot"] 
    }
  ];

  const projects = [
    {
      title: "FoodShare Connect",
      description: "Full-stack web application to facilitate food donation tracking. Features real-time tracking map integration and a functional REST API for data persistence.",
      tags: ["Vite", "React", "MongoDB", "Node.js", "Render"],
      link: "https://github.com/dhanush290707",
      featured: true
    },
    {
      title: "CivicResolve",
      description: "A civic issue reporting system built for the SIH 2025 Qualifier. Includes a dashboard for public infrastructure tracking and real-time issue updates.",
      tags: ["Vite", "React", "MongoDB", "Node.js"],
      link: "#",
      featured: true
    },
    {
      title: "Smart Weather Monitoring",
      description: "IoT system monitoring soil moisture, pH, and rainfall. Integrated with Blynk platform for real-time data visualization.",
      tags: ["IoT Sensors", "Python", "Blynk"],
      link: "#",
      featured: false
    },
    {
      title: "Emergency Alert System",
      description: "Push-button alert mechanism for public transportation safety. Pitched at Ideathon 25 to improve emergency response times.",
      tags: ["Hardware Innovation", "Public Safety"],
      link: "#",
      featured: false
    }
  ];

  const education = [
    {
      school: "Koneru Lakshmaiah Educational Foundation University",
      degree: "B.Tech in Computer Science",
      year: "Jul 2024 - Present",
      grade: "CGPA: 9.93"
    },
    {
      school: "Sri Chaitanya Junior College",
      degree: "MPC (Maths, Physics, Chemistry)",
      year: "Jun 2022 - May 2024",
      grade: "89.0%"
    }
  ];

  return (
    <div className="app-container">
      
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo" onClick={() => scrollToSection('home')}>
            <span className="logo-text">Dhanush.</span>
          </div>
          
          <div className="nav-desktop">
            <div className="nav-links">
              {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
                >
                  {item}
                </button>
              ))}
              <button onClick={toggleTheme} className="theme-toggle">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>

          <div className="mobile-menu-btn">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <button onClick={toggleTheme} className="theme-toggle">
                    {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu-dropdown">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="mobile-link"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="status-badge">
            Open to Software Engineering Roles
          </div>
          <h1 className="hero-title">
            <span style={{ display: 'block', marginBottom: '0.5rem' }}>Hi, I'm Dhanush.</span>
            <span className="hero-gradient">
              {personalInfo.role}
            </span>
          </h1>
          <p className="hero-subtitle">
            {personalInfo.tagline}
          </p>
          <div className="hero-buttons">
            <button 
              onClick={() => scrollToSection('projects')}
              className="btn btn-primary"
            >
              View Projects <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn btn-outline"
            >
              Contact Me
            </button>
          </div>
          
          <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
            <ChevronDown size={32} style={{ margin: '0 auto' }} />
          </div>
        </div>
      </section>

      <section id="about" className="section section-bg">
        <div className="about-grid">
          <div>
            <h2 className="section-heading">
              <span className="heading-line"></span>
              About Me
            </h2>
            <p className="text-lg">
              {personalInfo.bio}
            </p>
            
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>Education</h3>
              <div className="education-list">
                {education.map((edu, idx) => (
                  <div key={idx} className="edu-card">
                    <h4 className="edu-school">{edu.school}</h4>
                    <div className="edu-details">
                       <span className="edu-degree">{edu.degree}</span>
                       <span className="grade-tag">{edu.grade}</span>
                    </div>
                    <p className="edu-year">{edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div className="highlights-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="highlight-item">
                  <div className="icon-circle">
                    <Award size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '700', fontSize: '1.125rem', margin: 0 }}>Leadership</h3>
                    <p className="edu-degree" style={{ margin: 0 }}>Team Lead, SIH 2025 Qualifier</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="icon-circle">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '700', fontSize: '1.125rem', margin: 0 }}>IoT Innovation</h3>
                    <p className="edu-degree" style={{ margin: 0 }}>Smart Environmental Monitoring</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="icon-circle">
                    <Terminal size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '700', fontSize: '1.125rem', margin: 0 }}>Hackathons</h3>
                    <p className="edu-degree" style={{ margin: 0 }}>Innovator at Ideathon 25</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section section-bg-alt">
        <h2 className="section-heading center-heading">Technical Arsenal</h2>
        <div className="skills-grid">
          {skills.map((skillGroup, idx) => (
            <div key={idx} className="skill-card">
              <div className="skill-icon-wrapper">
                {skillGroup.icon}
              </div>
              <h3 className="skill-category">{skillGroup.category}</h3>
              <ul className="skill-list">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="skill-item">
                    <div className="bullet"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section section-bg">
        <h2 className="section-heading center-heading">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-image-placeholder">
                 <Code size={48} style={{ marginBottom: '0.5rem' }} />
                 <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Project Preview</span>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <a href={project.link} className="external-link">
                    <ExternalLink size={20} />
                  </a>
                </div>
                
                <p className="project-desc">
                  {project.description}
                </p>
                
                <div className="project-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section section-bg">
        <div className="contact-container">
          <h2 className="section-heading center-heading">Let's Connect</h2>
          <p className="text-lg" style={{ marginBottom: '3rem' }}>
            I'm currently looking for internships and opportunities to apply my skills in software engineering and IoT.
          </p>
          
          <a href={`mailto:${personalInfo.email}`} className="contact-button">
            <Mail size={20} />
            {personalInfo.email}
          </a>

          <div className="social-footer">
            <a href={personalInfo.social.github} target="_blank" rel="noreferrer" className="social-item">
              <Github size={24} />
              <span>GitHub</span>
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" className="social-item">
              <Linkedin size={24} />
              <span>LinkedIn</span>
            </a>
            <div className="social-item">
              <MapPin size={24} />
              <span>{personalInfo.location}</span>
            </div>
          </div>
          
          <p className="footer-copyright">
            © {new Date().getFullYear()} Battula Dhanush Sai Pavan.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;