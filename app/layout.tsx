import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://flexoragames.com"),
  title: {
    default: "Flexora Games - Free Browser Games",
    template: "%s | Flexora Games"
  },
  description:
    "Play fast, lightweight browser games on Flexora Games. Puzzle, arcade, memory, word, and reflex games built for instant fun.",
  openGraph: {
    title: "Flexora Games",
    description: "Free browser games built for quick play and sharp focus.",
    type: "website",
    url: "https://flexoragames.com",
    images: ["/logo.png"]
  },
  icons: {
    icon: "/logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b border-cyan-300/15 bg-[#050816]/80 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl md:px-8 lg:px-12">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <Link
              className="inline-flex items-center gap-3 font-extrabold tracking-tight text-white"
              href="/"
              aria-label="Flexora Games home"
            >
              <img
                className="h-12 w-24 rounded-2xl object-cover object-center shadow-[0_0_24px_rgba(57,231,255,0.28)] ring-1 ring-cyan-300/25 sm:w-32"
                src="/logo.png"
                alt="Flexora"
              />
              <span>Flexora Games</span>
            </Link>
            <nav
              className="flex flex-wrap gap-1 rounded-full border border-cyan-300/15 bg-white/5 p-1 text-sm font-bold text-cyan-100/75 shadow-inner shadow-cyan-500/10 [&_a]:rounded-full [&_a]:px-4 [&_a]:py-2 [&_a:hover]:bg-cyan-300/15 [&_a:hover]:text-white"
              aria-label="Main navigation"
            >
              <Link href="/games">Games</Link>
              <Link href="/about">About</Link>
              <Link href="/privacy">Privacy</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-cyan-300/15 bg-[#050816]/75 px-4 py-8 text-cyan-100/60 md:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
            <div className="flex max-w-2xl items-center gap-3">
              <img
                className="h-11 w-20 rounded-2xl object-cover object-center ring-1 ring-cyan-300/20"
                src="/logo.png"
                alt="Flexora"
              />
              <p>Flexora Games creates fast browser games for short breaks and deep focus.</p>
            </div>
            <div className="flex flex-wrap gap-4 font-bold [&_a:hover]:text-brand">
              <Link href="/terms">Terms</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
