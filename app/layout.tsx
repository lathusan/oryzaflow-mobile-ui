import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Nav from "@/components/Nav";
import { themeBoot } from "@/lib/theme";

export const metadata: Metadata = {
  title: "OryzaFlow · Mobile UI/UX",
  description: "Sample UI/UX design and developer guide for the OryzaFlow Retailer, Driver and Mill Worker mobile apps (F1).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@500;700&family=Noto+Sans+Sinhala:wght@500;700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <Nav />
        <main>{children}</main>
        <footer className="footer">
          <div className="wrap footer-in">
            <span><b style={{ color: "var(--text)" }}>OryzaFlow</b> · Mobile UI/UX sample design · v0.2 (F1) · Oct 2026</span>
            <span>
              <Link href="/retailer/">Retailer</Link> · <Link href="/driver/">Driver</Link> · <Link href="/worker/">Mill Worker</Link> · <Link href="/developer-guide/">Developer guide</Link>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
