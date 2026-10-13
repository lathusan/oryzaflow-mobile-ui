import Link from "next/link";
import type { CSSProperties } from "react";
import { appList } from "@/lib/apps";
import { registry } from "@/components/registry";
import { Phone } from "@/components/kit";

export default function Home() {
  const total = appList.reduce((s, a) => s + a.screens.length, 0);
  const heroScreens: [number, string][] = [[0, "home"], [1, "trip"], [2, "compare"]];

  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="chip">● Sample UI/UX design · v0.1</span>
          <h1>Three mobile apps, <span>one paddy flow.</span></h1>
          <p className="lead">
            This site is the visual design for the OryzaFlow mobile apps. Use it <b>instead of slides</b> to explain the apps to the team, and
            <b> as the developer guide</b> to build them. Every screen has a clickable phone mock-up plus notes: purpose, fields, actions, API and edge cases.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 26 }}>
            <Link href="/dealer/" className="btn btn-dark">Start with the Dealer app →</Link>
            <Link href="/developer-guide/" className="btn">Developer guide</Link>
          </div>
          <div className="notice">
            <span>⚠</span>
            <span><b>Sample design, not final.</b> Names, numbers, prices and mills are made up to show the idea. Layouts will change after user testing with dealers, drivers and mill workers.</span>
          </div>
        </div>
        <div className="hero-phones">
          {heroScreens.map(([i, id]) => {
            const a = appList[i];
            const S = registry[a.key][id];
            return <div key={a.key} className="thumb" style={{ "--s": 0.62 } as CSSProperties}><Phone app={a}><S /></Phone></div>;
          })}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="eyebrow">The apps</div>
          <h2 className="h2">One app per user, one colour per app</h2>
          <p className="lead">All three apps share one backend, one design language and one booking ID. Each has its own colour so users, screenshots and support tickets are never mixed up.</p>
          <div className="grid g3" style={{ marginTop: 28 }}>
            {appList.map((a) => (
              <Link key={a.key} href={`/${a.key}/`} className="card app-card" style={{ "--accent": `var(--c-${a.key})` } as CSSProperties}>
                <span className="chip" style={{ alignSelf: "flex-start" }}><span style={{ width: 10, height: 10, borderRadius: 3, background: a.color }} /> {a.color}</span>
                <h3>{a.name}</h3>
                <div className="meta">{a.user}</div>
                <p style={{ color: "var(--text-2)", fontSize: 14.5 }}>{a.tagline}</p>
                <ul className="list">{a.flow.map((f) => <li key={f}>{f}</li>)}</ul>
                <span className="go">{a.screens.length} screens →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="eyebrow">How one delivery moves</div>
          <h2 className="h2">The same booking, seen by three people</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead><tr><th>Step</th><th style={{ color: "var(--c-dealer)" }}>Dealer app</th><th style={{ color: "var(--c-driver)" }}>Driver app</th><th style={{ color: "var(--c-worker)" }}>Mill Worker app</th></tr></thead>
              <tbody>
                <tr><td>1. Book</td><td>Picks mill, slot, lorry, crew</td><td>Receives job offer, accepts</td><td>Sees lorry in gate queue</td></tr>
                <tr><td>2. Load</td><td>Confirms IoT readings</td><td>Loading checklist + photo proof</td><td>–</td></tr>
                <tr><td>3. Travel</td><td>Live tracking, payment blocked</td><td>Navigation + driving score</td><td>ETA updates in queue</td></tr>
                <tr><td>4. Arrive</td><td>Notified</td><td>Shows QR at gate</td><td>Scans QR, checks in lorry</td></tr>
                <tr><td>5. Receive</td><td>Sees sent vs received</td><td>Trip complete, fare earned</td><td>Measures, compares, confirms</td></tr>
                <tr><td>6. Pay</td><td>Payment released + receipt</td><td>Payout</td><td>Next lorry</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="eyebrow">How to use this site</div>
          <h2 className="h2">For presenting and for building</h2>
          <div className="grid g2 howto" style={{ marginTop: 24 }}>
            <div className="card"><h4>Present an app</h4><p>Open an app page. The flow at the top tells the story; the screens below are grouped by stage.</p></div>
            <div className="card"><h4>Click through like a real app</h4><p>On any screen page, tap buttons, cards and tabs inside the phone. They link to the next screen.</p></div>
            <div className="card"><h4>Hand over to developers</h4><p>Each screen lists UI elements, data fields, actions, a suggested API call and edge cases.</p></div>
            <div className="card"><h4>Keep it consistent</h4><p>The Design system page has colours, type and components. The Developer guide has architecture and conventions.</p></div>
          </div>
          <div className="grid g4" style={{ marginTop: 28 }}>
            <div className="card pad"><div className="eyebrow">Screens</div><div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800 }}>{total}</div></div>
            <div className="card pad"><div className="eyebrow">Apps</div><div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800 }}>3</div></div>
            <div className="card pad"><div className="eyebrow">Languages</div><div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800 }}>3</div><small style={{ color: "var(--text-3)" }}>Tamil · Sinhala · English</small></div>
            <div className="card pad"><div className="eyebrow">Platform</div><div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, marginTop: 8 }}>Flutter</div><small style={{ color: "var(--text-3)" }}>Android first, iOS later</small></div>
          </div>
        </div>
      </section>
    </>
  );
}
