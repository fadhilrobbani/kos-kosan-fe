---
name: Modern Co-Living Design System
colors:
  surface: '#fdf7ff'
  surface-dim: '#ded8e0'
  surface-bright: '#fdf7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2fa'
  surface-container: '#f2ecf4'
  surface-container-high: '#ece6ee'
  surface-container-highest: '#e6e0e9'
  on-surface: '#1d1b20'
  on-surface-variant: '#494551'
  inverse-surface: '#322f35'
  inverse-on-surface: '#f5eff7'
  outline: '#7a7582'
  outline-variant: '#cbc4d2'
  surface-tint: '#6750a4'
  primary: '#4f378a'
  on-primary: '#ffffff'
  primary-container: '#6750a4'
  on-primary-container: '#e0d2ff'
  inverse-primary: '#cfbcff'
  secondary: '#63597c'
  on-secondary: '#ffffff'
  secondary-container: '#e1d4fd'
  on-secondary-container: '#645a7d'
  tertiary: '#765b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c9a74d'
  on-tertiary-container: '#503d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#22005d'
  on-primary-fixed-variant: '#4f378a'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4263'
  tertiary-fixed: '#ffdf93'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#fdf7ff'
  on-background: '#1d1b20'
  surface-variant: '#e6e0e9'
typography:
  h1:
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  label-sm:
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
---

## Brand & Style

This design system is built to bridge the gap between traditional property management and the modern co-living experience. The visual direction follows a **Corporate / Modern** aesthetic, prioritizing clarity, trust, and a "hospitality-first" digital atmosphere. 

The system utilizes heavy whitespace and a refined color palette to evoke a sense of professional reliability while maintaining the energetic "freshness" associated with startup culture. Every element is designed to reduce the cognitive load of managing spaces, making the administrative tasks feel as seamless as the living experience itself.

## Colors

The palette is anchored by a high-end Slate foundation, providing a sophisticated backdrop for the Teal primary accents. 

- **Canvas & Surface:** The contrast between the Slate-50 canvas and pure white surfaces creates a clear structural hierarchy without the need for heavy borders.
- **Action Colors:** Teal-600 is the signature color for all primary actions, representing growth and stability.
- **Feedback Loop:** Success and Warning states use high-comfort pastels for backgrounds with high-contrast text to ensure accessibility (WCAG AA compliant) while maintaining the soft, modern vibe.

## Typography

This design system utilizes **Plus Jakarta Sans** across all levels to maintain a cohesive, friendly, and approachable geometric feel.

- **Headlines:** Use Bold (700) weight for H1 and H2 to establish a strong information hierarchy. Tighten letter-spacing slightly on larger headers to maintain a premium "editorial" look.
- **Body:** Use the Slate-600 color for body text to reduce eye strain and provide a softer contrast than pure black.
- **Labels:** Semi-bold (600) weights are reserved for navigation elements, buttons, and micro-copy to ensure they stand out against body content.

## Layout & Spacing

The layout philosophy is built on a **fixed-fluid hybrid model**, where sidebars and navigation components remain fixed while the main content area expands within a max-width container of 1440px.

- **The 24px Rhythm:** Use 24px (lg) as the standard gap for grid systems, property card layouts, and section spacing. 
- **Internal Padding:** Lean towards "generous" padding (typically 24px or 32px) inside cards and panels to prevent the interface from feeling cluttered.
- **Density:** While the overall vibe is airy, data-heavy tables or tenant lists should scale down to 16px padding to maintain functional density.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and tonal layering rather than heavy borders.

- **Surface Level (0dp):** The Slate-50 background.
- **Card Level (shadow-sm):** Used for standard property or tenant cards. A very soft `0 1px 3px 0 rgba(15, 23, 42, 0.05)`.
- **Overlay Level (shadow-md):** Used for dropdowns, modals, and active states. A diffused `0 10px 15px -3px rgba(15, 23, 42, 0.1)`.
- **Sticky Elements:** Navigation bars or "Book Now" footers use a custom sticky shadow: `0 -4px 12px rgba(15, 23, 42, 0.03)` to indicate they sit above the scrolling content.

## Shapes

The design system employs a dual-radius strategy to balance utility and comfort.

- **Functional Elements:** Buttons, input fields, and search bars use an 8px (rounded-lg) radius. This provides a clean, modern look that feels precise and interactive.
- **Container Elements:** Main content panels, property image containers, and dashboard cards use a 16px (rounded-2xl) radius. This larger curve softens the overall UI and reinforces the "co-living/home" metaphor.
- **Status Indicators:** Badges and chips should use a pill-shape (full rounded) to distinguish them from interactive buttons.

## Components

### Buttons
Primary buttons use the Teal-600 background with white text and an 8px radius. Hover states transition to Teal-700. Secondary buttons should use a subtle Slate-100 background or a ghost-style Teal-600 border.

### Input Fields
Inputs should have a white background, an 8px radius, and a 1px Slate-200 border. On focus, the border shifts to Teal-600 with a subtle Teal-50 outer glow.

### Property Cards
These are the hero components. Use a 16px radius, a soft shadow-sm, and a white background. Images within the card should have their top corners rounded to 16px to match the container.

### Status Badges
For "Available" or "Occupied" markers:
- **Available:** Emerald-100 background with Emerald-600 text.
- **Maintenance/Urgent:** Amber-100 background with Amber-600 text.

### Navigation Sidebar
Maintain a clean Slate-900 text color for links. Active states should use a subtle Teal-50 background tint and a Teal-600 left-edge border (4px) to indicate the current page.