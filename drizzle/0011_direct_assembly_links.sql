UPDATE items
SET data = json_set(data, '$.resourceLinks.assemblyUrl', 'https://www.youtube.com/watch?v=ttWdKBpsRAA')
WHERE id = 'off-sunny-sf-rb4616'
  AND json_extract(data, '$.sku') = 'SF-RB4616'
  AND json_extract(data, '$.resourceLinks.assemblyUrl') = 'https://support.sunnyhealthfitness.com/hc/en-us/articles/4409372945051-SF-RB4616-Assembly';
--> statement-breakpoint
UPDATE items
SET data = json_set(data, '$.resourceLinks.assemblyUrl', 'https://www.youtube.com/watch?v=ZRwzzo6nD3k')
WHERE id = 'off-sunny-sf-rb4806'
  AND json_extract(data, '$.sku') = 'SF-RB4806'
  AND json_extract(data, '$.resourceLinks.assemblyUrl') = 'https://support.sunnyhealthfitness.com/hc/en-us/articles/4409464680347-SF-RB4806-Assembly';
