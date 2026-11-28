import "@mtncms/core/styles.css";
import "@/blocks/blocks.css";

import { layoutRoute } from "@/site";

// Every page, in the language of its address (see `proxy.ts`), inside the
// site's header and footer (`layoutRoute`), cached like the pages. For a
// layout of your own, build it from `siteChrome()`, `SiteHead` and
// `SiteBodyStart`, as `layoutRoute` does; stylesheets are imported here.
export const generateMetadata = layoutRoute.generateMetadata;

export default layoutRoute.Layout;
