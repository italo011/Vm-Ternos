# Design Guidelines: MV Ternos Landing Page

## Design Approach
**Reference-Based Approach**: Inspired by Via do Terno's elegant, dark aesthetic for luxury menswear e-commerce, optimized for WhatsApp conversion.

## Core Design Principles
- **Sophisticated & Masculine**: Premium menswear aesthetic with dark palette and refined details
- **Conversion-Focused**: Every element guides users toward WhatsApp contact
- **Visual Storytelling**: High-quality product imagery and videos take center stage
- **Trust & Credibility**: Showcase 5 years of experience and professional store presentation

## Typography
- **Primary Font**: Playfair Display (serif) for headings - elegant, luxury feel
- **Secondary Font**: Inter or Montserrat (sans-serif) for body text - modern readability
- **Hierarchy**:
  - Hero Headlines: 3xl to 5xl, bold weight
  - Section Titles: 2xl to 3xl, semibold
  - Product Names: xl, medium weight
  - Body Text: base to lg, normal weight
  - CTAs: lg, semibold

## Layout System
**Spacing Scale**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Container max-width: max-w-7xl with px-6 to px-8
- Card spacing: gap-6 to gap-8 in grids
- Element spacing: space-y-4 to space-y-6

## Section Structure

### 1. Navigation
- Fixed/sticky header with transparent-to-solid transition on scroll
- Logo on left, navigation links center/right
- WhatsApp icon in navigation
- Mobile: Hamburger menu

### 2. Hero Section
- Full-width carousel (80-90vh) with product highlight images
- Overlay gradient for text readability
- Large headline emphasizing quality/expertise
- Primary CTA: "Fale Conosco no WhatsApp" with blurred background
- Auto-rotate every 5 seconds, manual navigation dots

### 3. Store Presentation (Aerial & Internal Video)
- 2-column layout (desktop): Left = video player, Right = descriptive text
- Video should be prominent (60% width on desktop)
- Heading: "Conheça Nossa Loja"
- Subtext about location, craftsmanship, tradition

### 4. Product Galleries (Ternos & Coletes)
- **Ternos Section**: 3-column grid (desktop), 2-col (tablet), 1-col (mobile)
- **Coletes Section**: Same grid structure
- Each product card:
  - Large product image (4:5 aspect ratio)
  - Product name overlay on hover/always visible
  - WhatsApp button: "Tenho Interesse" with WhatsApp icon
  - Subtle shadow/border for card definition

### 5. Product Presentation Videos
- Dedicated sections for terno and colete videos
- Single video per section, centered with max-width
- Section title above: "Confira Nossos Ternos/Coletes"
- Video controls visible

### 6. Measurement Tables
- 2-column layout: One for terno measurements, one for colete
- Display provided measurement images with zoom capability
- Heading: "Guia de Medidas"

### 7. About Section
- 2-column: Left = store image, Right = text content
- Highlight "5 anos no mercado"
- Professional tone emphasizing quality, tradition, customer service
- Include trust indicators (experience, craftsmanship)

### 8. Footer
- 3-column layout: Contact info, Quick links, Social media
- WhatsApp, phone, email, address
- Copyright with current year

## Component Library

### Buttons
- **Primary (WhatsApp)**: Green accent (#25D366 or similar), white text, rounded-lg, px-6 py-3
- **Ghost/Secondary**: Outline style for alternative actions
- Icon + text combination for WhatsApp buttons
- Blurred background when over images

### Cards (Product)
- Subtle border or shadow
- Hover effect: Slight scale (1.02) or shadow enhancement
- Image fills card, overlay gradient at bottom for text

### Video Players
- Custom controls if possible, or native with styling
- Aspect ratio 16:9
- Autoplay muted for background videos (store presentation)

### Floating WhatsApp Button
- Fixed position bottom-right (bottom-6 right-6)
- Circular button, 56px-64px diameter
- WhatsApp green with white icon
- Pulse animation to draw attention
- Shadow for elevation
- z-index high to stay above all content

### Navigation
- Smooth scroll to sections
- Active state for current section
- Backdrop blur when scrolled

## Animations & Interactions
- **Minimal & Purposeful**: Avoid excessive motion
- Scroll-triggered fade-ins for sections (subtle)
- Product card hover: Smooth scale or shadow
- Carousel: Smooth slide transitions
- WhatsApp button: Gentle pulse every 3 seconds

## Images
- **Hero Carousel**: Use 3-4 product highlight images from provided URLs
- **Store Image**: Use logo/loja URL for About section background/image
- **Product Gallery**: All 9 product images in grid layouts
- **Measurement Tables**: Display provided measurement images
- **Logo**: Header navigation (optimized size: 120-150px width)

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (3-column grids, full layouts)

## WhatsApp Integration
- Phone: +55 35 98433-3493
- Pre-filled message: "Tenho interesse nesse produto"
- URL format: `https://wa.me/553598433493?text=Tenho%20interesse%20nesse%20produto`
- Product-specific: Append product name/image reference to message when clicked

## Accessibility
- Alt text for all images (product names, "MV Ternos logo", etc.)
- Sufficient contrast ratios on dark backgrounds
- Focus states for keyboard navigation
- Semantic HTML structure (header, nav, main, section, footer)