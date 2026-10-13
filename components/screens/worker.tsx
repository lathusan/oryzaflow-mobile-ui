import type { ReactNode } from "react";
import { Avatar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, Muted, Pill, Row, Spacer, Tabs } from "../kit";
import { MI } from "../micons";
import { Splash } from "./common";

const B = "/worker";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["queue", "⌂", "Gate"], ["history", "▤", "Today"], ["team", "☷", "Crew"], ["profile", "◉", "Me"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;

export const workerScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Mill Worker" next={p("login")} sub="Anchor Mill A · Gate app" />,

  login: () => (
    <>
      <Header title="Worker sign in" sub="Anchor Mill A" right={<span className="m-icon">த</span>} />
      <Body>
        <Field label="Worker code" value="MO-G-031" />
        <div>
          <Lbl>4-digit PIN</Lbl><Spacer h={6} />
          <div className="m-otp"><span>•</span><span>•</span><span>•</span><span className="f" /></div>
        </div>
        <Btn to={p("shift")}>Sign in</Btn>
        <Muted>Forgot your PIN? Ask the admin officer to reset it.</Muted>
        <Grow />
        <div className="m-key">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k, i) => <span key={i} style={k ? undefined : { background: "transparent", border: 0 }}>{k}</span>)}
        </div>
      </Body>
    </>
  ),

  shift: () => (
    <>
      <Header title="Start your shift" back={p("login")} />
      <Body>
        <Card tone="soft"><div style={{ display: "flex", gap: 12, alignItems: "center" }}><Avatar>MR</Avatar><div><b>M. Ramesh</b><br /><Muted>Gate worker · MO-G-031</Muted></div></div></Card>
        <div><Lbl>Your gate today</Lbl><Spacer h={6} /><Chips><Chip on>Gate 1</Chip><Chip>Gate 2</Chip><Chip>Weighbridge</Chip></Chips></div>
        <Card><Row l="Shift" r="06:00 – 14:00" /><Row l="Lorries booked" r="8" /><Row l="Admin officer" r="K. Tharshan" /></Card>
        <Grow />
        <Btn to={p("queue")}>Start shift</Btn>
      </Body>
    </>
  ),

  queue: () => (
    <>
      <Header title="Gate 1" sub="Shift 06:00–14:00 · M. Ramesh" right={<Bell />} />
      <Body>
        <Card tone="app" to={p("checkin")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><Lbl>Now at gate</Lbl><Pill tone="app">Slot 10:00</Pill></div>
          <Big size={30}>EP-2290</Big>
          <Row l="Vanni Paddy Co." r="9,100 kg sent" />
        </Card>
        <div className="m-grid3">
          <Card><Lbl>Done</Lbl><Big size={20}>3</Big></Card>
          <Card><Lbl>Waiting</Lbl><Big size={20}>1</Big></Card>
          <Card><Lbl>Coming</Lbl><Big size={20}>4</Big></Card>
        </div>
        <b>Next lorries</b>
        <div className="m-list">
          <ListItem to={p("checkin")} icon={<MI.truck />} title="LB-4521 · S. Kumar Traders" sub="Slot 11:00 · ETA 10:40" right={<Pill tone="info">On route</Pill>} />
          <ListItem to={p("checkin")} icon={<MI.truck />} title="NC-7714 · Rasheed & Sons" sub="Slot 11:00 · ETA 11:15" right={<Pill tone="warn">Late</Pill>} />
          <ListItem to={p("checkin")} icon={<MI.truck />} title="LK-0563 · Ampara Agro" sub="Slot 12:00" right={<Pill tone="idle">Booked</Pill>} />
        </div>
      </Body>
      <a href={p("scan")} className="m-fab"><MI.scan s={18} /> Scan</a>
      <T a="queue" />
    </>
  ),

  scan: () => (
    <>
      <Header title="Scan booking QR" back={p("queue")} right={<span className="m-icon"><MI.torch s={16} /></span>} />
      <Body>
        <a href={p("checkin")} className="m-scan"><div className="frame"><div className="line" /></div><span style={{ position: "absolute", bottom: 18, color: "#fff", fontSize: 12, opacity: 0.8 }}>Point at the driver&apos;s QR code</span></a>
        <Field label="Or enter booking number" placeholder="OF-" />
      </Body>
    </>
  ),

  checkin: () => (
    <>
      <Header title="Lorry check-in" sub="OF-20412" back={p("queue")} />
      <Body>
        <Card>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar>SK</Avatar><div style={{ flex: 1 }}><b>Suresh K.</b><br /><Muted>Driver · photo matches ID</Muted></div><span className="m-pill m-pill-idle" style={{ fontFamily: "monospace" }}>EP-2290</span>
          </div>
        </Card>
        <Card><Row l="Dealer" r="Vanni Paddy Co." /><Row l="Paddy" r="Nadu · 182 bags" /><Row l="Sent" r="9,100 kg · 13.9%" /><Row l="Slot" r="10:00 · on time" /></Card>
        <Card>
          {[["Plate matches booking", 1], ["Driver matches booking", 1], ["Load cover / seal OK", 1]].map(([t, d]) => (
            <div key={t as string} className={`m-check ${d ? "done" : ""}`}><i>✓</i>{t}</div>
          ))}
        </Card>
        <Grow />
        <div className="m-grid2"><Btn kind="bad" to={p("issue")}>Reject</Btn><Btn to={p("crew")}>Allow in</Btn></div>
      </Body>
    </>
  ),

  crew: () => (
    <>
      <Header title="Unloading crew" sub="OF-20412 · EP-2290" back={p("checkin")} />
      <Body>
        <Muted>Select who will unload this lorry.</Muted>
        <div className="m-list">
          {[["PJ", "P. Jeyakumar", "Free", 1], ["RK", "R. Kavitha", "Free", 1], ["SM", "S. Mohan", "Free", 1], ["AT", "A. Thiru", "Unloading LB-8820", 0]].map(([i, n, s, on]) => (
            <div key={n as string} className="m-li" style={{ opacity: on ? 1 : 0.55 }}>
              <span className="m-avatar">{i}</span>
              <span className="m-li-t"><b>{n}</b><small>{s}</small></span>
              <span className={`m-check ${on ? "done" : ""}`} style={{ border: 0, padding: 0 }}><i>{on ? "✓" : ""}</i></span>
            </div>
          ))}
        </div>
        <Card tone="soft"><Row l="Selected" r="3 workers" /></Card>
        <Grow />
        <Btn to={p("measure")}>Assign & start unloading</Btn>
      </Body>
    </>
  ),

  measure: () => (
    <>
      <Header title="Receiving readings" sub="OF-20412 · Weighbridge WB-2" back={p("crew")} />
      <Body>
        <Card tone="dark">
          <div style={{ display: "flex", justifyContent: "space-between" }}><Lbl>Weighbridge · live</Lbl><Pill tone="ok">Stable</Pill></div>
          <Spacer h={6} /><div className="m-weight">9,060 <span style={{ fontSize: 18 }}>kg</span></div>
          <Muted>Gross 14,320 · Tare 5,260</Muted>
        </Card>
        <Card>
          <Lbl>Moisture samples (probe MP-12)</Lbl>
          <div className="m-grid3" style={{ marginTop: 6 }}>
            {["14.0%", "14.2%", "14.1%"].map((v) => <div key={v} className="m-slot">{v}<small>sample</small></div>)}
          </div>
          <Row strong l="Average" r="14.1%" />
        </Card>
        <div className="m-grid2"><Field label="Bags" value="182" /><Field label="Grade" value="A" /></div>
        <Grow />
        <Btn to={p("compare")}>Capture readings</Btn>
      </Body>
    </>
  ),

  compare: () => (
    <>
      <Header title="Sent vs received" sub="OF-20412" back={p("measure")} />
      <Body>
        <Card>
          <div className="m-grid3" style={{ alignItems: "center", fontWeight: 700, fontSize: 12, color: "var(--ink-3)" }}><span /><span>Sent</span><span>Received</span></div>
          {[["Weight", "9,100", "9,060"], ["Moisture", "13.9%", "14.1%"], ["Bags", "182", "182"], ["Grade", "A", "A"]].map(([k, a, b]) => (
            <div key={k} className="m-grid3" style={{ padding: "8px 0", borderTop: "1px dashed var(--m-line)", fontWeight: 700 }}><span style={{ color: "var(--ink-2)", fontWeight: 600 }}>{k}</span><span>{a}</span><span>{b}</span></div>
          ))}
        </Card>
        <Card><Row l="Weight difference" r={<Pill tone="ok">−0.4% · OK</Pill>} /><Row l="Moisture difference" r={<Pill tone="ok">+0.2 · OK</Pill>} /><Muted>Tolerance set by mill: ±1% weight, ±0.5 moisture</Muted></Card>
        <Card tone="soft"><Row l="Payable" r="9,060 kg × LKR 126" /><Row strong l="Amount" r="LKR 1,141,560" /></Card>
        <Grow />
        <div className="m-grid2"><Btn kind="line" to={p("issue")}>Raise issue</Btn><Btn to={p("confirm")}>Confirm</Btn></div>
      </Body>
    </>
  ),

  issue: () => (
    <>
      <Header title="Raise an issue" sub="OF-20412" back={p("compare")} />
      <Body>
        <div><Lbl>Reason</Lbl><Spacer h={6} /><Chips><Chip>Weight short</Chip><Chip on>Moisture high</Chip><Chip>Wrong lorry</Chip><Chip>Damaged bags</Chip><Chip>Other</Chip></Chips></div>
        <div><Lbl>Photos</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add"><MI.cam s={22} /></div><div /></div></div>
        <Field label="Note" value="3 bags visibly wet, probe 16.0%" />
        <Card tone="warn"><Row l="Hold payment until resolved" r={<span className="m-switch" />} /></Card>
        <Grow />
        <Btn kind="dark" to={p("queue")}>Submit issue</Btn>
      </Body>
    </>
  ),

  confirm: () => (
    <>
      <Header title="Receipt confirmed" />
      <Body>
        <div className="m-center" style={{ gap: 8, padding: "14px 0" }}>
          <div className="m-success">✓</div>
          <Big size={24}>Paddy received</Big>
          <Muted>OF-20412 · EP-2290 · Vanni Paddy Co.</Muted>
        </div>
        <Card><Row l="Received" r="9,060 kg · 14.1%" /><Row l="Confirmed by" r="MO-G-031 · 10:52" /><Row l="Gate" r="Gate 1" /></Card>
        <Card tone="app"><Row l={<><MI.wallet s={14} /> Payment</>} r="Sent for owner approval" /></Card>
        <Grow />
        <Btn to={p("queue")}>Next lorry</Btn>
      </Body>
    </>
  ),

  history: () => (
    <>
      <Header title="Today at Gate 1" right={<Bell />} />
      <Body>
        <div className="m-grid2">
          <Card tone="app"><Lbl>Lorries received</Lbl><Big>4</Big></Card>
          <Card><Lbl>Paddy received</Lbl><Big size={22}>30.7 t</Big></Card>
        </div>
        <div className="m-list">
          <ListItem icon={<MI.check />} title="EP-2290 · Vanni Paddy Co." sub="10:52 · 9,060 kg" right={<Pill tone="ok">OK</Pill>} />
          <ListItem icon={<MI.check />} title="EP-1187 · Eastern Grains" sub="09:22 · 4,790 kg" right={<Pill tone="ok">OK</Pill>} />
          <ListItem icon={<MI.alert />} title="LB-8820 · Eastern Grains" sub="08:40 · 8,300 kg" right={<Pill tone="bad">Issue</Pill>} />
          <ListItem icon={<MI.check />} title="EP-0071 · Lanka Harvest" sub="07:35 · 8,560 kg" right={<Pill tone="ok">OK</Pill>} />
        </div>
      </Body>
      <T a="history" />
    </>
  ),

  team: () => (
    <>
      <Header title="Crew on shift" right={<Bell />} />
      <Body>
        <div className="m-grid3">
          <Card><Lbl>On duty</Lbl><Big size={20}>5</Big></Card>
          <Card><Lbl>Break</Lbl><Big size={20}>1</Big></Card>
          <Card><Lbl>Off</Lbl><Big size={20}>2</Big></Card>
        </div>
        <div className="m-list">
          <ListItem icon={<Avatar>KT</Avatar>} title="K. Tharshan" sub="Admin officer · 7 tasks" right={<Pill tone="ok">On duty</Pill>} />
          <ListItem icon={<Avatar>AF</Avatar>} title="A. Faris" sub="Weighbridge · 6 tasks" right={<Pill tone="warn">Break</Pill>} />
          <ListItem icon={<Avatar>PJ</Avatar>} title="P. Jeyakumar" sub="Unloading · EP-2290" right={<Pill tone="ok">On duty</Pill>} />
          <ListItem icon={<Avatar>RK</Avatar>} title="R. Kavitha" sub="Unloading · EP-2290" right={<Pill tone="ok">On duty</Pill>} />
          <ListItem icon={<Avatar>NS</Avatar>} title="N. Sajeevan" sub="Shift 14:00" right={<Pill tone="idle">Off</Pill>} />
        </div>
      </Body>
      <T a="team" />
    </>
  ),

  notifications: () => (
    <>
      <Header title="Alerts" back={p("queue")} />
      <Body pad={false}>
        <ListItem to={p("queue")} icon={<MI.truck />} title="LB-4521 arriving in 10 min" sub="Slot 11:00 · Gate 1" />
        <ListItem to={p("queue")} icon={<MI.clock />} title="NC-7714 running 15 min late" sub="Queue reshuffled" />
        <ListItem to={p("measure")} icon={<MI.alert />} title="Moisture probe MP-12 low battery" sub="Replace before 12:00" />
        <ListItem to={p("history")} icon={<MI.wallet />} title="Owner approved OF-20409 payment" sub="Eastern Grains" />
      </Body>
    </>
  ),

  profile: () => (
    <>
      <Header title="Me" />
      <Body>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Avatar>MR</Avatar><div><b>M. Ramesh</b><br /><Muted>Gate worker · Anchor Mill A</Muted></div></div>
          <Spacer h={8} /><Row l="Worker code" r="MO-G-031" />
        </Card>
        <Card><Lbl>This shift</Lbl><Row l="Started" r="06:02" /><Row l="Lorries checked in" r="4" /><Row l="Issues raised" r="1" /></Card>
        <div className="m-list">
          <ListItem icon={<MI.globe />} title="Language" sub="தமிழ்" right="›" />
          <ListItem icon={<MI.lock />} title="Change PIN" right="›" />
          <ListItem icon={<MI.help />} title="Help" right="›" />
        </div>
        <Grow />
        <Btn kind="dark" to={p("login")}>End shift</Btn>
      </Body>
      <T a="profile" />
    </>
  ),
};
