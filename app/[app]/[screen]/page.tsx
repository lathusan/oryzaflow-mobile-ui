import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { appList, apps, type AppKey } from "@/lib/apps";
import { registry } from "@/components/registry";
import { Phone } from "@/components/kit";

export const dynamicParams = false;
export function generateStaticParams() {
  return appList.flatMap((a) => a.screens.map((s) => ({ app: a.key, screen: s.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ app: string; screen: string }> }) {
  const { app, screen } = await params;
  const a = apps[app as AppKey];
  const s = a?.screens.find((x) => x.id === screen);
  return { title: s ? `${s.title} · ${a.name} · OryzaFlow` : "OryzaFlow" };
}

export default async function ScreenPage({ params }: { params: Promise<{ app: string; screen: string }> }) {
  const { app, screen } = await params;
  const a = apps[app as AppKey];
  if (!a) notFound();
  const idx = a.screens.findIndex((x) => x.id === screen);
  if (idx < 0) notFound();
  const s = a.screens[idx];
  const Screen = registry[a.key][s.id];
  const prev = a.screens[idx - 1];
  const next = a.screens[idx + 1];
  const accent = { "--accent": `var(--c-${a.key}-ink, var(--c-${a.key}))` } as CSSProperties;

  return (
    <div className="wrap" style={accent}>
      <div className="detail">
        <div className="detail-phone">
          <Phone app={a}>{Screen ? <Screen /> : null}</Phone>
          <p className="hint">Interactive: tap buttons, cards and tabs inside the phone to move through the app.</p>
        </div>

        <div>
          <div className="crumb">
            <Link href="/">Overview</Link><span>/</span><Link href={`/${a.key}/`}>{a.name}</Link><span>/</span><span>{s.group}</span>
          </div>
          <h1>{idx + 1}. {s.title}</h1>
          <p className="lead">{s.purpose}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
            <span className="chip">Route <code>/{a.key}/{s.id}</code></span>
            <span className="chip">Screen {idx + 1} of {a.screens.length}</span>
            <span className="chip" style={{ color: "var(--accent)" }}>● {a.name}</span>
          </div>

          <div className="note-grid">
            <div className="card note">
              <h4>UI elements</h4>
              <ul className="list">{s.ui.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="card note">
              <h4>User actions → next</h4>
              <ul className="list">{s.actions.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            {s.data && (
              <div className="card note">
                <h4>Data / fields</h4>
                <ul className="list api">{s.data.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            )}
            {s.api && (
              <div className="card note">
                <h4>Suggested API</h4>
                <ul className="list api">{s.api.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            )}
            {s.states && (
              <div className="card note wide">
                <h4>Edge cases & states</h4>
                <ul className="list">{s.states.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            )}
            <div className="card note wide">
              <h4>Build notes</h4>
              <ul className="list">
                <li>Use the shared {a.short} theme: primary <code>{a.color}</code>, soft <code>{a.soft}</code>, deep <code>{a.deep}</code>.</li>
                <li>All text comes from translation files (ta / si / en). No hard-coded strings.</li>
                <li>Touch targets at least 48 dp. Main action stays at the bottom, within thumb reach.</li>
                <li>Write actions are queued when offline and synced later; show a small &ldquo;pending sync&rdquo; badge.</li>
              </ul>
            </div>
          </div>

          <div className="pager">
            {prev ? <Link href={`/${a.key}/${prev.id}/`}><small>Previous</small><b>← {prev.title}</b></Link> : <Link href={`/${a.key}/`}><small>Back</small><b>← All {a.short} screens</b></Link>}
            {next ? <Link href={`/${a.key}/${next.id}/`} className="r"><small>Next</small><b>{next.title} →</b></Link> : <Link href={`/${a.key}/`} className="r"><small>Done</small><b>All {a.short} screens →</b></Link>}
          </div>

          <div className="screen-strip">
            {a.screens.map((x, i) => <Link key={x.id} href={`/${a.key}/${x.id}/`} className={x.id === s.id ? "on" : ""}>{i + 1}. {x.title}</Link>)}
          </div>
        </div>
      </div>
    </div>
  );
}
