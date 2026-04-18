import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zach Slater · Engineering portfolio",
  description:
    "Zach Slater — second-year Integrated Mechanical & Electrical Engineering student at the University of Bath. Projects in automation, embedded systems and games.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <header className="sticky top-0 z-40 border-b border-line-soft bg-paper/85 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-sm font-semibold uppercase tracking-[0.22em] text-ink"
            >
              Zach Slater
            </Link>
            <ul className="flex items-center gap-7 text-sm font-medium text-ink-soft">
              <li>
                <Link
                  href="/#about"
                  className="transition hover:text-accent"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="transition hover:text-accent"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="transition hover:text-accent"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <a
                  href="mailto:zs828@bath.ac.uk"
                  className="hidden rounded-full border border-ink px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition hover:bg-ink hover:text-paper sm:inline-block"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-32 border-t border-line-soft">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Zach Slater</span>
            <span className="font-mono">zs828@bath.ac.uk · 07711 095427</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
