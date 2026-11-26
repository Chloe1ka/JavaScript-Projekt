-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE SCHEMA "gebaeck";
--> statement-breakpoint
CREATE TABLE "gebaeck"."gebaeck" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "gebaeck"."gebaeck_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1000 CACHE 1),
	"version" integer DEFAULT 0 NOT NULL,
	"erzeugt" timestamp DEFAULT now() NOT NULL,
	"aktualisiert" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gebaeck"."gebaeck_name" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "gebaeck"."gebaeck_name_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1000 CACHE 1),
	"name" text NOT NULL,
	"gebaeck_id" integer NOT NULL CONSTRAINT "gebaeck_name_gebaeck_id_key" UNIQUE
);
--> statement-breakpoint
CREATE TABLE "gebaeck"."zutat" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "gebaeck"."zutat_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1000 CACHE 1),
	"bezeichnung" text NOT NULL,
	"gebaeck_id" integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX "zutat_gebaeck_id_idx" ON "gebaeck"."zutat" ("gebaeck_id");--> statement-breakpoint
ALTER TABLE "gebaeck"."gebaeck_name" ADD CONSTRAINT "gebaeck_name_gebaeck_id_fkey" FOREIGN KEY ("gebaeck_id") REFERENCES "gebaeck"."gebaeck"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "gebaeck"."zutat" ADD CONSTRAINT "zutat_gebaeck_id_fkey" FOREIGN KEY ("gebaeck_id") REFERENCES "gebaeck"."gebaeck"("id") ON DELETE CASCADE;
*/