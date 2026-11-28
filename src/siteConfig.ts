import path from "path";
import { fileURLToPath } from "url";

import {
    defineMtnConfig,
    mtnManager,
    mtnManagerSignIn,
    parseMtnManagerDomain,
    type DefineMtnConfigOptions,
    type Terrain,
} from "@mtncms/core";
import {
    isShowcaseState,
    showcaseSource,
    type ShowcaseState,
} from "@mtncms/core/showcase";

import { siteBlocks } from "./blocks/index";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * What differs between hosts: where data and files live, and how, and the
 * host's own commands.
 */
export type HostOptions = Pick<
    DefineMtnConfigOptions,
    "db" | "storage" | "cli"
> & {
    /** Further MtnCMS options, e.g. turning off work done on startup. */
    mtncms?: Partial<NonNullable<DefineMtnConfigOptions["mtncms"]>>;
};

/**
 * The site's Payload config, with the host's database and storage
 * (`payload.config.ts`).
 */
export function siteConfig(
    { mtncms, ...host }: HostOptions,
    env: NodeJS.ProcessEnv = process.env
) {
    // The resort's MtnManager address, e.g. https://summit-peak.mtnmanager.com.
    // Without it (empty, or "none" where a value is required, as in
    // Vercel's Deploy Button) the site has no live resort data: no snow
    // report, hours or other blocks that need MtnManager.
    const domain = env.MTNMANAGER_DOMAIN?.trim();
    // The showcase (`pnpm showcase`): every block on made-up live data,
    // in a database of its own, never MtnManager's.
    const showcase = env.MTNCMS_SHOWCASE === "true";
    const mtnManagerDomain =
        !showcase && domain && domain.toLowerCase() !== "none"
            ? parseMtnManagerDomain(domain)
            : undefined;

    return defineMtnConfig({
        // Without MtnManager, the slug only names the site's one resort.
        resort: showcase ? "showcase" : (mtnManagerDomain?.resort ?? "site"),
        mtncms: {
            dataSource: showcase
                ? showcaseSource({
                      state: showcaseState(env.MTNCMS_SHOWCASE_STATE),
                  })
                : mtnManagerDomain
                  ? mtnManager({
                        apiBaseDomain: mtnManagerDomain.apiBaseDomain,
                        // On unless turned off: MtnManager sends them once the
                        // site's address is saved in its settings.
                        webhooks: env.MTNMANAGER_WEBHOOKS !== "false",
                    })
                  : null,
            mediaDir: env.MEDIA_DIR,
            // Checked by MtnCMS: "mountain" or "hill".
            terrain: (env.MTNCMS_TERRAIN || undefined) as Terrain | undefined,
            // The site's language, e.g. "fr" or "fr-CA". Defaults to English.
            locale: env.MTNCMS_LOCALE,
            // On Vercel, the production domain is known without setting it.
            siteUrl:
                env.SITE_URL ||
                (env.VERCEL_PROJECT_PRODUCTION_URL &&
                    `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`),
            // Sign in with MtnManager, once the site has a client there.
            signIn:
                mtnManagerDomain &&
                env.MTNMANAGER_CLIENT_ID &&
                env.MTNMANAGER_CLIENT_SECRET
                    ? mtnManagerSignIn({
                          clientId: env.MTNMANAGER_CLIENT_ID,
                          clientSecret: env.MTNMANAGER_CLIENT_SECRET,
                          apiBaseDomain: mtnManagerDomain.apiBaseDomain,
                      })
                    : undefined,
            // "false" for only MtnManager's users, with no password accounts.
            passwordSignIn: env.MTNCMS_PASSWORD_SIGN_IN !== "false",
            // A public demo of the admin, with a shared account.
            demo: env.MTNCMS_DEMO_EMAIL
                ? {
                      email: env.MTNCMS_DEMO_EMAIL,
                      password: env.MTNCMS_DEMO_PASSWORD ?? "",
                  }
                : undefined,
            // The site's own blocks, beside MtnCMS's: see src/blocks.
            blocks: siteBlocks,
            // On Vercel every function starts the site, so the starter
            // site and amenities are made when it's built (scripts/setup.ts).
            ...(env.VERCEL && { seed: false, syncAmenities: false }),
            // The showcase is made by `pnpm showcase`, not the starter seed.
            ...(showcase && { seed: false }),
            ...mtncms,
        },
        telemetry: false,
        ...host,
        admin: { importMap: { baseDir: path.resolve(dirname) } },
        typescript: {
            outputFile: path.resolve(dirname, "payload-types.ts"),
            // The types are made with MtnManager connected (`pnpm
            // generate:types`), so its options and descriptions are in them
            // whatever this site's source. With another source, or none, the
            // dev server leaves them alone.
            ...(!mtnManagerDomain && { autoGenerate: false }),
        },
    });
}

/**
 * How the showcase's resort's day is going (`MTNCMS_SHOWCASE_STATE`):
 * open, summer, closed or empty.
 */
function showcaseState(value: string | undefined): ShowcaseState {
    const state = value?.trim() || "open";
    if (!isShowcaseState(state)) {
        throw new Error(
            `MTNCMS_SHOWCASE_STATE is "${state}": use open, summer, closed or empty.`
        );
    }
    return state;
}
