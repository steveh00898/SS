CREATE TABLE public_spec_usage (
  event_id TEXT PRIMARY KEY NOT NULL,
  day TEXT NOT NULL,
  action TEXT NOT NULL,
  category TEXT NOT NULL,
  source TEXT NOT NULL,
  keyword TEXT NOT NULL,
  field TEXT NOT NULL,
  result_count INTEGER
);
--> statement-breakpoint
CREATE INDEX public_spec_usage_day ON public_spec_usage(day);
