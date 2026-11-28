import { uploadStorage, type UploadStorageOptions } from "@mtncms/core";
import type { StorageAdapter } from "payload";

/**
 * Where uploads go, from the site's settings: local folders by default
 * (`MEDIA_DIR`); on a serverless host, whose disk doesn't last, a bucket
 * (see the README's File storage):
 *
 * - Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set, as Vercel does when a
 *   Blob store is connected to the project.
 * - An S3-compatible bucket when `S3_BUCKET` is set, with `S3_REGION`,
 *   `S3_ENDPOINT`, `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY`; served
 *   from `S3_PUBLIC_URL` when set, else through the site.
 */
export function storageOptions(env = process.env): UploadStorageOptions {
    const configured = [
        env.BLOB_READ_WRITE_TOKEN && "BLOB_READ_WRITE_TOKEN",
        env.S3_BUCKET && "S3_BUCKET",
    ].filter(Boolean);
    if (configured.length > 1) {
        throw new Error(
            `MtnCMS: uploads can go to only one place, but ${configured.join(" and ")} are set. Unset all but one.`
        );
    }
    return {
        blob: env.BLOB_READ_WRITE_TOKEN
            ? { token: env.BLOB_READ_WRITE_TOKEN }
            : undefined,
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

/** The storage adapters for `payload.config.ts` (`uploadStorage()`). */
export function storageAdapters(env = process.env): StorageAdapter[] {
    return uploadStorage(storageOptions(env));
}
