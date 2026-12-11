# Bhooshan Pandre — Developer Portfolio (React & TypeScript)

A polished, responsive, production-ready developer portfolio built with **React 19**, **TypeScript**, and **Vite**, showcasing software development experience, live web platforms, Google Play Store applications, skills, and direct contact pathways.

---

## 🚀 Quick Start Commands

### Prerequisites
- **Node.js**: `v20.x` or `v22.x` (tested on `v22.20.0`)
- **npm**: `v10.x` or higher

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
To run the project locally with instant Hot Module Replacement (HMR):
```bash
npm start
```
> Or alternatively:
> ```bash
> npm run dev
> ```
Open [http://localhost:4200](http://localhost:4200) in your browser.

### 3. Production Build
To create an optimized, static production build:
```bash
npm run build
```
The production bundle is compiled in under 1 second to:
```
dist/
```
This directory contains `index.html`, minified CSS/JS bundles, and static assets ready for deployment.

---

## 🛠️ Project Structure & Content Editing

All portfolio content, experience details, and project listings are structured as typed TypeScript data objects so they can be easily maintained and updated:

- **Portfolio Data**: [`src/data/portfolioData.ts`](file:///home/bhooshan/Bhooshan/Portfolio/src/data/portfolioData.ts)
  - `PORTFOLIO_DATA.name`, `title`, `location`, `avatarUrl`, `email`, `github`, `linkedin`
  - `PORTFOLIO_DATA.about` — First-person introduction paragraphs
  - `PORTFOLIO_DATA.experiences` — Work history timeline (Quadralyst Pvt. Ltd., Airvincible)
  - `PORTFOLIO_DATA.projects` — All 11 projects with live URLs, Play Store links, categories, and dual-action buttons
  - `PORTFOLIO_DATA.skillCategories` — Frontend, Backend & Database, Tools
  - `PORTFOLIO_DATA.education` & `languages`
- **Main React Application**: [`src/App.tsx`](file:///home/bhooshan/Bhooshan/Portfolio/src/App.tsx)
- **Component Styling & Theme**: [`src/App.css`](file:///home/bhooshan/Bhooshan/Portfolio/src/App.css) & [`src/styles.css`](file:///home/bhooshan/Bhooshan/Portfolio/src/styles.css)
- **Entry & Mount**: [`src/main.tsx`](file:///home/bhooshan/Bhooshan/Portfolio/src/main.tsx)
- **Metadata & Head**: [`index.html`](file:///home/bhooshan/Bhooshan/Portfolio/index.html)
- **Static Assets & Photo**: [`public/assets/`](file:///home/bhooshan/Bhooshan/Portfolio/public/assets/) (`Bhooshan_pandre.png`, `favicon.svg`)

---

## 🌐 Firebase Hosting Deployment

The repository is pre-configured with [`firebase.json`](file:///home/bhooshan/Bhooshan/Portfolio/firebase.json) pointing to the build output directory: `dist`.

### Step 1: Login to Firebase
```bash
firebase login
```
*(If credentials expired, run `firebase login --reauth`)*

### Step 2: Set or Select Your Firebase Project
Check your accessible Firebase projects:
```bash
firebase projects:list
```
Link your preferred project ID:
```bash
firebase use --add <your-firebase-project-id>
```

### Step 3: Build & Deploy
```bash
npm run build
firebase deploy --only hosting
```

---

## 📐 Design & Accessibility Features
- **Theme**: Obsidian Charcoal & Pitch-Black canvas (`#08080c`), card elevation (`#12121c`), crisp off-white typography, and Electric Violet (`#8b5cf6`) with Vibrant Cyan (`#06b6d4`) accents.
- **Profile Picture**: Real photo of Bhooshan Pandre displayed in a concentric glowing aura frame with an active developer status badge.
- **Editorial Project Showcase**: Unified single-grid layout with interactive filter tabs (`All Projects (11)`, `Google Play (5)`, `Web Platforms (6)`).
- **Dual Destination Actions**: Projects published to both Web and Mobile feature direct links for both **Web App** and **Google Play**.
- **Micro-Animations**: Floating ambient light orbs, infinite running marquee tech ticker ribbon, smooth card hover elevation, and rotating avatar ring.
- **Responsive Layout**: Mobile-first grid with tested breakpoints at 320px, 390px, 768px, 1024px, and 1440px.
- **Accessibility**: Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), single `<h1>`, visible focus indicators (`:focus-visible`), and `@media (prefers-reduced-motion)` compliance.
