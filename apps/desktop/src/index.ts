import "source-map-support/register.js";

import { app, BrowserWindow } from "electron";
import { env } from "./env.ts";
import { serveFrontend } from "./lib/serve.ts";
import { waitForUrl } from "./lib/urls.ts";

async function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1024,
    height: 640,
    webPreferences: {
      // devTools: !app.isPackaged,
    },
  });

  mainWindow.removeMenu();

  if (!app.isPackaged) {
    const devUrl = new URL(`http://${env.DEV_HOST}:${env.DEV_PORT}`);
    await waitForUrl(devUrl);
    mainWindow.loadURL(devUrl.href);
    mainWindow.webContents.openDevTools({ mode: "detach" });
  } else {
    const frontendUrl = await serveFrontend();
    mainWindow.loadURL(frontendUrl.href);
  }
}

app.whenReady().then(() => createWindow());
