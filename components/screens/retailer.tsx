import type { ReactNode } from "react";
import { Avatar, Bar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, MapView, Muted, Pill, Row, Spacer, Stepper, Tabs } from "../kit";
import { MI } from "../micons";
import { Language, Login, Otp, Splash } from "./common";

// Sample data matches the mill dashboard: S. Kumar Traders (Akkaraipattu), order OF-20418 to Anchor Mill A.
const B = "/retailer";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["home", "⌂", "Home"], ["orders", "▤", "Orders"], ["inbox", "⇄", "Offers"], ["payments", "◈", "Money"], ["profile", "◉", "Me"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;
const Flex = ({ children, gap = 8 }: { children: ReactNode; gap?: number }) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap }}>{children}</div>;

export const retailerScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Retailer" next={p("language")} sub="Sell paddy to mills at a locked price and get paid on day 3" />,
  language: () => <Language next={p("login")} />,
  login: () => <Login next={p("otp")} role="Retailer · சில்லறை வியாபாரி" />,
  otp: () => <Otp next={p("register")} back={p("login")} />,

  register: () => (
    <>
      <Header title="Your details" sub="Registration · step 2 of 3" back={p("otp")} />
      <Body>
        <Stepper step={2} labels={["Personal", "Business", "Bank"]} />
        <Field label="Business name" value="S. Kumar Traders" />
        <Field label="Home location" value="Akkaraipattu · pin set on map" prefix="📍" />
        <MapView h={90} progress={0} />
        <Card tone="soft"><Row l="NIC 197812345V" r={<Pill tone="ok">Photo added</Pill>} /></Card>
        <Muted>OryzaFlow Admin checks your documents before you can book. Usually within one working day.</Muted>
        <Grow />
        <Btn to={p("home")}>Next: bank details</Btn>
      </Body>
    </>
  ),

  home: () => (
    <>
      <Header title="Kumar 👋" sub="வணக்கம் · Today's prices" right={<><span className="m-icon">த</span><Bell /></>} />
      <Body>
        <Card tone="app" to={p("board")}>
          <Lbl>Best price today · Nadu</Lbl>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}><Big size={30}>LKR 127</Big><span style={{ opacity: 0.8 }}>/ kg</span></div>
          <Row l="Mill name shown after booking" r="1 load left" />
        </Card>
        <div className="m-grid3">
          <Card to={p("board")} style={{ textAlign: "center", padding: "12px 6px" }}><MI.grain /><b style={{ display: "block", fontSize: 12 }}>Book a load</b></Card>
          <Card to={p("post")} style={{ textAlign: "center", padding: "12px 6px" }}><MI.box /><b style={{ display: "block", fontSize: 12 }}>Post stock</b></Card>
          <Card to={p("offer")} style={{ textAlign: "center", padding: "12px 6px" }}><MI.doc /><b style={{ display: "block", fontSize: 12 }}>Send offer</b></Card>
        </div>
        <Card to={p("tracking")}>
          <Flex><b>OF-20418 · Anchor Mill A</b><Pill tone="info">In transit</Pill></Flex>
          <Spacer h={6} /><Bar pct={62} /><Spacer h={4} />
          <Muted>LB-4521 · Nimal P. · Gate 1 · ETA 12:40</Muted>
        </Card>
        <Card tone="warn" to={p("request")}>
          <Flex><b>2 mill requests waiting</b><span>›</span></Flex>
          <Muted>Anchor Mill A wants 10 t Samba at LKR 141</Muted>
        </Card>
      </Body>
      <T a="home" />
    </>
  ),

  board: () => (
    <>
      <Header title="Price board" sub="Today · mill names hidden" back={p("home")} />
      <Body>
        <Chips><Chip on>Nadu</Chip><Chip>Samba</Chip><Chip>Keeri Samba</Chip><Chip>Red Nadu</Chip></Chips>
        <div className="m-list">
          <ListItem to={p("book")} icon={<MI.grain />} title="LKR 127 / kg" sub="Max moisture 14% · 1 load left" right={<Pill tone="ok">Book</Pill>} />
          <ListItem to={p("book")} icon={<MI.grain />} title="LKR 126 / kg" sub="Max moisture 15% · 2 loads left" right={<Pill tone="ok">Book</Pill>} />
          <ListItem to={p("book")} icon={<MI.grain />} title="LKR 125 / kg" sub="Max moisture 15% · 4 loads left" right={<Pill tone="ok">Book</Pill>} />
          <ListItem icon={<MI.lock />} title="LKR 124 / kg" sub="Max moisture 15% · full today" right={<Pill tone="idle">Full</Pill>} />
        </div>
        <Card tone="soft"><div style={{ display: "flex", gap: 8 }}><MI.lock s={16} /><Muted>You see the price, not the mill. The mill name is shown once your deposit is verified. If two mills offer the same price, the nearest mill gets the load.</Muted></div></Card>
      </Body>
    </>
  ),

  book: () => (
    <>
      <Header title="Book a load" sub="Price board" back={p("board")} />
      <Body>
        <Stepper step={1} labels={["Load", "Deposit", "Confirmed"]} />
        <Card tone="soft"><Flex><div><Lbl>Nadu · locked after deposit</Lbl><Big size={24}>LKR 126 / kg</Big></div><Pill tone="ok">2 loads left</Pill></Flex></Card>
        <div><Lbl>Paddy type</Lbl><Spacer h={6} /><Chips><Chip on>Wet</Chip><Chip>Dry</Chip></Chips></div>
        <Field label="Tons (one load up to 18.5 t)" value="9.25" suffix="t" focus />
        <Card>
          <Row l="Estimated value" r="LKR 1,165,500" />
          <Row l="Deposit now" r="LKR 10,000" />
          <Row l="OryzaFlow fee (at payment)" r="LKR 3,000" />
          <Muted>Final amount = net weight × price − quality deductions − fee.</Muted>
        </Card>
        <Grow />
        <Btn to={p("deposit")}>Book & pay deposit</Btn>
      </Body>
    </>
  ),

  deposit: () => (
    <>
      <Header title="Pay deposit" sub="OF-20436 · Booked" back={p("book")} />
      <Body>
        <Stepper step={2} labels={["Load", "Deposit", "Confirmed"]} />
        <div className="m-center" style={{ padding: "6px 0" }}><Lbl>Deposit</Lbl><Big size={30}>LKR 10,000</Big></div>
        <div><Lbl>How did you pay?</Lbl><Spacer h={6} /><Chips><Chip on>Bank transfer</Chip><Chip>Cash at office</Chip></Chips></div>
        <Field label="Transfer reference" value="BOC-55210384" />
        <div><Lbl>Slip photo</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add">+</div><div /></div></div>
        <Card tone="warn"><Muted>Free cancellation for 2 hours. After that, or if the 48-hour collection ends without loading, the deposit is kept. It is refunded after the order is paid.</Muted></Card>
        <Grow />
        <Btn to={p("confirmed")}>Submit deposit</Btn>
      </Body>
    </>
  ),

  confirmed: () => (
    <>
      <Header title="Order confirmed" sub="OF-20436" back={p("home")} />
      <Body>
        <Stepper step={3} labels={["Load", "Deposit", "Confirmed"]} />
        <div className="m-center" style={{ gap: 6, padding: "4px 0" }}>
          <div className="m-success">✓</div>
          <Pill tone="ok">Deposit verified</Pill>
        </div>
        <Card tone="app">
          <Lbl>Your mill</Lbl>
          <Big size={22}>Anchor Mill A</Big>
          <Row l="Ampara · 18 km" r="Gate given later" />
        </Card>
        <Card>
          <Row l="Nadu · Wet" r="9.25 t" />
          <Row l="Locked price" r="LKR 126 / kg" />
          <Row strong l="Collect by" r="in 47 h 52 min" />
        </Card>
        <Grow />
        <Btn to={p("collection")}>Start collecting</Btn>
      </Body>
    </>
  ),

  post: () => (
    <>
      <Header title="Post your stock" sub="Mills will send you requests" back={p("home")} />
      <Body>
        <div><Lbl>Paddy</Lbl><Spacer h={6} /><Chips><Chip>Wet</Chip><Chip on>Dry</Chip></Chips><Spacer h={6} /><Chips><Chip on>Nadu</Chip><Chip>Samba</Chip><Chip>Keeri Samba</Chip><Chip>Red Nadu</Chip></Chips></div>
        <div className="m-grid2"><Field label="Minimum tons" value="5" suffix="t" /><Field label="Maximum tons" value="10" suffix="t" /></div>
        <div className="m-grid2"><Field label="Your price" value="127" suffix="/kg" /><Field label="Moisture (approx.)" value="14" suffix="%" /></div>
        <Field label="Ready from" value="Tomorrow" />
        <Muted>Mills see your name, town and distance. The post ends in 7 days unless you renew it.</Muted>
        <Grow />
        <Btn to={p("inbox")}>Post to mills</Btn>
      </Body>
    </>
  ),

  offer: () => (
    <>
      <Header title="Send an offer" sub="Offer your paddy to mills" back={p("home")} />
      <Body>
        <div><Lbl>Send to</Lbl><Spacer h={4} />
          <div className="m-check done"><i>✓</i>Anchor Mill A · 18 km</div>
          <div className="m-check done"><i>✓</i>Eastern Rice Mills · 41 km</div>
          <div className="m-check"><i />Polonnaruwa Mill 3 · 96 km</div>
        </div>
        <div><Chips><Chip on>Samba</Chip><Chip>Nadu</Chip><Chip on>Dry</Chip><Chip>Wet</Chip></Chips></div>
        <div className="m-grid2"><Field label="Tons" value="12" suffix="t" /><Field label="Your price" value="143" suffix="/kg" /></div>
        <Field label="Delivery date" value="Tue 27 Oct" />
        <Muted>Each mill can accept, reject or counter once. No reply in 12 hours: the offer expires.</Muted>
        <Grow />
        <Btn to={p("inbox")}>Send offer</Btn>
      </Body>
    </>
  ),

  inbox: () => (
    <>
      <Header title="Requests & offers" right={<Bell />} />
      <Body>
        <Chips><Chip on>From mills · 2</Chip><Chip>Sent · 3</Chip><Chip>My posts · 2</Chip></Chips>
        <Card to={p("request")}>
          <Flex><b>Anchor Mill A</b><Pill tone="warn">New</Pill></Flex>
          <Row l="Samba · Dry · 10 t" r="LKR 141 / kg" />
          <Muted>On your post SP-298 (asking 141) · expires in 10 h</Muted>
        </Card>
        <Card to={p("request")}>
          <Flex><b>Eastern Rice Mills</b><Pill tone="info">Countered</Pill></Flex>
          <Row l="Samba · Dry · 12 t" r="You 143 → them 141" />
          <Muted>Your offer · expires in 7 h</Muted>
        </Card>
        <b style={{ fontSize: 13 }}>Earlier</b>
        <div className="m-list">
          <ListItem icon={<MI.check />} title="Anchor Mill A · Nadu 8.2 t" sub="Accepted · became OF-20418" right={<Pill tone="ok">Accepted</Pill>} />
          <ListItem icon={<MI.clock />} title="Anchor Mill B · Nadu 6 t" sub="No reply in 12 h" right={<Pill tone="idle">Expired</Pill>} />
        </div>
      </Body>
      <T a="inbox" />
    </>
  ),

  request: () => (
    <>
      <Header title="Request from mill" sub="On your post SP-298" back={p("inbox")} />
      <Body>
        <Card tone="soft"><Flex><div><b>Anchor Mill A</b><br /><Muted>Ampara · 18 km</Muted></div><Pill tone="warn">10 h left</Pill></Flex></Card>
        <Card>
          <Row l="Paddy" r="Samba · Dry" />
          <Row l="Tons (your post 6–12 t)" r="10 t" />
          <Row l="Your asking price" r="LKR 141" />
          <Row strong l="Mill offers" r="LKR 141 / kg" />
          <Row l="Delivery" r="Tomorrow" />
          <Row l="Estimated value" r="LKR 1,410,000" />
        </Card>
        <Muted>Accepting creates an order. Pay the deposit to confirm it.</Muted>
        <Grow />
        <div className="m-grid2"><Btn kind="line" to={p("inbox")}>Counter</Btn><Btn kind="ghost" to={p("inbox")}>Reject</Btn></div>
        <Btn to={p("deposit")}>Accept request</Btn>
      </Body>
    </>
  ),

  orders: () => (
    <>
      <Header title="My orders" right={<Bell />} />
      <Body>
        <Chips><Chip on>Active · 3</Chip><Chip>Payment · 2</Chip><Chip>Closed</Chip></Chips>
        <div className="m-list">
          <ListItem to={p("tracking")} icon={<MI.truck />} title="OF-20418 · Anchor Mill A" sub="Nadu 8.2 t · Gate 1 · ETA 12:40" right={<Pill tone="info">In transit</Pill>} />
          <ListItem to={p("collection")} icon={<MI.clock />} title="OF-20436 · Anchor Mill A" sub="Nadu 9.25 t · collect in 41 h" right={<Pill tone="warn">Collecting</Pill>} />
          <ListItem to={p("deposit")} icon={<MI.wallet />} title="OF-20440 · Eastern Rice Mills" sub="Keeri Samba 6 t · deposit due" right={<Pill tone="idle">Booked</Pill>} />
        </div>
        <b style={{ fontSize: 13 }}>Waiting on payment</b>
        <div className="m-list">
          <ListItem to={p("settlement")} icon={<MI.doc />} title="OF-20391 · Anchor Mill A" sub="Settlement ready · please check" right={<Pill tone="warn">Check</Pill>} />
          <ListItem to={p("confirm")} icon={<MI.wallet />} title="OF-20371 · Anchor Mill A" sub="Mill recorded payment" right={<Pill tone="info">Confirm</Pill>} />
        </div>
      </Body>
      <T a="orders" />
    </>
  ),

  collection: () => (
    <>
      <Header title="Collect paddy" sub="OF-20436 · Anchor Mill A" back={p("orders")} />
      <Body>
        <Card tone="dark">
          <Lbl>Time left to load</Lbl>
          <Big size={32}>41 h 12 min</Big>
          <Muted>Reminders at 24 h and 6 h left</Muted>
        </Card>
        <Card>
          <Row l="Collected" r="6.4 of 9.25 t" />
          <Bar pct={69} />
        </Card>
        <div className="m-list">
          <ListItem icon={<MI.user />} title="R. Selvam · Thirukkovil" sub="Today 08:10" right="2.8 t" />
          <ListItem icon={<MI.user />} title="K. Mohan · Alayadivembu" sub="Today 10:25" right="2.1 t" />
          <ListItem icon={<MI.user />} title="S. Ganesh · Akkaraipattu" sub="Today 11:40" right="1.5 t" />
        </div>
        <Btn kind="line">+ Add collection</Btn>
        <Grow />
        <Btn to={p("assign")}>Ready: assign lorry & driver</Btn>
      </Body>
    </>
  ),

  assign: () => (
    <>
      <Header title="Assign lorry & driver" sub="OF-20436 · 9.25 t" back={p("collection")} />
      <Body>
        <Lbl>Lorry</Lbl>
        <Card tone="soft"><Flex><b>LB-4521 · 10 t</b><Pill tone="ok">Selected</Pill></Flex></Card>
        <Card><Flex><b>EP-0912 · 12 t</b><Muted>Free today</Muted></Flex></Card>
        <Lbl>Driver</Lbl>
        <Card tone="soft"><div style={{ display: "flex", gap: 10, alignItems: "center" }}><Avatar>NP</Avatar><div style={{ flex: 1 }}><b>Nimal P.</b><br /><Muted>071 555 4521 · has the app</Muted></div><Pill tone="ok">✓</Pill></div></Card>
        <Card><div style={{ display: "flex", gap: 10, alignItems: "center" }}><Avatar>KS</Avatar><div style={{ flex: 1 }}><b>K. Sivam</b><br /><Muted>077 210 8833 · SMS only</Muted></div></div></Card>
        <a href={p("fleet")} style={{ color: "var(--app-deep)", fontWeight: 700, fontSize: 13 }}>+ Add a new driver</a>
        <Grow />
        <Btn to={p("tracking")}>Send trip to Nimal</Btn>
      </Body>
    </>
  ),

  tracking: () => (
    <>
      <Header title="On the way" sub="OF-20418 · Anchor Mill A" back={p("orders")} />
      <Body>
        <MapView h={200} progress={0.62} />
        <Card>
          <Flex>
            <div><Lbl>ETA at mill</Lbl><Big>12:40</Big></div>
            <div style={{ textAlign: "center" }}><Lbl>Gate</Lbl><Big size={22}>1</Big></div>
            <div style={{ textAlign: "right" }}><Lbl>Slot</Lbl><Big size={22}>13:00</Big></div>
          </Flex>
        </Card>
        <Card>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Avatar>NP</Avatar><div style={{ flex: 1 }}><b>Nimal P.</b><br /><Muted>LB-4521 · loaded 8.2 t</Muted></div>
            <span className="m-icon" style={{ background: "var(--app)", color: "#fff", border: 0 }}><MI.phone s={16} /></span>
          </div>
        </Card>
        <Btn kind="line" to={p("order")}>Order details</Btn>
      </Body>
    </>
  ),

  order: () => (
    <>
      <Header title="OF-20391" sub="Anchor Mill A · Nadu Dry" back={p("orders")} right={<Pill tone="warn">Settlement</Pill>} />
      <Body>
        <Card>
          <div className="m-timeline">
            {[["Confirmed", "21 Oct 09:12", 1], ["In collection", "21 Oct", 1], ["Loaded · Gate 1", "23 Oct 08:05", 1], ["Arrived · unloaded in 45 min", "23 Oct 10:55", 1], ["Quality check done", "23 Oct 15:20", 1], ["Settlement ready", "Today", 2], ["Paid", "By 26 Oct", 0]].map(([t, s, d]) => (
              <div key={t as string} className={`t ${d === 1 ? "done" : d === 2 ? "cur" : ""}`}><i /><div><b>{t}</b><span>{s}</span></div></div>
            ))}
          </div>
        </Card>
        <Card>
          <Row l="Gross / tare" r="15,060 / 6,290 kg" />
          <Row strong l="Net weight" r="8,770 kg" />
          <Row l="Locked price" r="LKR 128 / kg" />
        </Card>
        <Grow />
        <Btn to={p("settlement")}>View settlement</Btn>
      </Body>
    </>
  ),

  settlement: () => (
    <>
      <Header title="Settlement" sub="OF-20391 · approved by mill" back={p("order")} />
      <Body>
        <Card>
          <Row l="8,770 kg × LKR 128" r="1,122,560" />
          <Row l={<>Moisture 14.3% <Muted>(limit 14)</Muted></>} r="− 5,052" />
          <Row l={<>Foreign matter 1.2% <Muted>(limit 1)</Muted></>} r="− 2,245" />
          <Row l={<>Broken 3.1% <Muted>(limit 5)</Muted></>} r="—" />
          <Row l="OryzaFlow fee" r="− 3,000" />
          <Row strong l="You receive" r="LKR 1,112,263" />
        </Card>
        <Card tone="soft"><Row l={<><MI.clock s={14} /> Mill pays by</>} r="Mon 26 Oct (day 3)" /></Card>
        <Muted>Deposit of LKR 10,000 is refunded once you confirm the payment.</Muted>
        <Grow />
        <Btn kind="line" to={p("dispute")}>Dispute</Btn>
        <Btn to={p("payments")}>Accept settlement</Btn>
      </Body>
    </>
  ),

  dispute: () => (
    <>
      <Header title="Raise a dispute" sub="OF-20391" back={p("settlement")} />
      <Body>
        <div><Lbl>What is wrong?</Lbl><Spacer h={6} /><Chips><Chip>Weight</Chip><Chip on>Moisture</Chip><Chip>Other quality</Chip><Chip>Payment</Chip></Chips></div>
        <Field label="Your moisture reading" value="14.0" suffix="%" />
        <Field label="Note" value="Checked with my meter at loading: 14.0%." />
        <div><Lbl>Photos</Lbl><Spacer h={6} /><div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add">+</div><div /></div></div>
        <Card tone="warn"><Muted>OryzaFlow Admin reviews the mill&apos;s results and yours, usually within 24 hours. Payment waits until it is resolved.</Muted></Card>
        <Grow />
        <Btn to={p("orders")}>Submit dispute</Btn>
      </Body>
    </>
  ),

  payments: () => (
    <>
      <Header title="Money" right={<Bell />} />
      <Body>
        <div className="m-grid2">
          <Card tone="app"><Lbl>Due this week</Lbl><Big size={22}>LKR 2.2M</Big></Card>
          <Card><Lbl>Received · Oct</Lbl><Big size={22}>LKR 4.1M</Big></Card>
        </div>
        <Card tone="soft"><Row l={<><MI.wallet s={14} /> Paid into</>} r="BOC · ****4471" /></Card>
        <div className="m-list">
          <ListItem to={p("confirm")} icon={<MI.wallet />} title="OF-20371 · Anchor Mill A" sub="Mill paid · please confirm" right={<>1,086,106<br /><Pill tone="info">Confirm</Pill></>} />
          <ListItem to={p("settlement")} icon={<MI.clock />} title="OF-20391 · Anchor Mill A" sub="Pay by Mon 26 Oct" right={<>1,112,263<br /><Pill tone="warn">Due</Pill></>} />
          <ListItem icon={<MI.check />} title="OF-20354 · Eastern Rice Mills" sub="Received 17 Oct" right={<>984,310<br /><Pill tone="ok">Paid</Pill></>} />
        </div>
        <Btn kind="line" to={p("report")}>Monthly & yearly report</Btn>
      </Body>
      <T a="payments" />
    </>
  ),

  confirm: () => (
    <>
      <Header title="Confirm payment" sub="OF-20371" back={p("payments")} />
      <Body>
        <div className="m-center" style={{ gap: 6, padding: "6px 0" }}>
          <Lbl>Anchor Mill A paid you</Lbl>
          <Big size={30}>LKR 1,086,106</Big>
          <Pill tone="info">Payment recorded</Pill>
        </div>
        <Card>
          <Row l="Method" r="Bank transfer" />
          <Row l="Reference" r="COM-551930" />
          <Row l="Date" r="Thu 22 Oct" />
          <Row l="To" r="BOC ****4471" />
          <Row l="Deposit refund" r="LKR 10,000" />
        </Card>
        <Muted>Check your bank first. Confirming closes the order and tells your driver it is paid.</Muted>
        <Grow />
        <Btn kind="line" to={p("dispute")}>Not received yet</Btn>
        <Btn to={p("payments")}>Yes, I received it</Btn>
      </Body>
    </>
  ),

  report: () => (
    <>
      <Header title="Supply report" sub="What you sold to mills" back={p("payments")} />
      <Body>
        <Chips><Chip on>Monthly</Chip><Chip>Yearly</Chip></Chips>
        <div className="m-grid2">
          <Card tone="app"><Lbl>2026 so far</Lbl><Big size={22}>412 t</Big></Card>
          <Card><Lbl>Amount</Lbl><Big size={22}>LKR 52.6M</Big></Card>
        </div>
        <Card>
          <Lbl>Tons per month</Lbl>
          <div className="m-days">
            {[["May", 38], ["Jun", 52], ["Jul", 61], ["Aug", 74], ["Sep", 88], ["Oct", 46]].map(([m, v]) => (
              <div key={m as string} className={m === "Oct" ? "" : "dim"}><i style={{ height: `${(v as number)}%` }} />{m}</div>
            ))}
          </div>
        </Card>
        <Card>
          <Row l="Nadu" r="248 t" /><Row l="Samba" r="121 t" /><Row l="Keeri Samba" r="43 t" />
          <Row strong l="Top mill" r="Anchor Mill A · 61%" />
        </Card>
        <Grow />
        <Btn kind="ghost">Download PDF</Btn>
      </Body>
    </>
  ),

  fleet: () => (
    <>
      <Header title="Lorries & drivers" back={p("profile")} />
      <Body>
        <Lbl>Lorries</Lbl>
        <div className="m-list">
          <ListItem icon={<MI.truck />} title="LB-4521" sub="10 t · on trip OF-20418" />
          <ListItem icon={<MI.truck />} title="EP-0912" sub="12 t · free" />
        </div>
        <Lbl>Drivers</Lbl>
        <div className="m-list">
          <ListItem icon={<Avatar>NP</Avatar>} title="Nimal P." sub="071 555 4521 · app" right={<Pill tone="ok">Active</Pill>} />
          <ListItem icon={<Avatar>KS</Avatar>} title="K. Sivam" sub="077 210 8833 · SMS only" right={<Pill tone="idle">SMS</Pill>} />
        </div>
        <Card tone="soft">
          <Lbl>Invite a driver</Lbl>
          <Spacer h={4} />
          <Field label="Name" value="A. Rajan" />
          <Field label="Mobile" prefix="+94" value="76 330 1192" />
        </Card>
        <Btn>Send SMS invite</Btn>
      </Body>
    </>
  ),

  notifications: () => (
    <>
      <Header title="Notifications" back={p("home")} />
      <Body pad={false}>
        <div style={{ padding: "0 16px 6px" }}><Muted>Today</Muted></div>
        <ListItem to={p("request")} icon={<MI.doc />} title="Anchor Mill A wants 10 t Samba" sub="LKR 141 · expires in 10 h" />
        <ListItem to={p("tracking")} icon={<MI.truck />} title="LB-4521 loaded 8.2 t · Gate 1" sub="OF-20418 · ETA 12:40" />
        <ListItem to={p("settlement")} icon={<MI.wallet />} title="Settlement ready · OF-20391" sub="You receive LKR 1,112,263" />
        <div style={{ padding: "12px 16px 6px" }}><Muted>Earlier</Muted></div>
        <ListItem to={p("collection")} icon={<MI.clock />} title="24 hours left to load OF-20436" sub="6.4 of 9.25 t collected" />
        <ListItem to={p("confirmed")} icon={<MI.check />} title="Deposit verified · OF-20436" sub="Your mill: Anchor Mill A" />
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
            <div style={{ flex: 1 }}><b>S. Kumar</b><br /><Muted>S. Kumar Traders · Akkaraipattu</Muted></div>
            <Pill tone="ok">Verified</Pill>
          </div>
          <Spacer h={8} /><Row l="Retailer code" r="RT-AMP-0418" />
        </Card>
        <div className="m-list">
          <ListItem icon={<MI.wallet />} title="Bank account" sub="BOC · ****4471" right="›" />
          <ListItem icon={<MI.pin />} title="Home location" sub="Akkaraipattu · used to find the nearest mill" right="›" />
          <ListItem to={p("fleet")} icon={<MI.truck />} title="Lorries & drivers" sub="2 lorries · 2 drivers" right="›" />
          <ListItem to={p("language")} icon={<MI.globe />} title="Language" sub="தமிழ்" right="›" />
          <ListItem icon={<MI.help />} title="Help & support" right="›" />
          <ListItem to={p("splash")} icon={<MI.out />} title="Sign out" />
        </div>
      </Body>
      <T a="profile" />
    </>
  ),
};
