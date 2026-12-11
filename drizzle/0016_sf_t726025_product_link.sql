UPDATE items
SET data = json_set(data, '$.url', 'https://sunnyhealthfitness.com/products/one-click-folding-treadmill-18-inch-sf-t726025')
WHERE id = 'off-sunny-sf-t726025'
  AND json_extract(data, '$.sku') = 'SF-T726025'
  AND trim(coalesce(json_extract(data, '$.url'), '')) = '';
