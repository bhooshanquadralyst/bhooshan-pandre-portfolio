import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { TECH_SKILLS_LIST, TechIcon } from './components/TechIcon';
import { initPortfolioMotion, MotionController } from './animations/portfolioMotion';
import './App.css';

const BRAND_B_PATH =
  'M40 0 H160 A40 40 0 0 1 200 40 V96 L164 120 L200 144 V200 A40 40 0 0 1 160 240 H40 A40 40 0 0 1 0 200 V40 A40 40 0 0 1 40 0 Z M76 48 H128 A12 12 0 0 1 140 60 V84 A12 12 0 0 1 128 96 H76 A12 12 0 0 1 64 84 V60 A12 12 0 0 1 76 48 Z M76 144 H128 A12 12 0 0 1 140 156 V180 A12 12 0 0 1 128 192 H76 A12 12 0 0 1 64 180 V156 A12 12 0 0 1 76 144 Z';

const buildThemeFaviconDataUrl = (activeTheme: 'dark' | 'light'): string => {
  const isDark = activeTheme === 'dark';
  const bg = isDark ? '#111110' : '#eae6de';
  const stroke = isDark ? 'rgba(234,230,222,0.22)' : 'rgba(46,45,43,0.22)';
  const fg = isDark ? '#eae6de' : '#111110';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect x="2" y="2" width="60" height="60" rx="14" fill="${bg}" stroke="${stroke}" stroke-width="1.5"/><g transform="translate(17,14) scale(0.15)"><path fill="${fg}" fill-rule="evenodd" d="${BRAND_B_PATH}"/></g><circle cx="50" cy="14" r="3" fill="#c2ae8e"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const App: React.FC = () => {
  const portfolio = PORTFOLIO_DATA;
  const motionRef = useRef<MotionController | null>(null);
  const didMountSkills = useRef(false);
  const didMountProjects = useRef(false);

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

  // Sync theme with HTML data attribute, browser theme-color, favicon, & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#111110' : '#eae6de');
    }

    const faviconLink = document.querySelector<HTMLLinkElement>(
      'link[rel="icon"][type="image/svg+xml"]'
    );
    if (faviconLink) {
      faviconLink.href = buildThemeFaviconDataUrl(theme);
    }
  }, [theme]);

  // Initialize GSAP + Lenis + Barba.js motion controller
  useEffect(() => {
    const controller = initPortfolioMotion({
      onSectionChange: (id) => setActiveSection(id),
    });
    motionRef.current = controller;

    return () => {
      controller.destroy();
      motionRef.current = null;
    };
  }, []);

  // Lock background scroll & pause Lenis when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      motionRef.current?.setPaused(true);
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      motionRef.current?.setPaused(false);
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      motionRef.current?.setPaused(false);
    };
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Filter skills by category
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

  // Re-animate filtered skill items smoothly via GSAP
  useEffect(() => {
    if (!didMountSkills.current) {
      didMountSkills.current = true;
      return;
    }
    motionRef.current?.animateSkillItems();
  }, [activeSkillCategory]);

  // Re-animate filtered project cards smoothly via GSAP
  useEffect(() => {
    if (!didMountProjects.current) {
      didMountProjects.current = true;
      return;
    }
    motionRef.current?.animateProjectCards();
  }, [activeProjectFilter]);

  // Keyboard escape & resize guard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 960) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleMobileNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      motionRef.current?.scrollToSection(sectionId, { transition: true });
    }, 80);
  };

  const mobileAppsCount = portfolio.projects.filter(p => Boolean(p.playStoreUrl || p.appStoreUrl)).length;
  const webAppsCount = portfolio.projects.filter(p => !p.playStoreUrl && !p.appStoreUrl).length;

  return (
    <div className="portfolio-app" data-barba="wrapper">
      {/* Shared Architectural Wordmark Mask (TYSHA #l-wm pattern) */}
      <svg width="0" height="0" aria-hidden="true" className="svg-defs-hidden">
        <defs>
          <mask id="bp-wm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1698" height="240">
            <rect width="1698" height="240" fill="black" />
            {/* B */}
            <rect x="0" y="0" width="200" height="240" rx="40" fill="white" />
            <rect x="64" y="48" width="76" height="48" rx="12" fill="black" />
            <rect x="64" y="144" width="76" height="48" rx="12" fill="black" />
            <polygon points="204,96 164,120 204,144" fill="black" />
            {/* H */}
            <rect x="214" y="0" width="200" height="240" rx="12" fill="white" />
            <rect x="278" y="-4" width="72" height="104" fill="black" />
            <rect x="278" y="140" width="72" height="104" fill="black" />
            {/* O */}
            <rect x="428" y="0" width="200" height="240" rx="64" fill="white" />
            <rect x="492" y="56" width="72" height="128" rx="28" fill="black" />
            {/* O */}
            <rect x="642" y="0" width="200" height="240" rx="64" fill="white" />
            <rect x="706" y="56" width="72" height="128" rx="28" fill="black" />
            {/* S */}
            <rect x="856" y="0" width="200" height="240" rx="40" fill="white" />
            <rect x="912" y="74" width="148" height="16" fill="black" />
            <rect x="852" y="150" width="148" height="16" fill="black" />
            {/* H */}
            <rect x="1070" y="0" width="200" height="240" rx="12" fill="white" />
            <rect x="1134" y="-4" width="72" height="104" fill="black" />
            <rect x="1134" y="140" width="72" height="104" fill="black" />
            {/* A */}
            <path d="M1284 240 V70 Q1284 0 1354 0 H1414 Q1484 0 1484 70 V240 Z" fill="white" />
            <polygon points="1353,244 1415,244 1394,170 1374,170" fill="black" />
            <rect x="1376" y="84" width="16" height="44" fill="black" />
            {/* N */}
            <rect x="1498" y="0" width="200" height="240" rx="12" fill="white" />
            <polygon points="1562,-4 1634,-4 1634,132" fill="black" />
            <polygon points="1562,108 1562,244 1634,244" fill="black" />
          </mask>
          <g id="bp-wm">
            <rect width="1698" height="240" fill="currentColor" mask="url(#bp-wm-mask)" />
          </g>
        </defs>
      </svg>

      {/* TYSHA-inspired Architectural Intro Preloader */}
      <div className="tysha-pre" aria-hidden="true">
        <div className="pre-shut pre-shut-l" />
        <div className="pre-shut pre-shut-r" />

        <div className="pre-cap pre-cap-t pre-head">
          <div className="container site-head">
            <div className="brand-link">
              <div className="brand-monogram">
                <svg width="18" height="22" viewBox="0 0 200 240">
                  <path
                    d="M40 0 H160 A40 40 0 0 1 200 40 V96 L164 120 L200 144 V200 A40 40 0 0 1 160 240 H40 A40 40 0 0 1 0 200 V40 A40 40 0 0 1 40 0 Z M76 48 H128 A12 12 0 0 1 140 60 V84 A12 12 0 0 1 128 96 H76 A12 12 0 0 1 64 84 V60 A12 12 0 0 1 76 48 Z M76 144 H128 A12 12 0 0 1 140 156 V180 A12 12 0 0 1 128 192 H76 A12 12 0 0 1 64 180 V156 A12 12 0 0 1 76 144 Z"
                    fill="currentColor"
                    fillRule="evenodd"
                  />
                </svg>
              </div>
              <div className="brand-text">
                <span className="brand-name">{portfolio.name}</span>
                <span className="brand-role">{portfolio.title}</span>
              </div>
            </div>

            <div className="head-location-meta">
              <span>Indore, India</span>
              <span className="tone-muted">Quadralyst Pvt. Ltd.</span>
            </div>

            <div className="desktop-nav">
              <ul className="nav-list">
                <li><span className="nav-link">About</span></li>
                <li><span className="nav-link">Skills</span></li>
                <li><span className="nav-link">Work</span></li>
                <li><span className="nav-link">Experience</span></li>
                <li><span className="nav-link">Contact</span></li>
              </ul>

              <div className="header-actions">
                <span className="theme-toggle-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                </span>

                <span className="t-pill btn-cv-compact">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  <span>CV</span>
                </span>

                <span className="t-pill t-pill--solid">
                  <span>Get in Touch</span>
                </span>
              </div>
            </div>

            <div className="mobile-head-controls">
              <span className="theme-toggle-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
              </span>
              <span className="t-pill mobile-toggle">
                <span>Menu</span>
              </span>
            </div>
          </div>
        </div>

        <svg className="pre-wm" viewBox="0 0 1698 240" overflow="visible">
          <g className="pre-build">
            <g className="pre-slab"><rect x="0" y="0" width="200" height="240" rx="40" /></g>
            <g className="pre-slab"><rect x="214" y="0" width="200" height="240" rx="12" /></g>
            <g className="pre-slab"><rect x="428" y="0" width="200" height="240" rx="64" /></g>
            <g className="pre-slab"><rect x="642" y="0" width="200" height="240" rx="64" /></g>
            <g className="pre-slab"><rect x="856" y="0" width="200" height="240" rx="40" /></g>
            <g className="pre-slab"><rect x="1070" y="0" width="200" height="240" rx="12" /></g>
            <g className="pre-slab"><path d="M1284 240 V70 Q1284 0 1354 0 H1414 Q1484 0 1484 70 V240 Z" /></g>
            <g className="pre-slab"><rect x="1498" y="0" width="200" height="240" rx="12" /></g>
            <g className="pre-cuts">
              <rect className="pre-cut" data-axis="x" style={{ transformOrigin: '64px 72px' }} x="64" y="48" width="76" height="48" rx="12" />
              <rect className="pre-cut" data-axis="x" style={{ transformOrigin: '64px 168px' }} x="64" y="144" width="76" height="48" rx="12" />
              <polygon className="pre-cut" data-axis="x" style={{ transformOrigin: '204px 120px' }} points="204,96 164,120 204,144" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '314px -4px' }} x="278" y="-4" width="72" height="104" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '314px 244px' }} x="278" y="140" width="72" height="104" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '528px 120px' }} x="492" y="56" width="72" height="128" rx="28" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '742px 120px' }} x="706" y="56" width="72" height="128" rx="28" />
              <rect className="pre-cut" data-axis="x" style={{ transformOrigin: '1060px 82px' }} x="912" y="74" width="148" height="16" />
              <rect className="pre-cut" data-axis="x" style={{ transformOrigin: '852px 158px' }} x="852" y="150" width="148" height="16" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '1170px -4px' }} x="1134" y="-4" width="72" height="104" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '1170px 244px' }} x="1134" y="140" width="72" height="104" />
              <polygon className="pre-cut" data-axis="xy" style={{ transformOrigin: '1384px 244px' }} points="1353,244 1415,244 1394,170 1374,170" />
              <rect className="pre-cut" data-axis="y" style={{ transformOrigin: '1384px 106px' }} x="1376" y="84" width="16" height="44" />
              <polygon className="pre-cut" data-axis="y" style={{ transformOrigin: '1598px -4px' }} points="1562,-4 1634,-4 1634,132" />
              <polygon className="pre-cut" data-axis="y" style={{ transformOrigin: '1598px 244px' }} points="1562,108 1562,244 1634,244" />
            </g>
          </g>
          <use className="pre-final" href="#bp-wm" />
        </svg>

        <div className="pre-cap pre-cap-b label">
          <span>
            10+ Live Apps
            <br />
            <span className="pre-tone-dim">6 Published Mobile Apps</span>
          </span>
          <span className="pre-tone-dim">Angular · TypeScript · Ionic</span>
          <span className="pre-cap-files">
            <span>TASKIN</span>
            <span>OTHENTICA</span>
            <span>TAPOUT</span>
          </span>
          <span className="ta-r">
            Loading portfolio
            <br />
            <span data-pre-pct>000</span> / 100
          </span>
        </div>
      </div>

      {/* Barba Warm-Ink Veil Transition */}
      <div className="tysha-veil" data-tysha-veil="" aria-hidden="true">
        <div className="tysha-veil-inner" data-veil-inner="">
          <span className="tysha-veil-index" data-veil-index="">01</span>
          <span className="tysha-veil-rule" data-veil-rule="" />
          <span className="tysha-veil-title" data-veil-title="">About</span>
        </div>
      </div>

      {/* SITE HEADER (TYSHA 12-Column Editorial Header) */}
      <header className="site-header" role="banner">
        <div className="container site-head">
          <a href="#hero" className="brand-link" aria-label="Bhooshan Pandre Home">
            <div className="brand-monogram" aria-hidden="true">
              <svg width="18" height="22" viewBox="0 0 200 240">
                <path
                  d="M40 0 H160 A40 40 0 0 1 200 40 V96 L164 120 L200 144 V200 A40 40 0 0 1 160 240 H40 A40 40 0 0 1 0 200 V40 A40 40 0 0 1 40 0 Z M76 48 H128 A12 12 0 0 1 140 60 V84 A12 12 0 0 1 128 96 H76 A12 12 0 0 1 64 84 V60 A12 12 0 0 1 76 48 Z M76 144 H128 A12 12 0 0 1 140 156 V180 A12 12 0 0 1 128 192 H76 A12 12 0 0 1 64 180 V156 A12 12 0 0 1 76 144 Z"
                  fill="currentColor"
                  fillRule="evenodd"
                />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">{portfolio.name}</span>
              <span className="brand-role">{portfolio.title}</span>
            </div>
          </a>

          <div className="head-location-meta" aria-hidden="true">
            <span>Indore, India</span>
            <span className="tone-muted">Quadralyst Pvt. Ltd.</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              <li>
                <a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} data-scramble="">About</a>
              </li>
              <li>
                <a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`} data-scramble="">Skills</a>
              </li>
              <li>
                <a href="#projects" className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`} data-scramble="">Work</a>
              </li>
              <li>
                <a href="#experience" className={`nav-link ${activeSection === 'experience' ? 'active' : ''}`} data-scramble="">Experience</a>
              </li>
              <li>
                <a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} data-scramble="">Contact</a>
              </li>
            </ul>

            <div className="header-actions">
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                )}
              </button>

              <a
                href={portfolio.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="t-pill btn-cv-compact"
                title="View CV"
                aria-label="View CV (Opens in new tab)"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>CV</span>
              </a>

              <a href="#contact" className="t-pill t-pill--solid">
                <span data-scramble="">Get in Touch</span>
              </a>
            </div>
          </nav>

          {/* Mobile Pill Menu Toggle */}
          <div className="mobile-head-controls">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            <button
              type="button"
              className="t-pill mobile-toggle"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(prev => !prev)}
            >
              <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
        <div className="header-scroll-line" aria-hidden="true" />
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
            className="t-pill drawer-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            Close
          </button>
        </div>

        <ul className="mobile-nav-list">
          <li><a href="#about" className="mobile-nav-link" onClick={() => handleMobileNavClick('about')}><span>01</span>About</a></li>
          <li><a href="#skills" className="mobile-nav-link" onClick={() => handleMobileNavClick('skills')}><span>02</span>Skills</a></li>
          <li><a href="#projects" className="mobile-nav-link" onClick={() => handleMobileNavClick('projects')}><span>03</span>Work</a></li>
          <li><a href="#experience" className="mobile-nav-link" onClick={() => handleMobileNavClick('experience')}><span>04</span>Experience</a></li>
          <li><a href="#contact" className="mobile-nav-link" onClick={() => handleMobileNavClick('contact')}><span>05</span>Contact</a></li>
        </ul>

        <div className="mobile-drawer-footer">
          <div className="mobile-theme-row">
            <span>Appearance ({theme === 'dark' ? 'Dark' : 'Light'})</span>
            <button
              type="button"
              className="t-pill"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>

          <a
            href={portfolio.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary full-width"
            title="View CV"
            aria-label="View CV (Opens in new tab)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

      {/* MAIN CONTENT (Barba Container) */}
      <main id="main-content" data-barba="container" data-barba-namespace="home">

        {/* 1. HERO SECTION (TYSHA Editorial Layout — No Terminal Box) */}
        <section id="hero" className="hero-section sec-theme-hero" aria-labelledby="hero-main-title">
          <div className="hero-atmosphere" aria-hidden="true" />

          <div className="container hero-inner">
            {/* Center 12-Col Editorial Split */}
            <div className="grid-12 hero-main-grid">
              <div className="hero-title-col">
                <h1 id="hero-main-title" className="hero-title hero-reveal">
                  Hi, I&apos;m
                  <br />
                  <span className="hero-title-accent">Bhooshan Pandre</span>
                </h1>

                <div className="hero-location hero-reveal">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>{portfolio.location}</span>
                </div>
              </div>

              <div className="hero-content">
                <p className="hero-statement hero-reveal">
                  I build robust Angular &amp; mobile applications end to end.
                </p>

                <p className="hero-intro hero-reveal">
                  Software Developer specializing in <strong>Angular, TypeScript, RxJS &amp; Ionic</strong>. I transform complex business logic into responsive web platforms, published store mobile apps, and clean architectures at Quadralyst Pvt. Ltd., with foundational knowledge of React.
                </p>

                <div className="hero-actions hero-reveal">
                  <a href="#projects" className="btn btn-primary">
                    <span data-scramble="">Explore My Work</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <a
                    href={portfolio.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-cv-compact"
                    title="View CV"
                    aria-label="View CV (Opens in new tab)"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    <span>CV</span>
                  </a>
                  <a href="#contact" className="btn btn-outline">
                    <span data-scramble="">Contact Me</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Architectural Metadata Strip */}
            <div className="grid-12 hero-meta-bar hero-reveal">
              <div className="hero-socials">
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub Profile (Opens in new tab)"
                  title="GitHub"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </a>
              </div>

              <div className="hero-metrics-strip" aria-hidden="true">
                <span>10+ Live Apps</span>
                <span>6 Published Apps</span>
              </div>

              <a href="#about" className="hero-scroll-link" aria-label="Scroll to About section">
                <span data-scramble="">Scroll ↓</span>
              </a>
            </div>

            {/* Monumental Architectural Watermark */}
            <svg className="hero-wm" viewBox="0 0 1698 240" role="img" aria-hidden="true">
              <use href="#bp-wm" />
            </svg>
          </div>
        </section>

        {/* 2. ABOUT ME SECTION (TYSHA Paper Surface) */}
        <section id="about" className="section-wrapper sec-theme-paper" aria-labelledby="about-heading">
          <div className="container">
            <div className="sec-head">
              <span>01 / 05 · About Me</span>
              <span>{portfolio.location}</span>
            </div>

            <div className="about-grid">
              {/* Left Column: Heading + Portrait */}
              <div className="about-left-col">
                <h2 id="about-heading" className="about-heading rv-blur">Curious about me? Here you have it:</h2>

                <div className="about-photo-wrapper" data-float="36">
                  <div className="about-photo-card">
                    <div className="about-photo-backdrop" aria-hidden="true"></div>
                    <div className="about-photo-frame rv-img">
                      <img
                        src={portfolio.avatarUrl}
                        alt={`${portfolio.name} - Software Developer`}
                        className="about-real-img"
                      />
                    </div>
                    <div className="about-photo-caption" aria-hidden="true">
                      <span>{portfolio.name}</span>
                      <span>{portfolio.title}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative + Checklist + Story Pills */}
              <div className="about-content rv-blur">
                <div className="about-paragraphs">
                  {portfolio.about.map((p, idx) => (
                    <p key={idx} className="about-paragraph">{p}</p>
                  ))}
                </div>

                {/* Hairline Numbered Checklist */}
                <div className="about-checklist">
                  {portfolio.aboutChecklist.map((item, idx) => (
                    <div key={idx} className="checklist-item">
                      <span className="checklist-num" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="check-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19.78 6.78c-.28-.5-.72-.94-1.22-1.22C17.61 5.03 16.44 5 14.5 5H9.5c-1.94 0-3.11.03-4.06.56-.5.28-.94.72-1.22 1.22C3.69 7.73 3.66 8.9 3.66 10.84v2.32c0 1.94.03 3.11.56 4.06.28.5.72.94 1.22 1.22.95.53 2.12.56 4.06.56h5c1.94 0 3.11-.03 4.06-.56.5-.28.94-.72 1.22-1.22.53-.95.56-2.12.56-4.06v-2.32c0-1.94-.03-3.11-.56-4.06zM9.5 8h4c.83 0 1.5.67 1.5 1.5S14.33 11 13.5 11h-4C8.67 11 8 10.33 8 9.5S8.67 8 9.5 8zm5 8h-5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z" />
                        </svg>
                        <span data-scramble="">Official Biography</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                        </svg>
                        <span data-scramble="">Telecom to Tech Story</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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

        {/* 3. SKILLS SECTION (TYSHA Ink Surface) */}
        <section id="skills" className="section-wrapper sec-theme-ink" aria-labelledby="skills-heading">
          <div className="container">
            <div className="sec-head">
              <span>02 / 05 · Skills</span>
              <span>{TECH_SKILLS_LIST.length} Tools</span>
            </div>

            <div className="grid-12 skills-layout">
              <div className="skills-intro-col rv-blur">
                <h2 id="skills-heading" className="section-heading">The Skills &amp; Tools I Work With</h2>
                <p className="section-subheading">
                  Technologies, frameworks, and developer tools I specialize in and work with daily:
                </p>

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
              </div>

              <div className="skills-grid-col">
                <div className="skills-icon-grid">
                  {filteredSkills.map((skill, idx) => (
                    <div key={skill.id} className="skill-item">
                      <span className="skill-item-num" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="skill-icon-container">
                        <TechIcon id={skill.id} size={44} />
                      </div>
                      <span className="skill-item-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TYSHA SERIF MARQUEE BAND */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track" data-marquee-track="">
            <span>Angular</span>
            <span className="marquee-tone">TypeScript</span>
            <span>Ionic</span>
            <span className="marquee-tone">RxJS</span>
            <span>Firebase</span>
            <span className="marquee-tone">React</span>
            <span>Angular</span>
            <span className="marquee-tone">TypeScript</span>
            <span>Ionic</span>
            <span className="marquee-tone">RxJS</span>
            <span>Firebase</span>
            <span className="marquee-tone">React</span>
          </div>
        </div>

        {/* 4. WORK & BUILDS SECTION (TYSHA Sand Surface) */}
        <section id="projects" className="section-wrapper sec-theme-sand" aria-labelledby="projects-heading">
          <div className="container">
            <div className="sec-head">
              <span>03 / 05 · Work &amp; Builds</span>
              <span>{portfolio.projects.length} Platforms</span>
            </div>

            <div className="projects-header-block rv-blur">
              <div className="projects-header-text">
                <h2 id="projects-heading" className="section-heading">Projects I Helped Build</h2>
                <p className="section-subheading" style={{ marginBottom: 0 }}>
                  A verified portfolio of {portfolio.projects.length} live production platforms, including {mobileAppsCount} published mobile applications on Google Play Store &amp; Apple App Store.
                </p>
              </div>

              {/* Category Filter Tabs */}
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
                  Mobile Apps ({mobileAppsCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`filter-tab ${activeProjectFilter === 'web' ? 'active' : ''}`}
                  aria-selected={activeProjectFilter === 'web'}
                  onClick={() => setActiveProjectFilter('web')}
                >
                  Web Platforms ({webAppsCount})
                </button>
              </div>
            </div>

            {/* TOP FEATURED HERO CARD (Taskin) - Shown in 'all' or 'play' */}
            {(activeProjectFilter === 'all' || activeProjectFilter === 'play') && (
              <div className="featured-showcase-wrap">
                <article className="featured-project-card">
                  <span className="project-card-scroll-line" aria-hidden="true" />
                  <div className="browser-mockup-bar">
                    <div className="browser-dots">
                      <span className="dot"></span>
                      <span className="dot"></span>
                      <span className="dot"></span>
                    </div>
                    <span className="browser-address">taskinlive.web.app</span>
                    <span className="badge badge-featured">Spotlight Build</span>
                  </div>

                  <div className="featured-card-layout">
                    {featuredProject.imageUrl && (
                      <div className="featured-image-box rv-img">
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
                              <svg className="bullet-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
                          <span data-scramble="">Open Web App</span>
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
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

            {/* STAGGERED EDITORIAL GRID (TYSHA asymmetric column rhythm) */}
            <div className="editorial-grid">
              {gridProjects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className={`project-card-slot ${idx % 2 === 1 ? 'project-card--offset' : ''}`}
                  data-float={idx % 2 === 1 ? '32' : '12'}
                >
                  <article className={`project-card${proj.id === 'mangosteen' || proj.id === 'taskin' ? ' project-card--mobile' : ''}`}>
                    <span className="project-card-scroll-line" aria-hidden="true" />
                    {proj.imageUrl ? (
                      <div className="project-card-image-wrap">
                        <img
                          src={proj.imageUrl}
                          alt={`${proj.name} Preview`}
                          className="project-preview-img"
                          decoding="async"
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
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.71-.93 2.72.99.08 2.02-.48 2.63-1.22z" />
                            </svg>
                          ) : proj.playStoreUrl ? (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                              <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                          ) : proj.badge === 'Live Portal' ? (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="10"></circle>
                              <line x1="2" y1="12" x2="22" y2="12"></line>
                              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                            </svg>
                          ) : (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                      <div className="project-card-meta-row">
                        <span className="project-num">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="card-category-text">{proj.category}</span>
                      </div>
                      <h3 className="project-title" data-scramble="">{proj.name}</h3>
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
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </a>

                        {proj.adminUrl && (
                          <a
                            href={proj.adminUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            aria-label={`${proj.adminActionLabel || 'Admin Portal'} for ${proj.name} (Opens in new tab)`}
                          >
                            <span>{proj.adminActionLabel || 'Admin Portal'}</span>
                          </a>
                        )}

                        {proj.playStoreUrl && (
                          <a
                            href={proj.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-play-store"
                            aria-label={`View ${proj.name} on Google Play (Opens in new tab)`}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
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
                            aria-label={`View ${proj.name} on Apple App Store (Opens in new tab)`}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.71-.93 2.72.99.08 2.02-.48 2.63-1.22z" />
                            </svg>
                            <span>App Store</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WORK EXPERIENCE SECTION (TYSHA Paper Surface) */}
        <section id="experience" className="section-wrapper sec-theme-paper" aria-labelledby="exp-heading">
          <div className="container">
            <div className="sec-head">
              <span>04 / 05 · Experience</span>
              <span>{portfolio.experiences.length} Roles</span>
            </div>

            <div className="grid-12 exp-layout">
              <div className="exp-intro-col rv-blur">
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
                          <span className="timeline-num" aria-hidden="true">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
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
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                          <svg className="bullet-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
          </div>
        </section>

        {/* 6. PRE-FOOTER CTA CARD (TYSHA Ink Surface) */}
        <section id="contact" className="section-wrapper sec-theme-ink" aria-labelledby="cta-heading">
          <div className="container">
            <div className="sec-head">
              <span>05 / 05 · Contact</span>
              <span>Get in Touch</span>
            </div>

            <div className="grid-12 cta-card rv-blur">
              <div className="cta-left-col">
                <h2 id="cta-heading" className="cta-title">Have an opportunity or project in mind? Let's connect.</h2>
              </div>

              <div className="cta-right-col">
                <p className="cta-desc">
                  Feel free to reach out if you're looking for a dedicated Angular &amp; mobile software developer, have an inquiry about my live builds, or just want to connect.
                </p>

                <div className="cta-actions">
                  <a href={`mailto:${portfolio.email}`} className="btn btn-primary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <span>{portfolio.email}</span>
                  </a>

                  <a
                    href={portfolio.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-cv-compact"
                    title="View CV"
                    aria-label="View CV (Opens in new tab)"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                    <span data-scramble="">LinkedIn</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
                    <span data-scramble="">GitHub</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER (TYSHA Deep Obsidian Monumental Footer) */}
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
                  <span data-scramble="">Biography (Blogger)</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
                  <span data-scramble="">Story (Medium)</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="footer-right">
            <a href="#hero" className="back-to-top" aria-label="Scroll back to top">
              <span data-scramble="">Back to Top</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </a>
          </div>
        </div>

        <div className="container">
          <div className="foot-wm" aria-hidden="true">BHOOSHAN</div>
        </div>
      </footer>
    </div>
  );
};

export default App;
