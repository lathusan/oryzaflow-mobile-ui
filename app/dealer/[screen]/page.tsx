import Redirect from "@/components/Redirect";

// Old Dealer screen ids → nearest Retailer screen.
const map: Record<string, string> = {
  splash: "splash", language: "language", login: "login", otp: "otp", register: "register", home: "home",
  mill: "board", load: "book", slot: "book", lorry: "assign", crew: "assign", review: "book", readings: "tracking",
  tracking: "tracking", booking: "order", bookings: "orders", payments: "payments", receipt: "confirm", issue: "dispute",
  notifications: "notifications", profile: "profile",
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(map).map((screen) => ({ screen }));
}

export default async function Page({ params }: { params: Promise<{ screen: string }> }) {
  const { screen } = await params;
  return <Redirect to={`/retailer/${map[screen] ?? "home"}/`} />;
}
