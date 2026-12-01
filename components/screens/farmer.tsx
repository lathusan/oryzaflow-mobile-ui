import type { ReactNode } from "react";
import { Avatar, Bar, Big, Body, Btn, Card, Chip, Chips, Field, Grow, Header, Lbl, ListItem, MapView, Muted, Pill, Row, Spacer, Stepper, Tabs } from "../kit";
import { MI } from "../micons";
import { Language, Login, Otp, Splash } from "./common";

// Sample farmer: R. Selvam of Thirukkovil, who sells to S. Kumar Traders (the retailer in the Retailer app).
const B = "/farmer";
const p = (s: string) => `${B}/${s}/`;
const tabs: [string, string, string][] = [["home", "⌂", "Home"], ["lands", "▦", "Farm"], ["listings", "⇄", "Sell"], ["earnings", "◈", "Money"], ["profile", "◉", "Me"]];
const T = ({ a }: { a: string }) => <Tabs items={tabs} active={a} base={B} />;
const Bell = () => <a href={p("notifications")} className="m-icon" aria-label="Notifications"><MI.bell s={16} /><span className="m-dot" /></a>;
const Flex = ({ children }: { children: ReactNode }) => <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>{children}</div>;
const Tile = ({ to, icon, label }: { to: string; icon: ReactNode; label: string }) => (
  <Card to={to} style={{ textAlign: "center", padding: "12px 6px" }}>{icon}<b style={{ display: "block", fontSize: 12 }}>{label}</b></Card>
);

