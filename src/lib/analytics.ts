import { logger } from "@/lib/logger";

/**
 * Provider-free analytics shim. Logs in development and dispatches a global
 * `analytics` CustomEvent so a real provider (GA/Umami/PostHog) can be wired
 * later by listening once — no component changes required. Never pass PII.
 */
export function trackEvent(event: string, meta?: Record<string, unknown>): void {
  logger.debug(`analytics: ${event}`, meta);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("analytics", { detail: { event, ...meta } }));
  }
}
