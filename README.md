# MtnCMS site

A ski resort website built on [MtnCMS](https://github.com/mtncms/mtncms-core) (Payload and Next.js) and connected to [MtnManager](https://mtnmanager.com). Live data such as lifts, runs, snow, and hours come from MtnManager. The site holds the editorial content around it. It also runs without MtnManager.

You can deploy it as it is, or fork it and make it your own while still taking each new MtnCMS release.

> **Beta.** MtnCMS is new and built on the Payload 4 beta, so expect changes between releases. Each release's [changelog](https://github.com/mtncms/mtncms-core/blob/main/CHANGELOG.md) says what a site needs to do when it upgrades.

- [Try it locally](#try-it-locally)
- [Deploy to Vercel](#deploy-to-vercel)
- [Deploy to a Node server](#deploy-to-a-node-server)
- [Settings](#settings)
- [Your site and upgrading](#your-site-and-upgrading)
- [Databases](#databases) · [File storage](#file-storage) · [Caching](#caching) · [HTTPS only](#https-only) · [Tracing and logs](#tracing-and-logs)
- [Theming](#theming) · [Your own blocks](#your-own-blocks) · [Your own pages](#your-own-pages)

## Try it locally

You need Node 24.22 or later, pnpm (`corepack enable`) and Docker, or any other way to run Postgres.

```bash
docker run -d --name mtncms-db -p 5433:5432 -e POSTGRES_USER=mtncms -e POSTGRES_PASSWORD=mtncms postgres:17
pnpm install
cp .env.example .env   # points at the demo resort: MTNMANAGER_DOMAIN=https://demo.mtnmanager.com
pnpm dev
```

Open http://localhost:3000, and create the first editor account at http://localhost:3000/admin.

On its first start the site creates the database's tables and builds a starter site from the resort's MtnManager data:

- Home, conditions, hours, trail map, and webcams pages.
- An amenity page, with a directory page, for each lodge, restaurant and service.
- Tickets & passes, Lessons & rentals, Getting here, Events, Blog and Careers pages, ready for you to fill in.

Amenities added in MtnManager later show up as drafts the next time the site starts. To get them straight away, use **Sync from MtnManager** in the Amenities list's ⋯ menu.

Editors can preview drafts with the Preview button or Live Preview.

### Without MtnManager

Leave `MTNMANAGER_DOMAIN` empty. Pages, news, events, products, programs and jobs all still work. Trail maps become uploaded images, and webcams are added by image address. The admin hides the blocks that need live data (conditions report, hours, powder alerts, terrain parks, parking, amenities).

The starter site then includes only pages that need no live data. Finish the Trail map and Webcams pages yourself, and set the resort's name and time zone in Site settings.

The database is the same either way, so you can connect MtnManager later by setting `MTNMANAGER_DOMAIN`.

### The showcase

```bash
pnpm showcase
```

This runs a site with every block on it, for checking a theme or a change against all of them, at http://localhost:3000. Each block has its own page, with every option and edge case (no heading, a long heading, one item, the most items allowed, an empty list). The header has a menu of blocks for each group in the admin's "Add block" list, and the home page lists them all. Collections, Site settings, the Header and the Footer are filled in with edge cases too.

Its live data is made up, so it's the same every time. `MTNCMS_SHOWCASE_STATE` sets how the day is going: `open` (the default), `summer`, `closed` or `empty`. For example, `MTNCMS_SHOWCASE_STATE=closed pnpm showcase`.

The showcase has its own database (`mtncms_showcase`, on the local Postgres) and uploads folder (`showcase-media`), and never connects to MtnManager. `pnpm showcase:reset` starts it over. It uses port 3000, so stop your site's dev server first.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmtncms%2Fmtncms-site&project-name=mtncms&repository-name=my-resort&env=PAYLOAD_SECRET%2CMTNMANAGER_DOMAIN&envDefaults=%7B%22MTNMANAGER_DOMAIN%22%3A%22https%3A%2F%2Fdemo.mtnmanager.com%22%7D&envDescription=PAYLOAD_SECRET%3A%20a%20long%20random%20string%20%28openssl%20rand%20-hex%2032%29.%20MTNMANAGER_DOMAIN%3A%20your%20resort%27s%20MtnManager%20address%2C%20or%20none.&envLink=https%3A%2F%2Fgithub.com%2Fmtncms%2Fmtncms-site%23deploy-to-vercel&stores=%5B%7B%22type%22%3A%22integration%22%2C%22integrationSlug%22%3A%22neon%22%2C%22productSlug%22%3A%22neon%22%7D%2C%7B%22type%22%3A%22blob%22%2C%22access%22%3A%22public%22%7D%5D)

1. Click **Deploy with Vercel**. It copies this repository into a new one of yours, creates a Vercel project, and connects a Neon Postgres database and a public Vercel Blob store for uploads.

    > To keep taking MtnCMS releases, create your repository as described in [Your site and upgrading](#your-site-and-upgrading) first, then import it in Vercel, connect Neon and a public Blob store under the project's **Storage** tab, and set the two settings below.

2. Fill in the two settings it asks for:
    - `PAYLOAD_SECRET`: a long random string, e.g. from `openssl rand -hex 32`. Changing it later signs everyone out.
    - `MTNMANAGER_DOMAIN`: your resort's MtnManager address, e.g. `https://summit-peak.mtnmanager.com`, or `none` for a site without MtnManager.
3. Once it's deployed, create the first editor account at `/admin`.
4. Put the project's functions in the same region as the database (**Settings → Functions**), since every page render queries it.
5. When you add your own domain, set `SITE_URL` to it. Until then, the site uses the project's production domain.

Add any other [settings](#settings) under the project's **Environment Variables**, and redeploy.

**How it works on Vercel.** Vercel can start a new copy of the site for any request, so the startup work happens in the build instead. `vercel-build` runs `pnpm setup:site`, which runs new migrations, creates the starter site on the first deploy and adds draft amenities, then builds the site. All copies share Vercel's cache, so a publish shows everywhere at once.

**Preview deployments** share the production database by default, so they skip migrations and setup. A preview of a branch with a schema change may fail until it's merged. To preview schema changes, turn on preview branches in the Neon integration's settings, which gives each preview its own database, and set `MTNCMS_SETUP_PREVIEWS=true` for previews.

## Deploy to a Node server

The site builds to a self-contained Node server (Next.js's `standalone` output). You can run it on a VPS, in Docker, or on any host that runs Node. On startup it runs new migrations and creates the starter site if the database is empty.

**Before you start**, decide where data lives. The server runs from `.next/standalone`, and each build replaces that folder, so relative paths must not point inside it:

- **Database**: a Postgres the server can reach (`DATABASE_URL=postgres://…`).
- **Uploads**: on a lasting disk, set `MEDIA_DIR` to an absolute path, e.g. `/var/lib/mtncms/media`. On a host whose disk doesn't last (most containers and PaaS), use an S3-compatible bucket instead (see [File storage](#file-storage)).

**Steps:**

1. Install Node 24.22 or later and pnpm (`corepack enable`), then get your site's code on the server (or in your CI).
2. Create `.env` with at least these, plus any other [settings](#settings):

    ```sh
    PAYLOAD_SECRET=…                       # openssl rand -hex 32
    SITE_URL=https://www.your-resort.com
    MTNMANAGER_DOMAIN=https://your-resort.mtnmanager.com
    DATABASE_URL=postgres://user:password@host:5432/mtncms
    MEDIA_DIR=/var/lib/mtncms/media        # or S3_* settings
    ```

3. Build the server:

    ```bash
    pnpm install --frozen-lockfile
    pnpm build
    cp -r .next/static .next/standalone/.next/static
    ```

    The build copies `.env` into `.next/standalone`, and the server reads it from there. Settings from your process manager or container (`systemd`'s `EnvironmentFile`, `docker run --env-file`) work too, and take precedence.

4. Start it:

    ```bash
    node .next/standalone/server.js
    ```

    It listens on port 3000 on every address. `PORT` and `HOSTNAME` change that (`HOSTNAME=::` for IPv6 as well).

5. Keep it running with a process manager, e.g. a systemd service:

    ```ini
    [Service]
    WorkingDirectory=/srv/my-resort
    EnvironmentFile=/srv/my-resort/.env
    ExecStart=/usr/bin/node .next/standalone/server.js
    Restart=always
    User=mtncms

    [Install]
    WantedBy=multi-user.target
    ```

6. Put HTTPS in front of it with a reverse proxy (Caddy, nginx) or your host's load balancer. Set `SITE_URL` to the public address: if the proxy changes the `Host` header (nginx's `proxy_pass` does unless told otherwise), editors' saves are refused with "Cross-site request refused" without it.
7. Open `/admin` and create the first editor account.

To deploy a new version, repeat steps 3 and 4. Migrations run when the server starts.

In Docker, build in one stage and copy `.next/standalone` and `.next/static` into a `node:24-slim` image (keeping the same layout), set `HOSTNAME=0.0.0.0`, and mount a volume for uploads or use a bucket. The build needs `DATABASE_URL` set, but doesn't connect to it.

If you're running more than one server, you'll need to give them a shared cache. Each server caches pages itself, and a publish only clears the cache of the server that receives it. See [Caching](#caching).

## Settings

Set these in `.env` locally, in **Environment Variables** on Vercel, or in your server's environment. `.env.example` lists them all with notes.

| Setting                                            | What it does                                                                                                                                 |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `PAYLOAD_SECRET`                                   | **Required in production.** Signs editors' sessions. A long random string.                                                                   |
| `SITE_URL`                                         | **Required in production** (on Vercel, defaults to the production domain). The public address, for the sitemap, canonical links and sharing. |
| `MTNMANAGER_DOMAIN`                                | Your resort's MtnManager address. Empty or `none` for a site without MtnManager.                                                             |
| `DATABASE_URL`                                     | `postgres://…`. Required. See [Databases](#databases).                                                                                       |
| `MEDIA_DIR`                                        | Where uploads go on disk. Defaults to `images`, `documents` and `fonts` in the working folder.                                               |
| `BLOB_STORE_ID`, `S3_*`                            | Store uploads in Vercel Blob or an S3-compatible bucket. See [File storage](#file-storage).                                                  |
| `MTNMANAGER_CLIENT_ID`, `MTNMANAGER_CLIENT_SECRET` | Lets staff sign in with MtnManager. See below.                                                                                               |
| `MTNCMS_PASSWORD_SIGN_IN`                          | `false` to allow only MtnManager sign-in.                                                                                                    |
| `MTNMANAGER_WEBHOOKS`                              | `false` if MtnManager doesn't send the site webhooks. See [Caching](#caching).                                                               |
| `MTNCMS_LOCALE`                                    | The site's language, e.g. `fr` or `fr-CA`. Defaults to `en`.                                                                                 |
| `MTNCMS_TERRAIN`                                   | `hill` if skiers call the resort "the hill" (e.g. menu say "The Hill"). Only read when the starter site is created.                          |
| `MTNCMS_HSTS`                                      | Sends `Strict-Transport-Security`. See [HTTPS only](#https-only).                                                                            |
| `OTEL_*`                                           | Traces and logs. See [Tracing and logs](#tracing-and-logs).                                                                                  |

**Sign in with MtnManager.** Enter your site's address in the resort's MtnManager settings (until the site signs in with MtnManager, the admin's dashboard links managers there with the address filled in), turn on sign-in, and set `MTNMANAGER_CLIENT_ID` and `MTNMANAGER_CLIENT_SECRET` to the client ID and secret it gives you. Staff sign in with their MtnManager account, and their MtnManager roles decide what they can do.

## Your site and upgrading

To take future MtnCMS releases, start your repository from a clone of this one, so it keeps its history. (GitHub's "Use this template" starts a new history, which can't merge releases.)

```bash
git clone https://github.com/mtncms/mtncms-site.git my-resort
cd my-resort
git remote rename origin upstream
git remote add origin <your repository>
git push -u origin main
```

Then make it your own: the theme and custom CSS (in Site settings, or a stylesheet), [your own blocks](#your-own-blocks), collections in `src/siteConfig.ts`, and [pages of your own](#your-own-pages) in `src/app`. The routes it comes with are a few lines each, re-exporting MtnCMS's (`@mtncms/core/next`), so its fixes and features come with each upgrade: replace one with your own only when you need to. Leave `@mtncms/core`'s code alone; you get its fixes and features by upgrading.

### Upgrading

Each MtnCMS release is a commit here, tagged with its version. First read its entry in [the CHANGELOG](https://github.com/mtncms/mtncms-core/blob/main/CHANGELOG.md). Then merge the tag, keeping your own migrations:

```bash
git fetch upstream --tags
git merge --no-commit 0.2.0                              # the release's tag
git restore --source=HEAD --staged --worktree src/migrations
pnpm install
pnpm generate:importmap && pnpm generate:types           # regenerate rather than merge these
pnpm db:sync                                             # update your local database
pnpm migrate:create upgrade-0.2.0                        # your migration for the release
pnpm migrate:test && pnpm migrate:check
git commit
```

If the changelog lists a **data move**, call it in the new migration as it shows. Without it the migration would drop that data, so the site refuses to start until it has run.

If your site doesn't track mtncms/mtncms-site, upgrade the package on its own (`pnpm add @mtncms/core@latest`) and follow the same steps from `pnpm install`.

## Databases

The site runs on Postgres, at `DATABASE_URL`. For local work, `.env.example` points at this one:

```bash
docker run -d --name mtncms-db -p 5433:5432 -e POSTGRES_USER=mtncms -e POSTGRES_PASSWORD=mtncms postgres:17
```

In development, Payload updates the database's tables to match the code. In production, the site runs the migrations in `src/migrations` when it starts (on Vercel, when it builds), so a deploy needs no separate step. Don't point a production site at a database that development has updated; start it on an empty one.

After changing a collection or block, or upgrading `@mtncms/core`, update the local database and create a migration:

```bash
pnpm db:sync                 # the local database, before starting the dev server
pnpm migrate:create <name>   # a migration for the changes
pnpm migrate:test            # the new migration up, down and up again
pnpm migrate:check           # fails if a schema change has no migration
```

When a change could be a rename, `migrate:create` asks in the terminal. Answer "create" for a new field, or "rename" to keep the old field's data. The migration commands use the Postgres at `POSTGRES_URL` (by default `postgres://mtncms:mtncms@127.0.0.1:5433/mtncms`, the one above).

If the local database gets out of step with the code, `pnpm db:reset` starts it over and keeps the old tables in a dated `backup_…` schema. It only works on a database on your machine, with the dev server stopped.

## File storage

Uploaded images, files (Documents) and fonts are stored on disk by default, in `images`, `documents` and `fonts`, or under `MEDIA_DIR`. That's fine on a server with a lasting disk. Serverless hosts and most containers lose files written to disk, so use a bucket there:

- **Vercel Blob**: connect a public Blob store to the Vercel project, which sets `BLOB_STORE_ID`, and redeploy. The site signs in to it with the project's OIDC token, so it needs no read-write token. Files are served from the store's CDN, and editors' uploads go straight to the store, so they aren't held to Vercel's 4.5 MB request limit.
- **S3-compatible** (AWS S3, Cloudflare R2, etc): set `S3_BUCKET`, `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY`, plus `S3_REGION` for AWS or `S3_ENDPOINT` for the others (for R2, `https://<account id>.r2.cloudflarestorage.com`).
    - Files are served through the site, so the bucket can stay private. To serve them from the bucket's public address or a CDN, set `S3_PUBLIC_URL`; the bucket must then allow public reads.
    - Editors' uploads go straight from the browser to the bucket, so its **CORS settings must allow `PUT`** from the site's domain, with the `Content-Type`, `Content-Length` and `If-None-Match` headers. Otherwise uploads fail in the admin.

**Fonts** served from another domain (Vercel Blob, or `S3_PUBLIC_URL`) only load if that domain allows it: also allow `GET` from the site's domain in the bucket's CORS settings, then check a page that uses your font.

Uploads are limited to 25 MB each (`upload.limits.fileSize`, in bytes, in the Payload config changes it). Images larger than 3200px on a side are scaled down, and the original file is kept.

To move existing uploads into a bucket, copy the `media`, `documents` and `fonts` folders to folders of the same names in the bucket, then set the variables above.

## Caching

Pages are cached, and publishing clears what changed straight away. How long a page is kept depends on what it shows:

- Live data from MtnManager: 5 minutes, or an hour once MtnManager's webhook tells the site when the report changes.
- The weather (e.g. the temperature in the hero): 5 minutes.
- Anything else: an hour.

No page is kept past the resort's midnight, when its hours and "today" change. After its time, a page is still shown for up to 30 minutes (5 for a page kept 5 minutes) while a new one renders. To change the lifetimes, pass MtnCMS's `cache` option in `src/siteConfig.ts`.

**MtnManager's webhook.** Once your site's address is saved in the resort's MtnManager settings, MtnManager tells the site when the report changes, at `{SITE_URL}/api/mtnmanager/webhook`. There's no secret to copy: the site checks each webhook against the keys MtnManager publishes for the resort. The site assumes this is set up and keeps the report for an hour, so until your address is saved, set `MTNMANAGER_WEBHOOKS` to `false`, or the report can be up to an hour out of date.

**On Vercel**, its CDN follows the site's cache, and a publish or webhook clears it everywhere. Nothing to set up.

**Several Node servers** each keep their own cache, and a publish or webhook only reaches the server that receives it. Run one server, or give them a shared cache (Next.js's [`cacheHandler` and `cacheHandlers`](https://nextjs.org/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath), backed by Redis, say).

## HTTPS only

The site doesn't send `Strict-Transport-Security` unless you ask. Once a browser sees it, it refuses plain HTTP for your domain until it expires, even if your certificate lapses. To turn it on, set `MTNCMS_HSTS` to the header's value:

1. Start short: `MTNCMS_HSTS="max-age=300"` (5 minutes), and check every page loads over HTTPS.
2. Then a year: `max-age=31536000`.
3. Add `includeSubDomains` only if every subdomain has HTTPS. `preload` ([hstspreload.org](https://hstspreload.org)) needs `includeSubDomains` and a year or more, and takes months to undo.

To turn it off, set `max-age=0` and leave it until the old `max-age` has passed. Removing the setting only stops telling new browsers.

## Tracing and logs

The site sends traces and logs over [OpenTelemetry](https://opentelemetry.io) (`src/telemetry.ts`) to any service that accepts OTLP: Axiom, Grafana Cloud, Honeycomb, Datadog's agent, or your own collector. Without settings, it sends nothing.

- **Traces**: each request, with Next.js's rendering spans, Payload's database operations (`payload find pages`), live data reads (`data getLifts`), image processing, and every `fetch()` the server makes, including to MtnManager.
- **Logs**: what Payload logs, linked to its trace, and every failed request with its error. Logs aren't sampled.

The settings are OpenTelemetry's standard environment variables. For Axiom, with a dataset for each and an API token that can ingest into both:

```sh
OTEL_EXPORTER_OTLP_ENDPOINT=https://api.axiom.co
OTEL_EXPORTER_OTLP_HEADERS="Authorization=Bearer xaat-…"
OTEL_EXPORTER_OTLP_TRACES_HEADERS="X-Axiom-Dataset=my-resort-traces"
OTEL_EXPORTER_OTLP_LOGS_HEADERS="X-Axiom-Dataset=my-resort-logs"
```

Other useful settings:

- `OTEL_TRACES_SAMPLER=parentbased_traceidratio` with `OTEL_TRACES_SAMPLER_ARG=0.05` traces 5% of requests (the default is all).
- `OTEL_SERVICE_NAME` names the site (default `mtncms`).
- `OTEL_RESOURCE_ATTRIBUTES=deployment.environment.name=production` tells environments apart.
- `OTEL_LOGS_EXPORTER=none` keeps logs in the console; `OTEL_SDK_DISABLED=true` turns it all off.

On Vercel the same settings work. A tracing integration from Vercel's Marketplace also works without them; its logs come through Vercel's log drains.

## Theming

Site settings' **Theme** sets the site's colors and fonts. Text on each color turns white or dark, whichever is easier to read. For anything else, its **Custom CSS** is added to every page, with no deploy needed.

Style with the stable hooks: the `--mtn-*` custom properties (listed in `@mtncms/core/tokens.css`) and the `data-block`, `data-metric` and `data-tone` attributes. Class names are internal and can change when MtnCMS is updated. MtnCMS's styles are in `@layer mtn`, so any unlayered CSS wins without `!important`, including a stylesheet you import in `src/app/(frontend)/[site]/[lang]/layout.tsx`.

## Your own blocks

You can add blocks of your own beside MtnCMS's, in `src/blocks` (empty to begin with):

- `index.ts` defines each block with `defineSiteBlock()` (a Payload block whose slug starts with `site`) and lists it in `siteBlocks`. Each is added to every page's layout, after MtnCMS's blocks, with the same Background choice. With `detail: true` it's also offered below amenities' and programs' details. With `capability` (e.g. `"runs"`), the admin hides it when the data source lacks that data.
- `render.tsx` maps each block's slug to its component. MtnCMS wraps each in a section with `data-block` set to the slug in kebab case.
- `blocks.css` styles them with the `--mtn-*` tokens, so they follow the theme.

For example, an announcement with a button, such as "Opening day is November 28". In `index.ts`:

```ts
import {
    BLOCK_GROUPS,
    buttonLink,
    defineSiteBlock,
    linkableCollections,
    type SiteBlock,
} from "@mtncms/core";

export const announcement = defineSiteBlock({
    slug: "siteAnnouncement",
    interfaceName: "SiteAnnouncementBlock",
    labels: { singular: "Announcement", plural: "Announcements" },
    admin: { group: BLOCK_GROUPS.content },
    fields: [
        { name: "heading", type: "text", required: true, localized: true },
        { name: "text", type: "textarea", localized: true },
        buttonLink(linkableCollections(), { name: "button" }),
    ],
});

export const siteBlocks: SiteBlock[] = [announcement];
```

Run `pnpm generate:types` for its `SiteAnnouncementBlock` type, then render it in `render.tsx`:

```tsx
import {
    defineBlockRenderers,
    LinkButton,
    type BlockRenderer,
} from "@mtncms/core/render";

import type { SiteAnnouncementBlock } from "@/payload-types";

const Announcement: BlockRenderer<SiteAnnouncementBlock> = ({
    block,
    context,
}) => (
    <div className="site-announcement">
        <div>
            <h2>{block.heading}</h2>
            {block.text ? <p>{block.text}</p> : null}
        </div>
        <LinkButton link={block.button} context={context} />
    </div>
);

export const siteRenderers = defineBlockRenderers({
    siteAnnouncement: Announcement,
});
```

And style it in `blocks.css`:

```css
.site-announcement {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--mtn-space-4);
    padding: var(--mtn-space-5) var(--mtn-space-6);
    border: 1px solid var(--mtn-color-border);
    border-radius: var(--mtn-radius-lg);
}

.site-announcement h2 {
    margin: 0;
    font-size: var(--mtn-text-2xl);
}

.site-announcement p {
    margin: var(--mtn-space-2) 0 0;
    color: var(--mtn-color-muted);
}
```

Add examples to `src/blocks/examples.ts`, one per option and edge case, so the showcase has a page for it.

A block's slug names its database tables, so adding, renaming or removing a block is a schema change: create a migration (see [Databases](#databases)). Your own collections go in `src/siteConfig.ts`, passed to `defineMtnConfig()` like any Payload config.

## Your own pages

Pages render under the site and language, in `src/app/(frontend)/[site]/[lang]`: the proxy sends `/open-runs` there, and `/fr/open-runs` in French. These routes come from `@mtncms/core/next`, through `src/site.ts`, where `defineSite()` gives them the site's config and blocks. Import from `@/site`, so it has run first.

Each page is cached, for as long as what it shows allows. To keep it cacheable, read the request first, outside the cache, with `previewState()` (whether an editor is previewing drafts), then render in a `"use cache"` function or component given what it read, and get the site there with `getSite(lang, preview)`. A Payload query or live data read outside one makes the page render on every request, which no CDN keeps. For example, `src/app/(frontend)/[site]/[lang]/open-runs/page.tsx`:

```tsx
import { hasCapability } from "@mtncms/core";
import { notFound } from "next/navigation";

import {
    BUILD_PARAMS,
    getSite,
    previewState,
    type LangParams,
    type Preview,
} from "@/site";

type Props = { params: Promise<LangParams> };

// Cache Components needs one page for the build, which is "not found".
export function generateStaticParams() {
    return [BUILD_PARAMS];
}

// Navigating here waits for the page, rendered whole.
export const instant = false;

export default async function OpenRuns({ params }: Props) {
    const { lang } = await params;
    return <OpenRunsBody lang={lang} preview={await previewState()} />;
}

async function OpenRunsBody({
    lang,
    preview,
}: {
    lang: string;
    preview: Preview | null;
}) {
    "use cache";
    const { context } = await getSite(lang, preview);
    // A site without the data (no MtnManager) has no such page.
    if (!hasCapability(context.source, "runs")) notFound();
    const runs = await context.data.getRuns();
    return (
        <ul>
            {runs
                .filter((run) => run.status === "open")
                .map((run) => (
                    <li key={run.id}>{run.name}</li>
                ))}
        </ul>
    );
}
```

The page sits inside the site's header and footer (`layout.tsx`, MtnCMS's `layoutRoute`). For a layout of your own, build it from `siteChrome()`, `SiteHead` and `SiteBodyStart`, as `layoutRoute` does.

## License

[PolyForm Shield 1.0.0](LICENSE.md): you may use, change and distribute MtnCMS for any purpose except providing a product that competes with it or with any product MtnManager Inc. provides using it.

Required Notice: Copyright 2026 MtnManager Inc.
