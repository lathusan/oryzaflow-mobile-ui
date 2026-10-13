import type { ReactNode } from "react";
import { Avatar, Bar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, MapView, Muted, Pill, QR, Row, Spacer, Stepper, Tabs } from "../kit";
import { MI } from "../micons";
import { Language, Login, Otp, Splash } from "./common";

const B = "/driver";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["home", "⌂", "Home"], ["trips", "▤", "Trips"], ["earnings", "◈", "Earnings"], ["profile", "◉", "Profile"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;

export const driverScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Driver" next={p("language")} sub="Loads without phone calls. Paid per trip." />,
  language: () => <Language next={p("login")} />,
  login: () => <Login next={p("otp")} role="Driver · லொறி ஓட்டுநர்" />,
  otp: () => <Otp next={p("register")} back={p("login")} />,

  register: () => (
    <>
      <Header title="Your lorry" sub="Registration · step 2 of 3" back={p("otp")} />
      <Body>
        <Stepper step={2} labels={["Driver", "Vehicle", "Documents"]} />
        <Field label="Vehicle number" value="LB-4521" />
        <div className="m-grid2"><Field label="Type" value="Lorry (6 wheel)" /><Field label="Capacity" value="10,000" suffix="kg" /></div>
        <div><Lbl>Lorry photos</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo tick" style={{ filter: "hue-rotate(160deg)" }} /><div className="m-photo add">+</div></div></div>
        <Field label="Owner" value="I am the owner" suffix="Change" />
        <Grow />
        <Btn to={p("home")}>Next: documents</Btn>
      </Body>
    </>
  ),

  home: () => (
    <>
      <Header title="Nimal" sub="LB-4521 · 10 t" right={<Bell />} />
      <Body>
        <Card tone="app">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><Big size={22}>You&apos;re online</Big><Muted>Receiving jobs near Akkaraipattu</Muted></div>
            <span className="m-switch" />
          </div>
        </Card>
        <div className="m-grid2">
          <Card><Lbl>Today&apos;s trips</Lbl><Big>2</Big></Card>
          <Card><Lbl>Today&apos;s earnings</Lbl><Big size={22}>LKR 36,200</Big></Card>
        </div>
        <Card tone="warn" to={p("offer")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><b>New job offer</b><Pill tone="warn">0:24</Pill></div>
          <Spacer h={4} />
          <Big size={24}>LKR 18,500</Big>
          <Muted>Akkaraipattu → Anchor Mill A · 42 km · 8.2 t</Muted>
        </Card>
        <b>Upcoming</b>
        <div className="m-list"><ListItem to={p("pickup")} icon={<MI.truck />} title="OF-20431 · Anchor Mill B" sub="Tomorrow 07:00 pickup" right={<Pill tone="idle">Booked</Pill>} /></div>
      </Body>
      <T a="home" />
    </>
  ),

  offer: () => (
    <>
      <Header title="Job offer" sub="Accept within 24 s" back={p("home")} />
      <Body>
        <Card tone="app"><Lbl>Fare</Lbl><Big size={34}>LKR 18,500</Big><Row l="Distance" r="42 km · ≈ 55 min" /></Card>
        <Card>
          <div className="m-timeline">
            <div className="t done"><i /><div><b>Pickup · 07:30</b><span>Field, Akkaraipattu Rd</span></div></div>
            <div className="t cur"><i /><div><b>Drop · slot 11:00</b><span>Anchor Mill A, Gate 1</span></div></div>
          </div>
        </Card>
        <Card><Row l="Load" r="Samba · 164 bags · ≈ 8,200 kg" /><Row l="Dealer" r="S. Kumar Traders" /><Row l="Loading crew" r="Booked · 4 workers" /></Card>
        <Bar pct={80} tone="#d99a0b" />
        <Grow />
        <div className="m-grid2"><Btn kind="line" to={p("home")}>Reject</Btn><Btn to={p("pickup")}>Accept</Btn></div>
      </Body>
    </>
  ),

  pickup: () => (
    <>
      <Header title="To pickup" sub="OF-20418 · 4 km" back={p("home")} />
      <Body>
        <MapView h={260} progress={0.3} />
        <Card>
          <Lbl>Pickup</Lbl><b>Field, Akkaraipattu Rd</b><br /><Muted>Near the temple junction · green gate</Muted>
          <Spacer h={8} />
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Avatar>SK</Avatar><div style={{ flex: 1 }}><b>S. Kumar</b><br /><Muted>Dealer</Muted></div>
            <span className="m-icon" style={{ background: "var(--app)", color: "#fff", border: 0 }}><MI.phone s={16} /></span>
          </div>
        </Card>
        <Grow />
        <Btn to={p("loading")}>I&apos;ve arrived</Btn>
      </Body>
    </>
  ),

  loading: () => (
    <>
      <Header title="Loading" sub="OF-20418 · at field" back={p("pickup")} />
      <Body>
        <Card>
          {[["Loading crew arrived", 1], ["Bags counted", 1], ["IoT reading synced", 1], ["Dealer confirmed reading", 0]].map(([t, d]) => (
            <div key={t as string} className={`m-check ${d ? "done" : ""}`}><i>{d ? "✓" : ""}</i>{t}</div>
          ))}
        </Card>
        <Card tone="soft">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><Lbl>Bags loaded</Lbl><Big size={30}>158 / 164</Big></div>
            <div style={{ display: "flex", gap: 6 }}><span className="m-btn m-btn-line m-btn-sm">−</span><span className="m-btn m-btn-line m-btn-sm">+</span></div>
          </div>
          <Spacer h={6} /><Bar pct={96} />
        </Card>
        <Card><Row l="Weight (IoT)" r="8,200 kg" /><Row l="Moisture" r="14.2%" /></Card>
        <Grow />
        <Btn to={p("photos")}>Next: photo proof</Btn>
      </Body>
    </>
  ),

  photos: () => (
    <>
      <Header title="Photo proof" sub="At least 2 photos" back={p("loading")} />
      <Body>
        <div className="m-grid2">
          <div className="m-photo tick" />
          <div className="m-photo tick" style={{ filter: "hue-rotate(25deg) brightness(.9)" }} />
          <div className="m-photo add"><MI.cam s={26} /></div>
          <div className="m-photo add">+</div>
        </div>
        <Field label="Bag count" value="164" />
        <Field label="Note (optional)" placeholder="e.g. 2 bags slightly wet" />
        <Card tone="soft"><Row l="Upload" r={<Pill tone="ok">2 of 2 uploaded</Pill>} /></Card>
        <Grow />
        <Btn to={p("trip")}>Start trip to mill</Btn>
      </Body>
    </>
  ),

  trip: () => (
    <>
      <Header title="To Anchor Mill A" sub="Slot 11:00 · Gate 1" back={p("photos")} />
      <Body>
        <MapView h={250} progress={0.62} />
        <div className="m-grid3">
          <Card><Lbl>ETA</Lbl><Big size={20}>10:40</Big></Card>
          <Card><Lbl>Speed</Lbl><Big size={20}>48</Big><Muted>km/h</Muted></Card>
          <Card><Lbl>Score</Lbl><Big size={20}>92</Big></Card>
        </div>
        <Card tone="warn"><div style={{ display: "flex", gap: 8, alignItems: "center" }}><MI.alert s={16} /><span style={{ fontWeight: 700 }}>Harsh braking at 08:52</span></div><Muted>Drive smoothly to protect the load and your score.</Muted></Card>
        <Grow />
        <Btn to={p("gate")}>Arrived at mill</Btn>
      </Body>
    </>
  ),

  gate: () => (
    <>
      <Header title="Gate check-in" sub="Show this to the mill worker" back={p("trip")} />
      <Body>
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: 20 }}>
          <QR size={190} />
          <Big size={22}>OF-20418</Big>
          <Muted>LB-4521 · Nimal P.</Muted>
        </Card>
        <div className="m-grid2">
          <Card tone="soft"><Lbl>Gate</Lbl><Big>1</Big></Card>
          <Card tone="soft"><Lbl>Queue</Lbl><Big>2nd</Big></Card>
        </div>
        <Grow />
        <Btn kind="line" to={p("complete")}>Simulate: receipt confirmed</Btn>
      </Body>
    </>
  ),

  complete: () => (
    <>
      <Header title="Trip complete" />
      <Body>
        <div className="m-center" style={{ gap: 8, padding: "10px 0" }}>
          <div className="m-success">✓</div>
          <Big size={22}>Well done, Nimal!</Big>
          <Muted>Paddy received at Anchor Mill A</Muted>
        </div>
        <Card tone="app"><Lbl>You earned</Lbl><Big size={32}>LKR 18,500</Big><Muted>Paid to your bank within 24 h</Muted></Card>
        <div className="m-grid3">
          <Card><Lbl>Distance</Lbl><b>42 km</b></Card>
          <Card><Lbl>Time</Lbl><b>58 min</b></Card>
          <Card><Lbl>Score</Lbl><b>92</b></Card>
        </div>
        <Card><Lbl>Rate the dealer</Lbl><div style={{ fontSize: 24, color: "#f4b740", letterSpacing: 4 }}>★★★★★</div></Card>
        <Grow />
        <Btn to={p("home")}>Back online</Btn>
      </Body>
    </>
  ),

  trips: () => (
    <>
      <Header title="My trips" right={<Bell />} />
      <Body>
        <Chips><Chip on>Upcoming · 1</Chip><Chip>Completed</Chip></Chips>
        <div className="m-list"><ListItem to={p("offer")} icon={<MI.truck />} title="OF-20431 · Anchor Mill B" sub="Tomorrow 07:00" right={<Pill tone="idle">Booked</Pill>} /></div>
        <b>Completed</b>
        <div className="m-list">
          <ListItem to={p("complete")} icon={<MI.check />} title="OF-20418 · Anchor Mill A" sub="Today · 42 km" right="18,500" />
          <ListItem to={p("complete")} icon={<MI.check />} title="OF-20405 · East Mill" sub="Today · 38 km" right="17,700" />
          <ListItem to={p("complete")} icon={<MI.check />} title="OF-20377 · Anchor Mill A" sub="Yesterday · 45 km" right="19,100" />
          <ListItem to={p("complete")} icon={<MI.check />} title="OF-20360 · Anchor Mill B" sub="11 Oct · 30 km" right="15,400" />
        </div>
      </Body>
      <T a="trips" />
    </>
  ),

  earnings: () => (
    <>
      <Header title="Earnings" right={<Bell />} />
      <Body>
        <Card tone="app"><Lbl>This week</Lbl><Big size={30}>LKR 142,600</Big><Muted>9 trips · 362 km</Muted></Card>
        <Card>
          <Lbl>Per day (LKR thousand)</Lbl>
          <div className="m-days">
            {[["M", 34], ["T", 19], ["W", 38], ["T", 15], ["F", 0], ["S", 0], ["S", 0]].map(([d, v], i) => (
              <div key={i} className={i > 3 ? "dim" : ""}><span>{v || ""}</span><i style={{ height: `${Math.max(4, ((v as number) / 40) * 80)}%` }} />{d}</div>
            ))}
          </div>
        </Card>
        <b>Payouts</b>
        <div className="m-list">
          <ListItem icon={<MI.wallet />} title="Payout to BOC ****2290" sub="Mon 13 Oct" right={<>36,200<br /><Pill tone="ok">Paid</Pill></>} />
          <ListItem icon={<MI.wallet />} title="Payout to BOC ****2290" sub="Sun 12 Oct" right={<>34,800<br /><Pill tone="ok">Paid</Pill></>} />
        </div>
      </Body>
      <T a="earnings" />
    </>
  ),

  vehicle: () => (
    <>
      <Header title="Vehicle & documents" back={p("profile")} />
      <Body>
        <Card tone="soft"><div style={{ display: "flex", gap: 10, alignItems: "center" }}><span className="m-li-ic"><MI.truck /></span><div><b>LB-4521</b><br /><Muted>6 wheel lorry · 10,000 kg</Muted></div></div></Card>
        <div className="m-list">
          <ListItem icon={<MI.doc />} title="Driving licence" sub="Expires 2029" right={<Pill tone="ok">Valid</Pill>} />
          <ListItem icon={<MI.doc />} title="Revenue licence" sub="Expires 30 Oct 2026" right={<Pill tone="warn">17 days</Pill>} />
          <ListItem icon={<MI.doc />} title="Insurance" sub="Expires Mar 2027" right={<Pill tone="ok">Valid</Pill>} />
          <ListItem icon={<MI.doc />} title="Emission test" sub="Expired 2 Oct" right={<Pill tone="bad">Expired</Pill>} />
        </div>
        <Card tone="bad"><Muted>Expired documents stop new job offers. Upload the new emission certificate.</Muted></Card>
        <Grow />
        <Btn>Upload document</Btn>
      </Body>
    </>
  ),

  notifications: () => (
    <>
      <Header title="Notifications" back={p("home")} />
      <Body pad={false}>
        <ListItem to={p("offer")} icon={<MI.bolt />} title="New job offer · LKR 18,500" sub="Akkaraipattu → Anchor Mill A" />
        <ListItem to={p("earnings")} icon={<MI.wallet />} title="Payout sent · LKR 36,200" sub="BOC ****2290" />
        <ListItem to={p("vehicle")} icon={<MI.doc />} title="Revenue licence expires soon" sub="17 days left" />
        <ListItem to={p("trips")} icon={<MI.clock />} title="Tomorrow: pickup at 07:00" sub="OF-20431 · Anchor Mill B" />
      </Body>
    </>
  ),

  profile: () => (
    <>
      <Header title="Profile" />
      <Body>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar>NP</Avatar><div style={{ flex: 1 }}><b>Nimal Perera</b><br /><Muted>★ 4.8 · 312 trips</Muted></div><Pill tone="ok">Verified</Pill>
          </div>
          <Spacer h={8} /><Row l="Driver code" r="DR-AMP-1102" /><Row l="Owner" r="Self" />
        </Card>
        <div className="m-list">
          <ListItem to={p("vehicle")} icon={<MI.truck />} title="Vehicle & documents" sub="1 needs attention" right="›" />
          <ListItem to={p("language")} icon={<MI.globe />} title="Language" sub="සිංහල" right="›" />
          <ListItem to={p("notifications")} icon={<MI.bell />} title="Notifications" right="›" />
          <ListItem icon={<MI.help />} title="Help & SOS" sub="24/7 support line" right="›" />
          <ListItem to={p("splash")} icon={<MI.out />} title="Sign out" />
        </div>
      </Body>
      <T a="profile" />
    </>
  ),
};
