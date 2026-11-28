import { SpanKind, trace, type Context, type Span } from "@opentelemetry/api";
import type { SpanProcessor } from "@opentelemetry/sdk-trace-base";

/**
 * Each request's span (`telemetry.ts`) while it's open, by trace, so the
 * proxy can say how it answered. On `globalThis`: the proxy and
 * `instrumentation.ts` are bundled apart. Only `@opentelemetry/api` is
 * imported at run time, so the proxy's bundle doesn't take in the SDK.
 */
const REQUEST_SPANS = Symbol.for("mtncms.requestSpans");

type WithSpans = typeof globalThis & { [REQUEST_SPANS]?: Map<string, Span> };

function requestSpans(): Map<string, Span> {
    const scope = globalThis as WithSpans;
    return (scope[REQUEST_SPANS] ??= new Map());
}

/** Keeps each request's span, the first in its trace on this server. */
export const requestSpanProcessor: SpanProcessor = {
    onStart(span, parentContext: Context) {
        const parent = trace.getSpanContext(parentContext);
        if (span.kind !== SpanKind.SERVER || (parent && !parent.isRemote)) {
            return;
        }
        const traceId = span.spanContext().traceId;
        // The render after the proxy is a request span too, started once
        // the proxy's has ended.
        if (!requestSpans().has(traceId)) requestSpans().set(traceId, span);
    },
    onEnd(span) {
        const { traceId, spanId } = span.spanContext();
        if (requestSpans().get(traceId)?.spanContext().spanId === spanId) {
            requestSpans().delete(traceId);
        }
    },
    forceFlush: () => Promise.resolve(),
    shutdown: () => Promise.resolve(),
};

/**
 * `response`, the proxy's, with its status on the request's span when the
 * proxy answers the request itself (a not found, a redirect), as
 * `http.response.status_code`. Next.js's `http.status_code` on that span
 * is always 200 when the proxy runs: it's set from the proxy's pass, before
 * the response is sent. A request the proxy lets through or rewrites
 * renders in a span of its own, whose `http.status_code` is the response's.
 */
export function recordProxyResponse<T extends Response>(response: T): T {
    const { headers } = response;
    if (
        headers.has("x-middleware-next") ||
        headers.has("x-middleware-rewrite")
    ) {
        return response;
    }
    const traceId = trace.getActiveSpan()?.spanContext().traceId;
    const span = traceId ? requestSpans().get(traceId) : undefined;
    span?.setAttribute("http.response.status_code", response.status);
    return response;
}
