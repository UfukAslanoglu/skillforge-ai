# SkillForge AI

An AI-powered personal learning and career growth platform — organize learning
goals, manage projects and tasks, build habits, track skills, and visualize
personal growth. Built to feel like a funded SaaS product: Apple-level polish,
Stripe-inspired spacing, Linear.app aesthetics.

## Tech stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4 (CSS-first theme, dark mode via `.dark` class)
- shadcn-style UI primitives built on Radix UI + class-variance-authority
- Framer Motion for animation
- React Router v7
- React Hook Form + Zod for forms/validation
- TanStack Query for server-state (wired up, ready for Supabase)
- Supabase client (placeholder credentials — see below)
- Recharts for data visualization
- Lucide React for icons
- cmdk for the command palette (⌘K)
- localStorage-backed persistence until Supabase tables exist

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. Sign in with any email/password — auth is
currently a local-storage-backed stub (see `src/contexts/auth-context.tsx`).

## Connecting Supabase (optional, for later phases)

Create a `.env.local` file:

```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

`src/lib/supabase.ts` picks these up automatically. Until they're set, the app
runs entirely on localStorage.

## Project structure

See the folder tree shared alongside this file. Key conventions:

- `src/components/ui` — reusable primitives (button, card, dialog, etc.)
- `src/components/layout` — app shell, sidebar, topbar, command palette
- `src/components/shared` — cross-feature building blocks (empty states, page headers)
- `src/features/<name>` — domain logic per feature (schemas, hooks, api)
- `src/pages/<name>` — route-level page components
- `src/contexts`, `src/hooks`, `src/lib`, `src/types` — cross-cutting concerns
- Max ~300 lines per file; split components/hooks/utilities as they grow

## Status

Phase 1 complete: architecture, design system, auth UI, and app shell with
routing for every planned section. Each section currently renders a styled
empty state — features are built out page by page in subsequent phases.
