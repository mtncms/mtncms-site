import { uploadStorage, type UploadStorageOptions } from "@mtncms/core";
import type { StorageAdapter } from "payload";

/**
 * Where uploads go, from the site's settings: local folders by default
 * (`MEDIA_DIR`); on a serverless host, whose disk doesn't last, a bucket
 * (see the README's File storage):
 *
 * - Vercel Blob when `BLOB_STORE_ID` is set, as Vercel does when a Blob store
 *   is connected to the project.
 * - An S3-compatible bucket when `S3_BUCKET` is set, with `S3_REGION`,
 *   `S3_ENDPOINT`, `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY`; served
 *   from `S3_PUBLIC_URL` when set, else through the site.
 */
export function storageOptions(env = process.env): UploadStorageOptions {
    const configured = [
        env.BLOB_STORE_ID && "BLOB_STORE_ID",
        env.S3_BUCKET && "S3_BUCKET",
    ].filter(Boolean);
    if (configured.length > 1) {
        throw new Error(
            `MtnCMS: uploads can go to only one place, but ${configured.join(" and ")} are set. Unset all but one.`
        );
    }
    return {
        blob: env.BLOB_STORE_ID ? { storeId: env.BLOB_STORE_ID } : undefined,
        s3: env.S3_BUCKET
            ? {
                  bucket: env.S3_BUCKET,
                  region: env.S3_REGION || undefined,
                  endpoint: env.S3_ENDPOINT || undefined,
                  credentials:
                      env.S3_ACCESS_KEY_ID && env.S3_SECRET_ACCESS_KEY
                          ? {
                                accessKeyId: env.S3_ACCESS_KEY_ID,
                                secretAccessKey: env.S3_SECRET_ACCESS_KEY,
                            }
                          : undefined,
                  publicUrl: env.S3_PUBLIC_URL || undefined,
              }
            : undefined,
    };
}

/**
 * Why uploads can't work on Vercel with these settings, if they can't: its
 * functions' disk is read-only, and what a build writes isn't kept. A Blob
 * store also needs the OIDC token Vercel gives each build, unless the
 * project has that turned off.
 */
export function vercelStorageProblem(env = process.env): string | undefined {
    if (!env.VERCEL) return undefined;
    const { blob, s3 } = storageOptions(env);
    if (!blob && !s3) {
        return "MtnCMS: uploads need a bucket on Vercel. Connect a public Blob store under the project's Storage tab, or set S3_BUCKET and its settings, and redeploy.";
    }
    if (blob && !env.VERCEL_OIDC_TOKEN) {
        return "MtnCMS: the site signs in to its Blob store with Vercel's OIDC token, which this project doesn't have. Turn on OIDC in the project's settings, under Security, and redeploy.";
    }
    return undefined;
}

/** The storage adapters for `payload.config.ts` (`uploadStorage()`). */
export function storageAdapters(env = process.env): StorageAdapter[] {
    return uploadStorage(storageOptions(env));
}
