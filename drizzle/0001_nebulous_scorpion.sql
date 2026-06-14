DROP INDEX "ip_of_interest_index";--> statement-breakpoint
CREATE INDEX "ip_of_interest_active_index" ON "ip_of_interest" USING btree ("is_active");