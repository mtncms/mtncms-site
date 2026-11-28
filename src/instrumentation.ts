import type { Instrumentation } from "next";

/**
 * Runs once as the server starts: traces and logs over OpenTelemetry, when
 * the site is told where to send them (`src/telemetry.ts`). Only on Node.js,
 * where the site runs.
 */
export async function register() {
    if (process.env.NEXT_RUNTIME !== "nodejs") return;
    const { registerTelemetry } = await import("./telemetry");
    await registerTelemetry();
}

/** Logs each request that fails, traced or not. */
export const onRequestError: Instrumentation.onRequestError = async (
    error,
    request,
    context
) => {
    if (process.env.NEXT_RUNTIME !== "nodejs") return;
    const { logRequestError } = await import("./telemetry");
    logRequestError(error, request, context);
};
