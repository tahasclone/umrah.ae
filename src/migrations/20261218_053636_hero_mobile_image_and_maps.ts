import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" ADD COLUMN "mobile_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "google_maps_url" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "latitude" numeric;
  ALTER TABLE "site_settings" ADD COLUMN "longitude" numeric;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_mobile_image_idx" ON "pages_blocks_hero" USING btree ("mobile_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" DROP CONSTRAINT "pages_blocks_hero_mobile_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_hero_mobile_image_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "mobile_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "google_maps_url";
  ALTER TABLE "site_settings" DROP COLUMN "latitude";
  ALTER TABLE "site_settings" DROP COLUMN "longitude";`)
}
