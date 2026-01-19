# ViderWeb Portfolio

## Overview
ViderWeb is a professional web development portfolio website for Clarance Fernando. The site showcases web development services with a focus on Replit-based development and modern technologies. The goal is to attract clients through Fiverr and direct inquiries.

## Current State
- **Status**: MVP Complete
- **Last Updated**: January 2026

## Architecture

### Frontend
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS with Shadcn UI components
- **Routing**: Wouter
- **State Management**: React Query
- **Theme**: Dark/Light mode toggle with system preference support

### Backend
- **Runtime**: Node.js with Express
- **Storage**: In-memory storage (MemStorage)
- **API**: RESTful endpoints for contact form

### Key Components
- `Header` - Sticky navigation with mobile menu
- `Hero` - Landing section with ViderWeb branding and CTAs
- `Services` - Grid of web development service offerings
- `Projects` - Featured project gallery (placeholder cards for Replit projects)
- `TechStack` - Technology icons display
- `About` - About section with credentials
- `Contact` - Contact form with social media links
- `Footer` - Site footer with quick links

## Project Structure
```
client/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── lib/            # Utilities and query client
│   └── hooks/          # Custom hooks
server/
├── routes.ts           # API endpoints
├── storage.ts          # Data storage interface
└── index.ts            # Server entry point
shared/
└── schema.ts           # Data models and validation
```

## User Preferences
- Focus on web development services
- ViderWeb branding
- Dark theme as default
- Ready to link Replit projects in future phase

## Recent Changes
- January 2026: Initial MVP with all core sections
- Contact form integrated with backend API
- Dark/Light theme toggle implemented

## Next Steps (Phase 2)
- Link actual Replit projects to project cards
- Add Fiverr profile link when available
- Implement email notifications for contact form
- Add testimonials section for client reviews
