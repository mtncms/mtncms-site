import config from "@payload-config";
import { defineSite } from "@mtncms/core/next";
import { lang, site } from "next/root-params";

import { siteRenderers } from "@/blocks/render";

/**
 * The site's routes' helpers (`defineSite()`): its Payload config, how its
 * own blocks render, and its root params, `app/(frontend)/[site]/[lang]`.
 * Routes import from here, so this has run before they do.
 *
 * How pages are cached: each route reads the request first, outside any
 * cache, with `previewState()`, then renders in a `"use cache"` function
 * or component, given what it read, and gets the render context there
 * with `getSite(lang, preview)`. A Payload query or live-data read outside
 * one makes the page render on every request, which no CDN keeps.
 */
export const { previewState, getSite, findSite, getRequestSite } = defineSite({
    config,
    blocks: siteRenderers,
    rootParams: { site, lang },
});

// The routes, from MtnCMS: route files import them from here.
export * from "@mtncms/core/next";
