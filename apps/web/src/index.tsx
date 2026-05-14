import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ConvexClientProvider from "./components/providers/convex-provider";

import { createRouter, RouterProvider } from "@tanstack/react-router";
import { ThemeProvider } from "./components/providers/theme-provider";
import "./index.css";
import { routeTree } from "./routeTree.gen";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <ThemeProvider>
        <ConvexClientProvider>
          <RouterProvider router={router} />
        </ConvexClientProvider>
      </ThemeProvider>
    </StrictMode>,
  );
}
