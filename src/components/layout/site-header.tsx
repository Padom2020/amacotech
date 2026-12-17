"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleServicesEnter() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  }

  function handleServicesLeave() {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
  }

  return (
    <header id="header" className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a12]/80 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <Container className="flex min-h-[72px] max-w-7xl items-center justify-between gap-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/assets/logo.png"
            alt="Amacotech AIBES Logo"
            width={56}
            height={56}
            className="rounded-full"
            priority
          />
          <span className="hidden sm:block">
            <span className="block text-lg font-black uppercase leading-tight text-brand">
              Amacotech
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 xl:flex xl:gap-1"
        >
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-9 items-center whitespace-nowrap rounded-full px-3 text-xs font-semibold text-muted transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
          >
            <button
              className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-3 text-xs font-semibold text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              onClick={() => setServicesOpen((o) => !o)}
              aria-expanded={servicesOpen}
            >
              Our Services
              <svg
                className={`size-3 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {servicesOpen && (
              <ul className="absolute left-0 top-full z-50 mt-1 min-w-[240px] rounded-xl border border-white/10 bg-[#12121e] p-2 shadow-2xl">
                {siteConfig.services.map((svc) => (
                  <li key={svc.href}>
                    <a
                      className="block rounded-lg px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                      href={svc.href}
                      onClick={() => setServicesOpen(false)}
                    >
                      {svc.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        {/* Right side: Shop CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(24,166,58,0.4)]"
            href="/shop"
            style={{ background: 'linear-gradient(90deg, var(--brand), var(--brand-strong))' }}
          >
            Our Shop
          </a>
          <button
            className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-surface xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? (
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-white/5 bg-[#0a0a12]/95 px-4 py-4 backdrop-blur-xl xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Our Services
              <svg
                className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="ml-4 flex flex-col gap-1">
                {siteConfig.services.map((svc) => (
                  <a
                    key={svc.href}
                    href={svc.href}
                    className="rounded-lg px-4 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                    onClick={() => setMobileOpen(false)}
                  >
                    {svc.label}
                  </a>
                ))}
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
