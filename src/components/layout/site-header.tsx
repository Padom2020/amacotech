import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="relative z-30 bg-background/90 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <div className="border-b border-surface-strong/70 bg-surface/80">
        <Container className="grid gap-4 py-4 text-xs text-muted md:grid-cols-[1fr_1fr_1fr] md:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-1 size-3 rounded-full bg-brand shadow-[0_0_0_5px_rgba(22,163,74,0.12)]" />
            <p>
              <strong className="block text-foreground">Our Location</strong>
              No 6a/3051 Adeboye House, Sango-Eleyele express Road, Ibadan.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-1 size-3 rounded-full bg-accent shadow-[0_0_0_5px_rgba(245,158,11,0.16)]" />
            <p>
              <strong className="block text-foreground">24/7 In Touch</strong>
              (+234) 8076465550 / (+234) 8061171276
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-1 size-3 rounded-full bg-brand shadow-[0_0_0_5px_rgba(22,163,74,0.12)]" />
            <p>
              <strong className="block text-foreground">Email Address</strong>
              info@amacotechaibes.com
            </p>
          </div>
        </Container>
      </div>
      <Container className="flex min-h-24 flex-col justify-center gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-16 place-items-center rounded-full border-2 border-brand bg-white text-sm font-black text-brand shadow-[5px_5px_0_#16a34a]">
            AIBES
          </span>
          <span>
            <span className="block text-xl font-black uppercase text-brand">Amacotech</span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
              We Humanity
            </span>
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="rounded-full border border-white/70 bg-white/72 px-4 py-3 shadow-[0_16px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl"
        >
          <ul className="flex flex-wrap items-center gap-2 text-xs font-semibold text-foreground">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a
                  className="rounded-full px-3 py-2 transition-colors hover:bg-brand-soft hover:text-brand-strong"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="rounded-full bg-brand px-5 py-2.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_0_#0f6b2c] transition-transform hover:-translate-y-0.5"
                href="#shop"
              >
                Our Shop
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
