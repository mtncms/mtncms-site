import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "amenities" DROP COLUMN "booking_engine";
  ALTER TABLE "amenities" DROP COLUMN "booking_url";
  ALTER TABLE "_amenities_v" DROP COLUMN "version_booking_engine";
  ALTER TABLE "_amenities_v" DROP COLUMN "version_booking_url";
  DROP TYPE "public"."enum_amenities_booking_engine";
  DROP TYPE "public"."enum__amenities_v_version_booking_engine";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_amenities_booking_engine" AS ENUM('cloudbeds', 'mews', 'synxis', 'custom');
  CREATE TYPE "public"."enum__amenities_v_version_booking_engine" AS ENUM('cloudbeds', 'mews', 'synxis', 'custom');
  ALTER TABLE "amenities" ADD COLUMN "booking_engine" "enum_amenities_booking_engine" DEFAULT 'custom';
  ALTER TABLE "amenities" ADD COLUMN "booking_url" varchar;
  ALTER TABLE "_amenities_v" ADD COLUMN "version_booking_engine" "enum__amenities_v_version_booking_engine" DEFAULT 'custom';
  ALTER TABLE "_amenities_v" ADD COLUMN "version_booking_url" varchar;`)
}
