UPDATE items
SET data = json_set(data, '$.url', 'https://sunnyhealthfitness.com/products/smart-incline-decline-performance-exercise-bike-sf-b126029')
WHERE id = 'off-sunny-sf-b126029' AND json_extract(data, '$.sku') = 'SF-B126029'
  AND json_extract(data, '$.url') IS '';
--> statement-breakpoint
UPDATE items
SET data = json_set(data, '$.resourceLinks.assemblyUrl', 'https://www.youtube.com/watch?v=5aT_CWqKzbg&t=1s')
WHERE id = 'off-sunny-sf-b126029' AND json_extract(data, '$.sku') = 'SF-B126029'
  AND json_extract(data, '$.resourceLinks.assemblyUrl') IS NULL;
