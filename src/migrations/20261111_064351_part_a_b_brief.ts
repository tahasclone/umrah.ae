import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_section" AS ENUM('planning', 'madinah', 'makkah', 'beyond');
  CREATE TYPE "public"."enum_faqs_category" AS ENUM('visas', 'booking', 'air', 'bus', 'families', 'ladies', 'schools', 'groups', 'assistance', 'contact');
  CREATE TABLE "posts_article_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "authors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"role" varchar,
  	"photo_id" integer,
  	"bio" varchar,
  	"credentials" varchar,
  	"linkedin" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "insights_hub" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"madinah_intro" jsonb,
  	"makkah_intro" jsonb,
  	"planning_intro" jsonb,
  	"beyond_intro" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "insights_hub_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  ALTER TABLE "packages_tiers" ADD COLUMN "distance_makkah" varchar;
  ALTER TABLE "packages_tiers" ADD COLUMN "distance_madinah" varchar;
  ALTER TABLE "packages_durations_itinerary" ADD COLUMN "day_label" varchar;
  ALTER TABLE "posts" ADD COLUMN "standfirst" varchar;
  ALTER TABLE "posts" ADD COLUMN "section" "enum_posts_section" DEFAULT 'planning' NOT NULL;
  ALTER TABLE "posts" ADD COLUMN "sort_order" numeric DEFAULT 0;
  ALTER TABLE "posts" ADD COLUMN "featured" boolean DEFAULT false;
  ALTER TABLE "posts" ADD COLUMN "seasonal" boolean DEFAULT false;
  ALTER TABLE "posts" ADD COLUMN "author_id" integer;
  ALTER TABLE "posts" ADD COLUMN "reviewer_id" integer;
  ALTER TABLE "posts" ADD COLUMN "visiting_where" varchar;
  ALTER TABLE "posts" ADD COLUMN "visiting_getting_there" varchar;
  ALTER TABLE "posts" ADD COLUMN "visiting_best_time" varchar;
  ALTER TABLE "posts" ADD COLUMN "visiting_time_needed" varchar;
  ALTER TABLE "posts" ADD COLUMN "visiting_good_to_know" varchar;
  ALTER TABLE "posts" ADD COLUMN "visiting_packages_note" varchar;
  ALTER TABLE "faqs" ADD COLUMN "category" "enum_faqs_category";
  ALTER TABLE "form_submissions" ADD COLUMN "travel_month" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "travellers" numeric;
  ALTER TABLE "form_submissions" ADD COLUMN "boarding_city" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "authors_id" integer;
  ALTER TABLE "posts_article_faqs" ADD CONSTRAINT "posts_article_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "insights_hub_rels" ADD CONSTRAINT "insights_hub_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."insights_hub"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "insights_hub_rels" ADD CONSTRAINT "insights_hub_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_article_faqs_order_idx" ON "posts_article_faqs" USING btree ("_order");
  CREATE INDEX "posts_article_faqs_parent_id_idx" ON "posts_article_faqs" USING btree ("_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "authors_slug_idx" ON "authors" USING btree ("slug");
  CREATE INDEX "authors_photo_idx" ON "authors" USING btree ("photo_id");
  CREATE INDEX "authors_updated_at_idx" ON "authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "authors" USING btree ("created_at");
  CREATE INDEX "insights_hub_rels_order_idx" ON "insights_hub_rels" USING btree ("order");
  CREATE INDEX "insights_hub_rels_parent_idx" ON "insights_hub_rels" USING btree ("parent_id");
  CREATE INDEX "insights_hub_rels_path_idx" ON "insights_hub_rels" USING btree ("path");
  CREATE INDEX "insights_hub_rels_posts_id_idx" ON "insights_hub_rels" USING btree ("posts_id");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_reviewer_id_authors_id_fk" FOREIGN KEY ("reviewer_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_author_idx" ON "posts" USING btree ("author_id");
  CREATE INDEX "posts_reviewer_idx" ON "posts" USING btree ("reviewer_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload_locked_documents_rels" USING btree ("authors_id");
  ALTER TABLE "packages_tiers" DROP COLUMN "distance_makkah_m";
  ALTER TABLE "packages_tiers" DROP COLUMN "distance_madinah_m";
  ALTER TABLE "posts" DROP COLUMN "category";
  DROP TYPE "public"."enum_posts_category";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_category" AS ENUM('guides', 'visa', 'planning', 'spiritual');
  ALTER TABLE "posts_article_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "authors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_hub" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "insights_hub_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "posts_article_faqs" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "authors" CASCADE;
  DROP TABLE "insights_hub" CASCADE;
  DROP TABLE "insights_hub_rels" CASCADE;
  ALTER TABLE "posts" DROP CONSTRAINT "posts_author_id_authors_id_fk";
  
  ALTER TABLE "posts" DROP CONSTRAINT "posts_reviewer_id_authors_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_authors_fk";
  
  DROP INDEX "posts_author_idx";
  DROP INDEX "posts_reviewer_idx";
  DROP INDEX "payload_locked_documents_rels_authors_id_idx";
  ALTER TABLE "packages_tiers" ADD COLUMN "distance_makkah_m" numeric;
  ALTER TABLE "packages_tiers" ADD COLUMN "distance_madinah_m" numeric;
  ALTER TABLE "posts" ADD COLUMN "category" "enum_posts_category";
  ALTER TABLE "packages_tiers" DROP COLUMN "distance_makkah";
  ALTER TABLE "packages_tiers" DROP COLUMN "distance_madinah";
  ALTER TABLE "packages_durations_itinerary" DROP COLUMN "day_label";
  ALTER TABLE "posts" DROP COLUMN "standfirst";
  ALTER TABLE "posts" DROP COLUMN "section";
  ALTER TABLE "posts" DROP COLUMN "sort_order";
  ALTER TABLE "posts" DROP COLUMN "featured";
  ALTER TABLE "posts" DROP COLUMN "seasonal";
  ALTER TABLE "posts" DROP COLUMN "author_id";
  ALTER TABLE "posts" DROP COLUMN "reviewer_id";
  ALTER TABLE "posts" DROP COLUMN "visiting_where";
  ALTER TABLE "posts" DROP COLUMN "visiting_getting_there";
  ALTER TABLE "posts" DROP COLUMN "visiting_best_time";
  ALTER TABLE "posts" DROP COLUMN "visiting_time_needed";
  ALTER TABLE "posts" DROP COLUMN "visiting_good_to_know";
  ALTER TABLE "posts" DROP COLUMN "visiting_packages_note";
  ALTER TABLE "faqs" DROP COLUMN "category";
  ALTER TABLE "form_submissions" DROP COLUMN "travel_month";
  ALTER TABLE "form_submissions" DROP COLUMN "travellers";
  ALTER TABLE "form_submissions" DROP COLUMN "boarding_city";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "authors_id";
  DROP TYPE "public"."enum_posts_section";
  DROP TYPE "public"."enum_faqs_category";`)
}
