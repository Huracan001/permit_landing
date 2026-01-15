# PermitIQ Landing Page

A pixel-close clone of MirrorAI Finance built with Next.js 14, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (for subtle animations)
- **Three.js / React Three Fiber** (for hero visuals - ready to integrate)

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles with dark theme
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage with all sections
├── components/
│   ├── Navbar.tsx           # Transparent navbar with dropdowns
│   ├── Hero.tsx             # Full viewport hero section
│   ├── Features.tsx         # Icon cards section
│   ├── HowItWorks.tsx       # Horizontal steps section
│   ├── Metrics.tsx          # Stats/metrics section
│   ├── ProductExplanation.tsx # Product details section
│   ├── CTA.tsx              # Call-to-action section
│   └── Footer.tsx           # Footer component
└── public/                  # Static assets
```

## Design System

- **Dark Theme**: `#0b0e14` base color
- **Copper/Bronze Accents**: `#b87333` and `#cd7f32`
- **Glass Effects**: Backdrop blur with transparency
- **Spacing**: Large, generous spacing throughout
- **Typography**: Bold, modern sans-serif with gradient text effects

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## TODO: Asset Replacements

1. **Hero Visual**: Replace placeholder with 3D illustration showing:
   - Black platform
   - Metallic nodes
   - Copper/bronze connections
   - Isometric/3D product style

2. **Product Visualization**: Add product screenshots or 3D model in ProductExplanation section

## Features

- ✅ Transparent navbar with blur effect
- ✅ Dropdown menus (Products, Token, Socials)
- ✅ Full viewport hero section
- ✅ Dark gradient background with grid/dot texture
- ✅ Smooth animations with Framer Motion
- ✅ Responsive design
- ✅ Copper/bronze accent colors
- ✅ Glass morphism effects
- ✅ Large spacing and modern typography

## Section Order

1. Navbar
2. Hero
3. Features
4. How It Works
5. Metrics/Stats
6. Product Explanation
7. Call-to-Action
8. Footer
