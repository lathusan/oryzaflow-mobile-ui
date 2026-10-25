"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// The Dealer app was renamed to the Retailer app. Old links forward to the matching screen.
export default function Redirect({ to }: { to: string }) {
  const router = useRouter();
  useEffect(() => { router.replace(to); }, [router, to]);
  return <p className="wrap" style={{ padding: "40px 0" }}>The Dealer app is now the <a href={to}>Retailer app</a>. Opening it…</p>;
}
