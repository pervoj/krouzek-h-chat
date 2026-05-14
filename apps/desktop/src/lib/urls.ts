import { sleep } from "./sleep.ts";

export async function isUrlReachable(url: string | URL) {
  try {
    const response = await fetch(new URL(url));
    return response.ok;
  } catch {
    return false;
  }
}

export async function waitForUrl(url: string | URL, timeoutMs = 20_000) {
  url = new URL(url);
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await isUrlReachable(url)) return;
    await sleep(300);
  }
  throw new Error(`Timed out waiting for ${url.href}`);
}
