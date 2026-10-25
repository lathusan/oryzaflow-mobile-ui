import type { ReactNode } from "react";
import { Avatar, Bar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, MapView, Muted, Pill, QR, Row, Spacer, Tabs } from "../kit";
import { MI } from "../micons";
import { Language, Login, Otp, Splash } from "./common";

// Sample data matches the mill dashboard: driver Nimal P., lorry LB-4521, order OF-20418 for S. Kumar Traders.
const B = "/driver";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["home", "⌂", "Home"], ["trips", "▤", "Trips"], ["profile", "◉", "Me"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;
const Flex = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>{children}</div>;
const Steps = ({ at }: { at: number }) => (
  <div className="m-stepper">
    {["Trip", "Load", "Drive", "Gate", "Done"].map((l, i) => (
      <div key={l} className={`m-step ${i < at ? "done" : i === at ? "cur" : ""}`}><i>{i < at ? "✓" : i + 1}</i><span>{l}</span></div>
    ))}
  </div>
);

export const driverScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Driver" next={p("language")} sub="Your trip, your gate number and your QR pass in one place" />,
  language: () => <Language next={p("invite")} />,

  invite: () => (
    <>
      <Header title="You've been invited" sub="From an SMS link" />
      <Body>
        <div className="m-center" style={{ gap: 8, padding: "10px 0" }}>
          <div className="m-success"><MI.truck s={36} /></div>
          <Big size={22}>S. Kumar Traders</Big>
          <Muted>added you as their driver</Muted>
        </div>
        <Card>
          <Row l="Invited by" r="S. Kumar · 071 555 2380" />
          <Row l="Your lorry" r="LB-4521 · 10 t" />
          <Row l="Your number" r="+94 71 555 4521" />
        </Card>
        <Muted>No smartphone? You will still get trips by SMS with a QR link.</Muted>
        <Grow />
        <Btn kind="ghost">Not you?</Btn>
        <Btn to={p("login")}>Accept & continue</Btn>
      </Body>
    </>
  ),

  login: () => <Login next={p("otp")} role="Driver · லொறி ஓட்டுநர்" />,
  otp: () => <Otp next={p("register")} back={p("login")} />,

  register: () => (
    <>
      <Header title="Your details" sub="One-time setup" back={p("otp")} />
      <Body>
        <Field label="Full name" value="Nimal Perera" />
        <Field label="Driving licence no." value="B1234567" />
        <div><Lbl>Licence photo</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add">+</div><div /></div></div>
        <Field label="NIC" value="198523401122" />
        <Card tone="soft"><Row l="Lorry (from your retailer)" r="LB-4521" /></Card>
        <Card><Flex><div><b>Share location on trips</b><br /><Muted>So the mill and retailer can see the lorry</Muted></div><span className="m-switch" /></Flex></Card>
        <Grow />
        <Btn to={p("home")}>Save</Btn>
      </Body>
    </>
  ),

  home: () => (
    <>
      <Header title="Nimal" sub="LB-4521 · S. Kumar Traders" right={<Bell />} />
      <Body>
        <Card tone="app" to={p("trip")}>
          <Flex><Lbl>New trip · OF-20418</Lbl><Pill tone="app">Today</Pill></Flex>
          <Big size={22}>Akkaraipattu → Anchor Mill A</Big>
          <Row l="Nadu · 8.2 t" r="Deliver 12:40–13:00" />
        </Card>
        <Card>
          <Lbl>What to do next</Lbl>
          <div className="m-check"><i />Load at S. Kumar Traders</div>
          <div className="m-check"><i />Confirm load → get gate no. & QR</div>
          <div className="m-check"><i />Drive to the mill, show the QR</div>
        </Card>
        <b style={{ fontSize: 13 }}>Next</b>
        <div className="m-list">
          <ListItem icon={<MI.truck />} title="OF-20436 · Anchor Mill A" sub="Nadu 9.25 t · after collection (≈ Tue)" right={<Pill tone="idle">Waiting</Pill>} />
        </div>
      </Body>
      <T a="home" />
    </>
  ),

  trip: () => (
    <>
      <Header title="Trip OF-20418" sub="From S. Kumar Traders" back={p("home")} />
      <Body>
        <Steps at={0} />
        <Card>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Avatar>SK</Avatar><div style={{ flex: 1 }}><b>S. Kumar Traders</b><br /><Muted>Retailer · 071 555 2380</Muted></div>
            <span className="m-icon" style={{ background: "var(--app)", color: "#fff", border: 0 }}><MI.phone s={16} /></span>
          </div>
        </Card>
        <Card>
          <Row l={<><MI.pin s={14} /> Pickup</>} r="Main Rd, Akkaraipattu" />
          <Muted>Store near the clock tower · 2 km</Muted>
          <Row l="Paddy" r="Nadu · Wet" />
          <Row strong l="Tons" r="8.2 t" />
        </Card>
        <Card tone="soft">
          <Row l={<><MI.pin s={14} /> Deliver to</>} r="Anchor Mill A" />
          <Muted>Uhana Rd, Ampara · 31 km from pickup</Muted>
          <Row strong l="Date & time" r="Today 12:40–13:00" />
        </Card>
        <Grow />
        <Btn kind="line">Navigate to pickup</Btn>
        <Btn to={p("load")}>Start loading</Btn>
      </Body>
    </>
  ),

  load: () => (
    <>
      <Header title="Confirm load" sub="OF-20418" back={p("trip")} />
      <Body>
        <Steps at={1} />
        <Field label="Tons loaded" value="8.2" suffix="t" focus />
        <Card>
          <div className="m-check done"><i>✓</i>Deliver to Anchor Mill A, Uhana Rd, Ampara</div>
          <div className="m-check done"><i>✓</i>Today, 12:40–13:00</div>
          <div className="m-check done"><i>✓</i>Order says 8.2 t</div>
        </Card>
        <Muted>Once you confirm, the mill gives you a gate number and the QR pass appears.</Muted>
        <Grow />
        <div className="m-key">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"].map((k, i) => <span key={i}>{k}</span>)}
        </div>
        <Btn to={p("pass")}>Confirm load</Btn>
      </Body>
    </>
  ),

  pass: () => (
    <>
      <Header title="Your gate pass" sub="OF-20418 · loaded 8.2 t" back={p("load")} />
      <Body>
        <Steps at={2} />
        <div className="m-grid2">
          <Card tone="app" style={{ textAlign: "center" }}><Lbl>Gate</Lbl><Big size={40}>1</Big></Card>
          <Card style={{ textAlign: "center" }}><Lbl>Slot</Lbl><Big size={28}>13:00</Big></Card>
        </div>
        <div className="m-center" style={{ gap: 6 }}><QR size={130} /><Muted>Valid until tomorrow 13:00</Muted></div>
        <Grow />
        <Btn to={p("drive")}>Start trip & share location</Btn>
      </Body>
    </>
  ),

  drive: () => (
    <>
      <Header title="To Anchor Mill A" sub="Gate 1 · slot 13:00" back={p("pass")} right={<Pill tone="ok">● Sharing</Pill>} />
      <Body>
        <MapView h={250} progress={0.62} />
        <Card>
          <Flex>
            <div><Lbl>ETA</Lbl><Big>12:40</Big></div>
            <div style={{ textAlign: "right" }}><Lbl>Left</Lbl><Big size={22}>12 km</Big></div>
          </Flex>
          <Spacer h={6} /><Bar pct={62} />
        </Card>
        <Muted>The mill and S. Kumar Traders can see your lorry until the gate scan.</Muted>
        <Grow />
        <Btn to={p("gate")}>I&apos;m at the gate: show QR</Btn>
      </Body>
    </>
  ),

  gate: () => (
    <>
      <Header title="Show this to gate staff" sub="Anchor Mill A" back={p("drive")} />
      <Body>
        <Steps at={3} />
        <div className="m-center" style={{ gap: 10, padding: "6px 0" }}>
          <QR size={200} />
          <Big size={22}>OF-20418 · LB-4521</Big>
          <Pill tone="app">Gate 1</Pill>
        </div>
        <Card tone="soft"><Flex><Muted>Waiting for scan…</Muted><MI.scan s={18} /></Flex></Card>
        <Muted>QR won&apos;t scan? Staff can type OF-20418.</Muted>
        <Grow />
        <Btn to={p("done")}>Scanned ✓ · unloading, then done</Btn>
      </Body>
    </>
  ),

  done: () => (
    <>
      <Header title="Delivery completed" sub="OF-20418" back={p("home")} />
      <Body>
        <Steps at={5} />
        <div className="m-center" style={{ gap: 6, padding: "6px 0" }}>
          <div className="m-success">✓</div>
          <Lbl>Net weight</Lbl>
          <Big size={34}>8,300 kg</Big>
        </div>
        <Card>
          <Row l="Gross" r="14,600 kg" />
          <Row l="Tare" r="6,300 kg" />
          <Row l="Gate to done" r={<Pill tone="ok">41 min</Pill>} />
        </Card>
        <Muted>The mill checks quality within 2 days. You will get a message when the order is paid.</Muted>
        <Grow />
        <Btn to={p("home")}>Back to my trips</Btn>
      </Body>
    </>
  ),

  paid: () => (
    <>
      <Header title="Payment confirmed" sub="OF-20371" back={p("trips")} />
      <Body>
        <div className="m-center" style={{ gap: 6, padding: "10px 0" }}>
          <div className="m-success"><MI.wallet s={36} /></div>
          <Big size={24}>Order paid & closed</Big>
          <Pill tone="ok">Paid / Closed</Pill>
        </div>
        <Card>
          <Row l="Order" r="OF-20371" />
          <Row l="Mill" r="Anchor Mill A" />
          <Row l="Delivered" r="Sun 18 Oct · 8,560 kg" />
          <Row l="Paid to retailer" r="Thu 22 Oct" />
        </Card>
        <Muted>S. Kumar Traders confirmed the mill&apos;s payment. Nothing more to do on this trip.</Muted>
        <Grow />
        <Btn to={p("trips")}>Done</Btn>
      </Body>
    </>
  ),

  trips: () => (
    <>
      <Header title="My trips" right={<Bell />} />
      <Body>
        <Chips><Chip on>Upcoming · 2</Chip><Chip>Done</Chip></Chips>
        <div className="m-list">
          <ListItem to={p("trip")} icon={<MI.truck />} title="OF-20418 · Anchor Mill A" sub="Today · Nadu 8.2 t" right={<Pill tone="info">Now</Pill>} />
          <ListItem icon={<MI.clock />} title="OF-20436 · Anchor Mill A" sub="After collection · Nadu 9.25 t" right={<Pill tone="idle">Waiting</Pill>} />
        </div>
        <b style={{ fontSize: 13 }}>Done</b>
        <div className="m-list">
          <ListItem to={p("paid")} icon={<MI.check />} title="OF-20371 · Anchor Mill A" sub="18 Oct · 8,560 kg" right={<Pill tone="ok">Paid</Pill>} />
          <ListItem to={p("done")} icon={<MI.check />} title="OF-20391 · Anchor Mill A" sub="23 Oct · 8,770 kg" right={<Pill tone="warn">Delivered</Pill>} />
        </div>
      </Body>
      <T a="trips" />
    </>
  ),

  notifications: () => (
    <>
      <Header title="Notifications" back={p("home")} />
      <Body pad={false}>
        <div style={{ padding: "0 16px 6px" }}><Muted>Today</Muted></div>
        <ListItem to={p("trip")} icon={<MI.truck />} title="New trip from S. Kumar Traders" sub="OF-20418 · Nadu 8.2 t · deliver 12:40" />
        <ListItem to={p("pass")} icon={<MI.scan />} title="Gate 1 · slot 13:00" sub="Your QR pass is ready" />
        <div style={{ padding: "12px 16px 6px" }}><Muted>Earlier</Muted></div>
        <ListItem to={p("paid")} icon={<MI.wallet />} title="OF-20371 is paid" sub="Order closed · Thu 22 Oct" />
        <ListItem to={p("done")} icon={<MI.check />} title="Delivery completed · OF-20391" sub="Net 8,770 kg" />
      </Body>
    </>
  ),

  profile: () => (
    <>
      <Header title="Profile" />
      <Body>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar>NP</Avatar>
            <div style={{ flex: 1 }}><b>Nimal Perera</b><br /><Muted>Driver code DR-AMP-0221</Muted></div>
          </div>
          <Spacer h={8} /><Row l="Works for" r="S. Kumar Traders" /><Row l="Lorry" r="LB-4521 · 10 t" />
        </Card>
        <div className="m-list">
          <ListItem to={p("language")} icon={<MI.globe />} title="Language" sub="සිංහල" right="›" />
          <ListItem icon={<MI.pin />} title="Location sharing" sub="On during trips only" right={<span className="m-switch" />} />
          <ListItem icon={<MI.phone />} title="Call my retailer" sub="071 555 2380" right="›" />
          <ListItem icon={<MI.help />} title="Help & OryzaFlow support" right="›" />
          <ListItem to={p("splash")} icon={<MI.out />} title="Sign out" />
        </div>
      </Body>
      <T a="profile" />
    </>
  ),
};
