export interface Project {
  id: string;
  name: string;
  category: string;
  badge: 'Featured' | 'Google Play' | 'Live Portal' | 'Web App';
  description: string;
  role?: string;
  contributions?: string[];
  technologies?: string[];
  url: string;
  actionLabel: string;
  adminUrl?: string;
  adminActionLabel?: string;
  playStoreUrl?: string;
  playStoreLabel?: string;
  appStoreUrl?: string;
  appStoreLabel?: string;
  imageUrl?: string;
  isFeatured: boolean;
  statusNote?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    isPrimary?: boolean;
    tag?: string;
  }[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface Article {
  id: string;
  title: string;
  platform: 'Blogger' | 'Medium';
  category: string;
  url: string;
  readTime: string;
  publishDate: string;
  summary: string;
  tag: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  avatarUrl: string;
  resumeUrl: string;
  email: string;
  github: string;
  linkedin: string;
  biographyUrl?: string;
  mediumStoryUrl?: string;
  intro: string;
  about: string[];
  aboutChecklist: string[];
  featuredArticles: Article[];
  education: Education[];
  languages: Language[];
  interests: string[];
  experiences: Experience[];
  projects: Project[];
  skillCategories: SkillCategory[];
}

export const PORTFOLIO_DATA: ProfileData = {
  name: 'Bhooshan Pandre',
  title: 'Software Developer',
  location: 'Indore, Madhya Pradesh, India',
  avatarUrl: '/assets/Bhooshan_pandre.png',
  resumeUrl: 'https://docs.google.com/document/d/1C4fFJoqjY5snCRJ09vgdTCri3FVHcnw_/edit',
  email: 'bhooshanpandre200@gmail.com',
  github: 'https://github.com/bhooshanquadralyst',
  linkedin: 'https://linkedin.com/in/bhooshan-pandre-10793b237',
  biographyUrl: 'https://bhooshan-pandre.blogspot.com/2026/11/who-is-bhooshan-pandre-biography.html',
  mediumStoryUrl: 'https://medium.com/@bhooshanpandre200/from-telecom-to-tech-the-journey-of-software-developer-bhooshan-pandre-e4ccadb40b11?sharedUserId=bhooshanpandre200',
  intro: 'I build high-performance web and mobile applications specializing in Angular, TypeScript, and Ionic. My primary focus is architecting scalable modular frontends, RxJS reactive state, and cross-platform mobile solutions, backed by foundational knowledge of React.',
  about: [
    'I am a dedicated software developer specializing in building high-performance, responsive web and mobile applications with core expertise in Angular, TypeScript, RxJS, and Ionic.',
    'At Quadralyst Pvt. Ltd., I take end-to-end ownership of production feature delivery—architecting clean reactive codebases, isolating complex UI bugs, and launching reliable platforms across web domains, Google Play Store, and Apple App Store.'
  ],
  aboutChecklist: [
    '2+ Years of software engineering experience',
    'Specialized in Angular (v2 to v18+), TypeScript & RxJS',
    '6 Production mobile apps on Google Play & App Store',
    '10+ Live platforms deployed on Firebase & web'
  ],
  featuredArticles: [
    {
      id: 'blogger-biography',
      title: 'Who is Bhooshan Pandre? Biography & Software Developer Journey',
      platform: 'Blogger',
      category: 'Official Biography',
      url: 'https://bhooshan-pandre.blogspot.com/2026/11/who-is-bhooshan-pandre-biography.html',
      readTime: '4 min read',
      publishDate: 'Nov 2026',
      summary: 'A detailed retrospective detailing my roots, initial motivations, engineering evolution, and philosophy of building robust, user-centric software systems.',
      tag: 'Biography & Evolution'
    },
    {
      id: 'medium-story',
      title: 'From Telecom to Tech: The Inspiring Journey of Software Developer Bhooshan Pandre',
      platform: 'Medium',
      category: 'Featured Story',
      url: 'https://medium.com/@bhooshanpandre200/from-telecom-to-tech-the-journey-of-software-developer-bhooshan-pandre-e4ccadb40b11?sharedUserId=bhooshanpandre200',
      readTime: '5 min read',
      publishDate: 'Nov 2026',
      summary: 'The unfiltered story of transitioning from telecommunications into production software development through discipline, relentless coding sessions, and building live platforms.',
      tag: 'Career Transition'
    }
  ],
  education: [
    {
      degree: 'B.A.',
      institution: 'Rabindranath Tagore University',
      location: 'Bhopal, Madhya Pradesh',
      period: '2020 – 2023'
    }
  ],
  languages: [
    { name: 'Hindi', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional Proficiency' }
  ],
  interests: ['Playing Outdoor Games', 'Reading Books', 'Exploring Modern Web Frameworks'],
  experiences: [
    {
      role: 'Software Developer (Angular & Mobile)',
      company: 'Quadralyst Pvt. Ltd.',
      location: 'Indore, Madhya Pradesh',
      period: 'March 2024 – Present',
      isCurrent: true,
      summary: 'Driving end-to-end frontend feature delivery, reactive state architecture, and cross-platform mobile development using Angular, TypeScript, and Ionic across multiple production apps.',
      highlights: [
        'Architected and delivered multi-module Angular and Ionic web & mobile applications published to live domains and app stores.',
        'Implemented reactive state management and event-driven data flows using RxJS Observables and modern Angular patterns.',
        'Improved software efficiency and saved critical release time by proactively diagnosing rendering bottlenecks and isolating complex edge-case bugs.',
        'Refactored legacy codebases to modern type-safe TypeScript and modular Angular standards, ensuring long-term maintainability.'
      ]
    },
    {
      role: 'Agent',
      company: 'Airvincible (Airtel Office)',
      location: 'Indore, Madhya Pradesh',
      period: 'December 2021 – July 2023',
      isCurrent: false,
      summary: 'Handled customer operations and service resolution with prompt, structured communication and clear technical explanations.',
      highlights: [
        'Resolved a high volume of customer complaints professionally, consistently ensuring customer satisfaction.',
        'Clearly communicated company policies, technical procedures, and service information to diverse users.'
      ]
    }
  ],
  skillCategories: [
    {
      title: 'Frontend Engineering',
      description: 'Core web and cross-platform mobile development technologies',
      skills: [
        { name: 'Angular', isPrimary: true, tag: 'Primary / Core' },
        { name: 'TypeScript', isPrimary: true, tag: 'Primary' },
        { name: 'Ionic', isPrimary: true, tag: 'Mobile' },
        { name: 'RxJS', isPrimary: true, tag: 'Reactive' },
        { name: 'JavaScript', isPrimary: false },
        { name: 'HTML5', isPrimary: false },
        { name: 'CSS3 / SCSS', isPrimary: false },
        { name: 'Angular Material', isPrimary: false },
        { name: 'AnalogJS', isPrimary: false },
        { name: 'Bootstrap', isPrimary: false },
        { name: 'React', isPrimary: false, tag: 'Knowledgeable' }
      ]
    },
    {
      title: 'Backend & Database',
      description: 'Cloud storage, server APIs, and data modeling',
      skills: [
        { name: 'Firebase', isPrimary: true, tag: 'Cloud' },
        { name: 'Node.js', isPrimary: false },
        { name: 'Express', isPrimary: false },
        { name: 'MongoDB', isPrimary: false },
        { name: 'Mongoose', isPrimary: false },
        { name: 'JWT Authentication', isPrimary: false }
      ]
    },
    {
      title: 'Tools & Workflow',
      description: 'Version control, environments, and developer tooling',
      skills: [
        { name: 'Git', isPrimary: false },
        { name: 'GitHub', isPrimary: false },
        { name: 'npm', isPrimary: false },
        { name: 'Android Studio', isPrimary: false },
        { name: 'Problem Solving', isPrimary: false }
      ]
    }
  ],
  projects: [
    // 1. Taskin (Top Spotlight Project)
    {
      id: 'taskin',
      name: 'Taskin',
      category: 'Productivity Application',
      badge: 'Featured',
      description: 'Comprehensive task and workflow management suite designed for agile team collaboration and daily productivity. Published on Web and Google Play.',
      role: 'Frontend & Mobile Developer',
      contributions: [
        'Built interactive task management dashboards, real-time board updates, and workflow views.',
        'Optimized cross-platform Ionic views for responsive mobile and web layouts.'
      ],
      technologies: ['Angular', 'Ionic', 'TypeScript', 'RxJS', 'Firebase'],
      url: 'https://taskinlive.web.app/',
      actionLabel: 'Open Web App',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.quadralyst.taskin',
      playStoreLabel: 'Google Play',
      imageUrl: '/assets/images/taskin.jpg',
      isFeatured: true,
      statusNote: 'Live on Web & Play Store'
    },
    // 2. IIT Indore Physics (Right after Taskin per user request)
    {
      id: 'iit-physics',
      name: 'IIT Indore Physics',
      category: 'Academic & Research Portal',
      badge: 'Live Portal',
      description: 'Official department website and academic research presentation platform for the Physics Department at IIT Indore.',
      url: 'https://physics.iiti.ac.in/',
      actionLabel: 'Open Department Portal',
      imageUrl: '/assets/images/IIT-Physics-hero.png',
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Responsive Web'],
      isFeatured: false,
      statusNote: 'Official Live Domain (physics.iiti.ac.in)'
    },
    // 3. Othentica (Right after IIT per user request)
    {
      id: 'othentica',
      name: 'Othentica — Gift Card Vault',
      category: 'FinTech & Digital Vault',
      badge: 'Web App',
      description: 'Secure digital gift card vault and asset management platform enabling users to organize, verify, and redeem digital brand vouchers effortlessly. Live on Web and Apple App Store.',
      url: 'https://othentica-live.web.app/',
      actionLabel: 'Open Web App',
      appStoreUrl: 'https://apps.apple.com/in/app/othentica-gift-card-vault/id6762996618',
      appStoreLabel: 'App Store',
      imageUrl: '/assets/images/Othentica.png',
      technologies: ['Angular', 'TypeScript', 'Firebase', 'iOS / Web'],
      isFeatured: false,
      statusNote: 'Live on Web & Apple App Store'
    },
    // 4. TapOut (Right after Othentica per user request)
    {
      id: 'tapout',
      name: 'TapOut',
      category: 'Fitness & Wellness Platform',
      badge: 'Featured',
      description: 'Engaging fitness and athletic onboarding platform offering intuitive member registration, class discovery, and workout scheduling.',
      role: 'Frontend Developer',
      contributions: [
        'Delivered responsive authentication and signup flow views with strict input validation.',
        'Implemented modern animations and cross-device adaptive layouts.'
      ],
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Firebase'],
      url: 'https://tapout-live.web.app/',
      actionLabel: 'Open Live App',
      imageUrl: '/assets/images/TapOut-dashboard.png',
      isFeatured: true,
      statusNote: 'Live Production App'
    },
    // 5. Bond Management (DCP)
    {
      id: 'bond-management',
      name: 'Bond Management (DCP)',
      category: 'Police Record Management',
      badge: 'Featured',
      description: 'A case management platform that helps staff register cases, schedule hearings, track notices and warrants, and record final orders.',
      role: 'Frontend Developer',
      contributions: [
        'Implemented enterprise data grids, complex filtering modules, and verification views.',
        'Refactored legacy state management for smooth real-time record updates.'
      ],
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Firebase'],
      url: 'https://dcp-bond-mgmt.web.app/',
      actionLabel: 'Open Admin Portal',
      imageUrl: '/assets/images/Dashboard-Bond-management.png',
      isFeatured: true,
      statusNote: 'Live Management Portal'
    },
    // 6. Training ID
    {
      id: 'trainingid',
      name: 'Training ID',
      category: 'EdTech & Corporate Training',
      badge: 'Google Play',
      description: 'Professional employee training certification and credential management system with cross-platform mobile access.',
      url: 'https://trainingid.web.app/',
      actionLabel: 'Open Web App',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.quadralyst.trainingid',
      playStoreLabel: 'Google Play',
      imageUrl: '/assets/images/News-feed-TrainingID.png',
      technologies: ['Angular', 'Ionic', 'TypeScript', 'Firebase'],
      isFeatured: false,
      statusNote: 'Live on Web & Play Store'
    },
    // 7. Aircrew Interview Training
    {
      id: 'aircrew',
      name: 'Aircrew Interview Training',
      category: 'Aviation & Interview Prep',
      badge: 'Google Play',
      description: 'Interactive preparation and mock interview platform for airline cabin crew and aviation candidates with targeted modules.',
      url: 'https://aircrew-interview-training-app.web.app/',
      actionLabel: 'Open Web App',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.quadralyst.aircrew',
      playStoreLabel: 'Google Play',
      imageUrl: '/assets/images/Choose-Your-Domain-Aircrew.png',
      technologies: ['Angular', 'Ionic', 'TypeScript', 'Firebase'],
      isFeatured: false,
      statusNote: 'Live on Web & Play Store'
    },
    // 8. Mangosteen Cafe
    {
      id: 'mangosteen',
      name: 'Mangosteen Cafe',
      category: 'Hotels and Cafe management',
      badge: 'Google Play',
      description: 'Modern cafe showcase, interactive digital menu browsing, and contactless ordering experience for customers.',
      url: 'https://mangosteen-live.web.app/',
      actionLabel: 'Open Web App',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.quadralyst.mangosteen',
      playStoreLabel: 'Google Play',
      imageUrl: '/assets/images/mangosteen-live.jpg',
      technologies: ['Angular', 'Ionic', 'TypeScript', 'Firebase'],
      isFeatured: false,
      statusNote: 'Live on Web & Play Store'
    },
    // 9. Bhautiki Plus (Students)
    {
      id: 'bhautiki-plus',
      name: 'Bhautiki Plus (Students)',
      category: 'EdTech & Student Learning',
      badge: 'Google Play',
      description: 'Comprehensive student portal and learning management app for physics competitive coaching and live tests.',
      url: 'https://students.bhautikiplus.com/',
      actionLabel: 'Open Student Portal',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=co.april2019.bip',
      playStoreLabel: 'Google Play',
      imageUrl: '/assets/images/Home-Bhautiki.png',
      technologies: ['Angular', 'Ionic', 'TypeScript', 'Firebase'],
      isFeatured: false,
      statusNote: 'Live Portal & Play Store'
    },
    // 10. Active Avenue (Live User & Admin Portals)
    {
      id: 'active-avenue',
      name: 'Active Avenue',
      category: 'Venue Management',
      badge: 'Live Portal',
      description: 'Comprehensive sports facility booking platform and venue schedule management system with dedicated portals for players and turf administrators.',
      url: 'https://lyvvib.firebaseapp.com/home',
      actionLabel: 'User Portal',
      adminUrl: 'https://lv-project1.web.app/',
      adminActionLabel: 'Admin Portal',
      imageUrl: '/assets/images/active-avenue.png',
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Firebase'],
      isFeatured: false,
      statusNote: 'Live on Firebase (User & Admin Portals)'
    }
  ]
};
