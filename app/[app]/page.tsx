import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { appList, apps, type AppKey } from "@/lib/apps";
import { registry } from "@/components/registry";
import { Phone } from "@/components/kit";

export const dynamicParams = false;
export function generateStaticParams() {
  return appList.map((a) => ({ app: a.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ app: string }> }) {
  const { app } = await params;
  const a = apps[app as AppKey];
  return { title: a ? `${a.name} · OryzaFlow Mobile UI` : "OryzaFlow" };
}

export default async function AppOverview({ params }: { params: Promise<{ app: string }> }) {
  const { app } = await params;
  const a = apps[app as AppKey];
  if (!a) notFound();
  const screens = registry[a.key];
  const accent = { "--accent": `var(--c-${a.key}-ink, var(--c-${a.key}))` } as CSSProperties;

  return (
    <div style={accent} className={`accent-${a.key}`}>
      <section className="wrap app-hero">
        <div className="crumb"><Link href="/">Overview</Link><span>/</span><span>{a.name}</span></div>
        <div className="eyebrow" style={{ marginTop: 18 }}>{a.user}</div>
        <h1>{a.name.replace(" App", "")} <em>app</em></h1>
        <p className="lead">{a.description}</p>
        <div className="swatch-row">
          <span className="swatch"><i style={{ background: a.color }} />{a.color} primary</span>
          <span className="swatch"><i style={{ background: a.soft }} />{a.soft} soft</span>
          <span className="swatch"><i style={{ background: a.deep }} />{a.deep} deep</span>
          <span className="chip">{a.screens.length} screens</span>
          <span className="chip">Tap any screen to open notes</span>
        </div>
        <div className="flow">
          {a.flow.map((f, i) => (
            <span key={f} style={{ display: "contents" }}>
              <span><b>{i + 1}</b>{f}</span>{i < a.flow.length - 1 && <i>→</i>}
            </span>
          ))}
        </div>
        <div className="grid g4" style={{ marginTop: 26 }}>
          {a.goals.map((g) => <div key={g} className="card" style={{ padding: "14px 16px", fontWeight: 600, fontSize: 14 }}>✓ {g}</div>)}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 24 }}>
        {a.groups.map((g) => {
          const list = a.screens.filter((s) => s.group === g);
          if (!list.length) return null;
          return (
            <div key={g}>
              <div className="group-h"><h3>{g}</h3><span>{list.length} screen{list.length > 1 ? "s" : ""}</span></div>
              <div className="gallery">
                {list.map((s) => {
                  const Screen = screens[s.id];
                  return (
                    <div key={s.id} className="g-item">
                      <div className="thumb"><Phone app={a}>{Screen ? <Screen /> : null}</Phone></div>
                      <div className="cap"><b>{a.screens.indexOf(s) + 1}. {s.title}</b><small>/{a.key}/{s.id}</small></div>
                      <Link href={`/${a.key}/${s.id}/`} className="g-cover" aria-label={`Open ${s.title}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
