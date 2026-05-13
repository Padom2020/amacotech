# Amacotech

A frontend-only Next.js project set up with production-minded structure, security headers, accessibility defaults, and repeatable quality checks.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- ESLint

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run check
```

## Project Structure

```text
src/
  app/          Route entry points and app metadata
  components/   Shared layout and UI components
  config/       Site-level configuration
  features/     Feature-specific components and logic
  lib/          Shared utilities
docs/           Project standards and security notes
```

## Standards

See [docs/project-standards.md](docs/project-standards.md) for architecture, accessibility, performance, and workflow guidance.
See [docs/security.md](docs/security.md) for security defaults and release checks.
