import { contentRoute } from "@/site";

// Each of the amenities' own pages, from MtnCMS (`contentRoute()`), at
// /amenities/{slug}: the folder must be its path. Cached like pages; see
// ../../[[...slug]].
const route = contentRoute("amenities");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const instant = false;

export default route.Page;
