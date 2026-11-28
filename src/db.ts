import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";

import { migrations } from "./migrations/postgres";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Whether the site is built or running on Vercel, which sets `VERCEL`.
 * Each of its functions is a short-lived server of the site, so what a
 * Node server does when it starts (migrations, the starter site) happens
 * once per deploy instead, in `scripts/setup.ts`.
 */
export const onVercel = Boolean(process.env.VERCEL);

/**
 * The site's Postgres. In development Payload syncs the schema itself; in
 * production the migrations run on startup, or on Vercel when it builds
 * the site.
 *
 * The URL is `DATABASE_URL`; on Vercel, Neon's `POSTGRES_URL` too.
 *
 * `DATABASE_PUSH=false` turns that syncing off in development, for a
 * database built by the migrations (a copy of a production one, say): run
 * `payload migrate` after a schema change instead.
 */
export function databaseAdapter(
    url = process.env.DATABASE_URL ||
        (onVercel ? process.env.POSTGRES_URL : undefined)
) {
    if (!url || !/^postgres(ql)?:\/\//.test(url)) {
        throw new Error(
            onVercel
                ? "MtnCMS: the site needs a Postgres database. Connect a Neon database to the project (Storage, in the project's dashboard), which sets DATABASE_URL, then deploy again."
                : "MtnCMS: set DATABASE_URL to a postgres:// URL. For a local database, see Databases in the README."
        );
    }
    return postgresAdapter({
        pool: { connectionString: url },
        migrationDir: path.resolve(dirname, "migrations/postgres"),
        prodMigrations: onVercel ? undefined : migrations,
        push: process.env.DATABASE_PUSH !== "false",
    });
}
