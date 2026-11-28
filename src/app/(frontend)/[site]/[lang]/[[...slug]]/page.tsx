import { pageRoute } from "@/site";

// The site's pages, from MtnCMS (`pageRoute`): "/" is the season's home
// page. Cached, and refreshed when an editor publishes (see `@/site`).
export const generateStaticParams = pageRoute.generateStaticParams;
export const generateMetadata = pageRoute.generateMetadata;

// Navigating here waits for the page, rendered whole: it reads `params`
// outside <Suspense> on purpose (see `withMtnCMS()`). This says so, rather
// than have Next.js's dev overlay warn on every page.
export const instant = false;

export default pageRoute.Page;
