// App definitions + developer notes for every screen.
// Screen visuals live in components/screens/*. Keep ids in sync.

export type AppKey = "dealer" | "driver" | "worker";

export type ScreenNote = {
  id: string;
  title: string;
  group: string;
  purpose: string;
  ui: string[];
  data?: string[];
  actions: string[];
  api?: string[];
  states?: string[];
};

export type AppDef = {
  key: AppKey;
  name: string;
  short: string;
  user: string;
  tagline: string;
  color: string; // primary
  soft: string;
  deep: string;
  description: string;
  goals: string[];
  flow: string[];
  groups: string[];
  screens: ScreenNote[];
};

const onboarding = (app: "dealer" | "driver"): ScreenNote[] => [
  {
    id: "splash", title: "Splash", group: "Onboarding",
    purpose: "Brand moment while the app loads settings, checks the saved session and pending offline data.",
    ui: ["Full-colour background in the app colour", "OryzaFlow logo + app name", "Loading indicator"],
    actions: ["Session valid → Home", "No session → Language"],
    api: ["GET /auth/session (silent refresh)"],
    states: ["No internet: continue with cached session and show offline banner on Home"],
  },
  {
    id: "language", title: "Choose language", group: "Onboarding",
    purpose: "First-run choice of Tamil, Sinhala or English. Every later screen uses this language.",
    ui: ["Three large language cards with native script", "Continue button"],
    data: ["locale: ta | si | en (saved on device + profile)"],
    actions: ["Continue → Phone login"],
    states: ["Changeable later in Profile → Language"],
  },
  {
    id: "login", title: "Phone login", group: "Onboarding",
    purpose: "Sign in with a Sri Lankan mobile number. No passwords to remember.",
    ui: ["+94 country prefix", "Numeric keypad input", "Send code button", "Terms link"],
    data: ["phone (9 digits after +94)"],
    actions: ["Send code → OTP"],
    api: ["POST /auth/otp/request { phone, role: '" + app + "' }"],
    states: ["Invalid number inline error", "Rate limit: wait 60 s message"],
  },
  {
    id: "otp", title: "Verify code", group: "Onboarding",
    purpose: "Confirm the phone with a 6-digit SMS code. Auto-read on Android when possible.",
    ui: ["6 boxes for the code", "Resend timer", "Change number link"],
    data: ["otp (6 digits)"],
    actions: ["Verified, new user → Registration", "Verified, existing → Home"],
    api: ["POST /auth/otp/verify { phone, otp } → { token, isNew }"],
    states: ["Wrong code (3 tries)", "Code expired → resend"],
  },
];

