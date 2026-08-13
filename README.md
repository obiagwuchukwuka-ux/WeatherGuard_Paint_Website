WeatherGuard Paints - Business Website
A modern, responsive business website for WeatherGuard Paints — a paint production and color consultation company based in Aba, Abia State, Nigeria. The site showcases services, products, project gallery, testimonials, and contact information.

Next.js
TypeScript
Tailwind CSS
Framer Motion

Live Preview
Visit the website at: https://preview-<bot-id>.space-z.ai/

Features
Responsive Design — Fully optimized for desktop, tablet, and mobile screens
Animated Hero Section — Eye-catching gradient hero with paint drip visual effects and trust badges
About Section — Company story with visual color block grid and key statistics (15+ years, 5000+ clients, etc.)
Services Section — Four service cards: Paint Production, Color Consultation, Interior Decoration, Exterior Decoration
Interactive Color Explorer — 30 paint colors across 5 categories with click-to-view detail dialog and hex code copy
Project Gallery — Filterable gallery with category tabs (placeholder gradients — ready for real project photos)
Testimonial Carousel — Auto-rotating customer reviews (6-second interval) with manual navigation controls
Contact Form — Functional form with name, email, phone, service selector, and message fields with success state
Contact Information Cards — Phone, WhatsApp, email, address, and working hours displayed prominently
Sticky Navigation — Navbar with scroll-based background transition and mobile hamburger menu
Footer — CTA banner, 5-column layout with services/products/company links, social media icons
Smooth Animations — Scroll-triggered animations powered by Framer Motion
Brand Theme — Custom color palette (Teal, Amber, Coral) with consistent design language
Tech Stack
Technology
Purpose
Next.js 16	React framework (App Router)
TypeScript	Type-safe JavaScript
Tailwind CSS v4	Utility-first CSS styling
Framer Motion	Animations and transitions
shadcn/ui	Pre-built UI component library
Lucide React	Icon library
Prisma	ORM (included, not yet utilized)

Project Structure
text

weatherguard-paints/
├── public/
│   ├── logo.png              # Company logo
│   └── robots.txt            # Search engine directives
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles & brand theme variables
│   │   ├── layout.tsx          # Root layout with metadata & fonts
│   │   ├── page.tsx            # Main page assembling all sections
│   │   └── api/
│   │       └── route.ts          # API route placeholder
│   ├── components/
│   │   ├── navbar.tsx           # Sticky navigation bar
│   │   ├── hero.tsx             # Hero section with CTAs
│   │   ├── about.tsx            # About section with stats
│   │   ├── services.tsx          # Services cards
│   │   ├── color-explorer.tsx    # Interactive color palette browser
│   │   ├── gallery.tsx           # Project gallery with filters
│   │   ├── testimonials.tsx     # Auto-rotating testimonial carousel
│   │   ├── contact.tsx           # Contact form & info cards
│   │   ├── footer.tsx           # Footer with CTA banner & links
│   │   └── ui/                 # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── textarea.tsx
│   │       ├── select.tsx
│   │       ├── label.tsx
│   ├── hooks/
│   │   ├── use-toast.ts         # Toast notification hook
│   │   └── use-mobile.ts        # Mobile breakpoint detection
│   └── lib/
│       └── utils.ts            # Utility functions (cn helper)
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── components.json          # shadcn/ui configuration
├── next.config.ts
└── package.json
Getting Started
Prerequisites
Node.js 18.17 or later (recommended: 20+)
npm, yarn, or bun package manager
Git (optional, for version control)
Installation
Clone or download the project:
bash

# If using git
git clone <repository-url>
cd weatherguard-paints

# Or extract the ZIP file and navigate into the folder
cd weatherguard-paints
Install dependencies:
bash

npm install
# or
bun install
# or
yarn install
Start the development server:
bash

npm run dev
# or
bun run dev
Open in your browser:
Navigate to http://localhost:3000
Production Build
bash

# Build for production
npm run build

# Start production server
npm run start
The production server runs on port 3000 by default.

Business Information
Detail
Value
Business Name	WeatherGuard Paints
Location	119 Okigwe Road, Aba, Abia State, Nigeria
Phone	08033461821
WhatsApp	08074883518
Email	Obiagwuchukwuka@gmail.com
Working Hours	Monday – Saturday, 8:00 AM – 6:00 PM

Products
Emulsion — Smooth interior wall finish
Satin — Elegant low-sheen finish
Matte — Non-reflective flat finish
Texcot — Textured coating for unique surfaces
Gravitex — Heavy-duty textured paint for exteriors
Services
Paint Production — Manufacturing of high-quality paints for residential and commercial use
Color Consultation — Expert guidance on selecting the perfect color schemes for your spaces
Interior Decoration — Complete interior painting and decorative finishes
Exterior Decoration — Weather-resistant exterior painting and facade treatments
Brand Colors
The website uses a custom color palette defined in src/app/globals.css:

Color
Hex
Usage
Teal	#0D9488	Primary brand color, CTAs, links
Amber	#F59E0B	Accent, highlights, badges
Coral	#F97316	Secondary accent, hover states

Customization Guide
Replacing Gallery Placeholder Images
The gallery currently uses gradient placeholders. To add your real project photos:

Place your images in the public/ folder (e.g., public/gallery/)
Open src/components/gallery.tsx
Replace the gradient style props with Image components:
tsx

// Before (placeholder)
<div style={{ background: 'linear-gradient(...)' }} />

// After (real image)
<Image
  src="/gallery/project1.jpg"
  alt="Project description"
  fill
  className="object-cover"
/>
Updating Business Information
Contact details: Edit src/components/contact.tsx and src/components/footer.tsx
Services: Edit src/components/services.tsx
Products: Edit src/components/color-explorer.tsx (color palette) and src/components/footer.tsx (product links)
Testimonials: Edit src/components/testimonials.tsx
Company stats: Edit src/components/about.tsx
Site metadata (title, description): Edit src/app/layout.tsx
Changing Brand Colors
Edit the CSS custom properties in src/app/globals.css:

css

:root {
  --color-brand-teal: #0D9488;   /* Change primary color */
  --color-brand-amber: #F59E0B;  /* Change accent color */
  --color-brand-coral: #F97316;  /* Change secondary accent */
}
Then update the Tailwind config in tailwind.config.ts to match.

Replacing the Logo
Replace public/logo.png with your new logo file
Ensure the file is named logo.png or update the src paths in:
src/components/navbar.tsx
src/components/footer.tsx
Deployment
Vercel (Recommended)
Push the project to a GitHub repository
Go to vercel.com and import the repository
Vercel will auto-detect Next.js and configure the build
Click Deploy
Manual Deployment
bash

# Build the project
npm run build

# The output is in .next/standalone/
# Serve it with any Node.js hosting provider
node .next/standalone/server.js
Scripts Reference
Command
Description
npm run dev	Start development server (port 3000)
npm run build	Create production build
npm run start	Start production server
npm run lint	Run ESLint for code quality checks
npm run db:push	Push Prisma schema to database

Browser Support
Chrome 90+
Firefox 90+
Safari 15+
Edge 90+
Mobile browsers (iOS Safari, Chrome for Android)
License
This project is proprietary to WeatherGuard Paints. All rights reserved.