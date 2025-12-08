# Design Guidelines: Gen-Z Dark-Rave Developer Portfolio

## Design Approach
**Reference-Based**: Drawing inspiration from modern developer portfolios with a cyberpunk/rave aesthetic, combined with contemporary web design systems for accessibility and usability.

## Color System
```
Primary Background: #06040a (deep black)
Panel/Card Background: #0b0a10 (near-black)
Neon Pink Accent: #ff00c8
Neon Cyan Accent: #00e5ff
Neon Lime Accent: #a8ff00
Muted Text: #9aa0a6
Primary Text: #e6e7ea

Glow Effect: 0 6px 30px rgba(255,0,200,0.12), 0 4px 12px rgba(0,230,255,0.06)
```

## Typography Hierarchy
**Font Families:**
- Primary Sans: 'Inter' for body text, UI elements, and descriptions
- Accent Mono: 'JetBrains Mono' for headings, labels, and code snippets

**Scale:**
- Hero Heading: 72px/60px bold (desktop/mobile), monospace, neon-cyan
- Section Headings: 48px/36px bold, monospace with neon glow
- Subsection Headings: 32px/24px semibold, sans
- Body: 18px/16px regular, sans, muted color
- Labels/UI: 14px/12px medium, mono, neon accents

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24, 32 for consistent rhythm
- Section padding: py-24 desktop, py-16 mobile
- Card padding: p-8 desktop, p-6 mobile
- Component gaps: gap-8 for grids, gap-4 for lists
- Container max-width: max-w-7xl with px-6 horizontal padding

## Core Components

### 1. Navigation Bar
- Fixed top position with backdrop blur and subtle border-bottom (neon-pink at 20% opacity)
- Logo: Monospace text with neon-cyan glow
- Links: Uppercase mono font, 14px, hover state adds neon-lime underline with slide-in animation
- Mobile: Hamburger menu with full-screen overlay transition (neon gradient background)

### 2. Hero Section (Home Page)
- **NO STATIC HERO IMAGE** - Use Three.js interactive 3D scene as background
- Height: 90vh minimum
- Overlay content: Centered name in massive monospace (72px), neon-cyan with heavy glow
- Tagline: 24px sans, muted color beneath name
- CTA Button: Outlined style with neon-pink border, hover fills with neon-pink + slight scale (1.05)
- Background: Three.js scene with low-poly instanced particles responding to mouse parallax

### 3. Project Cards
- Dark panel background (#0b0a10) with rounded corners (14px)
- Hover state: Subtle tilt effect (3D transform) + neon-pink glow shadow
- Layout: Image preview top (aspect-ratio 16:9), title in mono neon-cyan, description in sans muted
- Tags: Small pills with neon-lime border, uppercase mono 12px
- Grid: 3 columns desktop, 2 tablet, 1 mobile with gap-8

### 4. Skill Visualizations
- Radial/circular progress charts with neon gradient strokes (cyan to pink)
- Animated on scroll-into-view
- Skill name: Mono font, neon-lime
- Percentage: Large sans bold, white
- Background: Subtle scanline texture overlay

### 5. Experience Timeline
- Vertical line with neon-cyan gradient
- Timeline nodes: Circular dots with pulsing neon glow animation
- Cards alternate left-right on desktop, stacked on mobile
- Card styling: Panel background, neon-pink accent border on left edge
- Dates: Mono font, small, neon-lime

### 6. Contact Form
- Input fields: Dark panel background with neon-cyan focus border glow
- Labels: Uppercase mono, 12px, neon-lime
- Placeholder text: Muted color
- Submit button: Filled neon-pink with heavy glow, hover brightens
- Field padding: p-4 with rounded corners (8px)

### 7. Footer
- Minimal height, dark background
- Social icons: Monochrome, hover adds neon-cyan glow and scale
- Copyright text: Small mono, muted
- Grid layout: 3 columns (links, social, legal) collapses to single column mobile

## Visual Effects & Textures

### Background Treatments
- Subtle grain texture overlay (5% opacity) across entire page
- Scanline effect on hero and skill sections (CSS gradient animation, very subtle)
- Radial gradient spotlight following cursor on desktop (large, soft, 10% opacity neon-pink)

### Neon Glow Implementation
- Applied to headings, accent borders, and interactive elements
- Use CSS text-shadow and box-shadow with multiple layers for depth
- Glow intensity increases on hover for interactive elements

### Page Transitions
- Fade out current page with neon-pink sweep overlay from left
- Fade in next page from right with neon-cyan sweep
- Duration: 600ms with ease-in-out timing
- Overlay during transition: Full-screen gradient (pink to cyan)

## Animations (Minimal, Purposeful)
- Entrance animations: Fade-up on scroll for sections (stagger children by 100ms)
- Hover micro-interactions: Scale (1.02-1.05), glow intensity, border color shifts
- Three.js hero: Subtle continuous rotation + mouse parallax (slow, smooth)
- Skill charts: Animate stroke-dashoffset on view
- **NO** heavy page transitions, keep under 600ms for all animations

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked navigation, larger touch targets)
- Tablet: 768px - 1024px (2-column grids, side navigation)
- Desktop: > 1024px (3-column grids, full features)

## Accessibility Requirements
- All interactive elements: Visible focus ring with neon-cyan glow (2px outline)
- Semantic HTML: nav, main, section, article tags
- ARIA labels for Three.js scene, form fields, and icon buttons
- Keyboard navigation: Tab order follows visual flow, skip-to-content link
- Text contrast: Ensure all text meets WCAG AA on dark backgrounds

## Performance Considerations
- Lazy load Three.js bundle and initialize hero scene only on home page
- Use next/image for all project thumbnails with blur-up placeholders
- Minimize glow effects on mobile (reduce shadow layers)
- Preload critical fonts (Inter, JetBrains Mono)
- Grain/scanline textures: Small, repeating patterns under 50KB

## Content Guidelines
- Hero: Name + 1-line tagline + single CTA
- About: 2-3 paragraphs, education bullets, profile image optional
- Skills: 8-12 skills with proficiency levels
- Experience: 3-5 timeline entries
- Projects: 6 featured projects, filterable by tech stack
- Contact: Name, email, message fields + social links