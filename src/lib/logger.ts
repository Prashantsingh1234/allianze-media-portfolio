const isDev = import.meta.env.DEV;

/**
 * Centralized logger. Verbose in development (debug/info visible); minimal in
 * production (warn/error only). `error` is the extension point for a monitoring
 * provider (Sentry / OpenTelemetry). Never pass sensitive user data as `meta`.
 */
export const logger = {
  debug(message: string, meta?: unknown) {
    if (isDev) {
      console.debug(`[allianze] ${message}`, meta ?? "");
    }
  },
  info(message: string, meta?: unknown) {
    if (isDev) {
      console.info(`[allianze] ${message}`, meta ?? "");
    }
  },
  warn(message: string, meta?: unknown) {
    console.warn(`[allianze] ${message}`, meta ?? "");
  },
  error(message: string, meta?: unknown) {
    console.error(`[allianze] ${message}`, meta ?? "");
    // Production monitoring hook: forward to Sentry/OTel here when configured.
  },
};
