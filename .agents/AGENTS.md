# Kos Kosan Frontend - Agent Documentation

This document provides guidance for AI agents working on this codebase. **Always read the relevant skill documentation before performing any action.**

## Project Overview

**Kos Kosan** is a frontend application for managing kos-kosan (Indonesian boarding house/rental) listings. Built with TanStack Start for React, consuming APIs from a backend service.

## Tech Stack

- **Framework**: TanStack Start (file-router mode) with React 19
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **State Management**: TanStack Query (server state), TanStack Form (form state)
- **Deployment**: Cloudflare Workers (via `@cloudflare/vite-plugin`)
- **Dev Tools**: Biome (linting/formatting), Vitest (testing), Sentry (error tracking)
- **Package Manager**: npm

## Available Skills

Before performing any action, read the relevant skill documentation from `.agents/skills/`:

### shadcn/ui Skill
- **Location**: `.agents/skills/shadcn/`
- **When to use**: Adding, modifying, or debugging shadcn components
- **Key files**:
  - `SKILL.md` - Main skill documentation
  - `rules/styling.md` - Styling rules (semantic colors, spacing, etc.)
  - `rules/forms.md` - Form composition patterns (FieldGroup, Field, etc.)
  - `rules/composition.md` - Component composition rules
  - `rules/icons.md` - Icon usage patterns
  - `cli.md` - CLI commands reference

### frontend-design Skill
- **Location**: `.agents/skills/frontend-design/`
- **When to use**: Building pages, components, or any UI work
- **Focus**: Distinctive, production-grade frontend with high design quality

## TanStack Start / Router

Key concepts for this project:

1. **File-based Routing**: Routes are automatically generated from `src/routes/`
2. **Loaders**: Data loading via TanStack Router loaders
3. **Server Functions**: `createServerFn` for API calls
4. **Query Integration**: `@tanstack/react-router-ssr-query` for SSR query hydration

### Important Commands

```bash
# Dev server (loads .env.local)
npm run dev

# Build for production
npm run build

# Deploy to Cloudflare
npm run deploy

# Type checking
npm run check

# Linting
npm run lint

# Formatting
npm run format
```

## shadcn/ui Components

Currently installed components:
- button, input, select, textarea, slider, switch, label

To add new components:
```bash
npx shadcn@latest add [component-name]
```

## Environment Variables

See `.env.local` for required variables:
- `VITE_SENTRY_DSN` - Sentry error tracking
- `VITE_SENTRY_ORG` - Sentry organization
- `VITE_SENTRY_PROJECT` - Sentry project
- `SENTRY_AUTH_TOKEN` - Sentry auth token (server-side)

## Design System

Custom theme with sea/nature palette:
- Primary colors: lagoon (#4fb8b2), palm (#2f6a4a)
- Custom CSS variables for consistent theming
- Supports dark mode via CSS variables
- Typography: Fraunces (display), Manrope (body)

## Key Files

- `src/router.tsx` - Router configuration
- `src/routes/__root.tsx` - Root layout with Header/Footer
- `src/styles.css` - Global styles and CSS variables
- `src/integrations/tanstack-query/` - Query client setup
- `components.json` - shadcn configuration

## Development Guidelines

1. **Always read skill docs** before working with shadcn or frontend design
2. **Use semantic colors** from CSS variables, not raw Tailwind values
3. **Follow form patterns** from shadcn skill (FieldGroup, Field, etc.)
4. **Use loaders** for data fetching in routes
5. **Instrument server functions** with Sentry for error tracking
6. **Run `npm run check`** before committing

## API Integration

This is a frontend-only application that consumes APIs. Structure API calls using:
- TanStack Query for server state
- TanStack Form for form management
- Loaders for initial route data


## DESIGN 
the preference tune can you read @DESIGN.md