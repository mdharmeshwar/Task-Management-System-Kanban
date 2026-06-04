# Prompts

## Original Build Request

Before generating code, thoroughly analyze all uploaded design files and screenshots. Preserve the design language exactly while implementing all Sprint 05 requirements. Prioritize premium UI/UX, motion design, and SaaS-quality polish over generic dashboard patterns. Use the given design, the background VFX, and everything.

## Product Prompt

Project title: Nexus Flow.

Build an Enterprise Task Intelligence Platform that feels like a premium startup-funded SaaS product. The application should visually compete with modern products such as Linear, Notion, ClickUp, Monday, Asana, Vercel, Stripe Dashboard, Raycast, and Arc Browser.

The goal is to build a complete Kanban Task Management Platform while making the product feel like a complete SaaS ecosystem, not a simple Trello clone.

## Design Prompt

Use Neo Enterprise Minimalism with:

- Glassmorphism
- Soft shadows
- Gradient lighting
- Depth layers
- Ambient lighting
- Premium motion
- Blur and transparency
- Dynamic lighting
- Subtle VFX

The interface should communicate speed, precision, professionalism, luxury, and intelligence.

Avoid student styling, Bootstrap appearance, generic dashboards, flat layouts, and cheap gradients.

## Visual System Prompt

Use a deep dark background system:

- `#070B14`
- `#0B1220`
- `#111827`

Use the following accent colors:

- Primary: `#3B82F6`
- Secondary: `#8B5CF6`
- Accent: `#06B6D4`
- Success: `#10B981`
- Warning: `#F59E0B`
- Danger: `#EF4444`
- Neutral: `#94A3B8`
- Cards: `rgba(255,255,255,0.04)`
- Borders: `rgba(255,255,255,0.08)`

Typography should use Inter or Plus Jakarta Sans with weights 400, 500, 600, 700, and 800.

## Background VFX Prompt

Build a dynamic animated background with:

- Floating gradient blobs
- Ambient lighting
- Moving mesh gradients
- Blurred light effects
- Parallax depth
- Subtle motion

The background should create a feeling of energy, innovation, and technology without distracting from usability.

## Application Structure Prompt

The application should include:

- Sidebar
- Top navigation
- Hero dashboard
- Analytics area
- Kanban workspace
- Task modal
- Search system
- Notification area
- Settings area

## Sidebar Prompt

Create a professional SaaS sidebar with:

- Dashboard
- My Tasks
- Analytics
- Activity
- Calendar
- Settings

Sidebar requirements:

- Active indicator
- Smooth hover animation
- Icon support
- Collapse mode
- Animated transitions
- Glass effect
- Working views for every sidebar item

## Top Navigation Prompt

Top navigation should contain:

- Global search
- Notification bell
- User profile
- Quick add button
- Theme switch

Requirements:

- Sticky positioning
- Glass blur effect
- Search expansion animation
- Micro-interactions

## Sprint 05 Functional Prompt

Implement the Sprint 05 requirements.

Phase 1:

- Add task
- Delete task
- Move task

Phase 2:

- Inline editing
- Priority levels
- Local storage persistence

Phase 3:

- Drag and drop
- Global search
- Filtering

## Drag And Drop Prompt

Use DND Kit.

Requirements:

- Smooth dragging
- Rotation effects
- Physics-based motion
- Drop indicators
- Visual feedback
- Column highlights

## Task Modal Prompt

Create a professional task creation modal with:

- Title
- Description
- Priority
- Due date

Requirements:

- Animated entrance
- Validation
- Keyboard support
- Modern styling

## Motion Prompt

Use Framer Motion extensively for:

- Page load
- Card creation
- Card deletion
- Sidebar interactions
- Search interactions
- Modal transitions
- Drag interactions
- Hover effects
- Dashboard counters
- Column appearance

The motion should feel smooth, luxury, modern, natural, and enterprise quality.

## Code Quality Prompt

Use clean scalable architecture:

```text
src/
  components/
  hooks/
  utils/
  pages/
  data/
  App.jsx
  main.jsx
```

Code should use reusable components, maintainable architecture, clean state management, optimized rendering, and no duplicated logic.
