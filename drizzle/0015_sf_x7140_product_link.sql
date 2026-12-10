UPDATE items
SET data = json_set(data, '$.url', 'https://sunnyhealthfitness.com/products/curved-manual-treadmill-sf-x7140')
WHERE id = 'off-sunny-sf-x7140'
  AND json_extract(data, '$.sku') = 'SF-X7140'
  AND trim(coalesce(json_extract(data, '$.url'), '')) = '';
