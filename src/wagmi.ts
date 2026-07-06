import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { baseSepolia } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "42BC Checkin",
  projectId: "DEMO_PROJECT_ID", // optionnel en dev
  chains: [baseSepolia],
});
