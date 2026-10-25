import type { ReactNode } from "react";
import type { AppKey } from "@/lib/apps";
import { retailerScreens } from "./screens/retailer";
import { driverScreens } from "./screens/driver";
import { workerScreens } from "./screens/worker";

export const registry: Record<AppKey, Record<string, () => ReactNode>> = {
  retailer: retailerScreens,
  driver: driverScreens,
  worker: workerScreens,
};
