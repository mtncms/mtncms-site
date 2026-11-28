import { contentRoute } from "@/site";

// Each of the news articles' own pages, from MtnCMS (`contentRoute()`), at
// /news/{slug}: the folder must be its path. Cached like pages; see
// ../../[[...slug]].
const route = contentRoute("news");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const instant = false;

export default route.Page;
