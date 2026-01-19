# ViderWeb Portfolio

A professional web development portfolio website for Clarance Fernando, showcasing web development services with a focus on Replit-based development and modern technologies.

## Overview

ViderWeb is a sleek, modern portfolio website designed to attract clients through Fiverr and direct inquiries. The site features a dark/light theme toggle, animated backgrounds, and a responsive design that works beautifully on all devices.

## Features

- **Hero Section** - Animated landing with rotating words and geometric background shapes
- **Services** - Showcase of 6 web development service offerings
- **Projects Gallery** - Featured project cards (ready for Replit project links)
- **Tech Stack** - Display of technologies used
- **About Section** - Professional profile with credentials
- **Contact Form** - Functional contact form with backend API
- **Dark/Light Theme** - Toggle with system preference support
- **Animated Elements** - Light beam button effects, floating geometric shapes

## Tech Stack

### Frontend
- React with TypeScript
- Tailwind CSS
- Shadcn UI Components
- Wouter (routing)
- TanStack React Query
- Lucide React Icons

### Backend
- Node.js with Express
- In-memory storage (MemStorage)
- RESTful API endpoints

## Project Structure

```
client/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── header.tsx
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── projects.tsx
│   │   ├── tech-stack.tsx
│   │   ├── about.tsx
│   │   ├── contact.tsx
│   │   ├── footer.tsx
│   │   ├── animated-background.tsx
│   │   └── theme-toggle.tsx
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

## Getting Started

### Prerequisites
- Node.js 20+
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`.

## Environment Variables

- `SESSION_SECRET` - Session secret for secure cookies

## API Endpoints

### Contact Form
- `POST /api/contact` - Submit a contact form inquiry

## Customization

### Branding
- Logo: `attached_assets/generated_images/viderweb_professional_logo_design.png`
- Profile Photo: `attached_assets/Prof-Pic_1768842450524.jpg`

### Colors
The site uses a custom color scheme defined in `client/src/index.css` with support for both light and dark modes.

### Content
- Update credentials in `client/src/components/about.tsx`
- Modify services in `client/src/components/services.tsx`
- Add project links in `client/src/components/projects.tsx`

## Social Links

- Facebook: https://web.facebook.com/clarance.fernando8
- LinkedIn: https://www.linkedin.com/in/clarance-fernando/

## License

All rights reserved. ViderWeb 2026.

## Author

**Clarance Fernando**
- Web Developer
- Email: clarance.fernando8@gmail.com
