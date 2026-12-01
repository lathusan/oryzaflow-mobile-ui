import type { ReactNode } from "react";
import type { AppKey } from "@/lib/apps";
import { farmerScreens } from "./screens/farmer";
import { retailerScreens } from "./screens/retailer";
import { driverScreens } from "./screens/driver";
import { workerScreens } from "./screens/worker";

export const registry: Record<AppKey, Record<string, () => ReactNode>> = {
  farmer: farmerScreens,
  retailer: retailerScreens,
  driver: driverScreens,
  worker: workerScreens,
};
