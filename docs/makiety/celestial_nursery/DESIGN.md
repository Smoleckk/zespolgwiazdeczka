---
name: Celestial Nursery
colors:
  surface: '#fff9ef'
  surface-dim: '#e0d9ce'
  surface-bright: '#fff9ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf3e7'
  surface-container: '#f4ede1'
  surface-container-high: '#eee7dc'
  surface-container-highest: '#e8e2d6'
  on-surface: '#1e1b14'
  on-surface-variant: '#524534'
  inverse-surface: '#333028'
  inverse-on-surface: '#f7f0e4'
  outline: '#857462'
  outline-variant: '#d7c3ae'
  surface-tint: '#835500'
  primary: '#835500'
  on-primary: '#ffffff'
  primary-container: '#f5a623'
  on-primary-container: '#644000'
  inverse-primary: '#ffb955'
  secondary: '#465f86'
  on-secondary: '#ffffff'
  secondary-container: '#b6d0fd'
  on-secondary-container: '#3f5980'
  tertiary: '#006a62'
  on-tertiary: '#ffffff'
  tertiary-container: '#38cabc'
  on-tertiary-container: '#00514a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffddb4'
  primary-fixed-dim: '#ffb955'
  on-primary-fixed: '#291800'
  on-primary-fixed-variant: '#633f00'
  secondary-fixed: '#d5e3ff'
  secondary-fixed-dim: '#aec8f4'
  on-secondary-fixed: '#001c3b'
  on-secondary-fixed-variant: '#2d476d'
  tertiary-fixed: '#70f8e8'
  tertiary-fixed-dim: '#4fdbcc'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#005049'
  background: '#fff9ef'
  on-background: '#1e1b14'
  surface-variant: '#e8e2d6'
typography:
  display:
    fontFamily: Nunito Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Nunito Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Nunito Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Nunito Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  max-width: 1200px
  gutter: 24px
  margin-mobile: 16px
  section-padding: 80px
  component-gap: 16px
---

## Brand & Style
The design system is built to evoke the warmth of a second home and the reliability of a professional educational institution. It targets young parents seeking a safe, nurturing, and joyful environment for their children.

The design style is **Soft Minimalist with Playful Accents**. It avoids the chaotic visuals often associated with childcare in favor of a structured, calm, and "squishy" aesthetic. Key visual identifiers include oversized rounded corners, generous negative space, and organic "wave" transitions between content blocks that break the rigidity of standard web grids. Subtle star motifs are used not as primary decorations, but as functional accents (e.g., list bullets or decorative marks on featured cards).

## Colors
The palette is designed for high legibility and emotional comfort.
- **Primary (Warm Amber):** Reserved for high-priority actions and small decorative stars. It provides warmth without the aggression of pure yellow.
- **Secondary (Deep Navy):** Used for typography and structural elements like footers to ground the design in professionalism and trust.
- **Accent (Soft Teal):** Used for badges, success states, and icon backgrounds to provide a fresh contrast to the warm amber.
- **Background Strategy:** Alternates between pure White and Very Light Cream to define distinct page sections without using harsh lines.

## Typography
The typography strategy pairs the rounded, friendly terminals of **Nunito Sans** for headings with the modern, high-legibility structure of **Plus Jakarta Sans** for body text. 

Headings should use a tighter letter-spacing to appear more cohesive and "logo-like." Body text should prioritize line height to ensure a comfortable reading experience for parents scanning for information on mobile devices.

## Layout & Spacing
The design system utilizes a **Fixed Grid** approach for desktop, centering a 1200px container. 

- **Sectioning:** Use "Soft Wave" SVG dividers to transition between Cream and White background sections. The wave should be subtle (low amplitude) to avoid distracting from the content.
- **Vertical Rhythm:** Sections are separated by a generous 80px padding to maintain a feeling of lightness and "breathability."
- **Mobile:** Transition to a single-column layout with 16px side margins. Elements like cards should maintain their roundedness even on smaller screens.

## Elevation & Depth
Depth is created through **Tonal Layers** rather than heavy shadows. 
- **Surface Level 0:** Pure white or cream background.
- **Surface Level 1 (Cards):** Use a very soft, high-diffusion shadow (`y: 4, blur: 20, opacity: 0.05`) with a slight navy tint to prevent the shadow from looking "dirty" on the cream background.
- **Interactivity:** Elements should lift slightly on hover (increased shadow diffusion) to provide tactile feedback.

## Shapes
A consistent "Large Rounded" language is applied across all UI elements. 
- **Standard Radius:** 0.5rem (8px) for small inputs.
- **Component Radius (Cards/Buttons):** 1rem (16px) for the standard container.
- **Featured Radius:** 1.5rem (24px) for hero images and large content blocks.
- **Images:** All photos of children or facilities must have a minimum of 16px corner radius; never use sharp corners.

## Components
- **Buttons:** Primary buttons use the Amber #F5A623 background with Navy #1F3A5F text for high contrast. Shape is semi-pill (rounded-lg).
- **Cards:** White backgrounds with a 1px Soft Teal border or a very subtle shadow. Top-heavy padding to emphasize headings.
- **Input Fields:** Thick 2px borders in Light Navy or Teal when focused. Backgrounds should be pure white to stand out against cream sections.
- **Chips/Badges:** Use the Teal #2EC4B6 background with white text for "New" or "Open Enrollment" status indicators.
- **Star Accents:** A 5-point rounded star icon used as a bullet point for lists, colored in Primary Amber.
- **Wave Dividers:** Decorative horizontal dividers that use a gentle sine-wave path, matching the color of the section below it to create a seamless transition.