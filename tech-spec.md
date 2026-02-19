# Canvas Creative Agency - Technical Specification

## 1. Tech Stack Overview

| Category | Technology |
|----------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 3.4 |
| UI Components | shadcn/ui |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Google Fonts (Playfair Display, Inter) |

## 2. Tailwind Configuration Guide

```javascript
// tailwind.config.js extensions
{
  theme: {
    extend: {
      colors: {
        cream: '#F5F0E8',
        navy: '#1A1A2E',
        'text-primary': '#1A1A2E',
        'text-secondary': '#4A4A5A',
        'text-muted': '#7A7A8A',
        'accent-orange': '#F97316',
        'accent-orange-hover': '#EA580C',
        'accent-yellow': '#FBBF24',
        border: '#E5E0D8',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
}
```

## 3. Component Inventory

### Shadcn/UI Components (Pre-installed)
- Button (customized: rounded-full, orange variant)
- Card
- Badge
- Separator

### Custom Components

#### Layout Components
| Component | Props | Description |
|-----------|-------|-------------|
| `Navbar` | - | Fixed navigation with scroll behavior |
| `Container` | `children, className` | Max-width wrapper |
| `Section` | `children, className, id` | Section wrapper with padding |

#### Section Components
| Component | Props | Description |
|-----------|-------|-------------|
| `HeroSection` | - | Hero with text, decorations, image |
| `LogoBar` | - | Partner logos row |
| `AboutSection` | - | About text + stats |
| `MissionSection` | - | Large mission statement |
| `WorkSection` | - | Project showcase |
| `ProcessSection` | - | 4-step process cards |
| `ServicesSection` | - | Dark section with services list |
| `PricingSection` | - | Pricing cards |
| `TestimonialsSection` | - | Testimonial carousel |
| `BlogSection` | - | Blog posts list |
| `CTASection` | - | Call-to-action |
| `Footer` | - | Dark footer |

#### Animation Components
| Component | Props | Description |
|-----------|-------|-------------|
| `FadeIn` | `children, delay, direction` | Fade in animation wrapper |
| `StaggerContainer` | `children, staggerDelay` | Stagger children animations |
| `CountUp` | `end, duration` | Animated number counter |
| `FloatingElement` | `children, duration` | Infinite float animation |

## 4. Animation Implementation Plan

| Interaction Name | Tech Choice | Implementation Logic |
|------------------|-------------|---------------------|
| Navbar Scroll | React State + CSS | `useScroll` hook toggles `scrolled` class for bg-white/shadow |
| Hero Text Reveal | Framer Motion | `staggerChildren: 0.1`, each child `y: 30 → 0`, `opacity: 0 → 1` |
| Decorative Float | CSS Animation | `animate-float` class with keyframes |
| Button Hover | Tailwind | `hover:scale-[1.02] hover:bg-accent-orange-hover transition-all` |
| Card Hover | Tailwind | `hover:-translate-y-1 hover:shadow-lg transition-all duration-300` |
| Stats Count Up | Custom Hook | `useCountUp` with Intersection Observer trigger |
| Section Fade In | Framer Motion | `whileInView` with `opacity` and `y` animation |
| Service Items Slide | Framer Motion | `whileInView` with `x: 50 → 0` stagger |
| Testimonial Scroll | CSS Snap | `scroll-snap-type: x mandatory` with snap points |
| Image Zoom Hover | Tailwind | `group-hover:scale-105 transition-transform` |

### Animation Timing Reference

```typescript
const ANIMATION_CONFIG = {
  duration: {
    fast: 0.15,
    standard: 0.3,
    slow: 0.5,
    hero: 0.6,
  },
  easing: {
    default: [0.4, 0, 0.2, 1],
    bounce: [0.68, -0.55, 0.265, 1.55],
    smooth: [0.25, 0.1, 0.25, 1],
  },
  stagger: {
    fast: 0.05,
    standard: 0.1,
    slow: 0.15,
  },
};
```

## 5. Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   ├── assets/
│   │   ├── hero-speaker.png
│   │   ├── orange-circle.png
│   │   ├── sparkle-star.png
│   │   ├── project-sweater.jpg
│   │   ├── team-pill.png
│   │   ├── avatar-sarah.png
│   │   ├── avatar-mike.png
│   │   ├── avatar-emma.png
│   │   ├── blog-team.jpg
│   │   ├── blog-design.jpg
│   │   └── blog-workspace.jpg
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── FadeIn.tsx
│   │   ├── CountUp.tsx
│   │   └── FloatingElement.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── LogoBar.tsx
│   │   ├── AboutSection.tsx
│   │   ├── MissionSection.tsx
│   │   ├── WorkSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PricingSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── BlogSection.tsx
│   │   └── CTASection.tsx
│   ├── hooks/
│   │   ├── useScrollPosition.ts
│   │   └── useCountUp.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 6. Package Installation List

```bash
# Initialize project (already done via script)
# bash scripts/init-webapp.sh "Canvas Creative Agency"

# Install animation library
npm install framer-motion

# Install additional dependencies (if needed)
npm install @radix-ui/react-slot clsx tailwind-merge
```

## 7. Key Implementation Notes

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Performance Considerations
- Use `will-change-transform` on animated elements
- Lazy load images below fold
- Use `transform` and `opacity` for animations (GPU accelerated)
- Implement `prefers-reduced-motion` media query support

### Accessibility
- All interactive elements keyboard accessible
- Focus visible states on all buttons/links
- Alt text on all images
- Semantic HTML structure
- ARIA labels where needed
