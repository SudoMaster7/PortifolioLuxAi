# 3D Scroll Portfolio Website

Premium portfolio website with 3D scroll animations, AI integrations, and frame-sequence animations.

## Features

- ✨ Smooth scroll animations with Lenis
- 🎬 Frame-sequence canvas animations
- 🎨 Premium neumorphic design system
- 🚀 Next.js 16 with TypeScript
- 💫 Framer Motion animations
- 📱 Fully responsive design

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── ui/
│   │   ├── AnimatedSection.tsx
│   │   └── Button.tsx
│   └── providers/
│       └── SmoothScrollProvider.tsx
└── lib/
    └── portfolio-data.ts
public/
└── frames/
    └── hero-sequence/
```

## Customization

Edit your portfolio data in `src/lib/portfolio-data.ts`:

```typescript
export const portfolioData = {
  hero: {
    title: "Your Title",
    subtitle: "Your Subtitle",
    callToAction: "Your CTA"
  },
  // ... more sections
}
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment guide to Vercel.

## License

MIT
