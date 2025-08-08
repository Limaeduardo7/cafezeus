# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Café Zeus is a React-based coffee shop website built with Vite. It's a modern single-page application for a Greek-themed coffee business with multiple pages including home, about sections, affiliate program, and contact information.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Architecture

### Tech Stack
- **Frontend Framework**: React 19.1.0 with React Router DOM for routing
- **Build Tool**: Vite 5.4.10 with HMR and Fast Refresh
- **Styling**: Tailwind CSS with custom Zeus brand colors and animations
- **Animation Libraries**: Framer Motion, GSAP, and Anime.js for rich interactions
- **UI Components**: Radix UI primitives with custom styling
- **Icons**: Lucide React icon library

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI primitives (floating-navbar, navbar-menu)
│   ├── Header.jsx      # Main navigation header
│   ├── Footer.jsx      # Site footer
│   ├── HeroSlider.jsx  # Homepage hero section with slider
│   ├── WhatsAppButton.jsx  # Fixed WhatsApp contact button
│   └── FlagIcons.jsx   # Language/country flag components
├── pages/              # Route-based page components
│   ├── Home.jsx        # Homepage
│   ├── QuemSomos.jsx   # About Us page
│   ├── NossaHistoria.jsx  # Our Story page
│   ├── SejaAfiliado.jsx   # Affiliate Program page
│   └── Contato.jsx     # Contact page
├── utils/
│   └── cn.js          # Class name utility (likely clsx/tailwind-merge)
└── assets/
    └── images/        # Static image assets
```

### Design System

Custom Tailwind configuration includes Zeus brand colors:
- `zeus-red`: #C71C27 (primary accent)
- `zeus-gold`: #D4AE57 (luxury accent)
- `zeus-brown`: #552B18 (earth tone)
- `zeus-white`: #FFFFFF (clean base)

Custom animations: `float`, `glow`, and marble background pattern for Greek aesthetic.

### Routing Structure

- `/` - Home page with hero slider and main content
- `/quem-somos` - About Us page
- `/nossa-historia` - Our Story/History page  
- `/seja-afiliado` - Affiliate program information
- `/contato` - Contact information and forms

## Development Notes

- Uses modern React patterns with functional components and hooks
- Portuguese language content (Brazilian market)
- No TypeScript - uses JSX with PropTypes or runtime validation
- ESLint configured for React development standards
- Responsive design with Tailwind mobile-first approach
- Rich media assets in public/ directory for marketing content
- WhatsApp integration for direct customer contact