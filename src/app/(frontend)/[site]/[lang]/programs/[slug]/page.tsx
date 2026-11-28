import { contentRoute } from "@/site";

// Each of the programs' own pages, from MtnCMS (`contentRoute()`), at
// /programs/{slug}: the folder must be its path. Cached like pages; see
// ../../[[...slug]].
const route = contentRoute("programs");

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const instant = false;

export default route.Page;
