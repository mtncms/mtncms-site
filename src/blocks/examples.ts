import type { BlockExamples } from "@mtncms/core/showcase";

/**
 * Examples of the site's own blocks (see `index.ts`), by slug, for the
 * showcase (`pnpm showcase`): each its own page, under Site blocks in the
 * header, beside MtnCMS's blocks.
 * Give each block an example per option and edge case, labelled with
 * what's particular about it. A link to another block's page names it with
 * `blockPage()` (from `@mtncms/core/showcase`). For the announcement in the
 * README:
 *
 *   siteAnnouncement: [
 *       {
 *           label: "With a button",
 *           block: (c) => ({
 *               text: "Opening day is November 28.",
 *               button: c.page("Buy tickets", blockPage("pricingTable")),
 *           }),
 *       },
 *       { label: "Heading only", block: () => ({}) },
 *   ],
 */
export const siteBlockExamples: BlockExamples = {};
