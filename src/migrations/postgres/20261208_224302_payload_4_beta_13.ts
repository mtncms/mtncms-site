import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload_upload_sessions" ADD COLUMN "staging_cleanup_due_at" timestamp(3) with time zone;
  ALTER TABLE "payload_upload_sessions" ADD COLUMN "staging_cleanup_attempts" numeric;
  CREATE INDEX "payload_upload_sessions_staging_cleanup_due_at_idx" ON "payload_upload_sessions" USING btree ("staging_cleanup_due_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "payload_upload_sessions_staging_cleanup_due_at_idx";
  ALTER TABLE "payload_upload_sessions" DROP COLUMN "staging_cleanup_due_at";
  ALTER TABLE "payload_upload_sessions" DROP COLUMN "staging_cleanup_attempts";`)
}
