UPDATE items
SET data = json_set(data, '$.resourceLinks.manualUrl', 'https://share.sunnyfit.com/web_static/op/user_manual/SF-B224027_Manual_EN_2026.12.08_V1.0.pdf')
WHERE id = 'off-sunny-sf-b224027'
  AND json_extract(data, '$.sku') = 'SF-B224027'
  AND json_extract(data, '$.resourceLinks.manualUrl') = 'https://share.sunnyfit.com/web_static/op/user_manual/SF-B224027_Manual_EN_2026.10.19_V1.0.pdf';
