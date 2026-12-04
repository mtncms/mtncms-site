/**
 * Readies the database for a new deploy: runs new migrations, creates the
 * starter site when there are no pages, and adds draft pages for the
 * data source's new amenities. A Node server does this when it starts; on
 * Vercel, where every function starts the site, `vercel-build` runs this
 * once before `next build`.
 *
 *   pnpm setup:site    (payload site:setup)
 *
 * Preview deployments are skipped: they share the production database
 * unless each has its own (Postgres preview branches), and a branch's
 * migrations mustn't reach production before it's merged. With branches
 * on, set MTNCMS_SETUP_PREVIEWS=true. Payload loads the site's config
 * before any command, so a preview still needs a database to point at,
 * as it does to run.
 */
import { prepareSite } from "@mtncms/core";
import { strictObject, type Migration } from "payload";
import { defineCLICommand } from "payload/cli";

import { migrations } from "../src/migrations/postgres";
import { vercelStorageProblem } from "../src/storage";

export const setupCommand = defineCLICommand({
    description:
        "Run new migrations, create the starter site if there are no pages, and sync amenities.",
    input: strictObject({}),
    handler: async ({ getPayload }) => {
        if (
            process.env.VERCEL_ENV === "preview" &&
            process.env.MTNCMS_SETUP_PREVIEWS !== "true"
        ) {
            console.log(
                "MtnCMS: a preview deployment, so the database is left as it is. With a database per preview, set MTNCMS_SETUP_PREVIEWS=true."
            );
            return 0;
        }
        // Before the starter site is created: its images would be lost, and
        // it's only created once.
        const problem = vercelStorageProblem();
        if (problem) {
            console.error(problem);
            return 1;
        }
        const payload = await getPayload({ disableOnInit: true });
        // (Payload types a migration's arguments as `unknown`.)
        await payload.db.migrate({
            migrations: migrations as unknown as Migration[],
        });
        await prepareSite(payload, { seed: true, syncAmenities: true });
        return 0;
    },
});
