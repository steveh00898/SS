UPDATE items
SET data = json_set(
  data,
  '$.photoMasks',
  json_set(
    CASE WHEN json_type(data, '$.photoMasks') = 'object'
      THEN json_extract(data, '$.photoMasks') ELSE '{}' END,
    '$.sku', json('[[0.265,0.687,0.051,0.034]]')
  )
)
WHERE id = 'off-sunny-sf-t7718'
  AND json_extract(data, '$.imageUrl') = '/api/catalog-images/off-sunny-web/off-sunny-sf-t7718-mastersheet-v1.jpg'
  AND coalesce(json_extract(data, '$.imageAssetId'), '') = ''
  AND coalesce(json_array_length(data, '$.photoMasks.sku'), 0) = 0;