export const farmerScreens: Record<string, () => ReactNode> = {
  splash: () => <Splash appName="Farmer" next={p("language")} sub="Your lands, crops and sprays in one place. Sell at your own price." />,
  language: () => <Language next={p("login")} />,
  login: () => <Login next={p("otp")} role="Farmer · விவசாயி · ගොවියා" />,
  otp: () => <Otp next={p("register")} back={p("login")} />,

  register: () => (
    <>
      <Header title="Where do you farm?" sub="Registration · step 2 of 3" back={p("otp")} />
      <Body>
        <Stepper step={2} labels={["Personal", "Location", "Bank"]} />
        <div className="m-grid2"><Field label="Village" value="Thirukkovil" /><Field label="District" value="Ampara" /></div>
        <Field label="GN division" value="Thirukkovil 02" />
        <Field label="Agrarian Services Centre" value="Thirukkovil ASC" />
        <Field label="Farmer registration no. (optional)" placeholder="If you have one" />
        <MapView h={90} progress={0} />
        <Muted>Your home pin helps retailers nearby find your paddy. Your exact location is shown only after you accept an offer.</Muted>
        <Grow />
        <Btn to={p("home")}>Next: how you get paid</Btn>
      </Body>
    </>
  ),

  home: () => (
    <>
      <Header title="Selvam 👋" sub="வணக்கம் · Maha 2026/27" right={<><span className="m-icon">த</span><Bell /></>} />
      <Body>
        <Card tone="app" to={p("crop")}>
          <Flex><Lbl>Next harvest · Kulam field</Lbl><Pill tone="app">Samba</Pill></Flex>
          <Big size={28}>in 66 days</Big>
          <Row l="Around 5 Feb · 3 acres" r="≈ 5.4 t expected" />
        </Card>
        <Card tone="warn" to={p("offer")}>
          <Flex><b>2 offers for your Nadu</b><span>›</span></Flex>
          <Muted>Best: S. Kumar Traders · LKR 117 / kg</Muted>
        </Card>
        <div className="m-grid3">
          <Tile to={p("spray")} icon={<MI.drop />} label="Add spray" />
          <Tile to={p("sell")} icon={<MI.grain />} label="Sell paddy" />
          <Tile to={p("land")} icon={<MI.map />} label="Add land" />
        </div>
        <Card to={p("prices")}>
          <Flex><div><Lbl>Retailers nearby pay · Nadu</Lbl><Big size={20}>LKR 115–120 / kg</Big></div><MI.chart /></Flex>
        </Card>
        <Card tone="soft" to={p("weather")}>
          <Flex><span>🌧 Rain today, 18 mm</span><Pill tone="warn">Don&apos;t spray</Pill></Flex>
        </Card>
      </Body>
      <T a="home" />
    </>
  ),

  lands: () => (
    <>
      <Header title="My lands" right={<Bell />} />
      <Body>
        <div className="m-grid2">
          <Card tone="app"><Lbl>Total land</Lbl><Big size={24}>4.5 acres</Big></Card>
          <Card><Lbl>Growing now</Lbl><Big size={24}>2 crops</Big></Card>
        </div>
        <Card to={p("crop")}>
          <Flex><b>Kulam field</b><Pill tone="ok">Owned</Pill></Flex>
          <Row l="3 acres · tank water · clay loam" r="" />
          <Row l="Now" r="Samba · 50 days" />
        </Card>
        <Card to={p("crop")}>
          <Flex><b>Rain field</b><Pill tone="info">Leased</Pill></Flex>
          <Row l="1.5 acres · rain-fed · sandy loam" r="" />
          <Row l="Now" r="Nadu · 42 days" />
        </Card>
        <Btn kind="line" to={p("land")}>+ Add land</Btn>
        <Btn kind="ghost" to={p("crops")}>Crops each season</Btn>
      </Body>
      <T a="lands" />
    </>
  ),

  land: () => (
    <>
      <Header title="Add land" back={p("lands")} />
      <Body>
        <Field label="Land name" value="Kulam field" />
        <div className="m-grid2"><Field label="Area" value="3" focus /><Field label="Unit" value="acres" suffix="▾" /></div>
        <Muted>= 480 perches · 1.21 hectares</Muted>
        <div><Lbl>This land is</Lbl><Spacer h={6} /><Chips><Chip on>Owned</Chip><Chip>Leased</Chip><Chip>Shared</Chip></Chips></div>
        <div><Lbl>Water</Lbl><Spacer h={6} /><Chips><Chip on>Tank</Chip><Chip>Canal</Chip><Chip>Rain-fed</Chip><Chip>Well</Chip></Chips></div>
        <Field label="Soil" value="Clay loam" suffix="▾" />
        <MapView h={100} progress={0} />
        <Btn kind="ghost">Walk the boundary to measure</Btn>
        <Grow />
        <Btn to={p("lands")}>Save land</Btn>
      </Body>
    </>
  ),

  crops: () => (
    <>
      <Header title="Crops each season" back={p("lands")} />
      <Body>
        <div><Lbl>How many times a year do you plant?</Lbl><Spacer h={6} /><Chips><Chip>Once</Chip><Chip on>Twice · Maha + Yala</Chip><Chip>3 times</Chip></Chips></div>
        <Chips><Chip on>Maha 2026/27</Chip><Chip>Yala 2027</Chip><Chip>Yala 2026</Chip></Chips>
        <div className="m-list">
          <ListItem to={p("crop")} icon={<MI.grain />} title="Kulam field · Samba" sub="Planted 12 Oct · harvest ≈ 5 Feb" right="5.4 t" />
          <ListItem to={p("crop")} icon={<MI.grain />} title="Rain field · Nadu" sub="Planted 20 Oct · harvest ≈ 25 Jan" right="2.7 t" />
        </div>
        <Card tone="soft"><Row l="Expected this season" r={<b>8.1 t</b>} /><Row l="Last Maha (actual)" r="7.6 t" /></Card>
        <Grow />
        <Btn kind="line">Plan Yala 2027</Btn>
      </Body>
      <T a="lands" />
    </>
  ),

  crop: () => (
    <>
      <Header title="Samba · Kulam field" sub="Maha 2026/27 · 3 acres" back={p("crops")} />
      <Body>
        <Card>
          <Row l="Crop" r="Paddy · Samba" />
          <Row l="Seed" r="Certified · 90 kg" />
          <Row l="Planted" r="12 Oct 2026" />
          <Row strong l="Expected yield" r="≈ 5.4 t" />
        </Card>
        <Card>
          <div className="m-timeline">
            {[["Planted", "12 Oct", 1], ["Tillering", "From 2 Nov", 1], ["Flowering", "≈ early Jan", 2], ["Harvest", "≈ 5 Feb", 0]].map(([t, s, d]) => (
              <div key={t as string} className={`t ${d === 1 ? "done" : d === 2 ? "cur" : ""}`}><i /><div><b>{t}</b><span>{s}</span></div></div>
            ))}
          </div>
        </Card>
        <Lbl>Sprays & fertilizer on this crop</Lbl>
        <div className="m-list">
          <ListItem to={p("sprays")} icon={<MI.drop />} title="Insecticide · 24 Nov" sub="Safe to harvest from 8 Dec" right={<Pill tone="warn">7 days</Pill>} />
          <ListItem to={p("sprays")} icon={<MI.box />} title="Urea · 2 Nov" sub="Fertilizer · 25 kg / acre" right={<Pill tone="ok">OK</Pill>} />
        </div>
        <Grow />
        <Btn kind="line" to={p("spray")}>+ Add spray or fertilizer</Btn>
        <Btn to={p("sell")}>Record harvest & sell</Btn>
      </Body>
    </>
  ),

  sprays: () => (
    <>
      <Header title="Pesticide & fertilizer" back={p("crop")} />
      <Body>
        <Chips><Chip on>All</Chip><Chip>Pesticide</Chip><Chip>Weedicide</Chip><Chip>Fertilizer</Chip></Chips>
        <Card>
          <Flex><b>Insecticide · Imidacloprid</b><Pill tone="warn">Wait</Pill></Flex>
          <Row l="Kulam field · Samba" r="24 Nov" />
          <Row l="Brown planthopper · dose as on label" r="" />
          <Row strong l="Safe to harvest from" r="8 Dec" />
        </Card>
        <Card>
          <Flex><b>Weedicide · MCPA</b><Pill tone="ok">Safe</Pill></Flex>
          <Row l="Rain field · Nadu" r="7 Nov" />
          <Row l="Safe to harvest from" r="5 Dec" />
        </Card>
        <Card>
          <Flex><b>Fertilizer · Urea</b><Pill tone="ok">Done</Pill></Flex>
          <Row l="Kulam field · 25 kg / acre" r="2 Nov" />
        </Card>
        <Muted>Retailers and mills see this record when they buy your paddy.</Muted>
        <Grow />
        <Btn to={p("spray")}>+ Add record</Btn>
      </Body>
    </>
  ),

  spray: () => (
    <>
      <Header title="Add spray record" back={p("sprays")} />
      <Body>
        <Chips><Chip on>Pesticide</Chip><Chip>Weedicide</Chip><Chip>Fungicide</Chip><Chip>Fertilizer</Chip></Chips>
        <Field label="Product (or scan the label)" value="Insecticide · Imidacloprid" suffix="📷" />
        <div className="m-grid2"><Field label="Land and crop" value="Kulam · Samba" suffix="▾" /><Field label="Date" value="Today" /></div>
        <Field label="Dose per acre" value="as on the label" />
        <Field label="Wait before harvest (from label)" value="14" suffix="days" focus />
        <Row l="Safe to harvest from" r={<Pill tone="warn">15 Dec</Pill>} />
        <div className="m-grid3"><div className="m-photo tick" /><div className="m-photo add">+</div><Muted>Label photo</Muted></div>
        <Grow />
        <Btn to={p("sprays")}>Save record</Btn>
      </Body>
    </>
  ),

  sell: () => (
    <>
      <Header title="Sell paddy" sub="Retailers nearby will see this" back={p("home")} />
      <Body>
        <Chips><Chip on>Nadu</Chip><Chip>Samba</Chip><Chip>Keeri Samba</Chip><Chip>Basmati</Chip><Chip>More ▾</Chip></Chips>
        <div className="m-grid2"><Field label="Paddy" value="Dry" suffix="▾" /><Field label="How much" value="2.1" suffix="tons" /></div>
        <div><Lbl>Set your price</Lbl><Spacer h={6} /><Chips><Chip on>Per kg</Chip><Chip>Per ton</Chip></Chips></div>
        <Field label="Price per kg" value="118" prefix="LKR" focus />
        <Card tone="soft">
          <Row l="= per ton" r="LKR 118,000" />
          <Row strong l="You could get" r="LKR 247,800" />
          <Row l="Ready · pickup" r="Tomorrow · at home" />
          <Muted>Nearby retailers pay LKR 115–120 / kg</Muted>
        </Card>
        <Flex><Muted>Spray record attached · safe since 5 Dec</Muted><Pill tone="ok">Safe</Pill></Flex>
        <Grow />
        <Btn to={p("listings")}>Post for sale</Btn>
      </Body>
    </>
  ),

  listings: () => (
    <>
      <Header title="My paddy for sale" right={<Bell />} />
      <Body>
        <Chips><Chip on>Open · 1</Chip><Chip>Sold · 4</Chip><Chip>Closed</Chip></Chips>
        <Card>
          <Flex><b>Nadu · Dry · 2.1 t</b><Pill tone="app">Open</Pill></Flex>
          <Row l="Your price" r="LKR 118 / kg" />
          <Row l="Seen by" r="9 retailers" />
        </Card>
        <Lbl>Offers</Lbl>
        <div className="m-list">
          <ListItem to={p("offer")} icon={<Avatar>SK</Avatar>} title="S. Kumar Traders" sub="Akkaraipattu · 14 km · pickup tomorrow" right={<>117 / kg<br /><Pill tone="warn">New</Pill></>} />
          <ListItem to={p("offer")} icon={<Avatar>UP</Avatar>} title="Uhana Paddy Stores" sub="Uhana · 38 km · pickup Thu" right={<>116 / kg<br /><Pill tone="warn">New</Pill></>} />
        </div>
        <Btn kind="ghost">Change price or pause</Btn>
      </Body>
      <T a="listings" />
    </>
  ),

  offer: () => (
    <>
      <Header title="Offer for your Nadu" back={p("listings")} />
      <Body>
        <Card tone="soft"><div style={{ display: "flex", gap: 10, alignItems: "center" }}><Avatar>SK</Avatar><div style={{ flex: 1 }}><b>S. Kumar Traders</b><br /><Muted>Akkaraipattu · 14 km · ★ 4.6 · bought from you 3 times</Muted></div></div></Card>
        <Card>
          <Row l="Your price" r="LKR 118 / kg" />
          <Row strong l="Their offer" r="LKR 117 / kg" />
          <Row l="Per ton" r="LKR 117,000" />
          <Row l="Tons" r="2.1 t" />
          <Row l="Pickup" r="Tomorrow 8:00 · at home" />
          <Row strong l="Estimated amount" r="LKR 245,700" />
        </Card>
        <Muted>Final amount uses the weight at pickup. Offer ends in 22 hours.</Muted>
        <Grow />
        <div className="m-grid2"><Btn kind="line">Counter</Btn><Btn kind="ghost" to={p("listings")}>Reject</Btn></div>
        <Btn to={p("sale")}>Accept offer</Btn>
      </Body>
    </>
  ),

  sale: () => (
    <>
      <Header title="Sale to S. Kumar Traders" sub="Yala 2026 · Nadu" back={p("earnings")} right={<Pill tone="info">Weighed</Pill>} />
      <Body>
        <Card>
          <div className="m-timeline">
            {[["Agreed · LKR 116 / kg", "14 Oct", 1], ["Picked up from home", "16 Oct 08:10", 1], ["Weighed: 2,800 kg · moisture 15.2%", "16 Oct 08:25", 1], ["Payment", "Bank transfer recorded", 2]].map(([t, s, d]) => (
              <div key={t as string} className={`t ${d === 1 ? "done" : d === 2 ? "cur" : ""}`}><i /><div><b>{t}</b><span>{s}</span></div></div>
            ))}
          </div>
        </Card>
        <Card>
          <Row l="2,800 kg × LKR 116" r="324,800" />
          <Row strong l="You receive" r="LKR 324,800" />
          <Row l="Paid by" r="Bank transfer · BOC-77120" />
        </Card>
        <Muted>Check your bank, then confirm.</Muted>
        <Grow />
        <Btn kind="line">Report a problem</Btn>
        <Btn to={p("earnings")}>Yes, I received it</Btn>
      </Body>
    </>
  ),

  earnings: () => (
    <>
      <Header title="Sales" right={<Bell />} />
      <Body>
        <Chips><Chip on>Yala 2026</Chip><Chip>Maha 2025/26</Chip><Chip>Year</Chip></Chips>
        <div className="m-grid2">
          <Card tone="app"><Lbl>Income</Lbl><Big size={22}>LKR 1.11M</Big></Card>
          <Card><Lbl>Sold</Lbl><Big size={22}>9.6 t</Big></Card>
        </div>
        <Card>
          <Row l="Average price" r="LKR 116 / kg" />
          <Lbl>Tons sold per month</Lbl>
          <div className="m-days">
            {[["Jul", 0], ["Aug", 22], ["Sep", 58], ["Oct", 100], ["Nov", 18]].map(([m, v]) => (
              <div key={m as string} className={m === "Oct" ? "" : "dim"}><i style={{ height: `${Math.max(4, v as number)}%` }} />{m}</div>
            ))}
          </div>
        </Card>
        <div className="m-list">
          <ListItem to={p("sale")} icon={<Avatar>SK</Avatar>} title="S. Kumar Traders" sub="3 sales · 6.9 t" right={<Pill tone="info">1 to confirm</Pill>} />
          <ListItem icon={<Avatar>UP</Avatar>} title="Uhana Paddy Stores" sub="1 sale · 2.7 t" right={<Pill tone="ok">Paid</Pill>} />
        </div>
        <Btn kind="ghost">Download season report</Btn>
      </Body>
      <T a="earnings" />
    </>
  ),

  prices: () => (
    <>
      <Header title="Market prices" sub="Retailers in Ampara district" back={p("home")} />
      <Body>
        <Chips><Chip on>Nadu</Chip><Chip>Samba</Chip><Chip>Keeri Samba</Chip><Chip>Basmati</Chip></Chips>
        <Card tone="app"><Lbl>Today · Nadu dry</Lbl><Big size={26}>LKR 115–120 / kg</Big><Row l="Per ton" r="LKR 115,000–120,000" /></Card>
        <Card>
          <Lbl>Last 4 weeks (average per kg)</Lbl>
          <div className="m-days">
            {[["W1", 70], ["W2", 76], ["W3", 82], ["Now", 88]].map(([m, v]) => (
              <div key={m as string} className={m === "Now" ? "" : "dim"}><i style={{ height: `${v}%` }} />{m}</div>
            ))}
          </div>
          <Row l="4 weeks ago" r="LKR 109" />
        </Card>
        <Muted>Prices come from offers retailers made to farmers in your district this week.</Muted>
        <Grow />
        <Btn to={p("sell")}>Sell at a fair price</Btn>
      </Body>
    </>
  ),

  weather: () => (
    <>
      <Header title="Weather & alerts" sub="Thirukkovil" back={p("home")} />
      <Body>
        <div className="m-grid3">
          {[["Today", "🌧", "18 mm"], ["Wed", "🌦", "6 mm"], ["Thu", "⛅", "0 mm"]].map(([d, i, r]) => (
            <Card key={d} style={{ textAlign: "center" }}><Lbl>{d}</Lbl><div style={{ fontSize: 26 }}>{i}</div><b style={{ fontSize: 12 }}>{r}</b></Card>
          ))}
        </div>
        <Card tone="warn"><b>Don&apos;t spray today</b><br /><Muted>Rain will wash it off. Thursday looks dry.</Muted></Card>
        <Lbl>Reminders</Lbl>
        <div className="m-list">
          <ListItem to={p("sprays")} icon={<MI.clock />} title="Samba safe to harvest from 8 Dec" sub="Insecticide on 24 Nov" />
          <ListItem to={p("crop")} icon={<MI.box />} title="Second fertilizer for Samba" sub="Due around 10 Dec" />
          <ListItem icon={<MI.alert />} title="Brown planthopper seen nearby" sub="Agriculture officer, Thirukkovil · 28 Nov" />
        </div>
      </Body>
    </>
  ),

  notifications: () => (
    <>
      <Header title="Notifications" back={p("home")} />
      <Body pad={false}>
        <div style={{ padding: "0 16px 6px" }}><Muted>Today</Muted></div>
        <ListItem to={p("offer")} icon={<MI.grain />} title="S. Kumar Traders offers LKR 117 / kg" sub="For your 2.1 t Nadu · ends in 22 h" />
        <ListItem to={p("weather")} icon={<MI.drop />} title="Rain today: don't spray" sub="18 mm expected" />
        <div style={{ padding: "12px 16px 6px" }}><Muted>Earlier</Muted></div>
        <ListItem to={p("sale")} icon={<MI.wallet />} title="Payment recorded · LKR 324,800" sub="S. Kumar Traders · please confirm" />
        <ListItem to={p("sprays")} icon={<MI.check />} title="Rain field is safe to harvest" sub="Weedicide waiting period ended 5 Dec" />
      </Body>
    </>
  ),

  profile: () => (
    <>
      <Header title="Profile" />
      <Body>
        <Card tone="soft">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar>RS</Avatar>
            <div style={{ flex: 1 }}><b>R. Selvam</b><br /><Muted>Thirukkovil · Ampara</Muted></div>
            <Pill tone="ok">Verified</Pill>
          </div>
          <Spacer h={8} /><Row l="Farmer code" r="FM-AMP-1042" /><Row l="Agrarian Services Centre" r="Thirukkovil" />
        </Card>
        <div className="m-list">
          <ListItem to={p("lands")} icon={<MI.map />} title="My lands" sub="2 lands · 4.5 acres" right="›" />
          <ListItem icon={<MI.wallet />} title="Get paid to" sub="People's Bank · ****2210" right="›" />
          <ListItem to={p("language")} icon={<MI.globe />} title="Language" sub="தமிழ்" right="›" />
          <ListItem icon={<MI.help />} title="Help & support" right="›" />
          <ListItem to={p("splash")} icon={<MI.out />} title="Sign out" />
        </div>
      </Body>
      <T a="profile" />
    </>
  ),
};
