import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { eventsListCategories, runCoreMigration } from '@mtncms/core/migrations'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_events_list_categories" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'promotion', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_events_list_categories" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'promotion', 'other');
  CREATE TYPE "public"."enum_events_repeat_weekdays" AS ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday');
  CREATE TYPE "public"."enum_events_repeat_frequency" AS ENUM('weekly', 'monthly');
  CREATE TYPE "public"."enum_events_repeat_week" AS ENUM('first', 'second', 'third', 'fourth', 'last');
  CREATE TYPE "public"."enum_events_repeat_start_time" AS ENUM('00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30', '01:45', '02:00', '02:15', '02:30', '02:45', '03:00', '03:15', '03:30', '03:45', '04:00', '04:15', '04:30', '04:45', '05:00', '05:15', '05:30', '05:45', '06:00', '06:15', '06:30', '06:45', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:30', '08:45', '09:00', '09:15', '09:30', '09:45', '10:00', '10:15', '10:30', '10:45', '11:00', '11:15', '11:30', '11:45', '12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '13:30', '13:45', '14:00', '14:15', '14:30', '14:45', '15:00', '15:15', '15:30', '15:45', '16:00', '16:15', '16:30', '16:45', '17:00', '17:15', '17:30', '17:45', '18:00', '18:15', '18:30', '18:45', '19:00', '19:15', '19:30', '19:45', '20:00', '20:15', '20:30', '20:45', '21:00', '21:15', '21:30', '21:45', '22:00', '22:15', '22:30', '22:45', '23:00', '23:15', '23:30', '23:45');
  CREATE TYPE "public"."enum_events_repeat_end_time" AS ENUM('00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30', '01:45', '02:00', '02:15', '02:30', '02:45', '03:00', '03:15', '03:30', '03:45', '04:00', '04:15', '04:30', '04:45', '05:00', '05:15', '05:30', '05:45', '06:00', '06:15', '06:30', '06:45', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:30', '08:45', '09:00', '09:15', '09:30', '09:45', '10:00', '10:15', '10:30', '10:45', '11:00', '11:15', '11:30', '11:45', '12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '13:30', '13:45', '14:00', '14:15', '14:30', '14:45', '15:00', '15:15', '15:30', '15:45', '16:00', '16:15', '16:30', '16:45', '17:00', '17:15', '17:30', '17:45', '18:00', '18:15', '18:30', '18:45', '19:00', '19:15', '19:30', '19:45', '20:00', '20:15', '20:30', '20:45', '21:00', '21:15', '21:30', '21:45', '22:00', '22:15', '22:30', '22:45', '23:00', '23:15', '23:30', '23:45');
  CREATE TYPE "public"."enum__events_v_version_repeat_weekdays" AS ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday');
  CREATE TYPE "public"."enum__events_v_version_repeat_frequency" AS ENUM('weekly', 'monthly');
  CREATE TYPE "public"."enum__events_v_version_repeat_week" AS ENUM('first', 'second', 'third', 'fourth', 'last');
  CREATE TYPE "public"."enum__events_v_version_repeat_start_time" AS ENUM('00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30', '01:45', '02:00', '02:15', '02:30', '02:45', '03:00', '03:15', '03:30', '03:45', '04:00', '04:15', '04:30', '04:45', '05:00', '05:15', '05:30', '05:45', '06:00', '06:15', '06:30', '06:45', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:30', '08:45', '09:00', '09:15', '09:30', '09:45', '10:00', '10:15', '10:30', '10:45', '11:00', '11:15', '11:30', '11:45', '12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '13:30', '13:45', '14:00', '14:15', '14:30', '14:45', '15:00', '15:15', '15:30', '15:45', '16:00', '16:15', '16:30', '16:45', '17:00', '17:15', '17:30', '17:45', '18:00', '18:15', '18:30', '18:45', '19:00', '19:15', '19:30', '19:45', '20:00', '20:15', '20:30', '20:45', '21:00', '21:15', '21:30', '21:45', '22:00', '22:15', '22:30', '22:45', '23:00', '23:15', '23:30', '23:45');
  CREATE TYPE "public"."enum__events_v_version_repeat_end_time" AS ENUM('00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30', '01:45', '02:00', '02:15', '02:30', '02:45', '03:00', '03:15', '03:30', '03:45', '04:00', '04:15', '04:30', '04:45', '05:00', '05:15', '05:30', '05:45', '06:00', '06:15', '06:30', '06:45', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:30', '08:45', '09:00', '09:15', '09:30', '09:45', '10:00', '10:15', '10:30', '10:45', '11:00', '11:15', '11:30', '11:45', '12:00', '12:15', '12:30', '12:45', '13:00', '13:15', '13:30', '13:45', '14:00', '14:15', '14:30', '14:45', '15:00', '15:15', '15:30', '15:45', '16:00', '16:15', '16:30', '16:45', '17:00', '17:15', '17:30', '17:45', '18:00', '18:15', '18:30', '18:45', '19:00', '19:15', '19:30', '19:45', '20:00', '20:15', '20:30', '20:45', '21:00', '21:15', '21:30', '21:45', '22:00', '22:15', '22:30', '22:45', '23:00', '23:15', '23:30', '23:45');
  ALTER TYPE "public"."enum_events_category" ADD VALUE 'promotion' BEFORE 'other';
  ALTER TYPE "public"."enum__events_v_version_category" ADD VALUE 'promotion' BEFORE 'other';
  CREATE TABLE "pages_blocks_events_list_categories" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_events_list_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_events_list_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_events_list_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "events_repeat_weekdays" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_events_repeat_weekdays",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "events_repeat_skip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone
  );
  
  CREATE TABLE "_events_v_version_repeat_weekdays" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__events_v_version_repeat_weekdays",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_events_v_version_repeat_skip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"_uuid" varchar
  );
  
  ALTER TABLE "events" ADD COLUMN "repeats" boolean;
  ALTER TABLE "events" ADD COLUMN "repeat_frequency" "enum_events_repeat_frequency" DEFAULT 'weekly';
  ALTER TABLE "events" ADD COLUMN "repeat_week" "enum_events_repeat_week";
  ALTER TABLE "events" ADD COLUMN "repeat_start_time" "enum_events_repeat_start_time";
  ALTER TABLE "events" ADD COLUMN "repeat_end_time" "enum_events_repeat_end_time";
  ALTER TABLE "events" ADD COLUMN "repeat_from" timestamp(3) with time zone;
  ALTER TABLE "events" ADD COLUMN "repeat_until" timestamp(3) with time zone;
  ALTER TABLE "_events_v" ADD COLUMN "version_repeats" boolean;
  ALTER TABLE "_events_v" ADD COLUMN "version_repeat_frequency" "enum__events_v_version_repeat_frequency" DEFAULT 'weekly';
  ALTER TABLE "_events_v" ADD COLUMN "version_repeat_week" "enum__events_v_version_repeat_week";
  ALTER TABLE "_events_v" ADD COLUMN "version_repeat_start_time" "enum__events_v_version_repeat_start_time";
  ALTER TABLE "_events_v" ADD COLUMN "version_repeat_end_time" "enum__events_v_version_repeat_end_time";
  ALTER TABLE "_events_v" ADD COLUMN "version_repeat_from" timestamp(3) with time zone;
  ALTER TABLE "_events_v" ADD COLUMN "version_repeat_until" timestamp(3) with time zone;
  ALTER TABLE "pages_blocks_events_list_categories" ADD CONSTRAINT "pages_blocks_events_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_events_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_list_categories" ADD CONSTRAINT "_pages_v_blocks_events_list_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_events_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_repeat_weekdays" ADD CONSTRAINT "events_repeat_weekdays_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_repeat_skip" ADD CONSTRAINT "events_repeat_skip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_repeat_weekdays" ADD CONSTRAINT "_events_v_version_repeat_weekdays_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_repeat_skip" ADD CONSTRAINT "_events_v_version_repeat_skip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_events_list_categories_order_idx" ON "pages_blocks_events_list_categories" USING btree ("order");
  CREATE INDEX "pages_blocks_events_list_categories_parent_idx" ON "pages_blocks_events_list_categories" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_events_list_categories_order_idx" ON "_pages_v_blocks_events_list_categories" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_events_list_categories_parent_idx" ON "_pages_v_blocks_events_list_categories" USING btree ("parent_id");
  CREATE INDEX "events_repeat_weekdays_order_idx" ON "events_repeat_weekdays" USING btree ("order");
  CREATE INDEX "events_repeat_weekdays_parent_idx" ON "events_repeat_weekdays" USING btree ("parent_id");
  CREATE INDEX "events_repeat_skip_order_idx" ON "events_repeat_skip" USING btree ("_order");
  CREATE INDEX "events_repeat_skip_parent_id_idx" ON "events_repeat_skip" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_repeat_weekdays_order_idx" ON "_events_v_version_repeat_weekdays" USING btree ("order");
  CREATE INDEX "_events_v_version_repeat_weekdays_parent_idx" ON "_events_v_version_repeat_weekdays" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_repeat_skip_order_idx" ON "_events_v_version_repeat_skip" USING btree ("_order");
  CREATE INDEX "_events_v_version_repeat_skip_parent_id_idx" ON "_events_v_version_repeat_skip" USING btree ("_parent_id");
