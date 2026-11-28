import {
    ONE_SITE,
    parseStrictTransportSecurity,
    siteProxy,
} from "@mtncms/core/routing";
import type { NextRequest } from "next/server";

import { recordProxyResponse } from "./requestSpan";

/**
 * Besides the address the request was sent to, as in siteConfig.ts.
 * Behind a proxy that sends its own `Host` (nginx's `proxy_pass` does
 * unless told otherwise), SITE_URL is how a change from the site is known.
 */
const SITE_ORIGINS = [
    process.env.SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
        `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
].filter((origin): origin is string => Boolean(origin));

/**
 * The site's `Strict-Transport-Security`, when MTNCMS_HSTS gives one
 * (see the README's "HTTPS only"). A value that isn't one fails every
 * request, saying what's wrong, rather than send browsers a mistake.
 */
const HSTS = process.env.MTNCMS_HSTS?.trim()
    ? parseStrictTransportSecurity(process.env.MTNCMS_HSTS, "MTNCMS_HSTS")
    : undefined;

/**
 * Every page renders under the site's one segment, in the site's language,
 * MTNCMS_LOCALE's, as in siteConfig.ts. See `siteProxy`. How it
 * answered goes on the request's span (`recordProxyResponse`).
 */
export function proxy(request: NextRequest) {
    return recordProxyResponse(
        siteProxy(request, {
            site: ONE_SITE,
            locale: process.env.MTNCMS_LOCALE || "en",
            allowedOrigins: SITE_ORIGINS,
            strictTransportSecurity: HSTS,
        })
    );
}

export const config = {
    matcher: [
        // Payload's admin route (`routes.admin`); its pages always render per
        // request. Prefetches don't render a document, so they skip the policy.
        {
            source: "/admin/:path*",
            missing: [
                { type: "header", key: "next-router-prefetch" },
                { type: "header", key: "purpose", value: "prefetch" },
            ],
        },
        // Payload's API and MtnCMS's endpoints, for `isCrossSiteWrite`.
        "/api/:path*",
        // The site's pages: everything but the admin, the API, Next.js's
        // own files, the preview routes (`/next/...`), the sitemap,
        // robots.txt and the icons (`/favicon.ico`, `/apple-touch-icon.png`).
        // Other addresses like those are then a page's "not found": nothing
        // reaches app/(frontend)/[site] but through the rewrite.
        "/((?!(?:admin|api|next)(?:/|$)|_next/|sitemap\\.xml$|robots\\.txt$|favicon\\.ico$|apple-touch-icon\\.png$).*)",
    ],
};
