UPDATE items
SET data = json_set(data, '$.resourceLinks.assemblyUrl', 'https://www.youtube.com/watch?v=zcPdnsIyKSo', '$.resourceLinks.assemblyPage', 'https://sunnyhealthfitness.com/blogs/assembly-guides/sf-t726025')
WHERE id = 'off-sunny-sf-t726025'
  AND json_extract(data, '$.sku') = 'SF-T726025'
  AND trim(coalesce(json_extract(data, '$.resourceLinks.assemblyUrl'), '')) = '';
