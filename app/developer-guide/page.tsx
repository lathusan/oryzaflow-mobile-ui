import Link from "next/link";
import { appList } from "@/lib/apps";

export const metadata = { title: "Developer guide · OryzaFlow Mobile UI" };

const endpoints = [
  ["Auth", "POST /auth/otp/request · POST /auth/otp/verify · POST /auth/worker", "All"],
  ["Profile & KYC", "GET /users/me · POST /kyc · GET /kyc/status · POST /drivers/register", "Dealer, Driver"],
  ["Demand", "GET /demand · GET /mills/:id · GET /mills/:id/slots", "Dealer"],
  ["Booking", "POST /bookings · GET /bookings · GET /bookings/:id · POST /bookings/:id/dispatch", "Dealer"],
  ["Matching", "GET /lorries/match · GET /crews/match · WS /offers · POST /trips/:id/accept", "Dealer, Driver"],
  ["Trip", "PATCH /trips/:id/status · POST /trips/:id/photos · GET /trips/:id/qr · WS /tracking/:bookingId", "Driver, Dealer"],
  ["IoT", "GET /iot/readings?booking= · WS /iot/devices/:id", "Dealer, Worker"],
  ["Gate", "GET /gate/queue · POST /gate/checkin · POST /bookings/:id/received · GET /bookings/:id/compare · POST /bookings/:id/confirm", "Worker"],
  ["Shifts", "POST /shifts/start · POST /shifts/end · GET /shifts/active", "Worker"],
  ["Money", "GET /payments · GET /payments/:id · GET /earnings", "Dealer, Driver"],
  ["Support", "POST /disputes · GET /notifications", "All"],
];

const statuses = [
  ["Booking", "draft → booked → loading → dispatched → at_gate → unloading → received → paid", "disputed, cancelled"],
  ["Payment", "blocked → awaiting_approval → released", "disputed, refunded"],
  ["Trip (driver)", "offered → accepted → at_pickup → loaded → on_route → at_mill → completed", "rejected, expired"],
  ["Shift (worker)", "not_started → on_duty → on_break → ended", "–"],
];

