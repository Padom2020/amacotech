import { readdir } from "node:fs/promises";
import path from "node:path";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { Album } from "./album";

export const metadata = {
  title: "Photo Gallery",
  description: "Browse Amacotech school visits, brand tours, lighting projects and repair sessions.",
};

const collections = [
  ["Schools Career Education Outreach", "Schools Career Education Outreach"],
  ["Kebbi State Brand promotional tour, 20232024", "Kebbi State Brand Promotional Tour, 2023–2024"],
  ["AMACOTECH LIGHTING SOLUTIONS gallery", "Amacotech Lighting Solutions"],
  ["AMACOTECH LIGHTING SOLUTIONS Stage Lighting Repairs and PCB Schematic Reading and Diagnosis",
    "Amacotech Lighting Solutions · Stage Lighting Repairs and PCB Schematic Reading and Diagnosis"],
];

export default async function GalleryPage() {
  const albums = await Promise.all(collections.map(async ([folder, title]) => {
    const files = await readdir(path.join(process.cwd(), "public", "assets", folder));
    const photos = files.filter(file => /\.(jpe?g|png|webp|avif)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map(file => `/assets/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`);
    return { title, photos };
  }));

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Container className="py-12 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {albums.length} albums · {albums.reduce((sum, album) => sum + album.photos.length, 0)} photos
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">Amacotech Gallery</h1>
          <p className="mt-4 text-lg text-muted">School visits, brand tours and a closer look at our lighting work.</p>
          <div className="mt-10 grid items-start gap-x-7 gap-y-12 md:grid-cols-2">
            {albums.map(album => <Album key={album.title} {...album} />)}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
