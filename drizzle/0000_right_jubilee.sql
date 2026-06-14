CREATE TABLE IF NOT EXISTS "internal_infrastructure_assets" (
	"id" serial PRIMARY KEY NOT NULL,
	"asset_name" varchar(255) NOT NULL,
	"host_identifier_local" varchar(255) NOT NULL,
	"department_owner" varchar(255) NOT NULL,
	"risk_level" varchar(50) NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ip_of_interest" (
	"id" serial PRIMARY KEY NOT NULL,
	"ip_address" varchar(45) NOT NULL,
	"reason" text NOT NULL,
	"severity" varchar(20) NOT NULL,
	"source" varchar(100),
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE INDEX "ip_of_interest_index" ON "ip_of_interest" USING btree ("ip_address");--> statement-breakpoint
CREATE UNIQUE INDEX "ip_of_interest_unique_index" ON "ip_of_interest" USING btree ("ip_address") WHERE "ip_of_interest"."deleted_at" IS NULL;
