# Project Standards

## Architecture

- `src/app`: Next.js App Router entry points, route layouts, metadata, and route-level files.
- `src/components`: Shared UI and layout components that are reusable across features.
- `src/features`: Feature-specific UI and logic. Keep feature internals here until they need to be shared.
- `src/config`: Typed app configuration such as site metadata and navigation.
- `src/lib`: Framework-agnostic helpers and utilities.

## Coding Style

- Use TypeScript in strict mode for app code.
- Prefer semantic HTML landmarks: `header`, `main`, `section`, `nav`, `footer`, `article`, and heading order.
- Keep components small and named by responsibility.
- Avoid rendering user-provided HTML. If rich text is introduced later, sanitize it at the boundary.
- Run `npm run check` before merging changes.

## UX And Accessibility

- Design mobile-first, then scale layouts up with responsive utilities.
- Maintain visible keyboard focus with `:focus-visible`.
- Use accessible names for links, buttons, inputs, and landmarks.
- Keep color contrast aligned with WCAG 2.1 AA.
- Respect `prefers-reduced-motion`.

## Performance

- Prefer server components unless client interactivity is required.
- Use `next/image` for raster images and set dimensions to avoid layout shift.
- Keep route bundles small by placing interactive code behind explicit client components.
- Review Core Web Vitals before release: LCP, INP, and CLS.

## Security

- Serve production traffic over HTTPS at the hosting layer.
- Keep dependencies patched and review `npm audit` output regularly.
- Security headers are configured in `next.config.ts`.
- Do not add secrets to client code. Only variables prefixed with `NEXT_PUBLIC_` are safe for the browser.
