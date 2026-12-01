"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
import { THEME_KEY as KEY } from "@/lib/theme";

const links = [
  { href: "/", label: "Overview" },
  { href: "/farmer/", label: "Farmer", dot: "var(--c-farmer)" },
  { href: "/retailer/", label: "Retailer", dot: "var(--c-retailer)" },
  { href: "/driver/", label: "Driver", dot: "var(--c-driver)" },
  { href: "/worker/", label: "Mill Worker", dot: "var(--c-worker)" },
  { href: "/design-system/", label: "Design system" },
  { href: "/developer-guide/", label: "Developer guide" },
];

export default function Nav() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"), []);
  useEffect(() => setOpen(false), [path]);

  const pick = (t: Theme) => {
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch {}
  };
  const isOn = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21V9" /><path d="M12 9c0-3 2-5 4-6 0 3-1 5-4 6Z" /><path d="M12 9c0-3-2-5-4-6 0 3 1 5 4 6Z" /><path d="M12 14c0-2.5 2-4.5 4.5-5-.3 2.6-1.8 4.5-4.5 5Z" /><path d="M12 14c0-2.5-2-4.5-4.5-5 .3 2.6 1.8 4.5 4.5 5Z" /></svg>
          </span>
          <span>OryzaFlow<small>Mobile UI/UX</small></span>
        </Link>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={isOn(l.href) ? "on" : ""}>
              {l.dot && <span className="dot" style={{ background: l.dot }} />}{l.label}
            </Link>
          ))}
        </nav>
        <button className="nav-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <div className="theme-switch" role="group" aria-label="Theme">
          <button className={theme === "light" ? "on" : ""} onClick={() => pick("light")} aria-label="Light mode">☀</button>
          <button className={theme === "dark" ? "on" : ""} onClick={() => pick("dark")} aria-label="Dark mode">☾</button>
        </div>
      </div>
    </header>
  );
}

