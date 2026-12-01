import Link from "next/link";
import type { CSSProperties } from "react";
import { appList } from "@/lib/apps";
import { registry } from "@/components/registry";
import { Phone } from "@/components/kit";

export default function Home() {
  const total = appList.reduce((s, a) => s + a.screens.length, 0);
  const heroScreens: [number, string][] = [[0, "home"], [1, "home"], [3, "valid"]];

  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="chip">● Sample UI/UX design · v0.2 · Phase 1 (F1)</span>
          <h1>Four mobile apps, <span>one paddy flow.</span></h1>
          <p className="lead">
            This site is the visual design for the OryzaFlow mobile apps. Use it <b>instead of slides</b> to explain the apps to the team, and
            <b> as the developer guide</b> to build them. Every screen has a clickable phone mock-up plus notes: purpose, fields, actions, API and edge cases.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 26 }}>
            <Link href="/farmer/" className="btn btn-dark">Start with the Farmer app →</Link>
            <Link href="/developer-guide/" className="btn">Developer guide</Link>
          </div>
          <div className="notice">
            <span>⚠</span>
            <span><b>Sample design, not final.</b> Names, numbers, prices and mills are made up to show the idea. Layouts will change after user testing with farmers, retailers, drivers and mill workers.</span>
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
          <p className="lead">Based on the F1 flow chart, plus the Farmer app planned after F1. All four apps share one backend, one design language and one order ID. The mill owner uses the web dashboard. Each has its own colour so users, screenshots and support tickets are never mixed up.</p>
          <div className="grid g4" style={{ marginTop: 28 }}>
            {appList.map((a) => (
              <Link key={a.key} href={`/${a.key}/`} className="card app-card" style={{ "--accent": `var(--c-${a.key}-ink, var(--c-${a.key}))` } as CSSProperties}>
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
          <h2 className="h2">From the farm to the mill</h2>
          <div className="table-wrap" style={{ marginTop: 22 }}>
            <table>
              <thead><tr><th>Step</th><th style={{ color: "var(--c-retailer)" }}>Retailer app</th><th style={{ color: "var(--c-driver)" }}>Driver app</th><th style={{ color: "var(--c-worker)" }}>Mill Worker app</th></tr></thead>
              <tbody>
                <tr><td>0. Farm</td><td colSpan={3}><span style={{ color: "var(--c-farmer-ink)", fontWeight: 700 }}>Farmer app:</span> farmer records lands, crops and sprays, posts paddy with a price per kg or per ton; the retailer accepts, collects and weighs it, then pays the farmer</td></tr>
                <tr><td>1. Order</td><td>Books on the price board (mill hidden), or a mill request / own offer is accepted; pays deposit</td><td>–</td><td>–</td></tr>
                <tr><td>2. Collect</td><td>48 h to collect from farmers, then assigns lorry &amp; driver</td><td>Trip received: retailer, pickup, tons, mill, time</td><td>–</td></tr>
                <tr><td>3. Load</td><td>Sees Loaded, gate number</td><td>Confirms load → gate number + QR pass</td><td>Lorry appears in gate queue</td></tr>
                <tr><td>4. Travel</td><td>Live tracking</td><td>Drives with location sharing</td><td>ETA in queue</td></tr>
                <tr><td>5. Gate</td><td>Notified</td><td>Shows QR</td><td>Scans pass: valid / not for this mill / used</td></tr>
                <tr><td>6. Unload</td><td>Sees net weight</td><td>Delivery completed + net weight</td><td>Gross → unload (&lt; 1 h) → tare → net</td></tr>
                <tr><td>7. Quality</td><td>Sees results</td><td>–</td><td>Moisture, foreign matter, broken grain within 2 days</td></tr>
                <tr><td>8. Pay</td><td>Accepts settlement, confirms day-3 payment</td><td>Payment confirmed</td><td>–</td></tr>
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
