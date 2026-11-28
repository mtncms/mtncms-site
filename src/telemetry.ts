import {
    createContextKey,
    SpanKind,
    trace,
    type Attributes,
    type Context,
    type Link,
    type TextMapGetter,
    type TextMapPropagator,
} from "@opentelemetry/api";
import { logs, SeverityNumber } from "@opentelemetry/api-logs";
import type { Instrumentation } from "@opentelemetry/instrumentation";
import type { LogRecordProcessor } from "@opentelemetry/sdk-logs";
import {
    AlwaysOffSampler,
    AlwaysOnSampler,
    ParentBasedSampler,
    SamplingDecision,
    TraceIdRatioBasedSampler,
    type Sampler,
    type SamplingResult,
    type Span,
    type SpanProcessor,
} from "@opentelemetry/sdk-trace-base";

import { requestSpanProcessor } from "./requestSpan";

export interface TelemetryOptions {
    /** The service's name, unless `OTEL_SERVICE_NAME` says. Default "mtncms". */
    serviceName?: string;
    /** Further attributes for everything the server sends. */
    attributes?: Attributes;
    /**
     * Attributes for each request's span from its headers, attribute →
     * header, besides `server.address` (its `Host`).
     */
    headerAttributes?: Record<string, string>;
    /** Paths never traced (health checks), besides Next.js's build output. */
    skipPaths?: (path: string) => boolean;
    /**
     * Paths always traced, whatever the sampler says: requests too rare to
     * leave to a share, and worth a trace each time.
     */
    tracePaths?: (path: string) => boolean;
}

/**
 * Traces and logs over OpenTelemetry, when the site is told where to send
 * them (`OTEL_EXPORTER_OTLP_ENDPOINT`), or on Vercel, which sends them to
 * the project's tracing integration. Without either, nothing is registered.
 *
 * Traced: each request (Next.js's own spans for routing, rendering and
 * metadata), every `fetch()` the server makes (MtnManager's API among them),
 * Payload's database operations and live resort data reads (`@mtncms/core`),
 * and the SQL under them on Postgres. Logged: what Payload logs, with the
 * trace it was logged in, and every request that failed (`onRequestError()`
 * in `instrumentation.ts`), sampled or not.
 *
 * Everything else is standard OpenTelemetry configuration: where to
 * (`OTEL_EXPORTER_OTLP_ENDPOINT`, `…_HEADERS`, and per signal,
 * `…_TRACES_HEADERS` and `…_LOGS_HEADERS`), how many requests to trace
 * (`OTEL_TRACES_SAMPLER=parentbased_traceidratio` with
 * `OTEL_TRACES_SAMPLER_ARG=0.05` for 5%; all by default, and always those
 * `tracePaths` names), no logs
 * (`OTEL_LOGS_EXPORTER=none`), or nothing (`OTEL_SDK_DISABLED=true`).
 */
export async function registerTelemetry(
    options: TelemetryOptions = {},
    env: NodeJS.ProcessEnv = process.env
): Promise<void> {
    // Read as written, which Next.js replaces when it builds: its CLI sets it
    // as the server starts, but the standalone server.js never does.
    if (process.env.NEXT_RUNTIME !== "nodejs") return;
    if (!telemetryConfigured(env)) return;
    const [{ registerOTel }, { PgInstrumentation }, { PinoInstrumentation }] =
        await Promise.all([
            import("@vercel/otel"),
            import("@opentelemetry/instrumentation-pg"),
            import("@opentelemetry/instrumentation-pino"),
        ]);
    const instrumentations: (Instrumentation | "auto")[] = [
        // fetch()
        "auto",
        new PgInstrumentation({
            // Only queries made for something traced: none from a pool's
            // idle work, or a poll that runs every second.
            requireParentSpan: true,
        }),
        // Payload's logger: each line gets the trace it was logged in, and
        // is sent as a log record.
        new PinoInstrumentation({ disableLogSending: !sendsLogs(env) }),
    ];
    const logs = sendsLogs(env) ? await logProcessors() : undefined;
    const headers = new HeaderAttributes({
        "server.address": "host",
        ...options.headerAttributes,
    });
    registerOTel({
        serviceName: options.serviceName ?? "mtncms",
        attributes: {
            // Said of every server, Vercel or not, unless it's there.
            ...(!env.VERCEL && {
                "cloud.provider": undefined,
                "vercel.runtime": undefined,
            }),
            ...options.attributes,
        },
        instrumentations,
        // W3C trace context and baggage, as by default, then the headers.
        propagators: ["auto", headers],
        spanProcessors: [
            "auto",
            headers.processor,
            // For the proxy's answers' status (`recordProxyResponse()`).
            requestSpanProcessor,
            ...(env.VERCEL && logs ? [flushLogsOnVercel(logs)] : []),
        ],
        traceSampler: new PathSampler(samplerFromEnv(env), {
            skip: options.skipPaths,
            always: options.tracePaths,
        }),
        logRecordProcessors: logs,
    });
}

