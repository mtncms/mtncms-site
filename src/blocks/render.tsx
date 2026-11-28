import { defineBlockRenderers } from "@mtncms/core/render";

/**
 * How the site's own blocks render (see `index.ts`), by slug, passed to
 * the render context in `site.ts`. MtnCMS wraps each in a section on its
 * background, with `data-block` set to its slug in kebab case. Style them
 * in `blocks.css` with the `--mtn-*` tokens, so they follow Site settings'
 * theme.
 */
export const siteRenderers = defineBlockRenderers({});
