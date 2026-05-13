import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amacotech.example"),
  title: {
    default: "Amacotech",
    template: "%s | Amacotech",
  },
  description:
    "A modern, standards-focused frontend built with Next.js, TypeScript, and Tailwind CSS.",
  applicationName: "Amacotech",
  authors: [{ name: "Amacotech" }],
  creator: "Amacotech",
  openGraph: {
    title: "Amacotech",
    description:
      "A modern, standards-focused frontend built with Next.js, TypeScript, and Tailwind CSS.",
    url: "https://amacotech.example",
    siteName: "Amacotech",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