const REQUEST_ATTRIBUTES = createContextKey("mtncms.requestAttributes");

/**
 * Attributes from each request's headers, on its span. Next.js hands a
 * request's headers only to the propagator, which keeps these in the
 * request's context; its span is the first one started in it.
 * (`@vercel/otel`'s `attributesFromHeaders` does this on Vercel alone.)
 */
export class HeaderAttributes implements TextMapPropagator {
    constructor(private readonly attributes: Record<string, string>) {}

    inject(): void {}

    extract<Carrier>(
        context: Context,
        carrier: Carrier,
        getter: TextMapGetter<Carrier>
    ): Context {
        const found: Attributes = {};
        for (const [attribute, header] of Object.entries(this.attributes)) {
            const value = getter.get(carrier, header);
            const first = Array.isArray(value) ? value[0] : value;
            if (first) found[attribute] = first;
        }
        return Object.keys(found).length
            ? context.setValue(REQUEST_ATTRIBUTES, found)
            : context;
    }

    fields(): string[] {
        return [];
    }

    /** Sets them on the request's span: the first in the trace on this server. */
    readonly processor: SpanProcessor = {
        onStart(span: Span, parentContext: Context) {
            const found = parentContext.getValue(REQUEST_ATTRIBUTES);
            const parent = trace.getSpanContext(parentContext);
            if (found && (!parent || parent.isRemote)) {
                span.setAttributes(found as Attributes);
            }
        },
        onEnd() {},
        forceFlush: () => Promise.resolve(),
        shutdown: () => Promise.resolve(),
    };
}

/** The running request's on Vercel, which waits for what it's given. */
type VercelRequestContext = {
    get(): { waitUntil(task: () => Promise<unknown>): void } | undefined;
};

/**
 * On Vercel, sends a request's logs once its span ends, before the
 * function can be frozen, as `@vercel/otel` does its spans.
 */
function flushLogsOnVercel(processors: LogRecordProcessor[]): SpanProcessor {
    const key = Symbol.for("@vercel/request-context");
    return {
        onStart() {},
        onEnd(span) {
            if (span.parentSpanContext && !span.parentSpanContext.isRemote) {
                return;
            }
            const request = (globalThis as { [key]?: VercelRequestContext })[
                key
            ]?.get();
            request?.waitUntil(() =>
                Promise.all(processors.map((p) => p.forceFlush()))
            );
        },
        forceFlush: () => Promise.resolve(),
        shutdown: () => Promise.resolve(),
    };
}

/** Whether the site sends anything: told where to, or on Vercel. */
export function telemetryConfigured(env: NodeJS.ProcessEnv): boolean {
    if (env.OTEL_SDK_DISABLED === "true") return false;
    return Boolean(
        env.OTEL_EXPORTER_OTLP_ENDPOINT ||
        env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT ||
        env.VERCEL
    );
}

/** Whether logs go out too: anywhere told where to, unless they're off. */
function sendsLogs(env: NodeJS.ProcessEnv): boolean {
    if (env.OTEL_LOGS_EXPORTER === "none") return false;
    return Boolean(
        env.OTEL_EXPORTER_OTLP_ENDPOINT || env.OTEL_EXPORTER_OTLP_LOGS_ENDPOINT
    );
}

async function logProcessors(): Promise<LogRecordProcessor[]> {
    const [{ BatchLogRecordProcessor }, { OTLPLogExporter }] =
        await Promise.all([
            import("@opentelemetry/sdk-logs"),
            import("@opentelemetry/exporter-logs-otlp-http"),
        ]);
    // Where to, and its headers, from the environment.
    return [new BatchLogRecordProcessor({ exporter: new OTLPLogExporter() })];
}

