import React, { useState, useEffect, useMemo } from 'react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { TECH_SKILLS_LIST, TechIcon } from './components/TechIcon';
import './App.css';

export const App: React.FC = () => {
  const portfolio = PORTFOLIO_DATA;

  // Theme State: 'dark' or 'light'
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme') as 'dark' | 'light';
      if (saved) return saved;
      if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    }
    return 'dark';
  });

  // Interactive States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProjectFilter, setActiveProjectFilter] = useState<'all' | 'play' | 'web'>('all');
  const [activeSkillCategory, setActiveSkillCategory] = useState<'all' | 'frontend' | 'backend' | 'tools'>('all');
  const [activeSection, setActiveSection] = useState('hero');

  // Sync theme with HTML data attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Lock background scroll when mobile drawer is open to prevent horizontal shifting
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Filter skills by category (Figma Image 1 style)
  const filteredSkills = useMemo(() => {
    if (activeSkillCategory === 'all') return TECH_SKILLS_LIST;
    return TECH_SKILLS_LIST.filter(s => s.category === activeSkillCategory);
  }, [activeSkillCategory]);

  // Filter projects (Google Play + App Store under 'play'/mobile, Web platforms under 'web')
  const filteredProjects = useMemo(() => {
    if (activeProjectFilter === 'all') return portfolio.projects;
    if (activeProjectFilter === 'play') return portfolio.projects.filter(p => Boolean(p.playStoreUrl || p.appStoreUrl));
    if (activeProjectFilter === 'web') return portfolio.projects.filter(p => !p.playStoreUrl && !p.appStoreUrl);
    return portfolio.projects;
  }, [activeProjectFilter, portfolio.projects]);

  // Featured spotlight project (Taskin)
  const featuredProject = useMemo(() => {
    return portfolio.projects.find(p => p.id === 'taskin') || portfolio.projects[0];
  }, [portfolio.projects]);

  // Grid projects (if in 'all' view, omit featured top project from bottom grid to avoid duplication)
  const gridProjects = useMemo(() => {
    if (activeProjectFilter === 'all') {
      return filteredProjects.filter(p => p.id !== featuredProject.id);
    }
    return filteredProjects;
  }, [activeProjectFilter, filteredProjects, featuredProject.id]);

  // Keyboard escape & Scroll spy
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 960) setMobileMenuOpen(false);
    };
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="portfolio-app">
      {/* Dynamic Ambient Background Glow */}
      <div className="ambient-glow-1" aria-hidden="true"></div>
      <div className="ambient-glow-2" aria-hidden="true"></div>

      {/* SITE HEADER */}
      <header className="site-header" role="banner">
        <div className="container header-container">
          <a href="#hero" className="brand-link" aria-label="Bhooshan Pandre Home">
            <div className="brand-monogram">
              <span>BP</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">{portfolio.name}</span>
              <span className="brand-role">{portfolio.title}</span>
            </div>
          </a>

          {/* Desktop Navigation (About comes before Work) */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              <li>
                <a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About</a>
              </li>
              <li>
                <a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}>Skills</a>
              </li>
              <li>
                <a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Work</a>
              </li>
              <li>
                <a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`}>Experience</a>
              </li>
              <li>
                <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
              </li>
            </ul>

            <div className="header-actions">
              {/* Dark / Light Mode Switcher */}
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  /* Sun Icon for Light Mode */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
                ) : (
                  /* Moon Icon for Dark Mode */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                )}
              </button>

              {/* Compact CV Button (Download icon + CV text to optimize space) */}
              <a
                href={portfolio.resumeUrl}
                download="Bhooshan_Pandre_Resume.pdf"
                className="btn btn-secondary btn-sm btn-cv-compact"
                title="Download CV (PDF)"
                aria-label="Download CV"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>CV</span>
              </a>

              <a href="#contact" className="btn btn-primary btn-sm">Get in Touch</a>
            </div>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(prev => !prev)}
          >
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div
        className={`mobile-drawer-backdrop ${mobileMenuOpen ? 'visible' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <nav className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
        <div className="drawer-header">
          <div className="brand-monogram small">
            <span>BP</span>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <ul className="mobile-nav-list">
          <li><a href="#about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About</a></li>
          <li><a href="#skills" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Skills</a></li>
          <li><a href="#projects" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Work</a></li>
          <li><a href="#experience" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Experience</a></li>
          <li><a href="#contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
        </ul>

        <div className="mobile-drawer-footer">
          <div className="mobile-theme-row">
            <span>Appearance ({theme === 'dark' ? 'Dark' : 'Light'})</span>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
          </div>

          <a
            href={portfolio.resumeUrl}
            download="Bhooshan_Pandre_Resume.pdf"
            className="btn btn-secondary full-width"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>CV</span>
          </a>

          <a href={`mailto:${portfolio.email}`} className="btn btn-primary full-width">
            Get in Touch
          </a>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main id="main-content">

        {/* 1. HERO SECTION */}
        <section id="hero" className="hero-section" aria-labelledby="hero-main-title">
          <div className="container hero-container">
            {/* Left Content */}
            <div className="hero-content">
              <div className="status-pill">
                <span className="status-indicator"></span>
                <span>Available for new opportunities</span>
              </div>

              <div className="hero-greeting">Hi, I'm Bhooshan 👋</div>
              <h1 id="hero-main-title" className="hero-title">
                I build robust Angular &amp; mobile applications end to end.
              </h1>

              <p className="hero-intro">
                Software Developer specializing in <strong>Angular, TypeScript, RxJS &amp; Ionic</strong>. I transform complex business logic into responsive web platforms, published store mobile apps, and clean architectures at Quadralyst Pvt. Ltd., with foundational knowledge of React.
              </p>

              <div className="hero-location">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>{portfolio.location}</span>
              </div>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  Explore My Work
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
                <a
                  href={portfolio.resumeUrl}
                  download="Bhooshan_Pandre_Resume.pdf"
                  className="btn btn-secondary btn-cv-compact"
                  title="Download CV (PDF)"
                  aria-label="Download CV"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  <span>CV</span>
                </a>
                <a href="#contact" className="btn btn-outline">
                  Contact Me
                </a>
              </div>

              {/* Social Icons Row */}
              <div className="hero-socials">
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub Profile (Opens in new tab)"
                  title="GitHub"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn Profile (Opens in new tab)"
                  title="LinkedIn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a
                  href={`mailto:${portfolio.email}`}
                  className="social-link"
                  aria-label="Direct Email"
                  title="Email"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Column: Code Terminal Window */}
            <div className="hero-terminal-panel">
              <div className="terminal-window">
                <div className="terminal-topbar">
                  <div className="terminal-dots">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <span className="terminal-filename">bhooshan.config.ts</span>
                  <div style={{ width: 40 }}></div>
                </div>

                <div className="terminal-body">
                  <pre className="code-pre">
                    <code>
                      <span className="token-kw">const</span> <span className="token-prop">developer</span>: <span className="token-type">SoftwareEngineer</span> = &#123;{'\n'}
                      {'  '}<span className="token-prop">name</span>: <span className="token-str">"{portfolio.name}"</span>,{'\n'}
                      {'  '}<span className="token-prop">role</span>: <span className="token-str">"{portfolio.title}"</span>,{'\n'}
                      {'  '}<span className="token-prop">company</span>: <span className="token-str">"Quadralyst Pvt. Ltd."</span>,{'\n'}
                      {'  '}<span className="token-prop">location</span>: <span className="token-str">"Indore, India"</span>,{'\n'}
                      {'  '}<span className="token-prop">primaryStack</span>: [{'\n'}
                      {'    '}<span className="token-str">"Angular"</span>, <span className="token-str">"TypeScript"</span>, <span className="token-str">"Ionic"</span>, <span className="token-str">"RxJS"</span>{'\n'}
                      {'  '}],{'\n'}
                      {'  '}<span className="token-prop">studiedStack</span>: [<span className="token-str">"React"</span>],{'\n'}
                      {'  '}<span className="token-prop">deliverables</span>: &#123;{'\n'}
                      {'    '}<span className="token-prop">webPlatforms</span>: <span className="token-str">"10+ Live Apps"</span>,{'\n'}
                      {'    '}<span className="token-prop">mobileApps</span>: <span className="token-str">"6 Published Apps"</span>,{'\n'}
                      {'    '}<span className="token-prop">sdlcDelivery</span>: <span className="token-str">"End-to-End Ownership"</span>{'\n'}
                      {'  '}&#125;,{'\n'}
                      {'  '}<span className="token-prop">openForWork</span>: <span className="token-bool">true</span>{'\n'}
                      &#125;;
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME SECTION (Placed before Work & Skills as standard in Developer CVs) */}
        <section id="about" className="section-wrapper" aria-labelledby="about-heading">
          <div className="container">
            <div className="about-grid">
              {/* Left Photo with Offset Background Frame & Interactive Hover Lift */}
              <div className="about-photo-wrapper">
                <div className="about-photo-card">
                  <div className="about-photo-backdrop" aria-hidden="true"></div>
                  <div className="about-photo-frame">
                    <img
                      src={portfolio.avatarUrl}
                      alt={`${portfolio.name} - Software Developer`}
                      className="about-real-img"
                    />
                  </div>
                </div>
              </div>

              {/* Right Narrative Content */}
              <div className="about-content">
                <div className="section-eyebrow">About Me</div>
                <h2 id="about-heading" className="about-heading">Curious about me? Here you have it:</h2>

                <div className="about-paragraphs">
                  {portfolio.about.map((p, idx) => (
                    <p key={idx} className="about-paragraph">{p}</p>
                  ))}
                </div>

                {/* 5-Item Checklist */}
                <div className="about-checklist">
                  {portfolio.aboutChecklist.map((item, idx) => (
                    <div key={idx} className="checklist-item">
                      <div className="check-badge">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Featured Story & Biography Pill Links */}
                <div className="about-actions-group">
                  <span className="about-actions-label">Featured Story &amp; Journey:</span>
                  <div className="about-story-buttons">
                    {portfolio.biographyUrl && (
                      <a
                        href={portfolio.biographyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-story-pill blogger"
                        title="Read Official Biography on Blogger"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.78 6.78c-.28-.5-.72-.94-1.22-1.22C17.61 5.03 16.44 5 14.5 5H9.5c-1.94 0-3.11.03-4.06.56-.5.28-.94.72-1.22 1.22C3.69 7.73 3.66 8.9 3.66 10.84v2.32c0 1.94.03 3.11.56 4.06.28.5.72.94 1.22 1.22.95.53 2.12.56 4.06.56h5c1.94 0 3.11-.03 4.06-.56.5-.28.94-.72 1.22-1.22.53-.95.56-2.12.56-4.06v-2.32c0-1.94-.03-3.11-.56-4.06zM9.5 8h4c.83 0 1.5.67 1.5 1.5S14.33 11 13.5 11h-4C8.67 11 8 10.33 8 9.5S8.67 8 9.5 8zm5 8h-5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z"/>
                        </svg>
                        <span>Official Biography</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>
                    )}

                    {portfolio.mediumStoryUrl && (
                      <a
                        href={portfolio.mediumStoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-story-pill medium"
                        title="Read From Telecom to Tech on Medium"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
                        </svg>
                        <span>Telecom to Tech Story</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS SECTION (Figma Brand Icons Grid with Interactive Category Filters matching Image 1) */}
        <section id="skills" className="section-wrapper" aria-labelledby="skills-heading">
          <div className="container">
            <div className="section-header-center">
              <div className="section-eyebrow">Skills</div>
              <h2 id="skills-heading" className="section-heading">The Skills &amp; Tools I Work With</h2>
              <p className="section-subheading">
                Technologies, frameworks, and developer tools I specialize in and work with daily:
              </p>
            </div>

            {/* Interactive Category Filter Tabs (All, Frontend, Backend & Cloud, Tools) */}
            <div className="skills-filter-container">
              <div className="skills-filter-tabs" role="tablist" aria-label="Filter skills">
                <button
                  type="button"
                  role="tab"
                  className={`skills-filter-tab ${activeSkillCategory === 'all' ? 'active' : ''}`}
                  aria-selected={activeSkillCategory === 'all'}
                  onClick={() => setActiveSkillCategory('all')}
                >
                  All Skills ({TECH_SKILLS_LIST.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`skills-filter-tab ${activeSkillCategory === 'frontend' ? 'active' : ''}`}
                  aria-selected={activeSkillCategory === 'frontend'}
                  onClick={() => setActiveSkillCategory('frontend')}
                >
                  Frontend ({TECH_SKILLS_LIST.filter(s => s.category === 'frontend').length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`skills-filter-tab ${activeSkillCategory === 'backend' ? 'active' : ''}`}
                  aria-selected={activeSkillCategory === 'backend'}
                  onClick={() => setActiveSkillCategory('backend')}
                >
                  Backend &amp; Cloud ({TECH_SKILLS_LIST.filter(s => s.category === 'backend').length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`skills-filter-tab ${activeSkillCategory === 'tools' ? 'active' : ''}`}
                  aria-selected={activeSkillCategory === 'tools'}
                  onClick={() => setActiveSkillCategory('tools')}
                >
                  Tools &amp; Workflow ({TECH_SKILLS_LIST.filter(s => s.category === 'tools').length})
                </button>
              </div>
            </div>

            {/* Figma-Style Brand Icon Grid (No Cards, Clean Floating Icons - Exactly 3 Lines on Desktop) */}
            <div className="skills-icon-grid">
              {filteredSkills.map(skill => (
                <div key={skill.id} className="skill-item">
                  <div className="skill-icon-container">
                    <TechIcon id={skill.id} size={54} />
                  </div>
                  <span className="skill-item-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WORK & BUILDS SECTION */}
        <section id="projects" className="section-wrapper" aria-labelledby="projects-heading">
          <div className="container">
            <div className="projects-header-block">
              <div className="projects-header-text">
                <div className="section-eyebrow">Work &amp; Builds</div>
                <h2 id="projects-heading" className="section-heading">Projects I Helped Build</h2>
                <p className="section-subheading" style={{ marginBottom: 0 }}>
                  A verified portfolio of {portfolio.projects.length} live production platforms, including {portfolio.projects.filter(p => Boolean(p.playStoreUrl || p.appStoreUrl)).length} published mobile applications on Google Play Store &amp; Apple App Store.
                </p>
              </div>

              {/* Category Filter Tabs with Proper Wrap & Responsiveness */}
              <div className="filter-tabs" role="tablist" aria-label="Filter projects">
                <button
                  type="button"
                  role="tab"
                  className={`filter-tab ${activeProjectFilter === 'all' ? 'active' : ''}`}
                  aria-selected={activeProjectFilter === 'all'}
                  onClick={() => setActiveProjectFilter('all')}
                >
                  All Projects ({portfolio.projects.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`filter-tab ${activeProjectFilter === 'play' ? 'active' : ''}`}
                  aria-selected={activeProjectFilter === 'play'}
                  onClick={() => setActiveProjectFilter('play')}
                >
                  Mobile Apps ({portfolio.projects.filter(p => Boolean(p.playStoreUrl || p.appStoreUrl)).length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`filter-tab ${activeProjectFilter === 'web' ? 'active' : ''}`}
                  aria-selected={activeProjectFilter === 'web'}
                  onClick={() => setActiveProjectFilter('web')}
                >
                  Web Platforms ({portfolio.projects.filter(p => !p.playStoreUrl && !p.appStoreUrl).length})
                </button>
              </div>
            </div>

            {/* TOP FEATURED HERO CARD (Taskin) - Shown in 'all' or 'play' */}
            {(activeProjectFilter === 'all' || activeProjectFilter === 'play') && (
              <div className="featured-showcase-wrap">
                <article className="featured-project-card">
                  <div className="browser-mockup-bar">
                    <div className="browser-dots">
                      <span className="dot red"></span>
                      <span className="dot yellow"></span>
                      <span className="dot green"></span>
                    </div>
                    <span className="browser-address">taskinlive.web.app</span>
                    <span className="badge badge-featured">Spotlight Build</span>
                  </div>

                  <div className="featured-card-layout">
                    {featuredProject.imageUrl && (
                      <div className="featured-image-box">
                        <img
                          src={featuredProject.imageUrl}
                          alt={`${featuredProject.name} App Preview`}
                          className="featured-preview-img"
                        />
                      </div>
                    )}

                    <div className="featured-card-body">
                      <div className="featured-top-meta">
                        <span className="badge badge-play">Play Store + Web App</span>
                        <span className="card-category-text">{featuredProject.category}</span>
                      </div>

                      <h3 className="featured-title">{featuredProject.name}</h3>
                      <p className="featured-desc">{featuredProject.description}</p>

                      {featuredProject.contributions && (
                        <div className="featured-bullets">
                          {featuredProject.contributions.map((bullet, bIdx) => (
                            <div key={bIdx} className="featured-bullet-item">
                              <svg className="bullet-check-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {featuredProject.technologies && (
                        <div className="card-tags">
                          {featuredProject.technologies.map(tech => (
                            <span key={tech} className="tech-pill">{tech}</span>
                          ))}
                        </div>
                      )}

                      <div className="action-buttons-wrap">
                        <a
                          href={featuredProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                          aria-label={`Open ${featuredProject.name} web app (Opens in new tab)`}
                        >
                          <span>Open Web App</span>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </a>

                        {featuredProject.playStoreUrl && (
                          <a
                            href={featuredProject.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-play-store"
                            aria-label={`View ${featuredProject.name} on Google Play (Opens in new tab)`}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                            <span>Google Play Store</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            )}

            {/* EDITORIAL GRID (Ordered: IIT -> Othentica -> TapOut -> Bond Management -> ...) */}
            <div className="editorial-grid">
              {gridProjects.map(proj => (
                <article key={proj.id} className="project-card">
                  {proj.imageUrl ? (
                    <div className="project-card-image-wrap">
                      <img
                        src={proj.imageUrl}
                        alt={`${proj.name} Preview`}
                        className="project-preview-img"
                        loading="lazy"
                      />
                      <div className="project-image-badge-overlay">
                        {proj.appStoreUrl ? (
                          <span className="badge badge-apple">App Store + Web</span>
                        ) : proj.playStoreUrl ? (
                          <span className="badge badge-play">Play + Web</span>
                        ) : proj.badge === 'Live Portal' ? (
                          <span className="badge badge-live">Live Domain</span>
                        ) : (
                          <span className="badge badge-web">Web App</span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="project-card-top">
                      <div className="card-icon-wrap">
                        {proj.appStoreUrl ? (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.71-.93 2.72.99.08 2.02-.48 2.63-1.22z"/>
                          </svg>
                        ) : proj.playStoreUrl ? (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                        ) : proj.badge === 'Live Portal' ? (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                          </svg>
                        ) : (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                          </svg>
                        )}
                      </div>

                      <div className="card-badge-wrap">
                        {proj.appStoreUrl ? (
                          <span className="badge badge-apple">App Store + Web</span>
                        ) : proj.playStoreUrl ? (
                          <span className="badge badge-play">Play + Web</span>
                        ) : proj.adminUrl ? (
                          <span className="badge badge-live">User + Admin Live</span>
                        ) : proj.badge === 'Live Portal' ? (
                          <span className="badge badge-live">Live Domain</span>
                        ) : (
                          <span className="badge badge-web">Web App</span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="project-card-content">
                    <span className="card-category-text">{proj.category}</span>
                    <h3 className="project-title">{proj.name}</h3>
                    <p className="project-description">{proj.description}</p>

                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="card-tags">
                        {proj.technologies.map(tech => (
                          <span key={tech} className="tech-pill">{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="project-card-cta">
                    <div className="action-buttons-wrap">
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        aria-label={`${proj.actionLabel} for ${proj.name} (Opens in new tab)`}
                      >
                        <span>{proj.actionLabel}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      </a>

                      {proj.adminUrl && (
                        <a
                          href={proj.adminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm"
                          style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                          aria-label={`${proj.adminActionLabel || 'Admin Portal'} for ${proj.name} (Opens in new tab)`}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="9" y1="3" x2="9" y2="21"></line>
                          </svg>
                          <span>{proj.adminActionLabel || 'Admin Portal'}</span>
                        </a>
                      )}

                      {proj.playStoreUrl && (
                        <a
                          href={proj.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-play-store"
                          style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                          aria-label={`View ${proj.name} on Google Play (Opens in new tab)`}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                          <span>Play Store</span>
                        </a>
                      )}

                      {proj.appStoreUrl && (
                        <a
                          href={proj.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-app-store"
                          style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                          aria-label={`View ${proj.name} on Apple App Store (Opens in new tab)`}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.71-.93 2.72.99.08 2.02-.48 2.63-1.22z"/>
                          </svg>
                          <span>App Store</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WORK EXPERIENCE SECTION */}
        <section id="experience" className="section-wrapper" aria-labelledby="exp-heading">
          <div className="container">
            <div className="section-header-center">
              <div className="section-eyebrow">Experience</div>
              <h2 id="exp-heading" className="section-heading">Work Experience</h2>
              <p className="section-subheading">
                A chronological timeline of my professional software development roles and key contributions.
              </p>
            </div>

            <div className="timeline">
              {portfolio.experiences.map((item, idx) => (
                <article key={idx} className="timeline-card">
                  <header className="timeline-card-header">
                    <div className="timeline-header-main">
                      <div className="role-and-badge">
                        <h3 className="timeline-role">{item.role}</h3>
                        {item.isCurrent && (
                          <span className="badge badge-featured">Present Role</span>
                        )}
                      </div>
                      <div className="timeline-company-row">
                        <span className="timeline-company">{item.company}</span>
                        <span>&bull;</span>
                        <span className="timeline-location">{item.location}</span>
                      </div>
                    </div>

                    <div className="timeline-period-badge">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <span>{item.period}</span>
                    </div>
                  </header>

                  <p className="timeline-summary">{item.summary}</p>

                  <ul className="timeline-bullets" aria-label="Responsibilities">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="bullet-item">
                        <svg className="bullet-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PRE-FOOTER CTA CARD */}
        <section id="contact" className="section-wrapper" aria-labelledby="cta-heading">
          <div className="container">
            <div className="cta-card">
              <div className="section-eyebrow" style={{ margin: '0 auto 16px auto' }}>Get in Touch</div>
              <h2 id="cta-heading" className="cta-title">Have an opportunity or project in mind? Let's connect.</h2>
              <p className="cta-desc">
                Feel free to reach out if you're looking for a dedicated Angular &amp; mobile software developer, have an inquiry about my live builds, or just want to connect.
              </p>

              <div className="cta-actions">
                <a href={`mailto:${portfolio.email}`} className="btn btn-primary">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>{portfolio.email}</span>
                </a>

                <a
                  href={portfolio.resumeUrl}
                  download="Bhooshan_Pandre_Resume.pdf"
                  className="btn btn-secondary btn-cv-compact"
                  title="Download CV (PDF)"
                  aria-label="Download CV"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  <span>CV</span>
                </a>

                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  aria-label="LinkedIn Profile"
                >
                  <span>LinkedIn</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>

                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  aria-label="GitHub Profile"
                >
                  <span>GitHub</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer" role="contentinfo">
        <div className="container footer-container">
          <div className="footer-left">
            <div className="brand-monogram small">
              <span>BP</span>
            </div>
            <div className="footer-copy">
              <span>&copy; {new Date().getFullYear()} {portfolio.name} &bull; {portfolio.title}</span>
            </div>
          </div>

          <div className="footer-center">
            <div className="footer-links-row">
              {portfolio.biographyUrl && (
                <a
                  href={portfolio.biographyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-story-link"
                  title="Who is Bhooshan Pandre? Biography & Journey (Blogger)"
                >
                  <span>Biography (Blogger)</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              )}
              <span className="footer-dot-sep">•</span>
              {portfolio.mediumStoryUrl && (
                <a
                  href={portfolio.mediumStoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-story-link"
                  title="From Telecom to Tech: The Inspiring Journey (Medium)"
                >
                  <span>Story (Medium)</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="footer-right">
            <a href="#hero" className="back-to-top" aria-label="Scroll back to top">
              <span>Back to Top</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
