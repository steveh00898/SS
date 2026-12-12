UPDATE items
SET data = json_set(data, '$.resourceLinks.manualUrl', 'https://share.sunnyfit.com/web_static/op/user_manual/SF-S026037_EN_Manual_12102026.pdf', '$.resourceLinks.verificationStatus', 'verified')
WHERE id = 'off-sunny-sf-s026037'
  AND json_extract(data, '$.sku') = 'SF-S026037'
  AND trim(coalesce(json_extract(data, '$.resourceLinks.manualUrl'), '')) = '';
