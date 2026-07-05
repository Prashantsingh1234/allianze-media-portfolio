import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/app/App";
import { logger } from "@/lib/logger";
import "@/styles/globals.css";

// Global error observability — the extension point for a monitoring provider.
window.addEventListener("unhandledrejection", (event) => {
  logger.error("Unhandled promise rejection", event.reason);
});
window.addEventListener("error", (event) => {
  logger.error("Uncaught error", event.error ?? event.message);
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
