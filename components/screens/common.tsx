import { Body, Btn, Field, Header, Muted, Spacer, Grow } from "../kit";
import { MI } from "../micons";

export function Splash({ appName, next, sub }: { appName: string; next: string; sub: string }) {
  return (
    <a href={next} className="m-splash" style={{ textDecoration: "none" }}>
      <div className="m-logo"><MI.grain s={44} /></div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 800 }}>OryzaFlow</div>
        <div style={{ opacity: 0.85, fontWeight: 700 }}>{appName}</div>
      </div>
      <div style={{ opacity: 0.7, fontSize: 12, maxWidth: 220 }}>{sub}</div>
      <div style={{ marginTop: 40, width: 120, height: 4, borderRadius: 9, background: "color-mix(in srgb, var(--app-on, #fff) 25%, transparent)", overflow: "hidden" }}>
        <div style={{ width: "60%", height: "100%", background: "var(--app-on, #fff)", borderRadius: 9 }} />
      </div>
      <div style={{ position: "absolute", bottom: 26, fontSize: 11, opacity: 0.7 }}>Tap to continue</div>
    </a>
  );
}

export function Language({ next }: { next: string }) {
  return (
    <>
      <Header title="Choose language" sub="மொழி · භාෂාව · Language" />
      <Body>
        <Muted>You can change this later in Profile.</Muted>
        <div className="m-lang on"><div><b>தமிழ்</b><Muted>Tamil</Muted></div><span className="tick" /></div>
        <div className="m-lang"><div><b>සිංහල</b><Muted>Sinhala</Muted></div><span className="tick" /></div>
        <div className="m-lang"><div><b>English</b><Muted>English</Muted></div><span className="tick" /></div>
        <Grow />
        <Btn to={next}>தொடரவும் · Continue</Btn>
      </Body>
    </>
  );
}

export function Login({ next, role }: { next: string; role: string }) {
  return (
    <>
      <Header title="Sign in" sub={role} />
      <Body>
        <div style={{ fontSize: 14, color: "var(--ink-2)" }}>Enter your mobile number. We will send you a 6-digit code.</div>
        <Field label="Mobile number" prefix="🇱🇰 +94" value="77 123 4411" focus />
        <Btn to={next}>Send code</Btn>
        <Muted>By continuing you agree to the Terms and Privacy Policy.</Muted>
        <Grow />
        <div className="m-key">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k, i) => <span key={i} style={k ? undefined : { background: "transparent", border: 0 }}>{k}</span>)}
        </div>
      </Body>
    </>
  );
}

export function Otp({ next, back }: { next: string; back: string }) {
  return (
    <>
      <Header title="Enter code" back={back} />
      <Body>
        <div style={{ fontSize: 14, color: "var(--ink-2)" }}>Sent to <b>+94 77 123 4411</b>. <a href={back} style={{ color: "var(--app-deep)", fontWeight: 700 }}>Change</a></div>
        <Spacer h={4} />
        <div className="m-otp"><span>4</span><span>8</span><span>2</span><span>9</span><span className="f">1</span><span /></div>
        <div style={{ textAlign: "center" }}><Muted>Resend code in 0:42</Muted></div>
        <Btn to={next}>Verify</Btn>
        <Grow />
        <div className="m-key">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k, i) => <span key={i} style={k ? undefined : { background: "transparent", border: 0 }}>{k}</span>)}
        </div>
      </Body>
    </>
  );
}
