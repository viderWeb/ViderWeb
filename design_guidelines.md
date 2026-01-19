# ViderWeb Portfolio - Design Guidelines

## Design Approach

**Reference-Based Strategy:** Draw inspiration from Vercel and Linear's modern web development aesthetic - bold typography, generous whitespace, and tech-forward design. Combine with Stripe's professional sophistication for credibility.

**Core Principles:**
- Modern minimalism with bold accents
- Technology-forward visual language
- Professional yet approachable
- Content hierarchy through typography and spacing
- Strategic use of subtle animations (very minimal)

---

## Typography System

**Font Families:**
- Primary: Inter (Google Fonts) - all body text, UI elements
- Display: Space Grotesk (Google Fonts) - headings, hero text

**Type Scale:**
- Hero Headline: text-6xl md:text-7xl lg:text-8xl, font-bold
- Section Headers: text-4xl md:text-5xl, font-bold
- Subsection Headers: text-2xl md:text-3xl, font-semibold
- Service/Project Titles: text-xl font-semibold
- Body Text: text-base md:text-lg
- Small Text/Captions: text-sm

---

## Layout & Spacing System

**Tailwind Spacing Units:** Use 4, 8, 12, 16, 20, 24 for consistency
- Component padding: p-4, p-8, p-12
- Section spacing: py-16 md:py-24 lg:py-32
- Element gaps: gap-4, gap-8, gap-12

**Container Strategy:**
- Max width: max-w-7xl mx-auto
- Section padding: px-4 md:px-8 lg:px-12
- Content max-width for text: max-w-4xl

---

## Core Sections & Components

### Hero Section (Full viewport: min-h-screen)
- Large background image: Abstract tech/code visualization or geometric patterns (dark with code snippets overlay)
- Centered content with blurred background for text readability
- ViderWeb logo/wordmark at top
- Headline: "Rapid Web Development with Replit & Modern Stack"
- Subheadline: Brief value proposition about AI-powered development
- Two CTAs: "View Projects" (primary) and "Get Started" (secondary) with backdrop-blur-md
- Floating tech stack badges at bottom: React, Node.js, Tailwind, Replit icons

### Services Section
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Service cards with subtle border, p-8, hover:shadow-lg transition
- Each card: Icon (64px), Title, Description, "Learn More" link
- Services: Portfolio Sites, Business Websites, E-commerce, Custom Apps, Replit Development, AI Integration

### Featured Projects Gallery
- Masonry-style grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Project cards with image placeholder (16:9 ratio), project name overlay on hover
- Card structure: Image, overlay gradient from bottom, project title, tech stack tags
- "View on Replit" badge/link for each project
- Note: "Connected to your Replit projects in Phase 2"

### Technology Stack
- Single row of technology icons with labels
- Icons: React, Node.js, Express, Tailwind CSS, Replit, MongoDB, PostgreSQL
- Layout: flex flex-wrap justify-center gap-12
- Each tech: Icon (48px) + label below

### About Section
- Two-column layout on desktop: md:grid-cols-2
- Left: Professional headshot placeholder with border accent
- Right: Bio emphasizing web development expertise, mention industrial engineering background as unique problem-solving perspective
- Credentials: List certifications (Lean Six Sigma, MBA, BSc Software Engineering) as trust indicators

### Contact Section
- Two-column: md:grid-cols-2 gap-12
- Left column: Contact form (Name, Email, Project Type dropdown, Message)
- Right column: Social links (Facebook, LinkedIn), Email, Location
- Form styling: inputs with border, focus:ring treatment, rounded-lg
- Submit button: Full width, prominent

### Footer
- Full-width with border-top
- Three columns on desktop: Brand/tagline, Quick Links, Connect
- Copyright notice
- Social media icons

---

## Component Library

**Buttons:**
- Primary: px-8 py-3, rounded-lg, font-semibold, text-base
- Secondary: px-8 py-3, rounded-lg, border-2, font-semibold
- Icon buttons: p-3, rounded-full

**Cards:**
- Standard: rounded-xl, border, p-6 md:p-8, transition-shadow
- Project cards: rounded-xl, overflow-hidden, relative, hover:scale-105 transition

**Form Inputs:**
- Base: w-full px-4 py-3, rounded-lg, border, focus:outline-none focus:ring-2
- Textarea: min-h-32

**Navigation:**
- Sticky header: backdrop-blur-lg, border-b
- Logo left, nav links center, CTA button right
- Mobile: Hamburger menu

---

## Images

**Hero Background:**
- Full-width abstract tech image: Code editor screenshot with syntax highlighting, or geometric tech patterns
- Apply dark overlay (opacity-60) for text readability
- Suggested style: Dark mode code editor or futuristic grid patterns

**Project Placeholders (6 cards):**
- Various web project screenshots: Travel site, restaurant site, e-commerce, portfolio, dashboard
- Each 16:9 ratio, rounded corners
- Modern, clean interfaces

**About Section:**
- Professional headshot: Business casual, neutral background
- Size: 400x400px, rounded-lg

---

## Visual Treatment Notes

- Maintain consistent border-radius: rounded-lg (8px) for most elements, rounded-xl (12px) for cards
- Subtle shadows: Use sparingly, hover states only
- Transitions: duration-300 for smooth interactions
- Icons: Use Lucide React, 24px standard size, 48px for tech stack
- Gradient accents: Consider subtle gradients for CTAs or section dividers (tasteful, not excessive)