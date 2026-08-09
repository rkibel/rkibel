# Ron Kibel Portfolio App

Next.js portfolio site for Ron Kibel, focused on computer vision, spatial computing, and AI engineering.

## Overview

This app is designed as a polished technical portfolio for recruiters and engineering teams. It highlights:

- Real-time perception, 3D geometry, multimodal AI, and AR systems
- Google Beam camera and graphics systems work
- ServiceNow AI Search multimodal retrieval work
- Spatial AI and Computer Vision projects including POINTER
- Interactive technology constellations connecting work and projects to their stacks
- An optional on-device wave gesture that opens the contact form

## Tech Stack

- Next.js 16 App Router
- React 19.2
- Tailwind CSS
- `next/font` with Geist and Geist Mono
- MediaPipe Tasks Vision for local gesture recognition
- `react-hook-form` and Nodemailer for the contact form

## Structure

```text
src/app/
  page.js                 Main page composition
  layout.js               Metadata and root layout
  globals.css             Global styles and motion preferences
  api/send-email/route.js Contact form API route

src/components/
  ContactModal.js
  FloatingMessageButton.js
  WaveHello.js
  portfolio/
    Hero.js
    HeroVisualBackground.js
    Experience.js
    Projects.js
    ProjectImageCarousel.js
    ProjectVisual.js
    ScrollReveal.js
    TechConstellation.js
    TechFocusProvider.js
    ContactFooter.js
    data.js
```

## Content Sources

Portfolio content is centralized in `src/components/portfolio/data.js`. Static assets live in `public/`, including:

- `profile.jpg`
- `logo.png`
- company marks under `public/logos/`

## Local Development

Node.js 20.9 or newer is required by Next.js 16.

```bash
npm install
npm run dev
```

The contact API expects `EMAIL` and `PASSWORD` environment variables. Keep them in an ignored `.env.local` file or configure them in the deployment environment.

## Quality Notes

- Layouts use responsive grids and flexible wrapping for mobile, tablet, laptop, and wide displays.
- Motion is disabled or minimized when `prefers-reduced-motion` is enabled.
- Camera frames remain on-device and are never displayed or uploaded.
- The contact API validates and bounds input, rejects cross-origin submissions, and uses a honeypot field.
- External links include appropriate target and rel attributes.