/**
 * The standard `OTEL_TRACES_SAMPLER` and `OTEL_TRACES_SAMPLER_ARG`: every
 * request by default, or a share of them, keeping a caller's decision
 * (`parentbased_…`) when the request carries one.
 */
export function samplerFromEnv(env: NodeJS.ProcessEnv): Sampler {
    const ratio = Number(env.OTEL_TRACES_SAMPLER_ARG ?? 1);
    const share = new TraceIdRatioBasedSampler(
        Number.isFinite(ratio) && ratio >= 0 && ratio <= 1 ? ratio : 1
    );
    switch (env.OTEL_TRACES_SAMPLER) {
        case "always_off":
            return new AlwaysOffSampler();
        case "always_on":
            return new AlwaysOnSampler();
        case "traceidratio":
            return share;
        case "parentbased_always_off":
            return new ParentBasedSampler({ root: new AlwaysOffSampler() });
        case "parentbased_traceidratio":
            return new ParentBasedSampler({ root: share });
        default:
            return new ParentBasedSampler({ root: new AlwaysOnSampler() });
    }
}

/** Next.js's build output, which the server sends as it is. */
const BUILD_OUTPUT = /^\/_next\/static\//;

/**
 * `sampler`, but never a request for a path `skip` names, or for the build's
 * files, and always one for a path `always` names: Next.js starts each
 * request's span with its path, and the spans under it follow its decision.
 * Never Next.js's work outside a request (loading a route's code as the
 * server warms up), each of which would be a trace of its own.
 */
export class PathSampler implements Sampler {
    private readonly skip: (path: string) => boolean;
    private readonly always: (path: string) => boolean;

    constructor(
        private readonly sampler: Sampler,
        paths: {
            skip?: (path: string) => boolean;
            always?: (path: string) => boolean;
        } = {}
    ) {
        this.skip = paths.skip ?? (() => false);
        this.always = paths.always ?? (() => false);
    }

    shouldSample(
        context: Context,
        traceId: string,
        name: string,
        kind: SpanKind,
        attributes: Attributes,
        links: Link[]
    ): SamplingResult {
        const outsideRequest =
            kind !== SpanKind.SERVER && !trace.getSpanContext(context);
        if (outsideRequest && attributes["next.span_category"] === "nextjs") {
            return { decision: SamplingDecision.NOT_RECORD };
        }
        const target = attributes["http.target"];
        if (kind === SpanKind.SERVER && typeof target === "string") {
            const path = target.split("?", 1)[0];
            if (BUILD_OUTPUT.test(path) || this.skip(path)) {
                return { decision: SamplingDecision.NOT_RECORD };
            }
            if (this.always(path)) {
                return { decision: SamplingDecision.RECORD_AND_SAMPLED };
            }
        }
        return this.sampler.shouldSample(
            context,
            traceId,
            name,
            kind,
            attributes,
            links
        );
    }

    toString(): string {
        return `PathSampler{${this.sampler.toString()}}`;
    }
}

/** What Next.js tells `onRequestError()` of the request. */
export interface FailedRequest {
    path: string;
    method: string;
}

/** What Next.js tells `onRequestError()` of where it failed. */
export interface FailureContext {
    routerKind: string;
    routePath: string;
    routeType: string;
    renderSource?: string;
}

/**
 * Logs a request that failed, with the trace it failed in: kept whether or
 * not the trace is. Nothing without logs (`sendsLogs()`).
 */
export function logRequestError(
    error: unknown,
    request: FailedRequest,
    context: FailureContext
): void {
    const failure = error instanceof Error ? error : new Error(String(error));
    const digest = (failure as Error & { digest?: unknown }).digest;
    logs.getLogger("mtncms").emit({
        severityNumber: SeverityNumber.ERROR,
        severityText: "ERROR",
        body: `${request.method} ${context.routePath} failed: ${failure.message}`,
        attributes: {
            "exception.type": failure.name,
            "exception.message": failure.message,
            ...(failure.stack && { "exception.stacktrace": failure.stack }),
            ...(typeof digest === "string" && { "next.error.digest": digest }),
            "http.request.method": request.method,
            // Without the query, which can carry a token.
            "url.path": request.path.split("?", 1)[0],
            "http.route": context.routePath,
            "next.route.type": context.routeType,
            ...(context.renderSource && {
                "next.render.source": context.renderSource,
            }),
        },
    });
}
