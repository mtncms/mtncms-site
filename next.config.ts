import path from "path";
import { fileURLToPath } from "url";

import { withMtnCMS, type MtnNextOptions } from "@mtncms/core/next-config";
import { withPayload } from "@payloadcms/next/withPayload";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * The site's Next.js config: MtnCMS's (`withMtnCMS()`: Cache Components,
 * which its caching is built on, security headers, and whether a CDN may
 * keep pages, on Vercel or when built with `CDN_CACHE_PAGES=true`; see the
 * README's Caching), then Payload's. Add the site's own settings here;
 * what's set here wins, and `headers()` are added to MtnCMS's.
 */
export function siteNextConfig(options: MtnNextOptions = {}) {
    return withPayload(
        withMtnCMS(
            {
                agentRules: false,
                // Don't write upgrade reminders into AGENTS.md on dev/build.
                experimental: { agentUpgrade: false },
                // A self-contained server in .next/standalone that any Node
                // host can run.
                output: "standalone",
            },
            { dir: dirname, ...options }
        ),
        { devBundleServerPackages: false }
    );
}

export default siteNextConfig();
