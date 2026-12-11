UPDATE items
SET data = json_set(data, '$.price', 549.99, '$.priceChecked', json('true'), '$.priceSource', 'Sunny Health & Fitness product page', '$.imageUrl', '/api/catalog-images/off-sunny-web/off-sunny-sf-t726025-owner-photo-v2.jpg', '$.imageAssetId', NULL, '$.imageAvailability', 'owner-supplied', '$.photoChecked', json('true'), '$.photoMasks', json('{"sku":[[0.55,0.84,0.12,0.07]],"name":[[0.2,0.37,0.05,0.16]]}'))
WHERE id = 'off-sunny-sf-t726025' AND json_extract(data, '$.sku') = 'SF-T726025';