export const apps: Record<AppKey, AppDef> = {
  dealer: {
    key: "dealer", name: "Dealer App", short: "Dealer", user: "Sending dealers (muthalies / paddy retailers)",
    tagline: "Sell paddy to mills with booked slots, verified readings and guaranteed payment.",
    color: "#0e9a6b", soft: "#e3f5ee", deep: "#086748",
    description: "Dealers buy paddy from farmers and send it to rice mills. The app lets them see live mill demand and prices, book a mill slot with a lorry and loading crew in one request, confirm IoT readings, track the lorry and get paid as soon as the mill confirms receipt.",
    goals: ["Find the best mill price fast", "One booking for slot + lorry + crew", "Trust the weight and moisture numbers", "Get paid the same day"],
    flow: ["See demand", "Book slot", "Lorry & crew", "Confirm readings", "Track", "Get paid"],
    groups: ["Onboarding", "Home & demand", "New booking", "Trips", "Money", "Account"],
    screens: [
      ...onboarding("dealer"),
      {
        id: "register", title: "Registration & KYC", group: "Onboarding",
        purpose: "Collect identity, business and bank details so payments only go to verified accounts.",
        ui: ["Stepper: Personal → Business → Bank", "NIC number + photo upload", "Business registration upload", "Bank + account number"],
        data: ["fullName, nic, nicPhoto", "businessName, brNumber, brPhoto", "bank, branch, accountNo, accountName"],
        actions: ["Submit → 'Under review' state, then Home after approval"],
        api: ["POST /kyc (multipart)", "GET /kyc/status"],
        states: ["Pending approval banner", "Rejected: show reason + re-upload"],
      },
      {
        id: "home", title: "Home – mill demand", group: "Home & demand",
        purpose: "The dealer's daily start: live demand and prices from mills, plus active bookings.",
        ui: ["Greeting + language chip", "Best price highlight card", "Active booking card with status", "Mill demand list (price, paddy, moisture limit, slots)", "Big 'Book a delivery' button", "Bottom tabs"],
        data: ["demand[]: mill, paddy, pricePerKg, maxMoisture, qtyLeft, slotsOpen", "activeBookings[]"],
        actions: ["Tap mill → Mill detail", "Book a delivery → Load details", "Active booking → Booking detail"],
        api: ["GET /demand?near=lat,lng", "GET /bookings?status=active"],
        states: ["Offline: cached demand with 'last updated' time", "No demand today: empty state"],
      },
      {
        id: "mill", title: "Mill detail", group: "Home & demand",
        purpose: "Everything about one mill's request before booking.",
        ui: ["Mill header with distance", "Price + quality limits", "Quantity still wanted (progress)", "Today's open slots chips", "Rating / payment speed"],
        data: ["mill, demand, openSlots[], avgPayTime"],
        actions: ["Book this mill → Load details (mill pre-selected)"],
        api: ["GET /mills/:id", "GET /mills/:id/slots?date="],
      },
      {
        id: "load", title: "Load details", group: "New booking",
        purpose: "Step 1 of booking: what is being sent and from where.",
        ui: ["Stepper (1 of 4)", "Paddy type selector", "Bags and estimated kg", "Pickup location (map pin / current location)", "Pickup time"],
        data: ["paddy, bags, estKg, pickup {lat,lng,address}, pickupTime"],
        actions: ["Next → Choose slot"],
        states: ["Validation: bags > 0, location required"],
      },
      {
        id: "slot", title: "Choose mill slot", group: "New booking",
        purpose: "Step 2: pick a delivery hour at the mill so arrivals are spread out.",
        ui: ["Selected mill card", "Date tabs", "Hour grid: open / full", "Estimated travel time from pickup"],
        data: ["millId, date, slotHour"],
        actions: ["Next → Choose lorry"],
        api: ["GET /mills/:id/slots?date="],
        states: ["Slot taken while choosing → refresh + toast"],
      },
      {
        id: "lorry", title: "Choose lorry", group: "New booking",
        purpose: "Step 3: matched lorries near the pickup with enough capacity.",
        ui: ["Lorry cards: plate, capacity, distance, fare, rating", "Recommended badge", "Option: I have my own lorry"],
        data: ["lorryId, fare"],
        actions: ["Select → Loading crew"],
        api: ["GET /lorries/match?pickup=&kg=&time="],
        states: ["No lorry available: widen radius / notify me"],
      },
      {
        id: "crew", title: "Loading crew", group: "New booking",
        purpose: "Optional: book loaders for the field so paddy is loaded the same day.",
        ui: ["Crew size stepper", "Matched crew leader card", "Fee per worker", "Skip option"],
        data: ["crewId, workers, crewFee"],
        actions: ["Next → Review & confirm"],
        api: ["GET /crews/match?pickup=&time="],
      },
      {
        id: "review", title: "Review & confirm", group: "New booking",
        purpose: "Step 4: one summary of slot, lorry, crew and the money the bank will block.",
        ui: ["Summary rows", "Estimated value (est kg × price)", "Fees breakdown", "Bank block notice", "Confirm booking button"],
        data: ["booking draft, estValue, fees"],
        actions: ["Confirm → Booking confirmed (booking sent to mill, driver, crew)"],
        api: ["POST /bookings"],
        states: ["Mill rejects → reason + choose another slot"],
      },
      {
        id: "readings", title: "Confirm IoT readings", group: "Trips",
        purpose: "At loading, device readings sync to the booking. The dealer checks and confirms before dispatch.",
        ui: ["Live reading card: weight, moisture, bags, grade", "Mill limit bar (within / over)", "Device + time stamp", "Confirm & dispatch button"],
        data: ["reading { kg, moisture, bags, grade, deviceId, at }"],
        actions: ["Confirm → Live tracking", "Report wrong reading → Raise issue"],
        api: ["GET /iot/readings?booking=", "POST /bookings/:id/dispatch"],
        states: ["Moisture over limit: warning, mill may deduct", "Device offline: manual entry with photo"],
      },
      {
        id: "tracking", title: "Live tracking", group: "Trips",
        purpose: "Watch the lorry from field to mill with ETA and driving behaviour.",
        ui: ["Map with route and lorry", "ETA + distance", "Driver card + call", "Driving score", "Payment status card (blocked)"],
        data: ["position stream, eta, driver, behaviour score"],
        actions: ["Call driver", "View booking detail"],
        api: ["WS /tracking/:bookingId"],
        states: ["Lost GPS: last known position + time"],
      },
      {
        id: "booking", title: "Booking detail", group: "Trips",
        purpose: "Full record of one booking: timeline, readings sent vs received, payment.",
        ui: ["Status timeline", "Sent vs received readings", "Parties (mill, lorry, crew)", "Documents / receipt"],
        actions: ["Raise issue", "Download receipt"],
        api: ["GET /bookings/:id"],
      },
      {
        id: "bookings", title: "My bookings", group: "Trips",
        purpose: "List of all bookings by status.",
        ui: ["Tabs: Active / Completed / Cancelled", "Booking cards with mill, date, kg, status"],
        actions: ["Tap → Booking detail"],
        api: ["GET /bookings?status="],
      },
      {
        id: "payments", title: "Payments", group: "Money",
        purpose: "Money overview: blocked, released, and history.",
        ui: ["Balance cards: blocked / received this month", "Payment list with status", "Bank account shown"],
        api: ["GET /payments"],
        actions: ["Tap → Payment receipt"],
      },
      {
        id: "receipt", title: "Payment receipt", group: "Money",
        purpose: "Proof of payment for a delivery.",
        ui: ["Big amount + Released status", "Received kg × price", "Fees", "Bank reference", "Share / download"],
        api: ["GET /payments/:id"],
        actions: ["Share PDF"],
      },
      {
        id: "issue", title: "Raise an issue", group: "Trips",
        purpose: "Report a problem on a booking (weight, moisture, delay, payment).",
        ui: ["Issue type chips", "Description", "Photo attachments", "Submit"],
        data: ["type, description, photos[]"],
        api: ["POST /disputes"],
        actions: ["Submit → booking shows 'Disputed'"],
      },
      {
        id: "notifications", title: "Notifications", group: "Account",
        purpose: "All alerts: new demand, booking accepted, lorry arrived, payment released.",
        ui: ["Grouped by Today / Earlier", "Icon per type", "Unread dot"],
        api: ["GET /notifications"],
        actions: ["Tap → related screen"],
      },
      {
        id: "profile", title: "Profile & settings", group: "Account",
        purpose: "Account, unique user code, bank, language and help.",
        ui: ["Avatar, name, user code", "Verified badge", "Rows: Bank, Language, Notifications, Help, Sign out"],
        api: ["GET /users/me"],
        actions: ["Language → Choose language"],
      },
    ],
  },

  driver: {
    key: "driver", name: "Driver App", short: "Driver", user: "Lorry owners and transport drivers",
    tagline: "Get loads without phone calls, navigate, prove the load and get paid per trip.",
    color: "#2a78d6", soft: "#e5effb", deep: "#1a4f91",
    description: "Drivers receive job offers matched to their lorry's capacity and location. They accept a trip, navigate to the field, record photo proof and bag count, drive to the mill with live GPS (including driving behaviour), and check in at the mill gate with a QR code.",
    goals: ["More loads, fewer empty kilometres", "Clear pickup and drop details", "Simple proof of loading", "Transparent earnings"],
    flow: ["Go online", "Accept job", "Pickup & load", "Drive to mill", "Gate check-in", "Get paid"],
    groups: ["Onboarding", "Jobs", "Trip", "Money", "Account"],
    screens: [
      ...onboarding("driver"),
      {
        id: "register", title: "Driver & vehicle registration", group: "Onboarding",
        purpose: "Register the driver, the lorry and link to the lorry owner.",
        ui: ["Stepper: Driver → Vehicle → Documents", "Licence number + photo", "Vehicle number, type, capacity", "Revenue licence / insurance uploads", "Owner (self or invite code)"],
        data: ["licenceNo, licencePhoto", "plate, capacityKg, vehicleType", "docs[]", "ownerCode"],
        api: ["POST /drivers/register (multipart)"],
        actions: ["Submit → review, then Home"],
        states: ["Document expired warning"],
      },
      {
        id: "home", title: "Home – online & offers", group: "Jobs",
        purpose: "Go online to receive jobs; see today's earnings and the latest offer.",
        ui: ["Big Online / Offline switch", "Today's trips + earnings", "Incoming job offer card with countdown", "Upcoming trip"],
        data: ["online, today {trips, earnings}, offers[]"],
        actions: ["Offer → Job offer", "Upcoming → Trip"],
        api: ["POST /drivers/me/online", "WS /offers"],
        states: ["Offline: no offers, reminder to go online"],
      },
      {
        id: "offer", title: "Job offer", group: "Jobs",
        purpose: "All details to decide fast: fare, distance, pickup, drop slot, load size.",
        ui: ["Fare large", "Pickup → mill route summary", "Load kg / bags", "Accept within 30 s countdown", "Accept / Reject"],
        api: ["POST /trips/:id/accept", "POST /trips/:id/reject"],
        actions: ["Accept → Navigate to pickup"],
        states: ["Expired offer", "Taken by another driver"],
      },
      {
        id: "pickup", title: "Navigate to pickup", group: "Trip",
        purpose: "Turn-by-turn to the farmer's field and contact the dealer.",
        ui: ["Map + route", "Pickup address + landmark", "Call dealer", "I've arrived button"],
        api: ["PATCH /trips/:id/status { atPickup }", "WS position upload"],
        actions: ["Arrived → Loading checklist"],
      },
      {
        id: "loading", title: "Loading checklist", group: "Trip",
        purpose: "Guide loading at the field: crew, bags, IoT reading.",
        ui: ["Checklist: crew arrived, bags counted, IoT reading synced, dealer confirmed", "Live bag counter", "Reading summary"],
        actions: ["All done → Photo proof"],
        api: ["GET /iot/readings?booking="],
      },
      {
        id: "photos", title: "Photo proof", group: "Trip",
        purpose: "Capture photos of the loaded lorry and bag count as evidence.",
        ui: ["Camera tiles (min 2)", "Bag count", "Note field", "Upload status"],
        data: ["photos[], bagCount, note"],
        api: ["POST /trips/:id/photos (multipart, queued offline)"],
        actions: ["Start trip → Trip to mill"],
        states: ["Offline: saved locally and uploaded later"],
      },
      {
        id: "trip", title: "Trip to mill", group: "Trip",
        purpose: "Live navigation to the mill slot with driving behaviour feedback.",
        ui: ["Map + route", "ETA vs slot time", "Speed + driving score", "Alerts: over-speed, harsh braking", "Arrived at mill button"],
        api: ["WS position + behaviour events"],
        actions: ["Arrived → Gate check-in"],
        states: ["Running late: notify mill automatically"],
      },
      {
        id: "gate", title: "Gate check-in", group: "Trip",
        purpose: "Show the booking QR to the mill worker at the gate.",
        ui: ["Large QR code", "Booking number + plate", "Queue position", "Gate number"],
        api: ["GET /trips/:id/qr"],
        actions: ["Worker scans → Trip complete when receipt confirmed"],
      },
      {
        id: "complete", title: "Trip complete", group: "Trip",
        purpose: "Celebrate and summarise the finished trip.",
        ui: ["Success state", "Fare earned", "Distance + time", "Driving score", "Rate dealer"],
        actions: ["Back to Home (go online for next job)"],
      },
      {
        id: "trips", title: "My trips", group: "Trip",
        purpose: "History of trips with status and fare.",
        ui: ["Tabs: Upcoming / Completed", "Trip cards"],
        api: ["GET /trips?status="],
        actions: ["Tap → trip detail"],
      },
      {
        id: "earnings", title: "Earnings", group: "Money",
        purpose: "Weekly earnings, trips and payouts.",
        ui: ["Week total", "Bar per day", "Payout history", "Bank account"],
        api: ["GET /earnings?week="],
        actions: ["Tap payout → receipt"],
      },
      {
        id: "vehicle", title: "Vehicle & documents", group: "Account",
        purpose: "Keep lorry details and document expiry up to date.",
        ui: ["Vehicle card", "Document list with expiry status", "Upload new"],
        api: ["GET /vehicles/:id", "POST /vehicles/:id/docs"],
        actions: ["Renew document"],
        states: ["Expired document blocks new offers"],
      },
      {
        id: "notifications", title: "Notifications", group: "Account",
        purpose: "Job offers, trip changes, payouts, document reminders.",
        ui: ["List with icons", "Unread dot"],
        api: ["GET /notifications"],
        actions: ["Tap → related screen"],
      },
      {
        id: "profile", title: "Profile & settings", group: "Account",
        purpose: "Driver code, owner link, rating, language and help.",
        ui: ["Avatar, rating, user code", "Owner name", "Rows: Language, Notifications, Help & SOS, Sign out"],
        api: ["GET /users/me"],
        actions: ["Help & SOS → call support"],
      },
    ],
  },

  worker: {
    key: "worker", name: "Mill Worker App", short: "Mill Worker", user: "Mill gate workers, weighbridge and admin officers",
    tagline: "Check in lorries, measure what arrives and confirm receipt so payment is released.",
    color: "#e2552f", soft: "#fdebe5", deep: "#a3361a",
    description: "Used at the mill gate. Workers sign in with the code their mill gave them, start a shift, see the gate queue, scan the driver's booking QR, take the receiving IoT readings, compare them with what was sent, and confirm receipt. Confirmation is the event that releases the dealer's payment.",
    goals: ["Short queues", "No arguments about weight or moisture", "Fast, correct receipt", "Clear work record"],
    flow: ["Start shift", "Gate queue", "Scan QR", "Measure", "Compare", "Confirm receipt"],
    groups: ["Onboarding", "Gate", "Receiving", "Team", "Account"],
    screens: [
      {
        id: "splash", title: "Splash", group: "Onboarding",
        purpose: "Brand screen while the app loads the mill and device settings.",
        ui: ["App colour background", "Logo + 'Mill Worker'", "Mill name once known"],
        actions: ["Session → Shift start", "No session → Worker login"],
      },
      {
        id: "login", title: "Worker login", group: "Onboarding",
        purpose: "Sign in with the worker code from the mill and a 4-digit PIN (shared gate phones).",
        ui: ["Worker code field (e.g. MO-G-031)", "PIN pad", "Language switch"],
        data: ["workerCode, pin"],
        api: ["POST /auth/worker { code, pin }"],
        actions: ["Success → Start shift"],
        states: ["Wrong PIN 5× → locked, ask admin officer"],
      },
      {
        id: "shift", title: "Start shift", group: "Onboarding",
        purpose: "Confirm role, gate and shift so actions are recorded against the right person.",
        ui: ["Worker card with role", "Gate selector", "Shift time", "Start shift button"],
        api: ["POST /shifts/start { gate }"],
        actions: ["Start → Gate queue"],
      },
      {
        id: "queue", title: "Gate queue", group: "Gate",
        purpose: "Live list of lorries by slot and ETA. The worker's home screen.",
        ui: ["Now at gate card", "Next lorries with ETA and status", "Today counters", "Scan button (floating)"],
        data: ["queue[]: booking, plate, dealer, slot, eta, status"],
        api: ["GET /gate/queue?gate=", "WS /gate/:id"],
        actions: ["Scan → Scan QR", "Tap lorry → Check-in"],
        states: ["Lorry late: highlight + reshuffle"],
      },
      {
        id: "scan", title: "Scan booking QR", group: "Gate",
        purpose: "Scan the driver's QR to open the booking instantly.",
        ui: ["Camera viewfinder", "Torch toggle", "Enter booking number manually"],
        api: ["GET /bookings/:id (from QR)"],
        actions: ["Scanned → Check-in"],
        states: ["Wrong mill / wrong day booking error"],
      },
      {
        id: "checkin", title: "Lorry check-in", group: "Gate",
        purpose: "Verify plate, driver and booking before unloading.",
        ui: ["Plate + driver photo", "Booking summary", "Sent readings", "Checks: plate matches, driver matches, seal ok", "Allow in / Reject"],
        api: ["POST /gate/checkin { booking }"],
        actions: ["Allow in → Assign crew"],
        states: ["Mismatch → Raise issue"],
      },
      {
        id: "crew", title: "Assign unloading crew", group: "Receiving",
        purpose: "Pick the unloading crew for this lorry.",
        ui: ["Available crew list with status", "Select workers", "Assign button"],
        api: ["GET /crews?mill=&available=true", "POST /bookings/:id/crew"],
        actions: ["Assign → Receiving readings"],
      },
      {
        id: "measure", title: "Receiving readings", group: "Receiving",
        purpose: "Capture weight and moisture from the mill's IoT devices.",
        ui: ["Live weight from weighbridge", "Moisture probe samples (avg of 3)", "Bag count", "Grade", "Capture button"],
        data: ["kgRecv, moistureSamples[], bags, grade, deviceIds"],
        api: ["WS /iot/devices/:id", "POST /bookings/:id/received"],
        actions: ["Capture → Compare"],
        states: ["Device offline: manual entry + photo, flagged for review"],
      },
      {
        id: "compare", title: "Sent vs received", group: "Receiving",
        purpose: "Side-by-side comparison against the agreed tolerance.",
        ui: ["Two columns: sent / received", "Difference with OK / Check badge", "Payable amount", "Confirm or Raise issue"],
        actions: ["Within tolerance → Confirm receipt", "Outside → Raise issue"],
        api: ["GET /bookings/:id/compare"],
      },
      {
        id: "issue", title: "Raise an issue", group: "Receiving",
        purpose: "Record a problem with photos so the mill owner and dealer can resolve it.",
        ui: ["Reason chips", "Photos", "Note", "Hold payment toggle"],
        api: ["POST /disputes"],
        actions: ["Submit → booking 'Disputed', payment on hold"],
      },
      {
        id: "confirm", title: "Confirm receipt", group: "Receiving",
        purpose: "Final confirmation. Releases the dealer's payment (or sends it to the owner for approval).",
        ui: ["Success state", "Received kg + moisture", "Confirmed by (code, time)", "Payment status", "Next lorry"],
        api: ["POST /bookings/:id/confirm"],
        actions: ["Next lorry → Gate queue"],
      },
      {
        id: "history", title: "Today's receipts", group: "Gate",
        purpose: "What this gate received today.",
        ui: ["Totals: lorries, tonnes", "List of receipts with status"],
        api: ["GET /receipts?gate=&date=today"],
        actions: ["Tap → receipt detail"],
      },
      {
        id: "team", title: "Crew & attendance", group: "Team",
        purpose: "Who is on shift and what they are doing (admin officer view).",
        ui: ["On duty / break / off counts", "Worker list with status and tasks"],
        api: ["GET /shifts/active"],
        actions: ["Mark break / back"],
      },
      {
        id: "notifications", title: "Notifications", group: "Account",
        purpose: "Lorry arriving soon, late lorries, device alerts.",
        ui: ["List with icons"],
        api: ["GET /notifications"],
        actions: ["Tap → related screen"],
      },
      {
        id: "profile", title: "Profile & end shift", group: "Account",
        purpose: "Worker details, shift summary and end shift.",
        ui: ["Worker code, role, mill", "Shift summary", "Language", "End shift button"],
        api: ["POST /shifts/end"],
        actions: ["End shift → Worker login"],
      },
    ],
  },
};

export const appList = [apps.dealer, apps.driver, apps.worker];