export default function DeveloperGuide() {
  return (
    <>
      <section className="wrap app-hero">
        <div className="eyebrow">Developer guide</div>
        <h1>How to build the <em style={{ color: "var(--brand)" }}>three apps</em></h1>
        <p className="lead">A starting point for the mobile team. It follows the stack in the OryzaFlow Project Proposal. Treat the API names as suggestions to agree with the backend team.</p>
      </section>

      <section className="wrap grid" style={{ gap: 28 }}>
        <div className="grid g3">
          <div className="card pad"><div className="eyebrow">Mobile</div><h3 style={{ margin: "6px 0" }}>Flutter</h3><p style={{ color: "var(--text-2)", fontSize: 14 }}>One codebase, Android first. Runs well on low-cost phones.</p></div>
          <div className="card pad"><div className="eyebrow">Backend</div><h3 style={{ margin: "6px 0" }}>NestJS + PostgreSQL</h3><p style={{ color: "var(--text-2)", fontSize: 14 }}>REST + WebSocket. PostGIS for location matching, Redis for live data.</p></div>
          <div className="card pad"><div className="eyebrow">Services</div><h3 style={{ margin: "6px 0" }}>Maps · SMS · Push</h3><p style={{ color: "var(--text-2)", fontSize: 14 }}>Google Maps, local SMS gateway for OTP and alerts, Firebase push.</p></div>
        </div>

        <div className="card pad">
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 10 }}>Recommended: one Flutter project, three app flavours</h3>
          <p style={{ color: "var(--text-2)", marginBottom: 14 }}>Shared code (theme, widgets, API client, translations, offline queue) lives once. Each flavour sets its own app name, icon, colour and starting screen.</p>
          <pre>{`oryzaflow_mobile/
├─ lib/
│  ├─ core/            # api client, auth, offline queue, i18n, theme
│  │  ├─ theme/        # AppTheme(primary, soft, deep) per flavour
│  │  └─ widgets/      # Card, PrimaryButton, StatusPill, Stepper, MapView ...
│  ├─ features/
│  │  ├─ auth/         # splash, language, login, otp
│  │  ├─ dealer/       # home, booking flow, tracking, payments
│  │  ├─ driver/       # offers, trip, photos, gate qr, earnings
│  │  └─ worker/       # shift, queue, scan, measure, compare, confirm
│  ├─ main_dealer.dart # flavour entry points
│  ├─ main_driver.dart
│  └─ main_worker.dart
├─ assets/i18n/ta.json · si.json · en.json
└─ android/app/src/{dealer,driver,worker}/   # icons + app names`}</pre>
        </div>

        <div className="grid g3">
          {appList.map((a) => (
            <div key={a.key} className="card pad" style={{ borderTop: `5px solid ${a.color}` }}>
              <b>{a.name}</b>
              <p style={{ color: "var(--text-3)", fontSize: 13, margin: "4px 0 10px" }}>flavour <code>{a.key}</code> · package <code>lk.oryzaflow.{a.key}</code></p>
              <pre style={{ fontSize: 12 }}>{`AppTheme(
  primary: Color(0xFF${a.color.slice(1).toUpperCase()}),
  soft:    Color(0xFF${a.soft.slice(1).toUpperCase()}),
  deep:    Color(0xFF${a.deep.slice(1).toUpperCase()}),
)`}</pre>
              <p style={{ fontSize: 13.5, color: "var(--text-2)", marginTop: 10 }}>{a.screens.length} screens · <Link href={`/${a.key}/`} style={{ color: a.color, fontWeight: 700 }}>open →</Link></p>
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
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, marginBottom: 12 }}>Status values (keep identical across apps and backend)</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Object</th><th>Normal path</th><th>Side states</th></tr></thead>
              <tbody>{statuses.map(([o, n, s]) => <tr key={o}><td><b>{o}</b></td><td style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{n}</td><td style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{s}</td></tr>)}</tbody>
            </table>
          </div>
        </div>

        <div className="grid g2">
          <div className="card pad">
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>Conventions</h3>
            <ul className="list">
              <li>Every record carries the <b>booking ID</b> and the acting user&apos;s <b>unique user code</b>.</li>
              <li>All strings in <code>ta.json</code>, <code>si.json</code>, <code>en.json</code>; numbers and money formatted by locale.</li>
              <li>Status pills use the shared status colours with a text label.</li>
              <li>Main action at the bottom; back always top-left; maximum one primary button per screen.</li>
              <li>Show <code>LKR</code>, <code>kg</code> and <code>%</code> units everywhere; never bare numbers.</li>
            </ul>
          </div>
          <div className="card pad">
            <h3 style={{ fontSize: 18, marginBottom: 10 }}>Offline & field use</h3>
            <ul className="list">
              <li>Cache last demand, bookings and queue; show &ldquo;last updated&rdquo; time.</li>
              <li>Queue writes (readings, photos, status) locally and sync with retry; idempotent request IDs.</li>
              <li>Photos compressed before upload; upload in background.</li>
              <li>SMS fallback for key alerts (offer, arrival, payment).</li>
              <li>Location + driving behaviour need driver consent (data protection).</li>
            </ul>
          </div>
        </div>

        <div className="card pad">
          <h3 style={{ fontSize: 18, marginBottom: 10 }}>Build order (MVP)</h3>
          <div className="flow" style={{ marginTop: 0 }}>
            {["Auth + i18n + theme", "Dealer: demand & booking", "Driver: offers & trip", "Worker: queue & receive", "IoT readings", "Payments", "Offline sync", "Notifications"].map((s, i, arr) => (
              <span key={s} style={{ display: "contents" }}><span><b style={{ color: "var(--brand)" }}>{i + 1}</b>{s}</span>{i < arr.length - 1 && <i style={{ color: "var(--brand)", fontStyle: "normal", fontWeight: 800 }}>→</i>}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
