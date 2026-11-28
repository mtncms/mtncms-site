import type { SiteBlock } from "@mtncms/core";

/**
 * The site's own blocks, beside MtnCMS's: each one's slug starts with
 * "site" and is a database table, so adding, renaming or removing one is a
 * schema change (see the README's "Databases"). `render.tsx` renders
 * them. The README's "Your own blocks" walks through adding one.
 *
 * This file is the Payload config's half, with no React, as the CLI and
 * migrations load it too.
 */
export const siteBlocks: SiteBlock[] = [];
