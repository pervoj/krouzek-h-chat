import { contentType } from "mime-types";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve as resolvePath } from "node:path";

export function serveFrontend() {
  return new Promise<URL>((resolve, reject) => {
    const server = createServer(async (req, res) => {
      const rootPath = join(process.resourcesPath, "web");
      const filePath = resolvePath(
        rootPath,
        req.url?.replace(/^\//, "") || "index.html",
      );

      if (!filePath.startsWith(rootPath) || !existsSync(filePath)) {
        return res.writeHead(404).end("Not found");
      }

      const mimeType = contentType(extname(filePath));
      if (mimeType) res.setHeader("Content-Type", mimeType);

      const contents = await readFile(filePath);

      res.writeHead(200);
      res.write(contents);
      res.end();
    });

    server.once("error", reject);

    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() => reject(new Error("Unable to allocate free port")));
        return;
      }

      const { port, address: host } = address;
      resolve(new URL(`http://${host}:${port}`));
    });
  });
}
