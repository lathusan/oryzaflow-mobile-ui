import type { ReactNode } from "react";
import { Avatar, Bar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, Muted, Pill, Row, Spacer, Tabs } from "../kit";
import { MI } from "../micons";
import { Splash } from "./common";

// Sample data matches the mill dashboard: Anchor Mill A, Gate 1, lorry LB-4521 (OF-20418).
const B = "/worker";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["queue", "⌂", "Gate"], ["qclist", "◇", "QC"], ["history", "▤", "Today"], ["profile", "◉", "Me"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;
const Flex = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>{children}</div>;
const Lorry = ({ sub = "OF-20418 · S. Kumar Traders" }: { sub?: string }) => (
  <Card tone="soft"><Flex><div><Big size={22}>LB-4521</Big><Muted>{sub}</Muted></div><Pill tone="app">Gate 1</Pill></Flex></Card>
);

export const workerScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Mill Worker" next={p("login")} sub="Anchor Mill A · gate, weighbridge and QC" />,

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
        <Muted>Your code comes from the mill dashboard. Forgot your PIN? Ask the admin officer.</Muted>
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
        <Card tone="soft"><div style={{ display: "flex", gap: 12, alignItems: "center" }}><Avatar>MR</Avatar><div><b>M. Ramesh</b><br /><Muted>Gate staff · MO-G-031</Muted></div></div></Card>
        <div><Lbl>Your gate today</Lbl><Spacer h={6} /><Chips><Chip on>Gate 1</Chip><Chip>Gate 2</Chip></Chips></div>
        <Card><Row l="Shift" r="06:00 – 14:00" /><Row l="Lorries for Gate 1 today" r="4" /><Row l="Admin officer" r="K. Tharshan" /></Card>
        <Muted>Weighbridge staff start on the weighbridge list; QC staff start on the QC list.</Muted>
        <Grow />
        <Btn to={p("queue")}>Start shift</Btn>
      </Body>
    </>
  ),

  queue: () => (
    <>
      <Header title="Gate 1" sub="Shift 06:00–14:00 · M. Ramesh" right={<Bell />} />
      <Body>
        <Card tone="app" to={p("scan")}>
          <Flex><Lbl>Next lorry</Lbl><Pill tone="app">Slot 13:00</Pill></Flex>
          <Big size={30}>LB-4521</Big>
          <Row l="S. Kumar Traders · Nadu 8.2 t" r="ETA 12:40" />
        </Card>
        <div className="m-grid3">
          <Card><Lbl>Done</Lbl><Big size={20}>1</Big></Card>
          <Card><Lbl>At mill</Lbl><Big size={20}>1</Big></Card>
          <Card><Lbl>Coming</Lbl><Big size={20}>2</Big></Card>
        </div>
        <div className="m-list">
          <ListItem to={p("tare")} icon={<MI.scale />} title="EP-2290 · Vanni Paddy Co." sub="Unloading · 26 min" right={<Pill tone="warn">At mill</Pill>} />
          <ListItem icon={<MI.truck />} title="NC-7714 · Rasheed & Sons" sub="Samba 6.95 t · slot 15:00" right={<Pill tone="info">Loaded</Pill>} />
          <ListItem icon={<MI.check />} title="LB-2210 · Lanka Harvest" sub="Done · 74 min" right={<Pill tone="ok">Done</Pill>} />
        </div>
      </Body>
      <a href={p("scan")} className="m-fab"><MI.scan s={18} /> Scan</a>
      <T a="queue" />
    </>
  ),

  scan: () => (
    <>
      <Header title="Scan QR pass" sub="Gate 1" back={p("queue")} right={<span className="m-icon"><MI.torch s={16} /></span>} />
      <Body>
        <a href={p("valid")} className="m-scan"><div className="frame"><div className="line" /></div><span style={{ position: "absolute", bottom: 18, color: "#fff", fontSize: 12, opacity: 0.8 }}>Point at the driver&apos;s QR code</span></a>
        <Field label="QR won't read? Type the order number" placeholder="OF-" />
        <Muted>Typed entries are logged. Try: <a href={p("invalid")} style={{ color: "var(--app-deep)", fontWeight: 700 }}>a pass for another mill</a></Muted>
      </Body>
    </>
  ),

  valid: () => (
    <>
      <Header title="Pass valid" sub="Scanned 12:38" back={p("scan")} right={<Pill tone="ok">Valid</Pill>} />
      <Body>
        <div className="m-center" style={{ padding: "4px 0" }}><div className="m-success">✓</div></div>
        <Lorry />
        <Card>
          <Row l="Driver" r="Nimal P. · 071 555 4521" />
          <Row l="Paddy" r="Nadu · Wet" />
          <Row l="Loaded" r="8.2 t" />
          <Row l="Locked price" r="LKR 128 / kg" />
        </Card>
        <Card>
          <div className="m-check done"><i>✓</i>Plate matches LB-4521</div>
          <div className="m-check done"><i>✓</i>Driver matches photo</div>
        </Card>
        <Grow />
        <Btn kind="line" to={p("reject")}>Reject lorry</Btn>
        <Btn to={p("gross")}>Record arrival → weighbridge</Btn>
      </Body>
    </>
  ),

  invalid: () => (
    <>
      <Header title="Pass not valid" sub="Scanned 12:41" back={p("scan")} right={<Pill tone="bad">Stop</Pill>} />
      <Body>
        <Card tone="bad">
          <Big size={22}>Not for this mill</Big>
          <Muted>OF-19870 is an order for another mill. Do not let the lorry in.</Muted>
        </Card>
        <Lbl>Other reasons you may see</Lbl>
        <div className="m-list">
          <ListItem icon={<MI.alert />} title="Already used" sub="Scanned at 10:02 by MO-G-031" />
          <ListItem icon={<MI.clock />} title="Pass not issued yet" sub="Driver hasn't confirmed the load" />
          <ListItem icon={<MI.lock />} title="Pass expired" sub="More than 24 h after loading" />
        </div>
        <Grow />
        <Btn kind="line">Call admin office</Btn>
        <Btn to={p("scan")}>Scan again</Btn>
      </Body>
    </>
  ),

  reject: () => (
    <>
      <Header title="Reject at gate" sub="OF-20418 · LB-4521" back={p("valid")} />
      <Body>
        <div><Lbl>Reason</Lbl><Spacer h={6} /><Chips><Chip on>Wrong variety</Chip><Chip>Very poor quality</Chip><Chip>Wet beyond limit</Chip><Chip>Other</Chip></Chips></div>
        <div><Lbl>Photos (at least 2)</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo tick" style={{ filter: "hue-rotate(40deg)" }} /><div className="m-photo add">+</div></div></div>
        <Field label="Note" value="Nadu mixed in with Samba, about 30%." />
        <Card tone="warn"><Muted>OryzaFlow Admin reviews the rejection with the retailer. If it is not valid, the lorry is unloaded as normal.</Muted></Card>
        <Grow />
        <Btn kind="bad" to={p("queue")}>Submit rejection</Btn>
      </Body>
    </>
  ),

  gross: () => (
    <>
      <Header title="Weigh in" sub="Weighbridge · gross" back={p("valid")} />
      <Body>
        <Lorry />
        <Card tone="dark">
          <Flex><Lbl>Gross weight (loaded)</Lbl><Pill tone="ok">Stable</Pill></Flex>
          <Spacer h={6} /><div className="m-weight">14,600 <span style={{ fontSize: 18 }}>kg</span></div>
          <Muted>Read from the weighbridge display</Muted>
        </Card>
        <div><Lbl>Weighbridge slip</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add">+</div><div /></div></div>
        <Card><Row l="Arrived at gate" r="12:38" /><Row l="Target done by" r="13:38" /></Card>
        <Grow />
        <Btn to={p("unloading")}>Save & start unloading</Btn>
      </Body>
    </>
  ),

  unloading: () => (
    <>
      <Header title="Unloading" sub="LB-4521 · Gate 1" back={p("gross")} />
      <Body>
        <Card tone="app">
          <Lbl>Since the gate scan</Lbl>
          <Big size={40}>32 min</Big>
          <Spacer h={4} /><Bar pct={53} /><Spacer h={4} />
          <Row l="Target" r="under 60 min" />
        </Card>
        <Card>
          <Lbl>Crew</Lbl>
          <Spacer h={6} />
          <div style={{ display: "flex", gap: 8 }}><Avatar>PJ</Avatar><Avatar>RK</Avatar><Avatar tone="#e2552f">+1</Avatar></div>
        </Card>
        <Card><Row l="Gross" r="14,600 kg" /><Row l="Paddy" r="Nadu · Wet · 8.2 t" /></Card>
        <Muted>Over 60 minutes turns red and is flagged in the mill&apos;s report.</Muted>
        <Grow />
        <Btn to={p("tare")}>Empty: weigh out</Btn>
      </Body>
    </>
  ),

  tare: () => (
    <>
      <Header title="Weigh out" sub="Weighbridge · tare" back={p("unloading")} />
      <Body>
        <Lorry />
        <Card>
          <Row l="Gross (loaded)" r="14,600 kg" />
          <Row l="Tare (empty)" r={<b>6,300 kg</b>} />
        </Card>
        <Card tone="dark">
          <Lbl>Net weight</Lbl>
          <Spacer h={6} /><div className="m-weight">8,300 <span style={{ fontSize: 18 }}>kg</span></div>
          <Muted>= gross − tare</Muted>
        </Card>
        <Muted>Finishing tells the driver &ldquo;Delivery completed&rdquo; and sends the lorry to quality check.</Muted>
        <Grow />
        <Btn to={p("delivered")}>Finish delivery</Btn>
      </Body>
    </>
  ),

  delivered: () => (
    <>
      <Header title="Delivered" sub="OF-20418" back={p("queue")} />
      <Body>
        <div className="m-center" style={{ gap: 6, padding: "10px 0" }}>
          <div className="m-success">✓</div>
          <Lbl>Net weight</Lbl>
          <Big size={34}>8,300 kg</Big>
          <Pill tone="ok">41 min · within 1 hour</Pill>
        </div>
        <Card>
          <Row l="Status" r="Delivered – Under QC" />
          <Row l="Quality check by" r="Tue 27 Oct" />
          <Row l="Driver" r="Notified" />
        </Card>
        <Grow />
        <Btn to={p("queue")}>Next lorry</Btn>
      </Body>
    </>
  ),

  qclist: () => (
    <>
      <Header title="Waiting for QC" sub="Within 2 days of unloading" right={<Bell />} />
      <Body>
        <div className="m-list">
          <ListItem to={p("qc")} icon={<MI.alert />} title="OF-20398 · Lanka Harvest" sub="Samba Wet · 8,020 kg · unloaded yesterday" right={<Pill tone="bad">Due today</Pill>} />
          <ListItem to={p("qc")} icon={<MI.drop />} title="OF-20418 · S. Kumar Traders" sub="Nadu Wet · 8,300 kg · today" right={<Pill tone="warn">2 days</Pill>} />
          <ListItem to={p("qc")} icon={<MI.drop />} title="OF-20409 · Eastern Grains" sub="Keeri Samba Dry · 4,790 kg · today" right={<Pill tone="warn">2 days</Pill>} />
        </div>
        <Card tone="soft"><Muted>Take 3 samples per lorry. Enter the averages. The quality table is set by OryzaFlow Admin.</Muted></Card>
      </Body>
      <T a="qclist" />
    </>
  ),

  qc: () => (
    <>
      <Header title="Quality check" sub="OF-20418 · Nadu Wet" back={p("qclist")} />
      <Body>
        <Card tone="soft"><Row l="S. Kumar Traders" r="8,300 kg × LKR 128" /></Card>
        <div className="m-grid3">
          <Field label="Moisture" value="14.8" suffix="%" focus />
          <Field label="Foreign" value="1.0" suffix="%" />
          <Field label="Broken" value="4.0" suffix="%" />
        </div>
        <Card>
          <Row l="Moisture (limit 14%)" r={<Pill tone="warn">0.8 over · −1.2%</Pill>} />
          <Row l="Foreign matter (limit 1%)" r={<Pill tone="ok">OK</Pill>} />
          <Row l="Broken / immature (limit 5%)" r={<Pill tone="ok">OK</Pill>} />
          <Row strong l="Deduction" r="1.2% · LKR 12,749" />
        </Card>
        <Muted>Saving sends the settlement to the mill owner to approve. The retailer sees these results.</Muted>
        <Grow />
        <Btn to={p("qclist")}>Save QC</Btn>
      </Body>
    </>
  ),

  history: () => (
    <>
      <Header title="Today at Gate 1" right={<Bell />} />
      <Body>
        <div className="m-grid3">
          <Card><Lbl>Lorries</Lbl><Big size={20}>3</Big></Card>
          <Card><Lbl>Tonnes</Lbl><Big size={20}>26.4</Big></Card>
          <Card><Lbl>Avg time</Lbl><Big size={20}>48 m</Big></Card>
        </div>
        <div className="m-list">
          <ListItem icon={<MI.check />} title="LB-4521 · S. Kumar Traders" sub="12:38–13:19 · net 8,300 kg" right={<Pill tone="ok">41 min</Pill>} />
          <ListItem icon={<MI.check />} title="EP-2290 · Vanni Paddy Co." sub="09:58–10:51 · net 9,060 kg" right={<Pill tone="ok">53 min</Pill>} />
          <ListItem icon={<MI.alert />} title="LB-2210 · Lanka Harvest" sub="14:42–15:56 · net 8,020 kg" right={<Pill tone="bad">74 min</Pill>} />
        </div>
      </Body>
      <T a="history" />
    </>
  ),

  team: () => (
    <>
      <Header title="Crew & attendance" sub="Admin officer view" back={p("profile")} />
      <Body>
        <div className="m-grid3">
          <Card><Lbl>On duty</Lbl><Big size={20}>6</Big></Card>
          <Card><Lbl>Break</Lbl><Big size={20}>1</Big></Card>
          <Card><Lbl>Off</Lbl><Big size={20}>1</Big></Card>
        </div>
        <div className="m-list">
          <ListItem icon={<Avatar>MR</Avatar>} title="M. Ramesh" sub="Gate staff · Gate 1" right={<Pill tone="ok">On duty</Pill>} />
          <ListItem icon={<Avatar>AF</Avatar>} title="A. Faris" sub="Weighbridge" right={<Pill tone="warn">Break</Pill>} />
          <ListItem icon={<Avatar>VT</Avatar>} title="V. Thushara" sub="QC staff" right={<Pill tone="ok">On duty</Pill>} />
          <ListItem icon={<Avatar>PJ</Avatar>} title="P. Jeyakumar" sub="Unloading crew" right={<Pill tone="ok">On duty</Pill>} />
        </div>
      </Body>
    </>
  ),

  notifications: () => (
    <>
      <Header title="Notifications" back={p("queue")} />
      <Body pad={false}>
        <div style={{ padding: "0 16px 6px" }}><Muted>Today</Muted></div>
        <ListItem to={p("queue")} icon={<MI.truck />} title="LB-4521 is 10 min away" sub="Gate 1 · slot 13:00" />
        <ListItem to={p("qclist")} icon={<MI.drop />} title="QC due today · OF-20398" sub="Unloaded yesterday" />
        <ListItem to={p("history")} icon={<MI.alert />} title="LB-2210 took 74 min" sub="Over the 1-hour target" />
      </Body>
    </>
  ),

  profile: () => (
    <>
      <Header title="Me" />
      <Body>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Avatar>MR</Avatar><div style={{ flex: 1 }}><b>M. Ramesh</b><br /><Muted>Gate staff · MO-G-031</Muted></div></div>
          <Spacer h={8} /><Row l="Mill" r="Anchor Mill A" /><Row l="Shift" r="06:00–14:00 · Gate 1" />
        </Card>
        <Card><Row l="Passes scanned" r="3" /><Row l="Rejected" r="0" /><Row l="Avg gate to done" r="48 min" /></Card>
        <div className="m-list">
          <ListItem to={p("team")} icon={<MI.team />} title="Crew & attendance" right="›" />
          <ListItem icon={<MI.globe />} title="Language" sub="தமிழ்" right="›" />
        </div>
        <Grow />
        <Btn kind="dark" to={p("login")}>End shift</Btn>
      </Body>
      <T a="profile" />
    </>
  ),
};
