import type { ReactNode } from "react";
import type { AppKey } from "@/lib/apps";
import { dealerScreens } from "./screens/dealer";
import { driverScreens } from "./screens/driver";
import { workerScreens } from "./screens/worker";

export const registry: Record<AppKey, Record<string, () => ReactNode>> = {
  dealer: dealerScreens,
  driver: driverScreens,
  worker: workerScreens,
};
