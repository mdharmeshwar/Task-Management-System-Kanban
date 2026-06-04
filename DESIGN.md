---
name: Luminous Enterprise
colors:
  surface: '#0c1322'
  surface-dim: '#0c1322'
  surface-bright: '#323949'
  surface-container-lowest: '#070e1d'
  surface-container-low: '#141b2b'
  surface-container: '#191f2f'
  surface-container-high: '#232a3a'
  surface-container-highest: '#2e3545'
  on-surface: '#dce2f7'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dce2f7'
  inverse-on-surface: '#293040'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#4cd7f6'
  on-tertiary: '#003640'
  tertiary-container: '#009eb9'
  on-tertiary-container: '#002f38'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#acedff'
  tertiary-fixed-dim: '#4cd7f6'
  on-tertiary-fixed: '#001f26'
  on-tertiary-fixed-variant: '#004e5c'
  background: '#0c1322'
  on-background: '#dce2f7'
  surface-variant: '#2e3545'
  bg-deep: '#0A0B0F'
  bg-surface: '#161B22'
  success: '#10B981'
  warning: '#F59E0B'
  danger: '#EF4444'
  glass-border: rgba(255, 255, 255, 0.08)
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  grid-margin: 24px
  grid-gutter: 16px
  card-padding: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered for high-performance enterprise environments where clarity meets premium aesthetics. The brand personality is sophisticated, focused, and futuristic, designed to evoke a sense of "state-of-the-art" productivity. It targets power users who require deep focus without sacrificing the delight of a modern interface.

The design style is **Glassmorphism**, characterized by translucent layers, soft background blurs, and subtle glowing borders. It draws inspiration from high-end developer tools and fintech dashboards, utilizing depth and light to organize complex data into intuitive, floating visual hierarchies.

## Colors

The color palette is anchored in a deep, multi-layered dark mode. The core background uses `#0A0B0F` to provide maximum contrast for the translucent glass elements. 

- **Primary (Blue):** Used for primary actions, focus states, and active navigation indicators.
- **Secondary (Purple):** Used for highlighting specialized workflows or premium features.
- **Tertiary (Cyan):** Applied as an accent for data visualization and progress tracking.
- **Glass Logic:** Surfaces use a semi-transparent hex variation of the neutral color (approx. 40-70% opacity) with a `backdrop-filter: blur(12px)`.
- **Glow Borders:** Use subtle linear gradients involving the primary/secondary colors at very low opacities (10-20%) to simulate light catching the edge of a glass pane.

## Typography

This design system utilizes **Plus Jakarta Sans** across all levels to maintain a clean, modern, and approachable enterprise feel. 

Visual hierarchy is established through aggressive weight usage and tight letter spacing on larger headlines. 
- **Display and Headlines:** Use Bold (700) weights with negative letter spacing to create a high-impact, editorial look.
- **Body Text:** Optimized for legibility with a standard 1.5x line height.
- **Labels:** Set in SemiBold or Medium with slight tracking increases to ensure scannability at small sizes in dense Kanban views.

## Layout & Spacing

The layout follows a **fluid-to-fixed grid hybrid**. For the Kanban workspace, a horizontal scroll overflow is used for columns, while the sidebar and header remain fixed.

- **Enterprise Grid:** A 12-column grid is used for standard dashboard views, but the Kanban board uses a flexible column layout (min-width: 280px, max-width: 350px).
- **Rhythm:** A strict 4px/8px base unit system ensures consistency.
- **Internal Padding:** While the grid is tight to maximize information density, internal card padding is generous (`20px`) to prevent the glass surfaces from feeling cluttered and to allow the content to "breathe" within its translucent container.
- **Breakpoints:**
  - Mobile (<768px): Single column view with bottom navigation.
  - Tablet (768px - 1280px): Collapsed sidebar, 2-3 Kanban columns visible.
  - Desktop (>1280px): Full expanded sidebar, 4+ columns visible.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** and **Background Blurs** rather than traditional heavy shadows.

- **Level 0 (Background):** Deepest layer (`#0A0B0F`). May feature a subtle animated mesh gradient (Primary to Secondary at 5% opacity).
- **Level 1 (Navigation/Sidebar):** Slightly elevated using a semi-transparent surface with a `20px` blur and a right-edge border of `1px solid rgba(255, 255, 255, 0.05)`.
- **Level 2 (Kanban Cards):** Floating glass cards. Uses a primary-tinted stroke (`rgba(59, 130, 246, 0.1)`) and a subtle outer glow (`0 8px 32px rgba(0, 0, 0, 0.4)`).
- **Level 3 (Modals/Popovers):** Highest elevation. Increased opacity on the background blur and a more prominent white-tinted border to separate it from the workspace.

## Shapes

The shape language is **Rounded**, balancing professional structure with a friendly, modern feel.

- **Standard Elements:** Buttons, input fields, and tags use `0.5rem` (8px).
- **Large Elements:** Kanban cards and sidebar containers use `1rem` (16px).
- **Special Elements:** Search bars and "Status" pills use the `rounded-full` (9999px) treatment to distinguish them from structural containers.
- **Interactive States:** On hover, cards may transition their border-radius slightly or increase the intensity of the glow border.

## Components

### Buttons
- **Primary:** Solid Blue gradient (Primary to Tertiary) with white text. High-contrast shadow.
- **Ghost/Glass:** Transparent background with a `1px` border of `glass-border`. On hover, the background fills with 10% white.

### Kanban Cards
- **Construction:** A `Level 2` elevation container.
- **Header:** Features a `label-md` category and a "More" icon.
- **Interaction:** Smooth scale-up (1.02x) on hover with an intensified border glow.

### Input Fields
- **Style:** Dark background (`#0A0B0F`) with a `1px` glass border.
- **Focus:** Border color transitions to Primary Blue with a `4px` outer glow.

### Chips & Tags
- **Success/Warning/Danger:** Subtle background tints (10% opacity) with high-saturation text and a matching 1px border.

### Sidebar & Navigation
- Vertical layout with iconic representation and text labels. Active states use a "glow-bar" on the left edge (2px width) and a primary-tinted background wash.

### Animated Mesh Gradients
- Used sparingly in the background of the main workspace or inside "Pro" feature cards. These should be slow-moving, low-contrast blobs of Primary and Secondary colors to add a sense of luxury.