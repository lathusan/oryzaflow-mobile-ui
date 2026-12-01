import type { CSSProperties } from "react";
import { appList } from "@/lib/apps";
import { Btn, Chip, Pill } from "@/components/kit";

export const metadata = { title: "Design system · OryzaFlow Mobile UI" };

const status = [
  { n: "Done / Paid / Closed / Valid", c: "#0b7a55", bg: "#e3f5ee", tone: "ok" },
  { n: "Action / In collection / Unloading / Due", c: "#9a6400", bg: "#fff3dc", tone: "warn" },
  { n: "Problem / Disputed / Rejected / Overdue", c: "#c2341f", bg: "#fde8e7", tone: "bad" },
  { n: "Info / In transit / Payment recorded", c: "#1d5fae", bg: "#e5effb", tone: "info" },
  { n: "Neutral / Booked / Expired / Off", c: "#5f7068", bg: "#eef2f0", tone: "idle" },
] as const;

export default function DesignSystem() {
  return (
    <>
      <section className="wrap app-hero">
        <div className="eyebrow">Design system</div>
        <h1>One look, <em style={{ color: "var(--brand)" }}>four colours</em></h1>
        <p className="lead">All four apps share the same components, spacing and type. Only the primary colour changes, so each app is recognisable at a glance and the code stays shared.</p>
      </section>

      <section className="wrap">
        <h3 className="group-h" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>App colours</h3>
        <div className="grid g4">
          {appList.map((a) => (
            <div key={a.key} className="card color-card">
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr" }}>
                <div className="sw" style={{ background: a.color }} /><div className="sw" style={{ background: a.soft }} /><div className="sw" style={{ background: a.deep }} />
              </div>
              <div className="info">
                <b>{a.name}</b>
                <code>primary {a.color}</code> <code>soft {a.soft}</code> <code>deep {a.deep}</code>
              </div>
            </div>
          ))}
        </div>

        <h3 className="group-h" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>Status colours (same in every app)</h3>
        <div className="grid g3">
          {status.map((s) => (
            <div key={s.n} className="card pad" style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div className="phone-like" style={{ "--app": "#0e9a6b", "--app-soft": "#e3f5ee", "--app-deep": "#086748" } as CSSProperties}><Pill tone={s.tone}>{s.n.split(" / ")[0]}</Pill></div>
              <div><b style={{ fontSize: 14 }}>{s.n}</b><br /><code>{s.c}</code> on <code>{s.bg}</code></div>
            </div>
          ))}
        </div>
        <p style={{ color: "var(--text-3)", fontSize: 13.5, marginTop: 10 }}>Status is always a coloured dot plus a word, never colour alone, so it works for colour-blind users and in bright sunlight.</p>

        <h3 className="group-h" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>Typography</h3>
        <div className="card pad">
          <div className="type-row"><span style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 800 }}>LKR 1,112,263</span><code>Display · Bricolage Grotesque 800 · numbers & titles</code></div>
          <div className="type-row"><span style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 800 }}>Screen title</span><code>Title · 21 / 800</code></div>
          <div className="type-row"><span style={{ fontSize: 14.5, fontWeight: 700 }}>Body bold – list titles, buttons</span><code>Plus Jakarta Sans 14.5 / 700</code></div>
          <div className="type-row"><span style={{ fontSize: 13.5 }}>Body – descriptions and values</span><code>13.5 / 500</code></div>
          <div className="type-row"><span style={{ fontSize: 12, color: "var(--text-3)" }}>Caption – labels, hints, timestamps</span><code>12 / 600</code></div>
          <div className="type-row"><span style={{ fontFamily: "'Noto Sans Tamil'", fontSize: 18, fontWeight: 700 }}>தமிழ் · <span style={{ fontFamily: "'Noto Sans Sinhala'" }}>සිංහල</span></span><code>Noto Sans Tamil / Sinhala for local scripts</code></div>
        </div>

        <h3 className="group-h" style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>Components</h3>
        <div className="grid g2">
          {appList.map((a) => (
            <div key={a.key} className="card pad">
              <b>{a.name}</b>
              <div className="comp-demo phone-kit" style={{ marginTop: 12, "--app": a.color, "--app-soft": a.soft, "--app-deep": a.deep, "--app-on": a.on ?? "#fff", "--app-ink": a.ink ?? a.color, "--ink": "#0d1f17", "--ink-2": "#4f655b", "--ink-3": "#85988f", "--m-line": "#e3ece7" } as CSSProperties}>
                <div style={{ width: 170 }}><Btn>Primary</Btn></div>
                <div style={{ width: 120 }}><Btn kind="ghost">Soft</Btn></div>
                <div style={{ width: 110 }}><Btn kind="line">Line</Btn></div>
                <Chip on>Selected</Chip><Chip>Chip</Chip>
                <Pill>App pill</Pill><Pill tone="ok">Paid</Pill>
              </div>
            </div>
          ))}
          <div className="card pad">
            <b>Rules</b>
            <ul className="list" style={{ marginTop: 12 }}>
              <li>Corner radius: cards 18, buttons 16, inputs 14, chips 12</li>
              <li>Spacing scale: 4 · 6 · 8 · 10 · 14 · 16 · 20</li>
              <li>Primary button height 50, always full width at the bottom</li>
              <li>Minimum touch target 48 dp; icons 18 dp</li>
              <li>Mobile app UI stays light (outdoor sunlight); this website has a dark mode</li>
              <li>Money always as <code>LKR 1,112,263</code>; weight as <code>8,770 kg</code>; tons as <code>8.2 t</code>; moisture as <code>14.3%</code></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
