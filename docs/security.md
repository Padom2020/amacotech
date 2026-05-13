# Security Notes

This project is frontend-only, so there is no database layer, server-side authentication, or role-based access control yet.
If authentication is added later, use a maintained auth provider or vetted library and enforce authorization on the server side.

## Current Defaults

- Security headers are set globally in `next.config.ts`.
- React escapes rendered text by default, which reduces XSS risk when avoiding raw HTML.
- The project uses TypeScript strict mode and ESLint to catch risky implementation patterns early.
- `.env.example` documents expected environment variables without storing secrets.

## Release Checklist

- Confirm production hosting redirects HTTP to HTTPS.
- Set a real `NEXT_PUBLIC_SITE_URL` and metadata URL before launch.
- Run `npm run check`.
- Run `npm audit` and review any remaining vulnerabilities.
- Review third-party scripts before adding them to the CSP.
