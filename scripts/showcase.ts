/**
 * Builds the showcase in its own database: a page per block with its
 * examples (MtnCMS's and `src/blocks/examples.ts`), a header menu of them,
 * and every setting filled, on made-up live data. `pnpm showcase` runs it,
 * then the dev server:
 *
 *   pnpm showcase                     (payload site:showcase)
 *
 * Once the database has pages, it's left as it is: `pnpm showcase:reset`
 * starts it over.
 */
import { getOptions, resortOptions } from "@mtncms/core";
import { seedShowcase } from "@mtncms/core/showcase";
import { strictObject, type CollectionSlug } from "payload";
import { defineCLICommand } from "payload/cli";

import { siteBlockExamples } from "../src/blocks/examples";

export const showcaseCommand = defineCLICommand({
    description:
        "Build the showcase, every block with its examples, in an empty database.",
    input: strictObject({}),
    handler: async ({ getPayload }) => {
        if (process.env.MTNCMS_SHOWCASE !== "true") {
            console.error(
                "The showcase runs with MTNCMS_SHOWCASE=true, in a database of its own: use pnpm showcase."
            );
            return 1;
        }
        const payload = await getPayload({ disableOnInit: true });
        const resort = { slug: getOptions(payload.config).resort };
        const { totalDocs } = await payload.count({
            collection: "pages" as CollectionSlug,
            ...resortOptions(resort),
            overrideAccess: true,
        });
        if (totalDocs > 0) {
            console.log(
                "The showcase is there already. pnpm showcase:reset starts it over."
            );
            return 0;
        }
        const { missingExamples } = await seedShowcase(payload, {
            resort,
            examples: siteBlockExamples,
        });
        if (missingExamples.length) {
            console.log(
                `No examples yet of ${missingExamples.join(", ")}: add them to src/blocks/examples.ts.`
            );
        }
        return 0;
    },
});
