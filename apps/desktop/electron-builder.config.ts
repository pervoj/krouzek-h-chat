import type { Configuration } from "electron-builder";
import pkg from "./package.json" with { type: "json" };

const config: Configuration = {
  productName: "Chat",
  executableName: "chat",
  artifactName: "${productName}-${version}-${os}-${arch}.${ext}",
  files: [pkg.main, "!node_modules/**/*"],
  extraResources: [
    { from: "../web/dist", to: "web" },
    { from: "../../.env", to: ".env" },
    { from: ".env", to: ".env" },
  ],
  linux: {
    target: ["AppImage"],
    category: "Network;InstantMessaging;",
  },
};

export default config;
