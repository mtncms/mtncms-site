import { databaseAdapter } from "./db";
import { siteConfig } from "./siteConfig";
import { storageAdapters } from "./storage";

/** The site on a Node server: `pnpm dev`, `next start` or the standalone build. */
export default siteConfig({
    db: databaseAdapter(),
    storage: storageAdapters(),
    // `pnpm setup:site`, for hosts that ready the database before the
    // site starts (Vercel).
    cli: {
        commands: {
            "site:setup": "../scripts/setup.ts#setupCommand",
            // `pnpm showcase`
            "site:showcase": "../scripts/showcase.ts#showcaseCommand",
        },
    },
});
