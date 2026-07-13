https://portfolio-azure-omega-24.vercel.app/
# Harshal Borkar — Software Developer Portfolio

A premium, dark-themed personal portfolio website built with React, Tailwind CSS, and Framer Motion. Designed to showcase skills, projects, experience, and achievements with smooth animations and a modern glassmorphism aesthetic.

## Tech Stack

- **React 19** (JavaScript only)
- **Vite** — blazing-fast build tool
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — scroll animations, hover effects, page transitions
- **Typed.js** — hero typing animation
- **React Icons** — technology and social icons

## Features

- Animated loading screen with progress bar
- Custom cursor with hover states (desktop)
- Scroll progress indicator & scroll-to-top button
- Particle background with animated gradient blobs
- Glassmorphism cards with neon glow accents
- Typed.js hero section with CTA buttons
- Categorized skills with animated progress bars
- Project cards with 3D tilt hover & expandable details
- Education & experience timeline layouts
- Achievements, certifications & resume section
- Glass contact form with mailto integration
- Lazy-loaded sections for performance
- Fully responsive (mobile, tablet, desktop)
- SEO meta tags & accessibility support
- `prefers-reduced-motion` respected

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── animations/        # Framer Motion variants
├── components/
│   ├── effects/       # Loading, particles, cursor, scroll
│   ├── layout/        # Header, Footer
│   ├── sections/      # Hero, About, Skills, Projects, etc.
│   └── ui/            # Reusable UI components
├── data/
│   └── portfolioData.js  # All portfolio content (edit here)
├── hooks/             # Custom React hooks
├── utils/             # Utility functions
├── App.jsx
├── main.jsx
└── index.css          # Tailwind + global styles

public/
└── assets/
    ├── images/        # Project thumbnails & posters
    ├── videos/        # Intro video (intro.mp4)
    └── resume/        # Resume PDF
```

## Customization

### Update Content

Edit `src/data/portfolioData.js` to update:
- Personal info, social links, summary
- Skills, projects, education, experience
- Achievements, certifications

### Add Intro Video

Place your AI-generated intro video at:
```
public/assets/videos/intro.mp4
```

### Update Resume

Replace the PDF at:
```
public/assets/resume/Harshal_Borkar_Resume.pdf
```

### Update Social Links

Update GitHub and LinkedIn URLs in `portfolioData.js` → `personalInfo.social`.

## Sections

| Section      | Description                                    |
|-------------|------------------------------------------------|
| Home        | Hero with typing animation & CTA buttons       |
| About       | Summary, strengths, intro video                |
| Skills      | Categorized skills with progress bars          |
| Projects    | Featured projects with expandable details      |
| Education   | Academic timeline                              |
| Experience  | Internship & work history                      |
| Resume      | Download & preview resume                      |
| Achievements| Awards, hackathons, certifications, patent       |
| Contact     | Glass form + social links                      |

## License

Private portfolio project. All rights reserved.
=======
# portfolio
It contains codebase related to my portfolio, built using ReactJS, TailwindCSS &amp; Framer Motion
>>>>>>> 8a517c19c6e5d0e21582be48bb9455979031c611
