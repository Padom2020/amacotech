import Image from "next/image";

import { siteConfig } from "@/config/site";
import { latestUpdates } from "@/config/videos";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer id="contact" className="relative bg-[#0a0a12] pt-24 text-white">
      <Container className="absolute inset-x-0 -top-14">
        <div
          className="grid gap-6 rounded-2xl p-7 shadow-[0_20px_50px_rgba(24,166,58,0.22)] md:grid-cols-[0.8fr_1.2fr] md:items-center"
          style={{ background: 'linear-gradient(90deg, var(--brand), var(--brand-strong))' }}
        >
          <div>
            <h2 className="text-3xl font-black">Get Update From Anywhere</h2>
            <p className="mt-2 text-sm text-white/85">Subscribe us to get more info.</p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row" aria-label="Newsletter subscription">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email here"
              className="min-h-12 flex-1 rounded-full border-0 px-5 text-sm text-foreground"
            />
            <button
              type="submit"
              className="min-h-12 rounded-full bg-[#0a0a12] px-7 text-sm font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all hover:bg-surface"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </Container>

      <Container className="grid gap-10 pb-12 pt-16 md:grid-cols-[1.1fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/assets/logo.png"
            alt="Amacotech AIBES Logo"
            width={80}
            height={80}
            className="rounded-full"
          />
          <p className="mt-5 text-sm leading-7 text-white/60">
            Amacotech is an integrated enterprise incorporated to revolutionize the world of business
            through harmonized skilled and experienced human capital.
          </p>
        </div>
        <div>
          <h3 className="text-base font-black text-foreground">Latest Updates</h3>
          <ul className="mt-5 grid gap-4 text-sm">
            {latestUpdates.map((update) => (
              <li key={update.title} className="border-b border-white/5 pb-3 last:border-0">
                <a href="/news" className="font-semibold leading-6 text-white/75 transition-colors hover:text-brand">
                  {update.title}
                </a>
                <span className="mt-1 block text-xs text-white/40">{update.date}</span>
              </li>
            ))}
          </ul>
          <a href="/news" className="mt-3 inline-flex text-xs font-bold text-brand underline underline-offset-4">
            View all news
          </a>
        </div>
        <div>
          <h3 className="text-base font-black text-foreground">Our Key Domains</h3>
          <ul className="mt-5 grid gap-2 text-sm text-white/60">
            {["Food Production & Processing", "ICT/Multimedia", "Career Education", "Maintenance & Repairs", "Trainings", "Stage Lighting & Event"].map((item) => (
              <li key={item}>› {item}</li>
            ))}
          </ul>
        </div>
        <address className="not-italic">
          <h3 className="text-base font-black text-foreground">Contact</h3>
          <ul className="mt-5 grid gap-3 text-sm text-white/60">
            <li>No 6a/3051 Adeboye House, Sango-Eleyele express Road, Ibadan, Nigeria.</li>
            <li>
              <a href="tel:+2348076465550" className="transition-colors hover:text-brand">(+234) 8076465550</a>
            </li>
            <li>
              <a href="mailto:info@amacotechaibes.com" className="transition-colors hover:text-brand">info@amacotechaibes.com</a>
            </li>
          </ul>
        </address>
      </Container>
      <div className="border-t border-white/5 py-5 text-center text-xs text-white/40">
        Copyright &copy; {new Date().getFullYear()}{" "}
        <span className="text-brand">{siteConfig.name}</span> All Right Reserved.
      </div>
    </footer>
  );
}
