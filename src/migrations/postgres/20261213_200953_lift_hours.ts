import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_mtn_hours" ADD COLUMN "show_lift_hours" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_mtn_hours" ADD COLUMN "show_lift_hours" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_mtn_hours" DROP COLUMN "show_lift_hours";
  ALTER TABLE "_pages_v_blocks_mtn_hours" DROP COLUMN "show_lift_hours";`)
}
