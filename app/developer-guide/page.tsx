import Link from "next/link";
import { appList, orderStatuses } from "@/lib/apps";

export const metadata = { title: "Developer guide · OryzaFlow Mobile UI" };

const endpoints = [
  ["Auth", "POST /auth/otp/request · POST /auth/otp/verify · POST /auth/worker", "All"],
  ["Farmer records", "POST /farmers/register · GET/POST /lands · GET/POST /plantings · GET/POST /inputs (sprays, fertilizer)", "Farmer"],
  ["Farmer sales", "POST /farm-listings · GET /farm-listings/mine · POST /farm-offers/:id/accept · /counter · /reject · GET /farm-sales · POST /farm-sales/:id/confirm-payment", "Farmer, Retailer"],
  ["Market & weather", "GET /market/nearby-prices · GET /weather · GET /alerts?district=", "Farmer"],
  ["Profile & KYC", "GET /users/me · POST /retailers/register · GET /kyc/status · GET /drivers/invite/:token · POST /drivers/me", "Retailer, Driver"],
  ["Price board (Way A)", "GET /price-board?variety= (price + loads left, no mill name)", "Retailer"],
  ["Orders", "POST /orders · GET /orders · GET /orders/:id · POST /orders/:id/deposit", "Retailer"],
  ["Stock posts (Way B)", "POST /stock-posts · GET /stock-posts/mine · PATCH /stock-posts/:id", "Retailer"],
  ["Offers & requests (Way C)", "POST /offers · GET /offers?direction= · POST /offers/:id/accept · /counter · /reject", "Retailer"],
  ["Collection & fleet", "PATCH /orders/:id/collection · POST /orders/:id/assign · GET /fleet · POST /lorries · POST /drivers/invite", "Retailer"],
  ["Trips", "GET /trips · GET /trips/:id · POST /trips/:id/loaded → gate + QR · GET /trips/:id/pass", "Driver"],
  ["Tracking", "POST /tracking (driver, every 30–60 s) · WS /tracking/:orderId (retailer, mill)", "Driver, Retailer"],
  ["Gate", "GET /gate/queue · POST /gate/scan → valid | wrong_mill | used | not_issued | expired · POST /orders/:id/arrival · POST /orders/:id/reject", "Worker"],
  ["Weighbridge & QC", "POST /orders/:id/weights { gross | tare } · GET /qc/queue · POST /orders/:id/qc", "Worker"],
  ["Settlement & money", "GET /orders/:id/settlement · POST /orders/:id/settlement/accept · GET /payments · POST /payments/:id/confirm · GET /reports/supply", "Retailer"],
  ["Shifts", "POST /shifts/start · POST /shifts/end · GET /shifts/active", "Worker"],
  ["Support", "POST /disputes · GET /notifications", "All"],
];

const otherStatuses = [
  ["Offer / request", "sent → countered → accepted", "rejected, expired (12 h)"],
  ["Stock post", "open → paused → closed", "expired (7 days)"],
  ["Farm listing (farmer)", "open → offer_accepted → sold", "paused, closed"],
  ["Farm sale (farmer → retailer)", "agreed → picked_up → weighed → payment_recorded → paid", "disputed, cancelled"],
  ["Spray record", "waiting (pre-harvest interval) → safe", "–"],
  ["Gate scan result", "valid", "wrong_mill, used, not_issued, expired"],
  ["Shift (worker)", "not_started → on_duty → on_break → ended", "–"],
];

