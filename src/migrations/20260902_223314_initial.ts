import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_variant" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum_pages_blocks_traveller_selector_options_key" AS ENUM('solo', 'family', 'ladies', 'school', 'corporate');
  CREATE TYPE "public"."enum_pages_blocks_traveller_selector_options_icon" AS ENUM('Airplane', 'Bus', 'Users', 'UsersThree', 'User', 'UserFocus', 'Student', 'Buildings', 'ShieldCheck', 'Clock', 'WhatsappLogo', 'IdentificationCard', 'Wheelchair', 'FirstAid', 'Car', 'HandHeart', 'Passport', 'MapPin', 'CalendarCheck', 'Certificate', 'ChatCircleText', 'Bed', 'Bank', 'Train', 'Compass', 'Heart', 'Phone', 'Envelope', 'CheckCircle', 'Info', 'Sparkle', 'Suitcase', 'FileText', 'Timer', 'Baby', 'Mosque');
  CREATE TYPE "public"."enum_pages_blocks_traveller_selector_options_mode" AS ENUM('link', 'prefill');
  CREATE TYPE "public"."enum_pages_blocks_trust_strip_claims_icon" AS ENUM('Airplane', 'Bus', 'Users', 'UsersThree', 'User', 'UserFocus', 'Student', 'Buildings', 'ShieldCheck', 'Clock', 'WhatsappLogo', 'IdentificationCard', 'Wheelchair', 'FirstAid', 'Car', 'HandHeart', 'Passport', 'MapPin', 'CalendarCheck', 'Certificate', 'ChatCircleText', 'Bed', 'Bank', 'Train', 'Compass', 'Heart', 'Phone', 'Envelope', 'CheckCircle', 'Info', 'Sparkle', 'Suitcase', 'FileText', 'Timer', 'Baby', 'Mosque');
  CREATE TYPE "public"."enum_pages_blocks_faq_list_mode" AS ENUM('auto', 'manual', 'all');
  CREATE TYPE "public"."enum_pages_blocks_faq_list_page_key" AS ENUM('home', 'packages-by-air', 'packages-by-road', 'packages-family', 'packages-ladies-group', 'services-umrah-visa', 'services-saudi-visa', 'services-ziyarat', 'services-school-umrah', 'services-group-programmes', 'services-special-assistance', 'about', 'faqs', 'contact', 'legal');
  CREATE TYPE "public"."enum_pages_blocks_insights_teaser_category" AS ENUM('guides', 'visa', 'planning', 'spiritual');
  CREATE TYPE "public"."enum_pages_blocks_steps_how_to_steps_icon" AS ENUM('Airplane', 'Bus', 'Users', 'UsersThree', 'User', 'UserFocus', 'Student', 'Buildings', 'ShieldCheck', 'Clock', 'WhatsappLogo', 'IdentificationCard', 'Wheelchair', 'FirstAid', 'Car', 'HandHeart', 'Passport', 'MapPin', 'CalendarCheck', 'Certificate', 'ChatCircleText', 'Bed', 'Bank', 'Train', 'Compass', 'Heart', 'Phone', 'Envelope', 'CheckCircle', 'Info', 'Sparkle', 'Suitcase', 'FileText', 'Timer', 'Baby', 'Mosque');
  CREATE TYPE "public"."enum_pages_blocks_site_list_sites_city" AS ENUM('Makkah', 'Madinah');
  CREATE TYPE "public"."enum_pages_blocks_split_feature_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_split_feature_tone" AS ENUM('light', 'sunken', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_feature_list_items_icon" AS ENUM('Airplane', 'Bus', 'Users', 'UsersThree', 'User', 'UserFocus', 'Student', 'Buildings', 'ShieldCheck', 'Clock', 'WhatsappLogo', 'IdentificationCard', 'Wheelchair', 'FirstAid', 'Car', 'HandHeart', 'Passport', 'MapPin', 'CalendarCheck', 'Certificate', 'ChatCircleText', 'Bed', 'Bank', 'Train', 'Compass', 'Heart', 'Phone', 'Envelope', 'CheckCircle', 'Info', 'Sparkle', 'Suitcase', 'FileText', 'Timer', 'Baby', 'Mosque');
  CREATE TYPE "public"."enum_pages_blocks_feature_list_layout" AS ENUM('list', 'twoCol');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('prose', 'wide');
  CREATE TYPE "public"."enum_pages_page_key" AS ENUM('home', 'packages-by-air', 'packages-by-road', 'packages-family', 'packages-ladies-group', 'services-umrah-visa', 'services-saudi-visa', 'services-ziyarat', 'services-school-umrah', 'services-group-programmes', 'services-special-assistance', 'about', 'faqs', 'contact', 'legal');
  CREATE TYPE "public"."enum_packages_variants_traveller" AS ENUM('solo', 'family', 'ladies', 'school', 'corporate');
  CREATE TYPE "public"."enum_packages_tiers_name" AS ENUM('Economy', 'Standard', 'Premium');
  CREATE TYPE "public"."enum_packages_durations_itinerary_city" AS ENUM('Makkah', 'Madinah', 'Transit', 'Jeddah');
  CREATE TYPE "public"."enum_packages_hotel_partners_city" AS ENUM('Makkah', 'Madinah');
  CREATE TYPE "public"."enum_packages_departures_status" AS ENUM('open', 'filling', 'closed');
  CREATE TYPE "public"."enum_packages_kind" AS ENUM('air', 'road', 'family', 'ladies', 'group');
  CREATE TYPE "public"."enum_posts_category" AS ENUM('guides', 'visa', 'planning', 'spiritual');
  CREATE TYPE "public"."enum_faqs_page_keys" AS ENUM('home', 'packages-by-air', 'packages-by-road', 'packages-family', 'packages-ladies-group', 'services-umrah-visa', 'services-saudi-visa', 'services-ziyarat', 'services-school-umrah', 'services-group-programmes', 'services-special-assistance', 'about', 'faqs', 'contact', 'legal');
  CREATE TYPE "public"."enum_testimonials_trip_kind" AS ENUM('air', 'road', 'family', 'ladies', 'school', 'other');
  CREATE TYPE "public"."enum_testimonials_source" AS ENUM('google', 'whatsapp', 'email', 'inperson');
  CREATE TYPE "public"."enum_form_submissions_type" AS ENUM('contact', 'quote');
  CREATE TYPE "public"."enum_site_settings_opening_hours_days" AS ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');
  CREATE TYPE "public"."enum_site_settings_trust_claims_icon" AS ENUM('Airplane', 'Bus', 'Users', 'UsersThree', 'User', 'UserFocus', 'Student', 'Buildings', 'ShieldCheck', 'Clock', 'WhatsappLogo', 'IdentificationCard', 'Wheelchair', 'FirstAid', 'Car', 'HandHeart', 'Passport', 'MapPin', 'CalendarCheck', 'Certificate', 'ChatCircleText', 'Bed', 'Bank', 'Train', 'Compass', 'Heart', 'Phone', 'Envelope', 'CheckCircle', 'Info', 'Sparkle', 'Suitcase', 'FileText', 'Timer', 'Baby', 'Mosque');
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_hero_variant" DEFAULT 'page',
  	"headline" varchar NOT NULL,
  	"sub" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"whatsapp_cta_label" varchar DEFAULT 'Chat on WhatsApp',
  	"whatsapp_cta_prefill" varchar,
  	"show_breadcrumb" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_traveller_selector_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_pages_blocks_traveller_selector_options_key" NOT NULL,
  	"label" varchar NOT NULL,
  	"icon" "enum_pages_blocks_traveller_selector_options_icon",
  	"mode" "enum_pages_blocks_traveller_selector_options_mode" DEFAULT 'prefill' NOT NULL,
  	"href" varchar,
  	"prefill" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "pages_blocks_traveller_selector" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Who is travelling?',
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_package_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"cta_label" varchar DEFAULT 'Get a quote on WhatsApp',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_package_detail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"package_id" integer NOT NULL,
  	"show_tiers" boolean DEFAULT true,
  	"show_durations" boolean DEFAULT true,
  	"show_inclusions" boolean DEFAULT true,
  	"show_partners" boolean DEFAULT true,
  	"show_departures" boolean DEFAULT true,
  	"tier_cta_label" varchar DEFAULT 'Get a tailored quote on WhatsApp',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_trust_strip_claims" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_trust_strip_claims_icon",
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_trust_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_founder_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"paragraph" varchar,
  	"image_id" integer,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Reviews from pilgrims',
  	"limit" numeric DEFAULT 4,
  	"empty_headline" varchar DEFAULT 'We are a young company. Reviews will appear here as pilgrims return.',
  	"empty_text" varchar DEFAULT 'Until then, ask us for references on WhatsApp and we will put you in touch with families who have travelled with us.',
  	"empty_whatsapp_label" varchar DEFAULT 'Chat on WhatsApp',
  	"empty_whatsapp_prefill" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"mode" "enum_pages_blocks_faq_list_mode" DEFAULT 'auto',
  	"page_key" "enum_pages_blocks_faq_list_page_key",
  	"limit" numeric,
  	"show_link_to_all" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_insights_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"category" "enum_pages_blocks_insights_teaser_category",
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_steps_how_to_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"icon" "enum_pages_blocks_steps_how_to_steps_icon",
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_steps_how_to_documents" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_steps_how_to" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"documents_title" varchar DEFAULT 'What we need from you',
  	"total_time" varchar,
  	"emit_how_to_schema" boolean DEFAULT true,
  	"whatsapp_cta_label" varchar DEFAULT 'Chat on WhatsApp',
  	"whatsapp_cta_prefill" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_site_list_sites" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"city" "enum_pages_blocks_site_list_sites_city",
  	"significance" varchar NOT NULL,
  	"image_id" integer,
  	"note" varchar
  );
  
  CREATE TABLE "pages_blocks_site_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_split_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar NOT NULL,
  	"body" jsonb,
  	"image_id" integer,
  	"image_side" "enum_pages_blocks_split_feature_image_side" DEFAULT 'right',
  	"tone" "enum_pages_blocks_split_feature_tone" DEFAULT 'light',
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"whatsapp_cta_label" varchar DEFAULT 'Chat on WhatsApp',
  	"whatsapp_cta_prefill" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_feature_list_items_icon",
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"layout" "enum_pages_blocks_feature_list_layout" DEFAULT 'list',
  	"footnote" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"whatsapp_cta_label" varchar DEFAULT 'Chat on WhatsApp',
  	"whatsapp_cta_prefill" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"dark" boolean DEFAULT true,
  	"pattern" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb NOT NULL,
  	"width" "enum_pages_blocks_rich_text_width" DEFAULT 'prose',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"intro" varchar,
  	"whatsapp_cta_label" varchar DEFAULT 'Chat on WhatsApp',
  	"whatsapp_cta_prefill" varchar,
  	"show_form" boolean DEFAULT true,
  	"show_map" boolean DEFAULT true,
  	"show_hours" boolean DEFAULT true,
  	"form_title" varchar DEFAULT 'Prefer email? Send us the details.',
  	"submit_label" varchar DEFAULT 'Send enquiry',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"page_key" "enum_pages_page_key",
  	"breadcrumb_label" varchar,
  	"whatsapp_prefill" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"packages_id" integer,
  	"faqs_id" integer
  );
  
  CREATE TABLE "packages_card_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "packages_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"traveller" "enum_packages_variants_traveller" NOT NULL,
  	"summary" varchar NOT NULL
  );
  
  CREATE TABLE "packages_tiers_inclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "packages_tiers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" "enum_packages_tiers_name" NOT NULL,
  	"best_for" varchar,
  	"hotel_makkah" varchar,
  	"hotel_makkah_stars" numeric,
  	"distance_makkah_m" numeric,
  	"hotel_madinah" varchar,
  	"hotel_madinah_stars" numeric,
  	"distance_madinah_m" numeric,
  	"transport" varchar,
  	"whatsapp_prefill" varchar
  );
  
  CREATE TABLE "packages_durations_itinerary" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"day_number" numeric NOT NULL,
  	"title" varchar NOT NULL,
  	"city" "enum_packages_durations_itinerary_city",
  	"description" varchar
  );
  
  CREATE TABLE "packages_durations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nights" numeric NOT NULL,
  	"label" varchar,
  	"split" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "packages_inclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "packages_exclusions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "packages_hotel_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"city" "enum_packages_hotel_partners_city",
  	"stars" numeric,
  	"note" varchar
  );
  
  CREATE TABLE "packages_airlines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"note" varchar
  );
  
  CREATE TABLE "packages_departures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"label" varchar,
  	"urgency_note" varchar,
  	"status" "enum_packages_departures_status" DEFAULT 'open'
  );
  
  CREATE TABLE "packages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"kind" "enum_packages_kind" NOT NULL,
  	"order" numeric DEFAULT 0,
  	"summary" varchar,
  	"answer_paragraph" varchar,
  	"card_image_id" integer,
  	"whatsapp_prefill" varchar,
  	"coach_operator" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "packages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"excerpt" varchar,
  	"body" jsonb NOT NULL,
  	"featured_image_id" integer,
  	"category" "enum_posts_category",
  	"published_at" timestamp(3) with time zone,
  	"reading_minutes" numeric,
  	"author_is_founder" boolean DEFAULT true,
  	"whatsapp_prefill" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs_page_keys" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_faqs_page_keys",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"emirate" varchar,
  	"text" varchar NOT NULL,
  	"trip_kind" "enum_testimonials_trip_kind",
  	"source" "enum_testimonials_source",
  	"rating" numeric,
  	"date" timestamp(3) with time zone,
  	"approved" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar,
  	"sizes_og16x9_url" varchar,
  	"sizes_og16x9_width" numeric,
  	"sizes_og16x9_height" numeric,
  	"sizes_og16x9_mime_type" varchar,
  	"sizes_og16x9_filesize" numeric,
  	"sizes_og16x9_filename" varchar,
  	"sizes_four3_url" varchar,
  	"sizes_four3_width" numeric,
  	"sizes_four3_height" numeric,
  	"sizes_four3_mime_type" varchar,
  	"sizes_four3_filesize" numeric,
  	"sizes_four3_filename" varchar,
  	"sizes_square_url" varchar,
  	"sizes_square_width" numeric,
  	"sizes_square_height" numeric,
  	"sizes_square_mime_type" varchar,
  	"sizes_square_filesize" numeric,
  	"sizes_square_filename" varchar
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_form_submissions_type" NOT NULL,
  	"first_name" varchar NOT NULL,
  	"last_name" varchar,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"traveller_type" varchar,
  	"service" varchar,
  	"message" varchar,
  	"consent" boolean DEFAULT false,
  	"source_page" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"packages_id" integer,
  	"posts_id" integer,
  	"faqs_id" integer,
  	"testimonials_id" integer,
  	"media_id" integer,
  	"form_submissions_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_label" varchar DEFAULT 'Contact',
  	"cta_href" varchar DEFAULT '/contact',
  	"show_whats_app_in_bar" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"blurb" varchar,
  	"copyright" varchar,
  	"show_licence" boolean DEFAULT true,
  	"whatsapp_cta_label" varchar DEFAULT 'Chat on WhatsApp',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_opening_hours_days" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_site_settings_opening_hours_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings_opening_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"opens" varchar,
  	"closes" varchar
  );
  
  CREATE TABLE "site_settings_founder_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_trust_claims" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_site_settings_trust_claims_icon",
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_hotel_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_airlines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_knows_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"topic" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_same_as" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_languages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_hreflang" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"locale" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brand_name" varchar DEFAULT 'umrah.ae',
  	"legal_name" varchar,
  	"tagline" varchar,
  	"address" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"whatsapp_number" varchar,
  	"whatsapp_display_number" varchar,
  	"whatsapp_default_prefill" varchar,
  	"whatsapp_hours_note" varchar,
  	"socials_facebook" varchar,
  	"socials_instagram" varchar,
  	"socials_x" varchar,
  	"socials_youtube" varchar,
  	"socials_linkedin" varchar,
  	"map_embed_url" varchar,
  	"founder_name" varchar,
  	"founder_job_title" varchar,
  	"founder_photo_id" integer,
  	"founder_short_bio" varchar,
  	"founder_long_bio" jsonb,
  	"licence_number" varchar,
  	"licence_issuer" varchar,
  	"licence_url" varchar,
  	"default_s_e_o_title" varchar,
  	"default_s_e_o_description" varchar,
  	"default_s_e_o_og_image_id" integer,
  	"ga4_id" varchar,
  	"consent_enabled" boolean DEFAULT true,
  	"consent_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_traveller_selector_options" ADD CONSTRAINT "pages_blocks_traveller_selector_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_traveller_selector"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_traveller_selector" ADD CONSTRAINT "pages_blocks_traveller_selector_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_package_cards" ADD CONSTRAINT "pages_blocks_package_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_package_detail" ADD CONSTRAINT "pages_blocks_package_detail_package_id_packages_id_fk" FOREIGN KEY ("package_id") REFERENCES "public"."packages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_package_detail" ADD CONSTRAINT "pages_blocks_package_detail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_strip_claims" ADD CONSTRAINT "pages_blocks_trust_strip_claims_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_strip" ADD CONSTRAINT "pages_blocks_trust_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_founder_block" ADD CONSTRAINT "pages_blocks_founder_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_founder_block" ADD CONSTRAINT "pages_blocks_founder_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_list" ADD CONSTRAINT "pages_blocks_faq_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_insights_teaser" ADD CONSTRAINT "pages_blocks_insights_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_how_to_steps" ADD CONSTRAINT "pages_blocks_steps_how_to_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_steps_how_to"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_how_to_documents" ADD CONSTRAINT "pages_blocks_steps_how_to_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_steps_how_to"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_how_to" ADD CONSTRAINT "pages_blocks_steps_how_to_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_site_list_sites" ADD CONSTRAINT "pages_blocks_site_list_sites_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_site_list_sites" ADD CONSTRAINT "pages_blocks_site_list_sites_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_site_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_site_list" ADD CONSTRAINT "pages_blocks_site_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_split_feature" ADD CONSTRAINT "pages_blocks_split_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_split_feature" ADD CONSTRAINT "pages_blocks_split_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_list_items" ADD CONSTRAINT "pages_blocks_feature_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_list" ADD CONSTRAINT "pages_blocks_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_band" ADD CONSTRAINT "pages_blocks_cta_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_card_highlights" ADD CONSTRAINT "packages_card_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_variants" ADD CONSTRAINT "packages_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_tiers_inclusions" ADD CONSTRAINT "packages_tiers_inclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_tiers" ADD CONSTRAINT "packages_tiers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_durations_itinerary" ADD CONSTRAINT "packages_durations_itinerary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_durations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_durations" ADD CONSTRAINT "packages_durations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_inclusions" ADD CONSTRAINT "packages_inclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_exclusions" ADD CONSTRAINT "packages_exclusions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_hotel_partners" ADD CONSTRAINT "packages_hotel_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_airlines" ADD CONSTRAINT "packages_airlines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_departures" ADD CONSTRAINT "packages_departures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages" ADD CONSTRAINT "packages_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "faqs_page_keys" ADD CONSTRAINT "faqs_page_keys_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_opening_hours_days" ADD CONSTRAINT "site_settings_opening_hours_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings_opening_hours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_opening_hours" ADD CONSTRAINT "site_settings_opening_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_founder_same_as" ADD CONSTRAINT "site_settings_founder_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_trust_claims" ADD CONSTRAINT "site_settings_trust_claims_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_hotel_partners" ADD CONSTRAINT "site_settings_hotel_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_airlines" ADD CONSTRAINT "site_settings_airlines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_knows_about" ADD CONSTRAINT "site_settings_knows_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_same_as" ADD CONSTRAINT "site_settings_same_as_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_languages" ADD CONSTRAINT "site_settings_languages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_hreflang" ADD CONSTRAINT "site_settings_hreflang_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_founder_photo_id_media_id_fk" FOREIGN KEY ("founder_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_s_e_o_og_image_id_media_id_fk" FOREIGN KEY ("default_s_e_o_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_traveller_selector_options_order_idx" ON "pages_blocks_traveller_selector_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_traveller_selector_options_parent_id_idx" ON "pages_blocks_traveller_selector_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_traveller_selector_order_idx" ON "pages_blocks_traveller_selector" USING btree ("_order");
  CREATE INDEX "pages_blocks_traveller_selector_parent_id_idx" ON "pages_blocks_traveller_selector" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_traveller_selector_path_idx" ON "pages_blocks_traveller_selector" USING btree ("_path");
  CREATE INDEX "pages_blocks_package_cards_order_idx" ON "pages_blocks_package_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_package_cards_parent_id_idx" ON "pages_blocks_package_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_package_cards_path_idx" ON "pages_blocks_package_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_package_detail_order_idx" ON "pages_blocks_package_detail" USING btree ("_order");
  CREATE INDEX "pages_blocks_package_detail_parent_id_idx" ON "pages_blocks_package_detail" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_package_detail_path_idx" ON "pages_blocks_package_detail" USING btree ("_path");
  CREATE INDEX "pages_blocks_package_detail_package_idx" ON "pages_blocks_package_detail" USING btree ("package_id");
  CREATE INDEX "pages_blocks_trust_strip_claims_order_idx" ON "pages_blocks_trust_strip_claims" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_strip_claims_parent_id_idx" ON "pages_blocks_trust_strip_claims" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_strip_order_idx" ON "pages_blocks_trust_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_strip_parent_id_idx" ON "pages_blocks_trust_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_strip_path_idx" ON "pages_blocks_trust_strip" USING btree ("_path");
  CREATE INDEX "pages_blocks_founder_block_order_idx" ON "pages_blocks_founder_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_founder_block_parent_id_idx" ON "pages_blocks_founder_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_founder_block_path_idx" ON "pages_blocks_founder_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_founder_block_image_idx" ON "pages_blocks_founder_block" USING btree ("image_id");
  CREATE INDEX "pages_blocks_testimonials_order_idx" ON "pages_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_parent_id_idx" ON "pages_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_path_idx" ON "pages_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_list_order_idx" ON "pages_blocks_faq_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_list_parent_id_idx" ON "pages_blocks_faq_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_list_path_idx" ON "pages_blocks_faq_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_insights_teaser_order_idx" ON "pages_blocks_insights_teaser" USING btree ("_order");
  CREATE INDEX "pages_blocks_insights_teaser_parent_id_idx" ON "pages_blocks_insights_teaser" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_insights_teaser_path_idx" ON "pages_blocks_insights_teaser" USING btree ("_path");
  CREATE INDEX "pages_blocks_steps_how_to_steps_order_idx" ON "pages_blocks_steps_how_to_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_how_to_steps_parent_id_idx" ON "pages_blocks_steps_how_to_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_how_to_documents_order_idx" ON "pages_blocks_steps_how_to_documents" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_how_to_documents_parent_id_idx" ON "pages_blocks_steps_how_to_documents" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_how_to_order_idx" ON "pages_blocks_steps_how_to" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_how_to_parent_id_idx" ON "pages_blocks_steps_how_to" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_how_to_path_idx" ON "pages_blocks_steps_how_to" USING btree ("_path");
  CREATE INDEX "pages_blocks_site_list_sites_order_idx" ON "pages_blocks_site_list_sites" USING btree ("_order");
  CREATE INDEX "pages_blocks_site_list_sites_parent_id_idx" ON "pages_blocks_site_list_sites" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_site_list_sites_image_idx" ON "pages_blocks_site_list_sites" USING btree ("image_id");
  CREATE INDEX "pages_blocks_site_list_order_idx" ON "pages_blocks_site_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_site_list_parent_id_idx" ON "pages_blocks_site_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_site_list_path_idx" ON "pages_blocks_site_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_split_feature_order_idx" ON "pages_blocks_split_feature" USING btree ("_order");
  CREATE INDEX "pages_blocks_split_feature_parent_id_idx" ON "pages_blocks_split_feature" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_split_feature_path_idx" ON "pages_blocks_split_feature" USING btree ("_path");
  CREATE INDEX "pages_blocks_split_feature_image_idx" ON "pages_blocks_split_feature" USING btree ("image_id");
  CREATE INDEX "pages_blocks_feature_list_items_order_idx" ON "pages_blocks_feature_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_list_items_parent_id_idx" ON "pages_blocks_feature_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_list_order_idx" ON "pages_blocks_feature_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_list_parent_id_idx" ON "pages_blocks_feature_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_list_path_idx" ON "pages_blocks_feature_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_band_order_idx" ON "pages_blocks_cta_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_band_parent_id_idx" ON "pages_blocks_cta_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_band_path_idx" ON "pages_blocks_cta_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_section_order_idx" ON "pages_blocks_contact_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_section_parent_id_idx" ON "pages_blocks_contact_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_section_path_idx" ON "pages_blocks_contact_section" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_packages_id_idx" ON "pages_rels" USING btree ("packages_id");
  CREATE INDEX "pages_rels_faqs_id_idx" ON "pages_rels" USING btree ("faqs_id");
  CREATE INDEX "packages_card_highlights_order_idx" ON "packages_card_highlights" USING btree ("_order");
  CREATE INDEX "packages_card_highlights_parent_id_idx" ON "packages_card_highlights" USING btree ("_parent_id");
  CREATE INDEX "packages_variants_order_idx" ON "packages_variants" USING btree ("_order");
  CREATE INDEX "packages_variants_parent_id_idx" ON "packages_variants" USING btree ("_parent_id");
  CREATE INDEX "packages_tiers_inclusions_order_idx" ON "packages_tiers_inclusions" USING btree ("_order");
  CREATE INDEX "packages_tiers_inclusions_parent_id_idx" ON "packages_tiers_inclusions" USING btree ("_parent_id");
  CREATE INDEX "packages_tiers_order_idx" ON "packages_tiers" USING btree ("_order");
  CREATE INDEX "packages_tiers_parent_id_idx" ON "packages_tiers" USING btree ("_parent_id");
  CREATE INDEX "packages_durations_itinerary_order_idx" ON "packages_durations_itinerary" USING btree ("_order");
  CREATE INDEX "packages_durations_itinerary_parent_id_idx" ON "packages_durations_itinerary" USING btree ("_parent_id");
  CREATE INDEX "packages_durations_order_idx" ON "packages_durations" USING btree ("_order");
  CREATE INDEX "packages_durations_parent_id_idx" ON "packages_durations" USING btree ("_parent_id");
  CREATE INDEX "packages_inclusions_order_idx" ON "packages_inclusions" USING btree ("_order");
  CREATE INDEX "packages_inclusions_parent_id_idx" ON "packages_inclusions" USING btree ("_parent_id");
  CREATE INDEX "packages_exclusions_order_idx" ON "packages_exclusions" USING btree ("_order");
  CREATE INDEX "packages_exclusions_parent_id_idx" ON "packages_exclusions" USING btree ("_parent_id");
  CREATE INDEX "packages_hotel_partners_order_idx" ON "packages_hotel_partners" USING btree ("_order");
  CREATE INDEX "packages_hotel_partners_parent_id_idx" ON "packages_hotel_partners" USING btree ("_parent_id");
  CREATE INDEX "packages_airlines_order_idx" ON "packages_airlines" USING btree ("_order");
  CREATE INDEX "packages_airlines_parent_id_idx" ON "packages_airlines" USING btree ("_parent_id");
  CREATE INDEX "packages_departures_order_idx" ON "packages_departures" USING btree ("_order");
  CREATE INDEX "packages_departures_parent_id_idx" ON "packages_departures" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "packages_slug_idx" ON "packages" USING btree ("slug");
  CREATE INDEX "packages_card_image_idx" ON "packages" USING btree ("card_image_id");
  CREATE INDEX "packages_updated_at_idx" ON "packages" USING btree ("updated_at");
  CREATE INDEX "packages_created_at_idx" ON "packages" USING btree ("created_at");
  CREATE INDEX "packages_rels_order_idx" ON "packages_rels" USING btree ("order");
  CREATE INDEX "packages_rels_parent_idx" ON "packages_rels" USING btree ("parent_id");
  CREATE INDEX "packages_rels_path_idx" ON "packages_rels" USING btree ("path");
  CREATE INDEX "packages_rels_pages_id_idx" ON "packages_rels" USING btree ("pages_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "faqs_page_keys_order_idx" ON "faqs_page_keys" USING btree ("order");
  CREATE INDEX "faqs_page_keys_parent_idx" ON "faqs_page_keys" USING btree ("parent_id");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "media_sizes_og16x9_sizes_og16x9_filename_idx" ON "media" USING btree ("sizes_og16x9_filename");
  CREATE INDEX "media_sizes_four3_sizes_four3_filename_idx" ON "media" USING btree ("sizes_four3_filename");
  CREATE INDEX "media_sizes_square_sizes_square_filename_idx" ON "media" USING btree ("sizes_square_filename");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_packages_id_idx" ON "payload_locked_documents_rels" USING btree ("packages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_nav_items_children_order_idx" ON "header_nav_items_children" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_parent_id_idx" ON "header_nav_items_children" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_opening_hours_days_order_idx" ON "site_settings_opening_hours_days" USING btree ("order");
  CREATE INDEX "site_settings_opening_hours_days_parent_idx" ON "site_settings_opening_hours_days" USING btree ("parent_id");
  CREATE INDEX "site_settings_opening_hours_order_idx" ON "site_settings_opening_hours" USING btree ("_order");
  CREATE INDEX "site_settings_opening_hours_parent_id_idx" ON "site_settings_opening_hours" USING btree ("_parent_id");
  CREATE INDEX "site_settings_founder_same_as_order_idx" ON "site_settings_founder_same_as" USING btree ("_order");
  CREATE INDEX "site_settings_founder_same_as_parent_id_idx" ON "site_settings_founder_same_as" USING btree ("_parent_id");
  CREATE INDEX "site_settings_trust_claims_order_idx" ON "site_settings_trust_claims" USING btree ("_order");
  CREATE INDEX "site_settings_trust_claims_parent_id_idx" ON "site_settings_trust_claims" USING btree ("_parent_id");
  CREATE INDEX "site_settings_hotel_partners_order_idx" ON "site_settings_hotel_partners" USING btree ("_order");
  CREATE INDEX "site_settings_hotel_partners_parent_id_idx" ON "site_settings_hotel_partners" USING btree ("_parent_id");
  CREATE INDEX "site_settings_airlines_order_idx" ON "site_settings_airlines" USING btree ("_order");
  CREATE INDEX "site_settings_airlines_parent_id_idx" ON "site_settings_airlines" USING btree ("_parent_id");
  CREATE INDEX "site_settings_knows_about_order_idx" ON "site_settings_knows_about" USING btree ("_order");
  CREATE INDEX "site_settings_knows_about_parent_id_idx" ON "site_settings_knows_about" USING btree ("_parent_id");
  CREATE INDEX "site_settings_same_as_order_idx" ON "site_settings_same_as" USING btree ("_order");
  CREATE INDEX "site_settings_same_as_parent_id_idx" ON "site_settings_same_as" USING btree ("_parent_id");
  CREATE INDEX "site_settings_languages_order_idx" ON "site_settings_languages" USING btree ("_order");
  CREATE INDEX "site_settings_languages_parent_id_idx" ON "site_settings_languages" USING btree ("_parent_id");
  CREATE INDEX "site_settings_hreflang_order_idx" ON "site_settings_hreflang" USING btree ("_order");
  CREATE INDEX "site_settings_hreflang_parent_id_idx" ON "site_settings_hreflang" USING btree ("_parent_id");
  CREATE INDEX "site_settings_founder_founder_photo_idx" ON "site_settings" USING btree ("founder_photo_id");
  CREATE INDEX "site_settings_default_s_e_o_default_s_e_o_og_image_idx" ON "site_settings" USING btree ("default_s_e_o_og_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_traveller_selector_options" CASCADE;
  DROP TABLE "pages_blocks_traveller_selector" CASCADE;
  DROP TABLE "pages_blocks_package_cards" CASCADE;
  DROP TABLE "pages_blocks_package_detail" CASCADE;
  DROP TABLE "pages_blocks_trust_strip_claims" CASCADE;
  DROP TABLE "pages_blocks_trust_strip" CASCADE;
  DROP TABLE "pages_blocks_founder_block" CASCADE;
  DROP TABLE "pages_blocks_testimonials" CASCADE;
  DROP TABLE "pages_blocks_faq_list" CASCADE;
  DROP TABLE "pages_blocks_insights_teaser" CASCADE;
  DROP TABLE "pages_blocks_steps_how_to_steps" CASCADE;
  DROP TABLE "pages_blocks_steps_how_to_documents" CASCADE;
  DROP TABLE "pages_blocks_steps_how_to" CASCADE;
  DROP TABLE "pages_blocks_site_list_sites" CASCADE;
  DROP TABLE "pages_blocks_site_list" CASCADE;
  DROP TABLE "pages_blocks_split_feature" CASCADE;
  DROP TABLE "pages_blocks_feature_list_items" CASCADE;
  DROP TABLE "pages_blocks_feature_list" CASCADE;
  DROP TABLE "pages_blocks_cta_band" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_contact_section" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "packages_card_highlights" CASCADE;
  DROP TABLE "packages_variants" CASCADE;
  DROP TABLE "packages_tiers_inclusions" CASCADE;
  DROP TABLE "packages_tiers" CASCADE;
  DROP TABLE "packages_durations_itinerary" CASCADE;
  DROP TABLE "packages_durations" CASCADE;
  DROP TABLE "packages_inclusions" CASCADE;
  DROP TABLE "packages_exclusions" CASCADE;
  DROP TABLE "packages_hotel_partners" CASCADE;
  DROP TABLE "packages_airlines" CASCADE;
  DROP TABLE "packages_departures" CASCADE;
  DROP TABLE "packages" CASCADE;
  DROP TABLE "packages_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "faqs_page_keys" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_nav_items_children" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "site_settings_opening_hours_days" CASCADE;
  DROP TABLE "site_settings_opening_hours" CASCADE;
  DROP TABLE "site_settings_founder_same_as" CASCADE;
  DROP TABLE "site_settings_trust_claims" CASCADE;
  DROP TABLE "site_settings_hotel_partners" CASCADE;
  DROP TABLE "site_settings_airlines" CASCADE;
  DROP TABLE "site_settings_knows_about" CASCADE;
  DROP TABLE "site_settings_same_as" CASCADE;
  DROP TABLE "site_settings_languages" CASCADE;
  DROP TABLE "site_settings_hreflang" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_traveller_selector_options_key";
  DROP TYPE "public"."enum_pages_blocks_traveller_selector_options_icon";
  DROP TYPE "public"."enum_pages_blocks_traveller_selector_options_mode";
  DROP TYPE "public"."enum_pages_blocks_trust_strip_claims_icon";
  DROP TYPE "public"."enum_pages_blocks_faq_list_mode";
  DROP TYPE "public"."enum_pages_blocks_faq_list_page_key";
  DROP TYPE "public"."enum_pages_blocks_insights_teaser_category";
  DROP TYPE "public"."enum_pages_blocks_steps_how_to_steps_icon";
  DROP TYPE "public"."enum_pages_blocks_site_list_sites_city";
  DROP TYPE "public"."enum_pages_blocks_split_feature_image_side";
  DROP TYPE "public"."enum_pages_blocks_split_feature_tone";
  DROP TYPE "public"."enum_pages_blocks_feature_list_items_icon";
  DROP TYPE "public"."enum_pages_blocks_feature_list_layout";
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  DROP TYPE "public"."enum_pages_page_key";
  DROP TYPE "public"."enum_packages_variants_traveller";
  DROP TYPE "public"."enum_packages_tiers_name";
  DROP TYPE "public"."enum_packages_durations_itinerary_city";
  DROP TYPE "public"."enum_packages_hotel_partners_city";
  DROP TYPE "public"."enum_packages_departures_status";
  DROP TYPE "public"."enum_packages_kind";
  DROP TYPE "public"."enum_posts_category";
  DROP TYPE "public"."enum_faqs_page_keys";
  DROP TYPE "public"."enum_testimonials_trip_kind";
  DROP TYPE "public"."enum_testimonials_source";
  DROP TYPE "public"."enum_form_submissions_type";
  DROP TYPE "public"."enum_site_settings_opening_hours_days";
  DROP TYPE "public"."enum_site_settings_trust_claims_icon";`)
}
