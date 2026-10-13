import type { ReactNode } from "react";
import { Avatar, Bar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, MapView, Muted, Pill, Row, Spacer, Stepper, Tabs } from "../kit";
import { MI } from "../micons";
import { Language, Login, Otp, Splash } from "./common";

const B = "/dealer";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["home", "⌂", "Home"], ["bookings", "▤", "Bookings"], ["payments", "◈", "Payments"], ["profile", "◉", "Profile"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const steps = ["Load", "Slot", "Lorry", "Confirm"];
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;

export const dealerScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Dealer" next={p("language")} sub="Sell paddy to mills with booked slots and guaranteed payment" />,
  language: () => <Language next={p("login")} />,
  login: () => <Login next={p("otp")} role="Dealer · முதலாளி" />,
  otp: () => <Otp next={p("register")} back={p("login")} />,

  register: () => (
    <>
      <Header title="Your details" sub="Registration · step 2 of 3" back={p("otp")} />
      <Body>
        <Stepper step={2} labels={["Personal", "Business", "Bank"]} />
        <Field label="Business name" value="S. Kumar Traders" />
        <Field label="Business registration no." value="BR/AM/2019/4471" />
        <div>
          <Lbl>Business registration photo</Lbl>
          <Spacer h={6} />
          <div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add">+</div><div /></div>
        </div>
        <Card tone="soft"><Row l="NIC verified" r={<Pill tone="ok">Done</Pill>} /></Card>
        <Grow />
        <Btn to={p("home")}>Next: bank details</Btn>
      </Body>
    </>
  ),

  home: () => (
    <>
      <Header title="Kumar 👋" sub="வணக்கம் · Today, 13 Oct" right={<><span className="m-icon">த</span><Bell /></>} />
      <Body>
        <Card tone="app" to={p("mill")}>
          <Lbl>Best price near you · Nadu</Lbl>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}><Big size={30}>LKR 128</Big><span style={{ opacity: 0.8 }}>/ kg</span></div>
          <Row l="Anchor Mill A · 18 km" r="≤15% moisture" />
        </Card>
        <Card to={p("tracking")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><b>Active · OF-20418</b><Pill tone="info">On route</Pill></div>
          <Spacer h={6} /><Bar pct={62} /><Spacer h={4} />
          <Muted>LB-4521 · ETA 10:40 · 8,200 kg</Muted>
        </Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><b>Mill demand today</b><Muted>3 mills</Muted></div>
        <div className="m-list">
          <ListItem to={p("mill")} icon={<MI.grain />} title="Anchor Mill A" sub="Samba · 18 t wanted · slots open" right={<>142<br /><Muted>LKR/kg</Muted></>} />
          <ListItem to={p("mill")} icon={<MI.grain />} title="Anchor Mill B" sub="Nadu · 25 t · slots open" right={<>126<br /><Muted>LKR/kg</Muted></>} />
        </div>
        <Grow />
        <Btn to={p("load")}>+ Book a delivery</Btn>
      </Body>
      <T a="home" />
    </>
  ),

  mill: () => (
    <>
      <Header title="Anchor Mill A" sub="18 km · Ampara" back={p("home")} />
      <Body>
        <Card tone="soft">
          <Lbl>Samba · price today</Lbl>
          <Big size={28}>LKR 142 <span style={{ fontSize: 14, color: "var(--ink-3)" }}>/ kg</span></Big>
          <Spacer h={6} />
          <Row l="Max moisture" r="14%" /><Row l="Min grade" r="A" /><Row l="Open until" r="20 Oct" />
        </Card>
        <Card>
          <Row l="Still wanted" r="18 of 40 t" />
          <Bar pct={55} />
        </Card>
        <div><b>Open slots today</b><Spacer h={6} /><Chips><Chip>11:00</Chip><Chip>13:00</Chip><Chip>15:00</Chip><Chip>16:00</Chip></Chips></div>
        <Card><Row l={<><MI.star s={14} /> Rating</>} r="4.7 · 212 deliveries" /><Row l={<><MI.clock s={14} /> Avg. payment</>} r="12 min after receipt" /></Card>
        <Grow />
        <Btn to={p("load")}>Book this mill</Btn>
      </Body>
    </>
  ),

  load: () => (
    <>
      <Header title="What are you sending?" sub="New booking" back={p("home")} />
      <Body>
        <Stepper step={1} labels={steps} />
        <div><Lbl>Paddy type</Lbl><Spacer h={6} /><Chips><Chip on>Samba</Chip><Chip>Nadu</Chip><Chip>Keeri Samba</Chip><Chip>Red</Chip></Chips></div>
        <div className="m-grid2"><Field label="Bags" value="164" /><Field label="Approx. weight" value="8,200" suffix="kg" /></div>
        <Field label="Pickup location" value="Field, Akkaraipattu Rd" prefix="📍" />
        <MapView h={110} progress={0} />
        <Field label="Pickup time" value="Today, 07:30" />
        <Grow />
        <Btn to={p("slot")}>Next: choose slot</Btn>
      </Body>
    </>
  ),

  slot: () => (
    <>
      <Header title="Choose mill slot" sub="New booking" back={p("load")} />
      <Body>
        <Stepper step={2} labels={steps} />
        <Card tone="soft"><Row l={<b>Anchor Mill A</b>} r="Samba · LKR 142" /><Muted>Travel ≈ 55 min from pickup</Muted></Card>
        <Chips><Chip on>Today</Chip><Chip>Tomorrow</Chip><Chip>Thu 15</Chip></Chips>
        <div className="m-grid3">
          {[["08:00", "full"], ["09:00", "full"], ["10:00", "full"], ["11:00", "on"], ["12:00", ""], ["13:00", ""], ["14:00", "full"], ["15:00", ""], ["16:00", ""]].map(([t, c]) => (
            <div key={t} className={`m-slot ${c}`}>{t}<small>{c === "full" ? "Full" : c === "on" ? "Selected" : "Open"}</small></div>
          ))}
        </div>
        <Muted>One lorry per gate per hour keeps the queue short.</Muted>
        <Grow />
        <Btn to={p("lorry")}>Next: choose lorry</Btn>
      </Body>
    </>
  ),

  lorry: () => (
    <>
      <Header title="Choose a lorry" sub="New booking" back={p("slot")} />
      <Body>
        <Stepper step={3} labels={steps} />
        <Card tone="soft" to={p("crew")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><b>LB-4521 · 10 t</b><Pill>Recommended</Pill></div>
          <Row l="Nimal P. · ★ 4.8" r="LKR 18,500" />
          <Muted>4 km away · can arrive 07:20</Muted>
        </Card>
        <Card to={p("crew")}><div style={{ display: "flex", justifyContent: "space-between" }}><b>NC-3320 · 12 t</b><span style={{ fontWeight: 800 }}>LKR 19,200</span></div><Muted>Saman K. · ★ 4.6 · 7 km</Muted></Card>
        <Card to={p("crew")}><div style={{ display: "flex", justifyContent: "space-between" }}><b>EP-1150 · 8 t</b><span style={{ fontWeight: 800 }}>LKR 17,900</span></div><Muted>Ravi T. · ★ 4.4 · 9 km</Muted></Card>
        <Btn kind="line" to={p("crew")}>I have my own lorry</Btn>
        <Grow />
        <Btn to={p("crew")}>Select LB-4521</Btn>
      </Body>
    </>
  ),

  crew: () => (
    <>
      <Header title="Loading crew" sub="Optional" back={p("lorry")} />
      <Body>
        <Stepper step={3} labels={steps} />
        <Card>
          <Lbl>How many loaders?</Lbl>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
            <span className="m-btn m-btn-line m-btn-sm">−</span><Big size={30}>4</Big><span className="m-btn m-btn-line m-btn-sm">+</span>
          </div>
        </Card>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Avatar>RK</Avatar><div><b>Rajan&apos;s crew</b><br /><Muted>Crew leader · ★ 4.9 · 2 km</Muted></div></div>
          <Spacer h={6} /><Row l="Fee" r="LKR 1,500 / worker" /><Row l="Arrives" r="07:20" />
        </Card>
        <Grow />
        <Btn kind="line" to={p("review")}>Skip, no crew needed</Btn>
        <Btn to={p("review")}>Next: review</Btn>
      </Body>
    </>
  ),

  review: () => (
    <>
      <Header title="Review booking" sub="New booking" back={p("crew")} />
      <Body>
        <Stepper step={4} labels={steps} />
        <Card>
          <Row l="Mill & slot" r="Anchor Mill A · 11:00" />
          <Row l="Paddy" r="Samba · 164 bags" />
          <Row l="Lorry" r="LB-4521 · Nimal P." />
          <Row l="Loading crew" r="4 workers" />
        </Card>
        <Card>
          <Row l="Est. paddy value" r="LKR 1,164,400" />
          <Row l="Transport" r="− 18,500" />
          <Row l="Loading crew" r="− 6,000" />
          <Row l="Booking fees" r="− 1,200" />
          <Row strong l="You receive (est.)" r="LKR 1,138,700" />
        </Card>
        <Card tone="soft"><div style={{ display: "flex", gap: 8 }}><MI.lock s={16} /><Muted>The mill&apos;s bank blocks the money now. It is released to you when the mill confirms receipt.</Muted></div></Card>
        <Grow />
        <Btn to={p("readings")}>Confirm booking</Btn>
      </Body>
    </>
  ),

  readings: () => (
    <>
      <Header title="Check readings" sub="OF-20418 · at loading" back={p("home")} />
      <Body>
        <Card tone="dark">
          <div style={{ display: "flex", justifyContent: "space-between" }}><Lbl>IoT reading · synced 07:44</Lbl><Pill tone="ok">Live</Pill></div>
          <Spacer h={6} />
          <div className="m-grid2">
            <div><Lbl>Weight</Lbl><Big size={24}>8,200 kg</Big></div>
            <div><Lbl>Moisture</Lbl><Big size={24}>14.2%</Big></div>
            <div><Lbl>Bags</Lbl><Big size={20}>164</Big></div>
            <div><Lbl>Grade</Lbl><Big size={20}>A</Big></div>
          </div>
        </Card>
        <Card>
          <Row l="Mill limit ≤ 14%" r={<Pill tone="warn">0.2 over</Pill>} />
          <Bar pct={96} tone="#d99a0b" />
          <Spacer h={4} /><Muted>The mill may deduct a little for extra moisture.</Muted>
        </Card>
        <Card><Row l="Device" r="Scale SC-118 · Probe MP-07" /><Row l="Loader" r="Rajan's crew" /></Card>
        <Grow />
        <Btn kind="line" to={p("issue")}>Reading looks wrong</Btn>
        <Btn to={p("tracking")}>Confirm & dispatch</Btn>
      </Body>
    </>
  ),

  tracking: () => (
    <>
      <Header title="On the way" sub="OF-20418 · Anchor Mill A" back={p("home")} />
      <Body>
        <MapView h={220} progress={0.62} />
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><Lbl>ETA at mill</Lbl><Big>10:40</Big></div>
            <div style={{ textAlign: "right" }}><Lbl>Distance</Lbl><Big size={20}>21 km</Big></div>
          </div>
        </Card>
        <Card>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Avatar>NP</Avatar><div style={{ flex: 1 }}><b>Nimal P.</b><br /><Muted>LB-4521 · driving score 92</Muted></div>
            <span className="m-icon" style={{ background: "var(--app)", color: "#fff", border: 0 }}><MI.phone s={16} /></span>
          </div>
        </Card>
        <Card tone="app" to={p("booking")}><Row l={<><MI.lock s={14} /> Payment</>} r="Blocked by bank" /></Card>
      </Body>
    </>
  ),

  booking: () => (
    <>
      <Header title="OF-20412" sub="Booking detail" back={p("bookings")} right={<Pill tone="ok">Received</Pill>} />
      <Body>
        <Card>
          <div className="m-timeline">
            {[["Booked", "Yesterday 18:10", 1], ["Loaded & dispatched", "07:45", 1], ["Arrived at mill", "10:02", 1], ["Receipt confirmed", "10:52", 1], ["Payment released", "10:53", 0]].map(([t, s, d]) => (
              <div key={t as string} className={`t ${d ? "done" : "cur"}`}><i /><div><b>{t}</b><span>{s}</span></div></div>
            ))}
          </div>
        </Card>
        <Card>
          <Row l={<b>Readings</b>} r={<Muted>sent → received</Muted>} />
          <Row l="Weight" r="9,100 → 9,060 kg" />
          <Row l="Moisture" r="13.9 → 14.1%" />
          <Row l="Difference" r={<Pill tone="ok">Within tolerance</Pill>} />
        </Card>
        <Grow />
        <div className="m-grid2"><Btn kind="line" to={p("issue")}>Raise issue</Btn><Btn kind="ghost" to={p("receipt")}>Receipt</Btn></div>
      </Body>
    </>
  ),

  bookings: () => (
    <>
      <Header title="My bookings" right={<Bell />} />
      <Body>
        <Chips><Chip on>Active · 2</Chip><Chip>Completed</Chip><Chip>Cancelled</Chip></Chips>
        <div className="m-list">
          <ListItem to={p("tracking")} icon={<MI.truck />} title="OF-20418 · Anchor Mill A" sub="Today 11:00 · 8,200 kg" right={<Pill tone="info">On route</Pill>} />
          <ListItem to={p("readings")} icon={<MI.truck />} title="OF-20431 · Anchor Mill B" sub="Tomorrow 09:00 · 7,000 kg" right={<Pill tone="idle">Booked</Pill>} />
        </div>
        <b>Earlier</b>
        <div className="m-list">
          <ListItem to={p("booking")} icon={<MI.check />} title="OF-20412 · Anchor Mill A" sub="Today · 9,060 kg" right={<Pill tone="ok">Paid</Pill>} />
          <ListItem to={p("booking")} icon={<MI.check />} title="OF-20391 · East Mill" sub="Yesterday · 8,770 kg" right={<Pill tone="ok">Paid</Pill>} />
          <ListItem to={p("booking")} icon={<MI.alert />} title="OF-20398 · Anchor Mill A" sub="Yesterday · 8,020 kg" right={<Pill tone="bad">Disputed</Pill>} />
        </div>
      </Body>
      <T a="bookings" />
    </>
  ),

  payments: () => (
    <>
      <Header title="Payments" right={<Bell />} />
      <Body>
        <div className="m-grid2">
          <Card tone="app"><Lbl>Received · Oct</Lbl><Big size={22}>LKR 4.2M</Big></Card>
          <Card><Lbl>Blocked (on the way)</Lbl><Big size={22}>LKR 1.1M</Big></Card>
        </div>
        <Card tone="soft"><Row l={<><MI.wallet s={14} /> Paid into</>} r="BOC · ****4471" /></Card>
        <b>History</b>
        <div className="m-list">
          <ListItem to={p("receipt")} icon={<MI.check />} title="OF-20412 · Anchor Mill A" sub="Today 10:53" right={<>1,141,560<br /><Pill tone="ok">Released</Pill></>} />
          <ListItem to={p("receipt")} icon={<MI.lock />} title="OF-20418 · Anchor Mill A" sub="Blocked 07:50" right={<>1,164,400<br /><Pill tone="info">Blocked</Pill></>} />
          <ListItem to={p("receipt")} icon={<MI.check />} title="OF-20391 · East Mill" sub="Yesterday" right={<>1,122,560<br /><Pill tone="ok">Released</Pill></>} />
        </div>
      </Body>
      <T a="payments" />
    </>
  ),

  receipt: () => (
    <>
      <Header title="Payment receipt" back={p("payments")} />
      <Body>
        <div className="m-center" style={{ gap: 6, padding: "8px 0" }}>
          <div className="m-success">✓</div>
          <Big size={30}>LKR 1,141,560</Big>
          <Pill tone="ok">Released to your bank</Pill>
        </div>
        <Card>
          <Row l="Booking" r="OF-20412" />
          <Row l="Mill" r="Anchor Mill A" />
          <Row l="Received weight" r="9,060 kg" />
          <Row l="Price" r="LKR 126 / kg" />
          <Row l="Bank" r="BOC ****4471" />
          <Row l="Reference" r="BOC-TX-88213" />
          <Row strong l="Paid" r="13 Oct 10:53" />
        </Card>
        <Grow />
        <Btn kind="ghost">Share PDF</Btn>
      </Body>
    </>
  ),

  issue: () => (
    <>
      <Header title="Raise an issue" sub="OF-20412" back={p("booking")} />
      <Body>
        <div><Lbl>What went wrong?</Lbl><Spacer h={6} /><Chips><Chip on>Weight</Chip><Chip>Moisture</Chip><Chip>Delay</Chip><Chip>Payment</Chip><Chip>Other</Chip></Chips></div>
        <Field label="Describe the problem" value="Mill weight is 280 kg less than loading weight." />
        <div><Lbl>Photos</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo tick" style={{ filter: "hue-rotate(40deg)" }} /><div className="m-photo add">+</div></div></div>
        <Card tone="warn"><Muted>The mill owner and OryzaFlow support will review within 24 hours. Readings and photos are attached automatically.</Muted></Card>
        <Grow />
        <Btn to={p("booking")}>Submit issue</Btn>
      </Body>
    </>
  ),

  notifications: () => (
    <>
      <Header title="Notifications" back={p("home")} />
      <Body pad={false}>
        <div style={{ padding: "0 16px 6px" }}><Muted>Today</Muted></div>
        <ListItem to={p("receipt")} icon={<MI.wallet />} title="Payment released · LKR 1,141,560" sub="OF-20412 · 10:53" />
        <ListItem to={p("tracking")} icon={<MI.truck />} title="LB-4521 left the field" sub="ETA Anchor Mill A 10:40" />
        <ListItem to={p("mill")} icon={<MI.grain />} title="New demand: Samba LKR 142" sub="Anchor Mill A · 40 t" />
        <div style={{ padding: "12px 16px 6px" }}><Muted>Earlier</Muted></div>
        <ListItem to={p("booking")} icon={<MI.alert />} title="Issue update on OF-20398" sub="Mill owner replied" />
        <ListItem to={p("bookings")} icon={<MI.check />} title="Booking OF-20431 accepted" sub="Anchor Mill B · tomorrow 09:00" />
      </Body>
    </>
  ),

  profile: () => (
    <>
      <Header title="Profile" />
      <Body>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar>SK</Avatar>
            <div style={{ flex: 1 }}><b>S. Kumar</b><br /><Muted>S. Kumar Traders</Muted></div>
            <Pill tone="ok">Verified</Pill>
          </div>
          <Spacer h={8} /><Row l="User code" r="DL-AMP-0418" />
        </Card>
        <div className="m-list">
          <ListItem icon={<MI.wallet />} title="Bank account" sub="BOC · ****4471" right="›" />
          <ListItem to={p("language")} icon={<MI.globe />} title="Language" sub="தமிழ்" right="›" />
          <ListItem to={p("notifications")} icon={<MI.bell />} title="Notifications" right="›" />
          <ListItem icon={<MI.help />} title="Help & support" right="›" />
          <ListItem to={p("splash")} icon={<MI.out />} title="Sign out" />
        </div>
      </Body>
      <T a="profile" />
    </>
  ),
};
