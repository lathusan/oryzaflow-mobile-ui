// Phone UI kit: small presentational building blocks used by every screen.
// Server-component friendly (no hooks). `to` props are full routes for prototype navigation.

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { AppDef } from "@/lib/apps";

export function Phone({ app, children, time = "9:41" }: { app: AppDef; children: ReactNode; time?: string }) {
  const style = { "--app": app.color, "--app-soft": app.soft, "--app-deep": app.deep, "--app-on": app.on ?? "#fff", "--app-ink": app.ink ?? app.color } as CSSProperties;
  return (
    <div className="phone" style={style}>
      <div className="phone-screen">
        <div className="m-status"><span>{time}</span><span className="m-island" /><span>4G ▮▮▮ 85%</span></div>
        {children}
      </div>
    </div>
  );
}

export function Go({ to, children, className = "", style }: { to?: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  if (!to) return <div className={className} style={style}>{children}</div>;
  return <Link href={to} className={className} style={style}>{children}</Link>;
}

export function Header({ title, sub, back, right, tone = "plain" }: { title: string; sub?: string; back?: string; right?: ReactNode; tone?: "plain" | "app" }) {
  return (
    <div className={`m-head ${tone === "app" ? "m-head-app" : ""}`}>
      {back ? <Link href={back} className="m-back" aria-label="Back">‹</Link> : null}
      <div className="m-head-t">
        {sub && <small>{sub}</small>}
        <h5>{title}</h5>
      </div>
      {right && <div className="m-head-r">{right}</div>}
    </div>
  );
}

export const Body = ({ children, pad = true, style }: { children: ReactNode; pad?: boolean; style?: CSSProperties }) => (
  <div className={`m-body ${pad ? "" : "m-nopad"}`} style={style}>{children}</div>
);

export const Card = ({ children, tone, to, style }: { children: ReactNode; tone?: "app" | "soft" | "dark" | "warn" | "bad"; to?: string; style?: CSSProperties }) => (
  <Go to={to} className={`m-card ${tone ? "m-card-" + tone : ""}`} style={style}>{children}</Go>
);

export const Row = ({ l, r, strong }: { l: ReactNode; r: ReactNode; strong?: boolean }) => (
  <div className={`m-row ${strong ? "m-row-strong" : ""}`}><span>{l}</span><span>{r}</span></div>
);

export const Lbl = ({ children }: { children: ReactNode }) => <div className="m-lbl">{children}</div>;
export const Big = ({ children, size = 26 }: { children: ReactNode; size?: number }) => <div className="m-big" style={{ fontSize: size }}>{children}</div>;
export const Muted = ({ children }: { children: ReactNode }) => <span className="m-muted">{children}</span>;

export function Btn({ children, to, kind = "app", full = true, small }: { children: ReactNode; to?: string; kind?: "app" | "dark" | "ghost" | "line" | "bad"; full?: boolean; small?: boolean }) {
  return <Go to={to} className={`m-btn m-btn-${kind} ${full ? "m-full" : ""} ${small ? "m-btn-sm" : ""}`}>{children}</Go>;
}

export const Pill = ({ children, tone = "app" }: { children: ReactNode; tone?: "app" | "ok" | "warn" | "bad" | "info" | "idle" }) => (
  <span className={`m-pill m-pill-${tone}`}>{children}</span>
);

export const Chip = ({ children, on }: { children: ReactNode; on?: boolean }) => <span className={`m-chip ${on ? "on" : ""}`}>{children}</span>;
export const Chips = ({ children }: { children: ReactNode }) => <div className="m-chips">{children}</div>;

export function Field({ label, value, placeholder, suffix, prefix, focus }: { label: string; value?: string; placeholder?: string; suffix?: string; prefix?: string; focus?: boolean }) {
  return (
    <div className="m-field">
      <label>{label}</label>
      <div className={`m-input ${focus ? "focus" : ""}`}>
        {prefix && <b>{prefix}</b>}
        <span className={value ? "" : "ph"}>{value || placeholder}</span>
        {suffix && <em>{suffix}</em>}
      </div>
    </div>
  );
}

export function Stepper({ step, labels }: { step: number; labels: string[] }) {
  return (
    <div className="m-stepper">
      {labels.map((l, i) => (
        <div key={l} className={`m-step ${i < step - 1 ? "done" : i === step - 1 ? "cur" : ""}`}>
          <i>{i < step - 1 ? "✓" : i + 1}</i><span>{l}</span>
        </div>
      ))}
    </div>
  );
}

export function Tabs({ items, active, base }: { items: [string, string, string][]; active: string; base: string }) {
  // items: [screenId, icon, label]
  return (
    <nav className="m-tabs">
      {items.map(([id, ic, label]) => (
        <Link key={id} href={`${base}/${id}/`} className={id === active ? "on" : ""}><b>{ic}</b>{label}</Link>
      ))}
    </nav>
  );
}

export const Bar = ({ pct, tone }: { pct: number; tone?: string }) => (
  <div className="m-bar"><i style={{ width: `${pct}%`, background: tone }} /></div>
);

export const Avatar = ({ children, tone }: { children: ReactNode; tone?: string }) => (
  <span className="m-avatar" style={tone ? { background: tone } : undefined}>{children}</span>
);

export function ListItem({ icon, title, sub, right, to }: { icon?: ReactNode; title: ReactNode; sub?: ReactNode; right?: ReactNode; to?: string }) {
  return (
    <Go to={to} className="m-li">
      {icon && <span className="m-li-ic">{icon}</span>}
      <span className="m-li-t"><b>{title}</b>{sub && <small>{sub}</small>}</span>
      {right && <span className="m-li-r">{right}</span>}
    </Go>
  );
}

export function MapView({ h = 190, progress = 0.55, pins = true }: { h?: number; progress?: number; pins?: boolean }) {
  // Stylised route map (no external map tiles)
  const x = 30 + progress * 230, y = 150 - progress * 110 + Math.sin(progress * 6) * 10;
  return (
    <div className="m-map" style={{ height: h }}>
      <svg viewBox="0 0 300 190" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="300" height="190" fill="#e6efe9" />
        <path d="M0 40 H300 M0 120 H300 M70 0 V190 M210 0 V190" stroke="#fff" strokeWidth="9" />
        <path d="M120 0 C150 60 90 120 160 190" stroke="#d5e6f3" strokeWidth="14" fill="none" />
        <rect x="235" y="140" width="45" height="30" rx="6" fill="#dbe8dc" />
        <rect x="20" y="60" width="38" height="40" rx="6" fill="#dbe8dc" />
        <path d="M30 150 C80 140 100 100 150 95 S230 60 260 40" stroke="#b6c9be" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M30 150 C80 140 100 100 150 95 S230 60 260 40" stroke="var(--app)" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray={`${progress * 300} 400`} />
        {pins && <>
          <circle cx="30" cy="150" r="7" fill="#0d1f17" /><circle cx="30" cy="150" r="3" fill="#fff" />
          <path d="M260 22 a10 10 0 0 1 10 10 c0 8 -10 18 -10 18 s-10 -10 -10 -18 a10 10 0 0 1 10 -10z" fill="#f4b740" />
          <circle cx={x} cy={y} r="11" fill="var(--app)" stroke="#fff" strokeWidth="3" />
        </>}
      </svg>
    </div>
  );
}

export function QR({ size = 150 }: { size?: number }) {
  // Deterministic fake QR pattern
  const n = 21, cells: ReactNode[] = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const finder = (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    const on = finder ? (r % 6 === 0 || c % 6 === 0 || (r >= 2 && r <= 4 && c >= 2 && c <= 4) || (r >= 2 && r <= 4 && c >= n - 5 && c <= n - 3) || (r >= n - 5 && r <= n - 3 && c >= 2 && c <= 4) || ((r === 0 || r === 6) && c >= n - 7) || ((c === n - 7 || c === n - 1) && r < 7) || ((r === n - 7 || r === n - 1) && c < 7) || ((c === 0 || c === 6) && r >= n - 7)) : ((r * 7 + c * 13 + r * c) % 5 < 2);
    if (on) cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" />);
  }
  return <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} width={size} height={size} className="m-qr"><rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" /><g fill="#0d1f17">{cells}</g></svg>;
}

export const Spacer = ({ h = 8 }: { h?: number }) => <div style={{ height: h }} />;
export const Grow = () => <div style={{ flex: 1 }} />;
