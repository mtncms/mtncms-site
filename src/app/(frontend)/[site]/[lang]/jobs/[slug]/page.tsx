import { contentRoute } from "@/site";

// Each of the jobs' own pages, from MtnCMS (`contentRoute()`), at
// /jobs/{slug}: the folder must be its path. Cached like pages; see
// ../../[[...slug]].
const route = contentRoute("jobs");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const instant = false;

export default route.Page;
