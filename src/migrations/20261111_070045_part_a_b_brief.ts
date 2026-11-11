import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_insights_teaser_section" AS ENUM('planning', 'madinah', 'makkah', 'beyond');
  ALTER TABLE "pages_blocks_insights_teaser" ADD COLUMN "section" "enum_pages_blocks_insights_teaser_section";
  ALTER TABLE "posts" ADD COLUMN "visiting_lat" numeric;
  ALTER TABLE "posts" ADD COLUMN "visiting_lng" numeric;
  ALTER TABLE "pages_blocks_insights_teaser" DROP COLUMN "category";
  DROP TYPE "public"."enum_pages_blocks_insights_teaser_category";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_insights_teaser_category" AS ENUM('guides', 'visa', 'planning', 'spiritual');
  ALTER TABLE "pages_blocks_insights_teaser" ADD COLUMN "category" "enum_pages_blocks_insights_teaser_category";
  ALTER TABLE "pages_blocks_insights_teaser" DROP COLUMN "section";
  ALTER TABLE "posts" DROP COLUMN "visiting_lat";
  ALTER TABLE "posts" DROP COLUMN "visiting_lng";
  DROP TYPE "public"."enum_pages_blocks_insights_teaser_section";`)
}