export default function DeveloperGuide() {
  return (
    <>
      <section className="wrap app-hero">
        <div className="eyebrow">Developer guide</div>
        <h1>How to build the <em style={{ color: "var(--brand)" }}>four apps</em></h1>
        <p className="lead">A starting point for the mobile team, updated to the F1 flow chart and SRS (Phase 1: manual to system). It follows the stack in the OryzaFlow Project Proposal. Treat the API names as suggestions to agree with the backend team.</p>
      </section>

      <section className="wrap grid" style={{ gap: 28 }}>
        <div className="grid g3">
          <div className="card pad"><div className="eyebrow">Mobile</div><h3 style={{ margin: "6px 0" }}>Flutter</h3><p style={{ color: "var(--text-2)", fontSize: 14 }}>One codebase, Android first. Runs well on low-cost phones.</p></div>
          <div className="card pad"><div className="eyebrow">Backend</div><h3 style={{ margin: "6px 0" }}>NestJS + PostgreSQL</h3><p style={{ color: "var(--text-2)", fontSize: 14 }}>REST + WebSocket. PostGIS for location matching, Redis for live data.</p></div>
          <div className="card pad"><div className="eyebrow">Services</div><h3 style={{ margin: "6px 0" }}>Maps · SMS · Push</h3><p style={{ color: "var(--text-2)", fontSize: 14 }}>Google Maps, local SMS gateway for OTP and alerts, Firebase push.</p></div>
        </div>

        <div className="card pad">
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 10 }}>Recommended: one Flutter project, four app flavours</h3>
          <p style={{ color: "var(--text-2)", marginBottom: 14 }}>Shared code (theme, widgets, API client, translations, offline queue) lives once. Each flavour sets its own app name, icon, colour and starting screen.</p>
          <pre>{`oryzaflow_mobile/
├─ lib/
│  ├─ core/            # api client, auth, offline queue, i18n, theme
│  │  ├─ theme/        # AppTheme(primary, soft, deep) per flavour
│  │  └─ widgets/      # Card, PrimaryButton, StatusPill, Stepper, MapView ...
│  ├─ features/
│  │  ├─ auth/         # splash, language, login, otp
│  │  ├─ farmer/       # lands, crops, spray log, listings, offers, sales, prices, weather
│  │  ├─ retailer/     # price board, book + deposit, stock posts, offers,
│  │  │                # collection, assign driver, tracking, settlement, payments
│  │  ├─ driver/       # invite, trip, confirm load, gate pass + QR, delivered
│  │  └─ worker/       # shift, gate queue, scan, weighbridge, unloading, QC
│  ├─ main_farmer.dart # flavour entry points
│  ├─ main_retailer.dart
│  ├─ main_driver.dart
│  └─ main_worker.dart
├─ assets/i18n/ta.json · si.json · en.json
└─ android/app/src/{farmer,retailer,driver,worker}/   # icons + app names`}</pre>
        </div>

        <div className="grid g4">
          {appList.map((a) => (
            <div key={a.key} className="card pad" style={{ borderTop: `5px solid ${a.color}` }}>
              <b>{a.name}</b>
              <p style={{ color: "var(--text-3)", fontSize: 13, margin: "4px 0 10px" }}>flavour <code>{a.key}</code> · package <code>lk.oryzaflow.{a.key}</code></p>
              <pre style={{ fontSize: 12 }}>{`AppTheme(
  primary: Color(0xFF${a.color.slice(1).toUpperCase()}),
  soft:    Color(0xFF${a.soft.slice(1).toUpperCase()}),
  deep:    Color(0xFF${a.deep.slice(1).toUpperCase()}),
)`}</pre>
              <p style={{ fontSize: 13.5, color: "var(--text-2)", marginTop: 10 }}>{a.screens.length} screens · <Link href={`/${a.key}/`} style={{ color: a.ink ?? a.color, fontWeight: 700 }}>open →</Link></p>
            </div>
          ))}
        </div>

        <div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 12 }}>Suggested API (summary)</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Area</th><th>Endpoints</th><th>Used by</th></tr></thead>
              <tbody>{endpoints.map(([a, e, u]) => <tr key={a}><td><b>{a}</b></td><td style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{e}</td><td>{u}</td></tr>)}</tbody>
            </table>
          </div>
          <p style={{ color: "var(--text-3)", fontSize: 13.5, marginTop: 8 }}>Each screen page lists the exact calls it needs.</p>
        </div>

        <div>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 12 }}>Order status (same in the Retailer, Driver and Mill Worker apps, the mill dashboard and the backend)</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Status</th><th>Meaning</th></tr></thead>
              <tbody>{orderStatuses.map(([n, m], i) => <tr key={n}><td>{i < 13 ? i + 1 : "exit"}</td><td style={{ fontFamily: "var(--mono)", fontSize: 12.5, fontWeight: 700 }}>{n}</td><td>{m}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="table-wrap" style={{ marginTop: 16 }}>
            <table>
              <thead><tr><th>Object</th><th>Normal path</th><th>Side states</th></tr></thead>
              <tbody>{otherStatuses.map(([o, n, x]) => <tr key={o}><td><b>{o}</b></td><td style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{n}</td><td style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{x}</td></tr>)}</tbody>
            </table>
          </div>
        </div>

        <div className="grid g2">
          <div className="card pad">
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>Conventions</h3>
            <ul className="list">
              <li>Every record carries the <b>order ID</b> (e.g. OF-20418) and the acting user&apos;s <b>unique user code</b>.</li>
              <li>All strings in <code>ta.json</code>, <code>si.json</code>, <code>en.json</code>; numbers and money formatted by locale.</li>
              <li>Status pills use the shared status colours with a text label.</li>
              <li>Main action at the bottom; back always top-left; maximum one primary button per screen.</li>
              <li>Show <code>LKR</code>, <code>kg</code>, <code>t</code> and <code>%</code> units everywhere; never bare numbers.</li>
              <li>Retailers never see a mill name on the price board; it appears after the deposit is verified.</li>
            </ul>
          </div>
          <div className="card pad">
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>Offline & field use</h3>
            <ul className="list">
              <li>Cache the price board, orders, trips and gate queue; show &ldquo;last updated&rdquo; time.</li>
              <li>Queue writes (load confirmation, weights, QC, photos) locally and sync with retry; idempotent request IDs.</li>
              <li>Photos compressed before upload; upload in background.</li>
              <li>SMS fallback for key alerts (mill request, trip, gate pass link, payment); drivers without a smartphone use SMS only.</li>
              <li>Driver location is shared only during a trip, with consent (Sri Lanka PDPA 2022).</li>
            </ul>
          </div>
        </div>

        <div className="card pad">
          <h3 style={{ fontSize: 18, marginBottom: 10 }}>Build order (MVP)</h3>
          <div className="flow" style={{ marginTop: 0 }}>
            {["Auth + i18n + theme", "Retailer: price board, book, deposit", "Retailer: stock posts & offers", "Driver: trip, load, QR", "Worker: scan, weighbridge, QC", "Settlement & payments", "Offline sync + SMS", "Notifications", "Farmer app (after F1)"].map((s, i, arr) => (
              <span key={s} style={{ display: "contents" }}><span><b style={{ color: "var(--brand)" }}>{i + 1}</b>{s}</span>{i < arr.length - 1 && <i style={{ color: "var(--brand)", fontStyle: "normal", fontWeight: 800 }}>→</i>}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
