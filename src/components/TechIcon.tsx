import React from 'react';

export interface TechItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools';
}

// Exactly 21 skills organized in 3 clean lines of 7 items on desktop!
// Angular is Bhooshan's primary focus & core expertise!
export const TECH_SKILLS_LIST: TechItem[] = [
  // Line 1: Flagship Frontend & Mobile (Angular first & primary)
  { id: 'angular', name: 'Angular (Core)', category: 'frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'frontend' },
  { id: 'ionic', name: 'Ionic Mobile', category: 'frontend' },
  { id: 'rxjs', name: 'RxJS (Reactive)', category: 'frontend' },
  { id: 'html5', name: 'HTML5', category: 'frontend' },
  { id: 'scss', name: 'Sass / SCSS', category: 'frontend' },

  // Line 2: Angular Ecosystem, Cloud & Backend
  { id: 'angular-material', name: 'Angular Material', category: 'frontend' },
  { id: 'analogjs', name: 'AnalogJS', category: 'frontend' },
  { id: 'bootstrap', name: 'Bootstrap', category: 'frontend' },
  { id: 'firebase', name: 'Firebase', category: 'backend' },
  { id: 'nodejs', name: 'Node.js', category: 'backend' },
  { id: 'express', name: 'Express.js', category: 'backend' },
  { id: 'mongodb', name: 'MongoDB', category: 'backend' },

  // Line 3: Developer Tools, Workflows & Extended Knowledge
  { id: 'git', name: 'Git', category: 'tools' },
  { id: 'github', name: 'GitHub', category: 'tools' },
  { id: 'npm', name: 'npm', category: 'tools' },
  { id: 'android-studio', name: 'Android Studio', category: 'tools' },
  { id: 'devtools', name: 'Chrome DevTools', category: 'tools' },
  { id: 'react', name: 'React', category: 'frontend' },
  { id: 'jwt', name: 'JWT Auth', category: 'backend' },
];

interface TechIconProps {
  id: string;
  size?: number;
}

export const TechIcon: React.FC<TechIconProps> = ({ id, size = 52 }) => {
  switch (id) {
    // Modern Angular 17+ Official Gradient Logo
    case 'angular':
      return (
        <svg width={size} height={size} viewBox="0 0 242 256" fill="none">
          <defs>
            <linearGradient id="angular-grad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E91E63" />
              <stop offset="45%" stopColor="#C2185B" />
              <stop offset="100%" stopColor="#9C27B0" />
            </linearGradient>
          </defs>
          <path
            fill="url(#angular-grad)"
            d="m241 43-9 136L149 0l92 43Zm-58 176-62 36-63-36 12-31h101l12 31ZM121 68l32 80H88l33-80ZM9 179 0 43 92 0 9 179Z"
          />
        </svg>
      );

    // Official TypeScript Logo
    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="8" fill="#3178C6" />
          <path
            d="M13 18h14v4.5h-4.8v16.5H17.8V22.5H13V18zm17.6 12.2c1.4.9 3.1 1.4 4.8 1.4 1.8 0 2.8-.8 2.8-2 0-3.4-6.8-2.3-6.8-7.9 0-3.1 2.4-5.4 6.2-5.4 2.1 0 3.8.5 4.9 1.2l-1.3 3.6c-.9-.6-2.1-1-3.6-1-1.6 0-2.5.8-2.5 1.8 0 3.2 6.8 2 6.8 7.8 0 3.2-2.4 5.6-6.4 5.6-2.4 0-4.4-.7-5.7-1.7l1.3-3.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    // Official JavaScript Logo
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="8" fill="#F7DF1E" />
          <path
            d="M16 23.5h4v10.8c0 2.2-1.1 3.2-3.1 3.2-1.1 0-2.2-.4-3.1-1l1.1-2.8c.6.4 1.2.7 1.9.7 1 0 1.2-.5 1.2-1.5v-9.4zm10.7 7.7c1.4.9 3.1 1.4 4.8 1.4 1.8 0 2.8-.8 2.8-2 0-3.4-6.8-2.3-6.8-7.9 0-3.1 2.4-5.4 6.2-5.4 2.1 0 3.8.5 4.9 1.2l-1.3 3.6c-.9-.6-2.1-1-3.6-1-1.6 0-2.5.8-2.5 1.8 0 3.2 6.8 2 6.8 7.8 0 3.2-2.4 5.6-6.4 5.6-2.4 0-4.4-.7-5.7-1.7l1.3-3.4z"
            fill="#000000"
          />
        </svg>
      );

    // Official Ionic Logo (Simple Icons)
    case 'ionic':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="#3880FF"
            d="M22.922 7.027l-.103-.23-.169.188c-.408.464-.928.82-1.505 1.036l-.159.061.066.155a9.745 9.745 0 0 1 .75 3.759c0 5.405-4.397 9.806-9.806 9.806-5.409 0-9.802-4.397-9.802-9.802 0-5.405 4.402-9.806 9.806-9.806 1.467 0 2.883.319 4.2.947l.155.075.066-.155a3.767 3.767 0 0 1 1.106-1.453l.197-.159-.225-.117A11.905 11.905 0 0 0 12.001.001c-6.619 0-12 5.381-12 12s5.381 12 12 12 12-5.381 12-12c0-1.73-.361-3.403-1.078-4.973zM12 6.53A5.476 5.476 0 0 0 6.53 12 5.476 5.476 0 0 0 12 17.47 5.476 5.476 0 0 0 17.47 12 5.479 5.479 0 0 0 12 6.53zm10.345-2.007a2.494 2.494 0 1 1-4.988 0 2.494 2.494 0 0 1 4.988 0z"
          />
        </svg>
      );

    // Official RxJS Logo (Reactive Extensions for Angular)
    case 'rxjs':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="rxjs-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E91E63" />
              <stop offset="100%" stopColor="#C2185B" />
            </linearGradient>
          </defs>
          <path d="M24 4C13 4 4 13 4 24s9 20 20 20 20-9 20-20S35 4 24 4z" fill="url(#rxjs-grad)" />
          <path d="M16 16h6.5c3.5 0 5.5 1.5 5.5 4 0 1.8-1 3-2.8 3.6l3.5 6.4h-4.2l-3-5.8h-2V30H16V16zm3.5 5.5h2.5c1.2 0 2-.6 2-1.5s-.8-1.5-2-1.5h-2.5v3z" fill="#FFFFFF" />
          <path d="M27 21l3.5 4.5L27 30h3.8l1.8-2.6 1.8 2.6H38l-3.5-4.5 3.5-4.5h-3.8L32.4 23.6 30.6 21H27z" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    // Official React Cyan Atom
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="3.8" fill="#61DAFB" />
          <ellipse cx="24" cy="24" rx="19" ry="7.2" stroke="#61DAFB" strokeWidth="2.3" fill="none" />
          <ellipse cx="24" cy="24" rx="19" ry="7.2" stroke="#61DAFB" strokeWidth="2.3" fill="none" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="19" ry="7.2" stroke="#61DAFB" strokeWidth="2.3" fill="none" transform="rotate(120 24 24)" />
        </svg>
      );

    // Official HTML5 Simple Icons
    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      );

    // Official Sass Vector
    case 'scss':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path fill="#CC6699" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.952 16.897c-.452 1.07-1.393 1.838-2.518 2.054-1.637.315-3.238-.346-4.225-1.74-.298-.42-.516-.902-.647-1.413-.035-.138.03-.283.159-.345.13-.062.285-.027.378.085.49.59 1.107 1.023 1.802 1.264.912.316 1.905.21 2.723-.292.835-.512 1.353-1.378 1.42-2.375.074-1.096-.388-2.148-1.235-2.812-.871-.682-2.033-.923-3.109-.646-1.498.386-2.695 1.488-3.12 2.946-.277.952-.19 1.98.245 2.895.342.72 1.002 1.396 1.858 1.899.112.066.166.196.134.323-.032.128-.138.22-.267.234-.783.084-1.572-.083-2.222-.472-.942-.564-1.562-1.49-1.745-2.61-.212-1.298.147-2.628.983-3.649.957-1.168 2.378-1.854 3.896-1.88 1.558-.027 3.037.607 4.053 1.737.994 1.105 1.455 2.583 1.268 4.053-.133 1.049-.623 1.974-1.38 2.654z" />
        </svg>
      );

    // Official Bootstrap 5 Simple Icons Vector
    case 'bootstrap':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path fill="#7952B3" d="M20 0H4C1.793.006.006 1.793 0 4v16c0 2.2 1.8 4 4 4h16c2.2 0 4-1.8 4-4V4c0-2.2-1.8-4-4-4zm-2.187 16.855c-.2.482-.517.907-.923 1.234-.42.34-.952.62-1.607.82-.654.203-1.432.305-2.333.305H6.518v-14h6.802c1.258 0 2.266.283 3.02.86.76.58 1.138 1.444 1.138 2.61 0 .736-.184 1.368-.553 1.895-.36.526-.888.943-1.583 1.248v.105c.92.246 1.636.71 2.148 1.393.512.684.768 1.526.768 2.526 0 .726-.145 1.4-.435 2.024zm-4.32-6.505c.572 0 1.018-.14 1.338-.42.32-.28.48-.68.48-1.2 0-.54-.16-.948-.48-1.223-.32-.275-.766-.412-1.338-.412h-3.41v3.255h3.41zm.415 6.47c.64 0 1.137-.156 1.49-.467.353-.31.53-.746.53-1.307 0-.58-.182-1.03-.546-1.348-.364-.32-.876-.48-1.536-.48h-3.82v3.602h3.882z" />
        </svg>
      );

    // Official Angular Material
    case 'angular-material':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="mat-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00BCD4" />
              <stop offset="100%" stopColor="#3F51B5" />
            </linearGradient>
          </defs>
          <polygon points="24,4 42,14.5 42,33.5 24,44 6,33.5 6,14.5" fill="url(#mat-grad)" />
          <path d="M24 14l10 18h-4.8l-2.2-4.2h-6L18.8 32H14l10-18zm-1.5 9.8h3L24 19l-1.5 4.8z" fill="#FFFFFF" />
        </svg>
      );

    // Official AnalogJS Logo
    case 'analogjs':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="analog-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4D4D" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <polygon points="24,5 43,38 5,38" fill="url(#analog-grad)" />
          <circle cx="24" cy="27" r="5.5" fill="#FFFFFF" />
        </svg>
      );

    // Official Node.js Simple Icons Vector
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="#5FA04E"
            d="M11.998 24c-.321 0-.641-.084-.922-.247L8.14 22.016c-.438-.245-.224-.332-.08-.383c.585-.203.703-.25 1.328-.604c.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 0 0 .272 0l8.795-5.076a.28.28 0 0 0 .134-.238V6.921a.28.28 0 0 0-.137-.242l-8.791-5.072a.28.28 0 0 0-.271 0L3.075 6.68a.28.28 0 0 0-.139.241v10.15a.27.27 0 0 0 .139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745c-.508 0-.909 0-2.026-.641l-2.222-1.284A1.65 1.65 0 0 1 2 17.07V6.922a1.65 1.65 0 0 1 .838-1.428l8.805-5.082a1.65 1.65 0 0 1 1.635 0l8.805 5.082a1.65 1.65 0 0 1 .838 1.428v10.148a1.65 1.65 0 0 1-.838 1.428l-8.805 5.082c-.282.163-.6.248-.923.248z"
          />
        </svg>
      );

    // Official Express Simple Icons Vector
    case 'express':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="currentColor"
            d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"
          />
        </svg>
      );

    // Official MongoDB Simple Icons Vector
    case 'mongodb':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="#47A248"
            d="M17.193 9.555c-1.264-5.583-4.242-7.417-4.563-8.12-.31-.678-.691-1.435-.691-1.435s-.381.757-.691 1.435c-.321.703-3.299 2.537-4.563 8.12-1.311 5.793-1.047 10.126-.43 11.774.315.845.897 1.464 1.155 1.624v1.077l-1.575 1.05v1.05h9.45v-1.05l-1.575-1.05v-1.077c.258-.16.84-.779 1.155-1.624.617-1.648.881-5.981-.43-11.774zm-5.443 12.33v-1.927l.45-.3.45.3v1.927h-.9z"
          />
        </svg>
      );

    // Official Firebase Simple Icons Vector
    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="#FFA000"
            d="M3.89 15.673L6.255.461A.542.542 0 0 1 7.27.289L9.813 5.06 3.89 15.673z"
          />
          <path
            fill="#FFCA28"
            d="M20.685 19.364L18.433 5.365a.543.543 0 0 0-.918-.295l-14.2 14.294 7.857 4.428a1.62 1.62 0 0 0 1.587 0l7.926-4.428z"
          />
          <path
            fill="#F57C00"
            d="M14.3 7.148l-1.82-3.482a.542.542 0 0 0-.96 0L3.53 17.984 14.3 7.148z"
          />
        </svg>
      );

    // Official Git Simple Icons Vector
    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="#F05032"
            d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.185 0L8.741 2.595l3.35 3.35a2.53 2.53 0 0 1 2.557 2.474 2.536 2.536 0 0 1-2.43 2.616v4.61a2.534 2.534 0 1 1-1.558 0v-4.82a2.533 2.533 0 0 1-2.16-2.502 2.545 2.545 0 0 1 .741-1.802L6.87 3.535l-6.418 6.42c-.603.602-.603 1.58 0 2.184l10.478 10.478c.603.603 1.58.603 2.185 0l10.431-10.431c.603-.603.603-1.582 0-2.185Z"
          />
        </svg>
      );

    // Official GitHub Simple Icons Vector
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="currentColor"
            d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
          />
        </svg>
      );

    // Official npm Simple Icons Vector
    case 'npm':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path fill="#CB3837" d="M0 7.334v9.332h4V20h4v-3.334h12V7.334H0zM3.334 10.666h2v4h-2v-4zm13.332 0h2v4h-2v-4z" />
        </svg>
      );

    // Official Android Studio Simple Icons Vector
    case 'android-studio':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            fill="#3DDC84"
            d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4116 13.8533 8.08 12 8.08s-3.5902.3316-5.1367.87l-2.0224-3.503a.416.416 0 00-.5676-.1521.416.416 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396"
          />
        </svg>
      );

    // Modern Chrome DevTools Vector
    case 'devtools':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="20" fill="#202124" />
          <path d="M16 18l-6 6 6 6" stroke="#4285F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 18l6 6-6 6" stroke="#34A853" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 15l-6 18" stroke="#FBBC05" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // Official JWT Vector
    case 'jwt':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id="jwt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FB015B" />
              <stop offset="50%" stopColor="#D638EC" />
              <stop offset="100%" stopColor="#00B9F1" />
            </linearGradient>
          </defs>
          <polygon points="24,4 42,14.5 42,33.5 24,44 6,33.5 6,14.5" stroke="url(#jwt-grad)" strokeWidth="3.5" fill="none" />
          <circle cx="24" cy="24" r="7" fill="url(#jwt-grad)" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="18" fill="var(--accent-primary)" />
        </svg>
      );
  }
};