`)
  // Each events list's event type, into its list of event types.
  await runCoreMigration(eventsListCategories, 'up', { db, payload, req })
  await db.execute(sql`
  ALTER TABLE "pages_blocks_events_list" DROP COLUMN "category";
  ALTER TABLE "_pages_v_blocks_events_list" DROP COLUMN "category";
  DROP TYPE "public"."enum_pages_blocks_events_list_category";
  DROP TYPE "public"."enum__pages_v_blocks_events_list_category";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "public"."enum_pages_blocks_events_list_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_events_list_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  ALTER TABLE "pages_blocks_events_list" ADD COLUMN "category" "enum_pages_blocks_events_list_category";
  ALTER TABLE "_pages_v_blocks_events_list" ADD COLUMN "category" "enum__pages_v_blocks_events_list_category";`)
  // Each events list's first event type back into its one, and promotions to Other.
  await runCoreMigration(eventsListCategories, 'down', { db, payload, req })
  await db.execute(sql`
  DROP TABLE "pages_blocks_events_list_categories" CASCADE;
  DROP TABLE "_pages_v_blocks_events_list_categories" CASCADE;
  DROP TABLE "events_repeat_weekdays" CASCADE;
  DROP TABLE "events_repeat_skip" CASCADE;
  DROP TABLE "_events_v_version_repeat_weekdays" CASCADE;
  DROP TABLE "_events_v_version_repeat_skip" CASCADE;
  ALTER TABLE "events" ALTER COLUMN "category" SET DATA TYPE text;
  DROP TYPE "public"."enum_events_category";
  CREATE TYPE "public"."enum_events_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  ALTER TABLE "events" ALTER COLUMN "category" SET DATA TYPE "public"."enum_events_category" USING "category"::"public"."enum_events_category";
  ALTER TABLE "_events_v" ALTER COLUMN "version_category" SET DATA TYPE text;
  DROP TYPE "public"."enum__events_v_version_category";
  CREATE TYPE "public"."enum__events_v_version_category" AS ENUM('competition', 'music', 'family', 'clinic', 'food', 'community', 'other');
  ALTER TABLE "_events_v" ALTER COLUMN "version_category" SET DATA TYPE "public"."enum__events_v_version_category" USING "version_category"::"public"."enum__events_v_version_category";
  ALTER TABLE "events" DROP COLUMN "repeats";
  ALTER TABLE "events" DROP COLUMN "repeat_frequency";
  ALTER TABLE "events" DROP COLUMN "repeat_week";
  ALTER TABLE "events" DROP COLUMN "repeat_start_time";
  ALTER TABLE "events" DROP COLUMN "repeat_end_time";
  ALTER TABLE "events" DROP COLUMN "repeat_from";
  ALTER TABLE "events" DROP COLUMN "repeat_until";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeats";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeat_frequency";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeat_week";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeat_start_time";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeat_end_time";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeat_from";
  ALTER TABLE "_events_v" DROP COLUMN "version_repeat_until";
  DROP TYPE "public"."enum_pages_blocks_events_list_categories";
  DROP TYPE "public"."enum__pages_v_blocks_events_list_categories";
  DROP TYPE "public"."enum_events_repeat_weekdays";
  DROP TYPE "public"."enum_events_repeat_frequency";
  DROP TYPE "public"."enum_events_repeat_week";
  DROP TYPE "public"."enum_events_repeat_start_time";
  DROP TYPE "public"."enum_events_repeat_end_time";
  DROP TYPE "public"."enum__events_v_version_repeat_weekdays";
  DROP TYPE "public"."enum__events_v_version_repeat_frequency";
  DROP TYPE "public"."enum__events_v_version_repeat_week";
  DROP TYPE "public"."enum__events_v_version_repeat_start_time";
  DROP TYPE "public"."enum__events_v_version_repeat_end_time";`)
}
