CREATE TABLE public_click_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  item_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  recorded_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX public_click_history_day ON public_click_history(day, id);
--> statement-breakpoint
INSERT INTO public_click_history (day, item_id, kind, recorded_at)
SELECT day, item_id, kind, recorded_at
FROM public_telemetry_events
WHERE type = 'link_click' AND recorded_at IS NOT NULL;
