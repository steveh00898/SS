UPDATE items
SET data = json_set(data, '$.url', 'https://sunnyhealthfitness.com/products/2d-vibration-plate-exercise-machine-with-resistance-bands-sf-vp826016')
WHERE id = 'off-sunny-sf-vp826016'
  AND json_extract(data, '$.sku') = 'SF-VP826016'
  AND trim(coalesce(json_extract(data, '$.url'), '')) = '';
--> statement-breakpoint
UPDATE items
SET data = json_set(data, '$.url', 'https://sunnyhealthfitness.com/products/4d-vibration-plate-exercise-machine-with-resistance-bands-sf-vp826018')
WHERE id = 'off-sunny-sf-vp826018'
  AND json_extract(data, '$.sku') = 'SF-VP826018'
  AND trim(coalesce(json_extract(data, '$.url'), '')) = '';
