const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
const resourceKinds=['product','manual','assembly','spec','isv'];
function resourceAvailable(item,id,kind){
 if(kind==='spec')return true;
 if(kind==='isv')return typeof APP_ISV_KEYS!=='undefined'&&(item.catalogSource==='off-sunny-web'?APP_ISV_KEYS.off.includes(id):APP_ISV_KEYS.current.includes(item.sku));
 const guide=item.catalogSource==='off-sunny-web'?{url:item.resourceLinks?.manualUrl,assemblyUrl:item.resourceLinks?.assemblyUrl}:typeof APP_GUIDES!=='undefined'?APP_GUIDES[item.sku]:null;
 const destination=kind==='product'?item.url:kind==='manual'?guide?.url:guide?.assemblyUrl;
 return typeof destination==='string'&&destination.startsWith('https://');
}
const fail=(message,status=400)=>Object.assign(new Error(message),{status});
function validate(v){if(!v||typeof v!=='object')throw fail('Invalid item');for(const k of ['name','sku','category'])if(typeof v[k]!=='string'||!v[k].trim())throw fail(k+' is required');if(v.sku.length>100||/[\/\x00-\x1f]/.test(v.sku))throw fail('SKU contains invalid characters');if(v.name.length>1000||v.category.length>150)throw fail('Item text is too long');if(v.price!==null&&(!Number.isFinite(v.price)||v.price<0))throw fail('Price must be a non-negative number');let url;if(!(v.catalogSource==='off-sunny-web'&&!v.url)){try{url=new URL(v.url)}catch{throw fail('Use a valid HTTPS link')}if(url.protocol!=='https:')throw fail('Use a valid HTTPS link');}if(v.imageAssetId&&!/^[a-f0-9-]+\.(png|jpg|webp)$/.test(v.imageAssetId))throw fail('Invalid picture ID');return {specDetails:keepDetails(v.specDetails),resourceLinks:keepResources(v.resourceLinks),importBatch:typeof v.importBatch==='string'?v.importBatch.slice(0,50):null,catalogSource:v.catalogSource==='off-sunny-web'?'off-sunny-web':'current',sourceFile:typeof v.sourceFile==='string'?v.sourceFile.slice(0,250):null,productSpecs:keepSpecs(v.productSpecs),treadmillSpecs:keepSpecs(v.treadmillSpecs),name:v.name.trim(),sku:v.sku.trim().toUpperCase(),category:v.category.trim(),price:v.price,priceChecked:!!v.priceChecked,url:url?.href||'',imageAssetId:v.imageAssetId||null,imageUrl:typeof v.imageUrl==='string'&&/^\/api\/catalog-images\/[a-z0-9-]+\/[a-z0-9-]+\.jpg$/.test(v.imageUrl)?v.imageUrl:'',photoChecked:v.photoChecked===true,photoMasks:keepMasks(v.photoMasks),createdAt:v.createdAt||new Date().toISOString(),updatedAt:new Date().toISOString()}}
// Photo masks: boxes [x,y,w,h] as fractions of the picture that cover a printed SKU, name or price during SKU practice.
function keepMasks(value){if(!value||typeof value!=='object')return null;const result={};for(const field of ['sku','name','price']){const boxes=Array.isArray(value[field])?value[field].filter(b=>Array.isArray(b)&&b.length===4&&b.every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=1)).slice(0,10).map(b=>b.map(n=>Math.round(n*1000)/1000)):[];if(boxes.length)result[field]=boxes}return Object.keys(result).length?result:null}
function validAttempt(r){if(!r||typeof r!=='object')throw fail('Invalid practice result');const text=(v,max)=>typeof v==='string'&&v.length<=max?v:null;const id=text(r.id,64),at=text(r.at,40);if(!id||!/^[A-Za-z0-9_-]+$/.test(id))throw fail('Invalid practice result ID');if(!at||Number.isNaN(Date.parse(at)))throw fail('Invalid practice time');if(!['sku','name','price'].includes(r.field))throw fail('Invalid practice field');if(typeof r.correct!=='boolean')throw fail('Invalid practice answer');const sku=text(r.sku,100);if(!sku||!sku.trim())throw fail('Invalid practice SKU');return {id,at:new Date(at).toISOString(),sessionId:text(r.sessionId,64)||'',sku,itemId:text(r.itemId,200)||'',category:text(r.category,150)||'',field:r.field,correct:r.correct,chosen:text(r.chosen,1000)??'',answer:text(r.answer,1000)??''}}
function keepSpecs(value){if(!value||typeof value!=='object')return null;const result={};for(const field of ['driveResistanceSystem','speedResistanceLevels','inclineStrideMotion','keyDimensions','source','dimensionOrder','portfolioCategory'])result[field]=typeof value[field]==='string'?value[field].slice(0,1000):null;for(const field of ['maxUserWeightLb','workoutAreaWidthIn','workoutAreaLengthIn','advertisedMotorHp','maxSpeedMph','resistanceLevels','speedLevels','strideLengthIn'])result[field]=typeof value[field]==='number'&&Number.isFinite(value[field])&&value[field]>=0?value[field]:null;return result}
function keepDetails(value){if(!value||typeof value!=='object')return null;const values=Object.create(null);for(const [k,v]of Object.entries(value.values||{}).slice(0,100))if(/^[a-z][A-Za-z0-9]{0,49}$/.test(k)&&!['constructor','prototype'].includes(k)&&typeof v==='string')values[k]=v.slice(0,6000);const texts=(a,n,max)=>Array.isArray(a)?a.filter(v=>typeof v==='string').slice(0,n).map(v=>v.slice(0,max)):[];const evidence=Object.fromEntries(Object.entries(value.evidence||{}).filter(([k,v])=>Object.hasOwn(values,k)&&typeof v==='string').map(([k,v])=>[k,v.slice(0,1000)]));const masterTemplate=['master-spec-workbook-v2','SF-E326015WT'].includes(value.masterTemplate)?value.masterTemplate:null;return {version:1,values,evidence,sources:texts(value.sources,10,500),notes:texts(value.notes,20,1500),...(masterTemplate&&{masterTemplate})};}
function keepResources(value){if(!value||typeof value!=='object')return null;const result={};for(const key of ['manualUrl','assemblyUrl','manualPage','assemblyPage']){let url=null;try{const u=new URL(value[key]);if(u.protocol==='https:'&&['sunnyhealthfitness.com','www.sunnyhealthfitness.com','share.sunnyfit.com','cdn.shopify.com','www.youtube.com','youtube.com','youtu.be'].includes(u.hostname))url=u.href;}catch{}result[key]=url;}result.checkedAt=typeof value.checkedAt==='string'?value.checkedAt.slice(0,30):null;if(['pending','verified','unavailable'].includes(value.verificationStatus))result.verificationStatus=value.verificationStatus;return result;}
// Imports/backfills can be retried safely after any chunk; their guards prevent overwrites.
async function catalogBatches(db,statements){for(let i=0;i<statements.length;i+=50)await db.batch(statements.slice(i,i+50));}
// Correct only the original batch-three resource/image fields. Each SQL guard pins the field group to the recorded pre-correction value, preserving later app edits.
async function hydrateArchiveOfficialResources(db){
 const baseline=typeof APP_ARCHIVE_RESOURCE_BASELINE!=='undefined'?APP_ARCHIVE_RESOURCE_BASELINE:[];
 const targets=new Map(APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.importBatch==='v3-batch-3').map(i=>[i.id,i]));
 const changes=baseline.map(old=>({old,next:targets.get(old.id)})).filter(({old,next})=>next&&next.sku===old.sku&&next.sourceFile===old.sourceFile&&['url','resourceLinks','imageUrl','imageAvailability','photoChecked','photoMasks'].some(k=>JSON.stringify(old[k]??null)!==JSON.stringify(next[k]??null)));
 if(!changes.length)return;const key='off-sunny-batch-three-official-resources-20261106';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;
 const updates=[],identity="id=? AND json_extract(data,'$.catalogSource')='off-sunny-web' AND json_extract(data,'$.importBatch')='v3-batch-3' AND json_extract(data,'$.sourceFile')=? AND json_extract(data,'$.sku')=?";
 for(const {old,next}of changes){const bindIdentity=[old.id,old.sourceFile,old.sku];
  if(next.url&&old.url!==next.url)updates.push(db.prepare(`UPDATE items SET data=json_set(data,'$.url',?) WHERE ${identity} AND COALESCE(json_extract(data,'$.url'),'')=?`).bind(next.url||'',...bindIdentity,old.url||''));
  for(const [urlField,pageField]of [['manualUrl','manualPage'],['assemblyUrl','assemblyPage']])if((next.resourceLinks?.[urlField]||!old.resourceLinks?.[urlField])&&((old.resourceLinks?.[urlField]??null)!==(next.resourceLinks?.[urlField]??null)||(old.resourceLinks?.[pageField]??null)!==(next.resourceLinks?.[pageField]??null)))updates.push(db.prepare(`UPDATE items SET data=json_set(data,'$.resourceLinks.${urlField}',?,'$.resourceLinks.${pageField}',?) WHERE ${identity} AND json_extract(data,'$.resourceLinks.${urlField}') IS ? AND json_extract(data,'$.resourceLinks.${pageField}') IS ?`).bind(next.resourceLinks?.[urlField]??null,next.resourceLinks?.[pageField]??null,...bindIdentity,old.resourceLinks?.[urlField]??null,old.resourceLinks?.[pageField]??null));
  if(JSON.stringify(old.resourceLinks)!==JSON.stringify(next.resourceLinks))updates.push(db.prepare(`UPDATE items SET data=json_set(data,'$.resourceLinks.checkedAt',?,'$.resourceLinks.verificationStatus',?) WHERE ${identity} AND json_extract(data,'$.resourceLinks.manualUrl') IS ? AND json_extract(data,'$.resourceLinks.assemblyUrl') IS ? AND json_extract(data,'$.resourceLinks.checkedAt') IS ? AND json_extract(data,'$.resourceLinks.verificationStatus') IS ?`).bind(next.resourceLinks?.checkedAt??null,next.resourceLinks?.verificationStatus??null,...bindIdentity,next.resourceLinks?.manualUrl??null,next.resourceLinks?.assemblyUrl??null,old.resourceLinks?.checkedAt??null,old.resourceLinks?.verificationStatus??null));
  if(next.imageUrl&&['imageUrl','imageAvailability','photoChecked','photoMasks'].some(k=>JSON.stringify(old[k]??null)!==JSON.stringify(next[k]??null)))updates.push(db.prepare(`UPDATE items SET data=json_set(data,'$.imageUrl',?,'$.imageAvailability',?,'$.photoChecked',json(?),'$.photoMasks',json(?)) WHERE ${identity} AND COALESCE(json_extract(data,'$.imageUrl'),'')=? AND COALESCE(json_extract(data,'$.imageAssetId'),'')='' AND json_extract(data,'$.photoChecked') IS ? AND json_extract(data,'$.photoMasks') IS ?`).bind(next.imageUrl||'',next.imageAvailability??null,JSON.stringify(next.photoChecked===true),JSON.stringify(next.photoMasks??null),...bindIdentity,old.imageUrl||'',old.photoChecked===true?1:0,old.photoMasks==null?null:JSON.stringify(old.photoMasks)));
 }
 await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')]);
}
// Batch-four pictures are too large to embed under the Worker size limit, so they load once from this pinned public commit and stay in R2.
const BATCH_FOUR_IMAGE_REVISION='9771c21ccce756c33c681077a6c4a4ea8e02564c';
const BATCH_FIVE_IMAGE_REVISION='54055648fdbd7b96886ebccff0ba45cb4db4af84';
const MASTERSHEET_IMAGE_REVISION='dd04b1826022b0f72c4b996780d6ca206d1a8d45';
const OWNER_PHOTO_REVISION='7fe18e46fe51e084a663fe70e3a37802341c7d20';
async function hydrateOwnerPhotos(db){
 const rows=APP_CATALOG.filter(item=>item.catalogSource==='off-sunny-web'&&item.imageAvailability==='owner-supplied'&&item.imageUrl?.endsWith('-owner-photo-v1.jpg'));
 if(!rows.length)return;
 const key='owner-photos-20261109';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;
 const updates=rows.map(item=>db.prepare("UPDATE items SET data=json_set(data,'$.imageUrl',?,'$.imageAvailability','owner-supplied','$.photoChecked',json('false'),'$.photoMasks',NULL) WHERE id=? AND json_extract(data,'$.sku')=? AND json_extract(data,'$.catalogSource')='off-sunny-web' AND COALESCE(json_extract(data,'$.imageUrl'),'')='' AND COALESCE(json_extract(data,'$.imageAssetId'),'')=''").bind(item.imageUrl,item.id,item.sku));
 await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')]);
}
const ISV_GAP_IMAGE_REVISION='09ed2918888594ad0eb6042321866a5d6994bc0e';
async function importIsvGaps(db){
 const rows=APP_CATALOG.filter(item=>item.catalogSource==='off-sunny-web'&&item.importBatch==='isv-shf-gap-20261111');
 if(!rows.length)return;
 const key='isv-shf-gap-20261111';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;
 const inserts=rows.map(item=>db.prepare("INSERT OR IGNORE INTO items(id,data) SELECT ?,? WHERE NOT EXISTS (SELECT 1 FROM items WHERE UPPER(TRIM(json_extract(data,'$.sku')))=?)").bind(item.id,JSON.stringify(item),item.sku));
 await catalogBatches(db,[...inserts,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);
}
async function importMastersheetMissing(db){
 const rows=APP_CATALOG.filter(item=>item.catalogSource==='off-sunny-web'&&item.importBatch==='us-mastersheet-v1-missing');
 if(!rows.length)return;
 const key='us-mastersheet-v1-missing-20261109';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;
 const inserts=rows.map(item=>db.prepare('INSERT OR IGNORE INTO items(id,data) VALUES(?,?)').bind(item.id,JSON.stringify(item)));
 await catalogBatches(db,[...inserts,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);
}
// Requested spec fields from the Master SPEC SHEET folder, then ISV 4.0. Fills only empty fields, once.
const MASTER_FILL_NOTE='Requested fields filled on 2026-11-09: Master SPEC SHEET first (latest dated file), then ISV 4.0.';
const MASTER_FILL_KEYS={'Treadmills':['productWeight','shippingWeight','keyDimensions','stepOnHeight','beltDimensions','shippingDimensions'],'Indoor Bikes':['productWeight','shippingWeight','keyDimensions','shippingDimensions','qFactor','flywheelWeight','inseam']};
async function fillMasterSpecs(db){const rows=APP_CATALOG.filter(i=>i.specDetails?.notes?.includes(MASTER_FILL_NOTE));if(!rows.length)return;const key='master-spec-fill-20261109';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;const updates=[];for(const i of rows){updates.push(db.prepare("UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id=? AND json_type(data,'$.specDetails') IS NOT 'object'").bind(JSON.stringify(i.specDetails),i.id));for(const k of MASTER_FILL_KEYS[i.category]||['productWeight','shippingWeight','keyDimensions']){const v=i.specDetails.values?.[k];if(!v)continue;updates.push(db.prepare("UPDATE items SET data=json_set(data,?,?,?,?) WHERE id=? AND json_type(data,'$.specDetails.values')='object' AND COALESCE(TRIM(json_extract(data,?)),'') IN ('','Unavailable','Not provided')").bind('$.specDetails.values.'+k,v,'$.specDetails.evidence.'+k,i.specDetails.evidence?.[k]||'',i.id,'$.specDetails.values.'+k));}}await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')]);}
// Owner decision 2026-11-09: spec sheet values replace differing app values, once, only where the app value is unchanged.
// Fill only the audited blanks on the matching live model. Retry if an item is edited during the import.
async function fillAuditedSpecGaps(db) {
 if (typeof APP_SPEC_GAPS === 'undefined' || !APP_SPEC_GAPS.length) return;
 const marker = 'master-spec-gaps-20261113';
 if (await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(marker).first()) return;
 const blank = value => value == null || /^(?:|[-—]|unavailable|not provided|see the right table)$/i.test(String(value).trim());
 const {results} = await db.prepare('SELECT id,data FROM items').all();
 const live = new Map(results.map(row => [row.id, row.data]));
 const statements = [];
 for (const patch of APP_SPEC_GAPS) {
  const original = live.get(patch.id);
  if (!original) continue;
  const item = JSON.parse(original);
  if (item.sku !== patch.sku || item.category !== patch.category) continue;
  const specs = item.productSpecs || item.treadmillSpecs || {};
  const details = item.specDetails || {version:1, sources:[]};
  const values = {...details.values}, evidence = {...details.evidence};
  let changed = false;
  for (const [key, [value, source]] of Object.entries(patch.fields)) {
   if (!blank(values[key]) || !blank(specs[key])) continue;
   values[key] = value;
   evidence[key] = source;
   changed = true;
  }
  if (changed) statements.push(db.prepare("UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id=? AND data=?")
   .bind(JSON.stringify({...details,values,evidence}),patch.id,original));
 }
 let retry = false;
 for (let i=0; i<statements.length; i+=50) {
  const results = await db.batch(statements.slice(i,i+50));
  if (results.some(result => !result.meta?.changes)) retry = true;
 }
 if (!retry) await db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(marker,'applied').run();
}
async function applySpecSheetDecisions(db){const changes=[];for(const i of APP_CATALOG)for(const note of i.specDetails?.notes||[]){const m=/^2026-11-09 owner decision: (\w+) uses the newest spec sheet value; replaced app value: (.*)$/.exec(note);if(m)changes.push([i,m[1],m[2]]);}if(!changes.length)return;const key='spec-sheet-decisions-20261109';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...changes.map(([i,k,old])=>db.prepare("UPDATE items SET data=json_set(data,?,?,?,?) WHERE id=? AND json_extract(data,?)=?").bind('$.specDetails.values.'+k,i.specDetails.values[k],'$.specDetails.evidence.'+k,i.specDetails.evidence?.[k]||'',i.id,'$.specDetails.values.'+k,old)),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')]);}
// Owner decision 2026-11-16: every treadmill's Product Spec is rebuilt on the SF-T725095 template (newest sheet, then ISV 4.0).
// Product Spec details are not editable in the app, so the rebuilt block replaces the stored one once.
const TREADMILL_REBUILD_NOTE='Treadmill Product Spec rebuilt on 2026-11-16 on the SF-T725095 template: newest spec sheet first, then ISV 4.0, otherwise Unavailable.';
async function rebuildTreadmillSpecs(db){const rows=APP_CATALOG.filter(i=>i.category==='Treadmills'&&i.specDetails?.notes?.includes(TREADMILL_REBUILD_NOTE));if(!rows.length)return;const key='treadmill-master-template-20261117';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare("UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id=? AND json_extract(data,'$.category')='Treadmills'").bind(JSON.stringify(i.specDetails),i.id)),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')]);}
async function rebuildEllipticalSpecs(db) {
 const marker='elliptical-master-template-20261117';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(marker).first())return;
 const products=APP_CATALOG.filter(i=>i.category==='Ellipticals'&&i.specDetails?.masterTemplate==='SF-E326015WT');
 if(!products.length)return;
 const updates=products.map(item=>db.prepare(
  "UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id=? AND json_extract(data,'$.category')='Ellipticals' AND json_extract(data,'$.sku')=? AND NOT EXISTS (SELECT 1 FROM catalog_meta WHERE key=?)"
 ).bind(JSON.stringify(item.specDetails),item.id,item.sku,marker));
 await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(marker,'applied')]);
}
async function applyMasterWorkbookSpecs(db) {
 const marker='master-spec-workbook-v2-20261117';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(marker).first())return;
 const products=APP_CATALOG.filter(item=>item.specDetails?.masterTemplate==='master-spec-workbook-v2');
 if(!products.length)return;
 const updates=products.map(item=>db.prepare(
  "UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id=? AND json_extract(data,'$.sku')=? AND json_extract(data,'$.category')=? AND NOT EXISTS (SELECT 1 FROM catalog_meta WHERE key=?)"
 ).bind(JSON.stringify(item.specDetails),item.id,item.sku,item.category,marker));
 const dumbbell=products.find(item=>item.id==='off-sunny-sf-db01-55');
 if(dumbbell)updates.push(db.prepare(
  "UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id='off-sunny-sf-db01' AND json_extract(data,'$.sku')='SF-DB01' AND json_extract(data,'$.name')=? AND json_extract(data,'$.category')='Weights' AND NOT EXISTS (SELECT 1 FROM catalog_meta WHERE key=?)"
 ).bind(JSON.stringify(dumbbell.specDetails),dumbbell.name,marker));
 await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(marker,'applied')]);
}
async function fixEllipticalCheckboxes(db) {
 const marker='elliptical-checkbox-20261117';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(marker).first())return;
 const fields={
  'off-sunny-sf-e3919smart':['battery',null],
  'sf-rbe420035':['motorized',null],
  'off-sunny-sf-e3875':['pedalBothDirections',19],
  'off-sunny-sf-e3810':['pedalBothDirections',19],
  'off-sunny-sf-e3865':['pedalBothDirections',21],
  'off-sunny-sf-e3862':['pedalBothDirections',21]
 };
 const updates=[];
 for(const item of APP_CATALOG){
  if(item.category!=='Ellipticals'||item.specDetails?.masterTemplate!=='SF-E326015WT'||!Object.hasOwn(fields,item.id))continue;
  const [field,oldRow]=fields[item.id];
  const value=item.specDetails.values[field],evidence=item.specDetails.evidence[field];
  if(!value||!evidence)continue;
  const valuePath='$.specDetails.values.'+field,evidencePath='$.specDetails.evidence.'+field;
  const oldEvidence=oldRow?evidence.replace(/\/ B\d+ \(checkbox\)$/,'/ B'+oldRow+' (checkbox)'):null;
  updates.push(db.prepare(
   "UPDATE items SET data=json_set(data,?,?,?,?) WHERE id=? AND json_extract(data,'$.category')='Ellipticals' AND json_extract(data,'$.sku')=? AND json_extract(data,'$.specDetails.masterTemplate')='SF-E326015WT' AND json_extract(data,?) IS ? AND json_extract(data,?) IS ? AND NOT EXISTS (SELECT 1 FROM catalog_meta WHERE key=?)"
  ).bind(valuePath,value,evidencePath,evidence,item.id,item.sku,valuePath,oldRow?value:null,evidencePath,oldEvidence,marker));
 }
 if(updates.length)await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(marker,'applied')]);
}
async function applyMastersheetPrices(db){const rows=APP_CATALOG.filter(i=>i.priceSource==='Sunny US Mastersheet V1');if(!rows.length)return;const key='us-mastersheet-v1-prices-20261106';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare("UPDATE items SET data=json_set(data,'$.price',?,'$.priceSource',?) WHERE id=?").bind(i.price,i.priceSource,i.id)),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')]);}
async function importBatchFive(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.importBatch==='v3-batch-5');if(!rows.length)return;const key='off-sunny-v3-batch-five-20261106';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare('INSERT OR IGNORE INTO items(id,data) VALUES(?,?)').bind(i.id,JSON.stringify(i))),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function importBatchFour(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.importBatch==='v3-batch-4');if(!rows.length)return;const key='off-sunny-v3-batch-four-20261106';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare('INSERT OR IGNORE INTO items(id,data) VALUES(?,?)').bind(i.id,JSON.stringify(i))),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function importBatchThree(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.importBatch==='v3-batch-3');if(!rows.length)return;const key='off-sunny-v3-batch-three-20261106';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare('INSERT OR IGNORE INTO items(id,data) VALUES(?,?)').bind(i.id,JSON.stringify(i))),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function importBatchTwo(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.importBatch==='v3-batch-2');if(!rows.length)return;const key='off-sunny-v3-batch-two-20261030';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare('INSERT OR IGNORE INTO items(id,data) VALUES(?,?)').bind(i.id,JSON.stringify(i))),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function hydrateResourceDetails(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&(i.specDetails||i.resourceLinks));if(!rows.length)return;const key='off-sunny-spec-resource-details-20261030';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;const updates=[];for(const i of rows)for(const field of ['specDetails','resourceLinks'])if(i[field])updates.push(db.prepare(`UPDATE items SET data=json_set(data,'$.${field}',json(?)) WHERE id=? AND json_extract(data,'$.catalogSource')='off-sunny-web' AND json_extract(data,'$.sourceFile')=? AND json_extract(data,'$.${field}') IS NULL`).bind(JSON.stringify(i[field]),i.id,i.sourceFile));await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
// One-time V2 spec-sheet backfill for current-website records: fills only an empty specDetails on the same id, SKU and category, so app edits stay.
async function hydrateCurrentSpecDetails(db){const rows=APP_CATALOG.filter(i=>i.catalogSource!=='off-sunny-web'&&i.specDetails);if(!rows.length)return;const key='current-v2-spec-details-20261101';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare("UPDATE items SET data=json_set(data,'$.specDetails',json(?)) WHERE id=? AND json_extract(data,'$.sku')=? AND json_extract(data,'$.category')=? AND COALESCE(json_extract(data,'$.catalogSource'),'current')<>'off-sunny-web' AND (json_extract(data,'$.specDetails') IS NULL OR COALESCE(json_extract(data,'$.specDetails.values'),'{}')='{}')").bind(JSON.stringify(i.specDetails),i.id,i.sku,i.category)),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function importOffSunny(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web');if(!rows.length)return;const key='off-sunny-web-v3-pilot-20261030';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare('INSERT OR IGNORE INTO items(id,data) VALUES(?,?)').bind(i.id,JSON.stringify(i))),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function hydrateSheetImages(db){const masters=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.imageUrl);if(!masters.length)return;const key='off-sunny-sheet-images-20261030';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;const updates=masters.map(i=>db.prepare("UPDATE items SET data=json_set(data,'$.imageUrl',?,'$.photoChecked',json(?),'$.photoMasks',json(?)) WHERE id=? AND json_extract(data,'$.catalogSource')='off-sunny-web' AND json_extract(data,'$.sourceFile')=? AND COALESCE(json_extract(data,'$.imageUrl'),'')='' AND COALESCE(json_extract(data,'$.imageAssetId'),'')=''").bind(i.imageUrl,JSON.stringify(i.photoChecked===true),JSON.stringify(i.photoMasks||null),i.id,i.sourceFile));await catalogBatches(db,[...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function hydrateOfficialImages(db){const rows=APP_CATALOG.filter(i=>i.catalogSource==='off-sunny-web'&&i.imageUrl.includes('-official-v1.jpg'));if(!rows.length)return;const key='off-sunny-official-images-v1';if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;await catalogBatches(db,[...rows.map(i=>db.prepare("UPDATE items SET data=json_set(data,'$.imageUrl',?,'$.photoChecked',json(?),'$.photoMasks',json(?)) WHERE id=? AND json_extract(data,'$.catalogSource')='off-sunny-web' AND json_extract(data,'$.sourceFile')=? AND COALESCE(json_extract(data,'$.imageAssetId'),'')='' AND COALESCE(json_extract(data,'$.imageUrl'),'') IN ('',?)").bind(i.imageUrl,JSON.stringify(i.photoChecked===true),JSON.stringify(i.photoMasks||null),i.id,i.sourceFile,'/api/catalog-images/off-sunny-web/'+i.id+'.jpg')),db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'imported')]);}
async function hydrateSpecs(db){const key='master-treadmill-specs-v1';if(await db.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind(key).first())return;const {results}=await db.prepare('SELECT id,data FROM items').all();const source=new Map(APP_CATALOG.filter(i=>i.category==='Treadmills'&&i.treadmillSpecs).map(i=>[i.sku,i.treadmillSpecs]));const updates=results.map(row=>{const item=JSON.parse(row.data);const specs=item.category==='Treadmills'?source.get(item.sku):null;return specs?db.prepare("UPDATE items SET data = json_set(data, '$.treadmillSpecs', json(?)) WHERE id = ?").bind(JSON.stringify(specs),row.id):null}).filter(Boolean);await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta (key,value) VALUES (?,?)').bind(key,'imported')])}
async function hydrateProductSpecs(db){const key='master-elliptical-rower-specs-v1';if(await db.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind(key).first())return;const {results}=await db.prepare('SELECT id,data FROM items').all();const source=new Map(APP_CATALOG.filter(i=>i.productSpecs&&['Ellipticals','Rowers'].includes(i.category)).map(i=>[i.category+'|'+i.sku,i.productSpecs]));const updates=results.map(row=>{const item=JSON.parse(row.data),specs=source.get(item.category+'|'+item.sku);return specs?db.prepare("UPDATE items SET data = json_set(data, '$.productSpecs', json(?)) WHERE id = ?").bind(JSON.stringify(specs),row.id):null}).filter(Boolean);await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta (key,value) VALUES (?,?)').bind(key,'imported')])}
// Fills treadmill workout-area values the catalog gained later (owner entries of 2026-10-20), only where the saved row still has none.
async function hydrateSpecFill(db){const key='treadmill-workout-area-v2';if(await db.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind(key).first())return;const {results}=await db.prepare('SELECT id,data FROM items').all();const source=new Map(APP_CATALOG.filter(i=>i.treadmillSpecs).map(i=>[i.id,i.treadmillSpecs]));const updates=[];for(const row of results){const item=JSON.parse(row.data),master=source.get(row.id);if(!master)continue;for(const group of ['treadmillSpecs','productSpecs'])for(const field of ['keyDimensions','workoutAreaWidthIn','workoutAreaLengthIn'])if(item[group]&&item[group][field]==null&&master[field]!=null)updates.push(db.prepare(`UPDATE items SET data = json_set(data, '$.${group}.${field}', json(?)) WHERE id = ?`).bind(JSON.stringify(master[field]),row.id))}await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta (key,value) VALUES (?,?)').bind(key,'imported')])}
// Fill only missing fields; SQL guards preserve edits made after the read.
async function hydrateOfficialSpecs(db){const key='official-remaining-specs-20261028';if(await db.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind(key).first())return;const {results}=await db.prepare('SELECT id,data FROM items').all();const source=new Map(APP_CATALOG.filter(i=>i.productSpecs&&!['Treadmills','Ellipticals','Rowers'].includes(i.category)).map(i=>[i.id,i]));const updates=[];for(const row of results){const live=JSON.parse(row.data),master=source.get(row.id);if(!master||live.sku!==master.sku||live.category!==master.category)continue;if(live.productSpecs==null)updates.push(db.prepare("UPDATE items SET data=json_set(data,'$.productSpecs',json('{}')) WHERE id=? AND json_extract(data,'$.productSpecs') IS NULL").bind(row.id));for(const [field,value] of Object.entries(master.productSpecs)){if(value==null||live.productSpecs?.[field]!=null)continue;updates.push(db.prepare(`UPDATE items SET data=json_set(data, '$.productSpecs.${field}', json(?)) WHERE id=? AND json_extract(data,'$.sku')=? AND json_extract(data,'$.category')=? AND json_extract(data,'$.productSpecs.${field}') IS NULL`).bind(JSON.stringify(value),row.id,master.sku,master.category));}}await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta (key,value) VALUES (?,?)').bind(key,'imported')]);}
async function hydratePhotoMasks(db){const key='photo-masks-v1';if(await db.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind(key).first())return;const {results}=await db.prepare('SELECT id,data FROM items').all();const source=new Map(APP_CATALOG.map(i=>[i.id,i]));const updates=results.map(row=>{const item=JSON.parse(row.data),master=source.get(row.id);// only pictures that are still the checked catalog picture
return master&&master.photoChecked&&item.imageUrl===master.imageUrl&&!item.imageAssetId&&item.photoChecked===undefined?db.prepare("UPDATE items SET data = json_set(data, '$.photoChecked', json('true'), '$.photoMasks', json(?)) WHERE id = ?").bind(JSON.stringify(master.photoMasks||null),row.id):null}).filter(Boolean);await db.batch([...updates,db.prepare('INSERT OR IGNORE INTO catalog_meta (key,value) VALUES (?,?)').bind(key,'imported')])}

// Admins: ADMIN_USER_IDS / ADMIN_EMAILS (comma-separated environment settings), else catalog_meta key 'admins' = {"userIds":[],"emails":[]}.
// Emails match only if the platform sends the signed-in user's email (header oai-authenticated-user-email). With no admin configured,
// every signed-in user may edit the catalog (the owner-only Site as before); once one is configured, only admins edit the catalog and see all accounts.
async function roles(env,user,email){const list=v=>(Array.isArray(v)?v:String(v||'').split(',')).map(x=>String(x).trim().toLowerCase()).filter(Boolean);let ids=list(env.ADMIN_USER_IDS),emails=list(env.ADMIN_EMAILS);if(!ids.length&&!emails.length&&env.DB){const row=await env.DB.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind('admins').first().catch(()=>null);if(row){try{const v=JSON.parse(row.value);ids=list(v.userIds);emails=list(v.emails)}catch{}}}const configured=ids.length+emails.length>0,admin=!!user&&configured&&(ids.includes(user.toLowerCase())||!!email&&emails.includes(email.toLowerCase()));return {configured,admin,canWrite:!!user&&(!configured||admin)}}
async function touchProfile(db,user,email){const now=new Date().toISOString();await db.prepare('INSERT INTO practice_users (user_id,email,name,first_seen,last_seen) VALUES (?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET email = COALESCE(excluded.email, practice_users.email), last_seen = excluded.last_seen').bind(user,email||null,'',now,now).run()}

const dbFor=env=>{if(!env.DB)throw fail('Catalog database is unavailable',503);return env.DB};
async function applyDecemberGuideUpdates(db) {
 const key='shf-guide-updates-202612';
 if(await db.prepare('SELECT value FROM catalog_meta WHERE key=?').bind(key).first())return;
 const rows=new Map(APP_CATALOG.map(item=>[item.id,item]));
 const bike=rows.get('off-sunny-sf-b125071'), photo=rows.get('off-sunny-sf-a026020'), elliptical=rows.get('off-sunny-sf-e326040');
 if(!bike||!photo||!elliptical)return;
 await db.batch([
  db.prepare("UPDATE items SET data=json_set(data,'$.resourceLinks.manualUrl',?,'$.resourceLinks.manualPage',?,'$.resourceLinks.verificationStatus','verified') WHERE id=? AND json_extract(data,'$.resourceLinks.manualUrl') IS NULL").bind(bike.resourceLinks.manualUrl,bike.resourceLinks.manualPage,bike.id),
  db.prepare("UPDATE items SET data=json_set(data,'$.imageUrl',?) WHERE id=? AND json_extract(data,'$.imageUrl')=?").bind(photo.imageUrl,photo.id,'/api/catalog-images/off-sunny-web/off-sunny-sf-a026020-batch5-v1.jpg'),
  db.prepare("INSERT OR IGNORE INTO items(id,data) SELECT ?,? WHERE NOT EXISTS (SELECT 1 FROM items WHERE UPPER(TRIM(json_extract(data,'$.sku')))=?)").bind(elliptical.id,JSON.stringify(elliptical),elliptical.sku),
  db.prepare('INSERT OR IGNORE INTO catalog_meta(key,value) VALUES(?,?)').bind(key,'applied')
 ]);
}
async function initialize(db){const marker='github-catalog-18d9844';const flag=await db.prepare('SELECT value FROM catalog_meta WHERE key = ?').bind(marker).first();if(flag)return;const inserts=APP_CATALOG.map(i=>db.prepare('INSERT OR IGNORE INTO items (id,data) VALUES (?,?)').bind(i.id,JSON.stringify(i)));const cleanup=['DEMO-T001','DEMO-T002','DEMO-T003'].map(sku=>db.prepare('DELETE FROM items WHERE id = ? AND json_extract(data, \'$.name\') LIKE \'Sample %\'').bind(sku.toLowerCase()));await catalogBatches(db,[...inserts,...cleanup,db.prepare('INSERT OR IGNORE INTO catalog_meta (key,value) VALUES (?,?)').bind(marker,'imported')])}

async function boundedJson(request,max){if(Number(request.headers.get('content-length')||0)>max)throw fail('Payload too large',413);if(!request.headers.get('content-type')?.startsWith('application/json'))throw fail('Use JSON',415);const reader=request.body?.getReader();if(!reader)throw fail('Invalid payload');const chunks=[];let size=0;for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();throw fail('Payload too large',413)}chunks.push(value)}const bytes=new Uint8Array(size);let offset=0;for(const part of chunks){bytes.set(part,offset);offset+=part.length}try{return JSON.parse(new TextDecoder().decode(bytes))}catch{throw fail('Invalid JSON')}}
const validPublicId=id=>typeof id==='string'&&/^[A-Za-z0-9_-]{16,80}$/.test(id);


const usageCapacityBytes=10_000_000_000;
const californiaDate=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'});
async function pacificClickDays(db,days,to,category,daily){
 const last=californiaDate.format(new Date());
 const first=days==='all'?(await db.prepare('SELECT MIN(day) AS day FROM public_click_history').first()).day||last:new Date(Date.parse(last+'T00:00:00Z')-(days-1)*86400000).toISOString().slice(0,10);
 const from=daily.reduce((min,row)=>row.day<min?row.day:min,first);
 // California midnight always falls on a whole UTC hour, including on DST transition days.
 const {results:hourly}=await db.prepare("SELECT substr(h.recorded_at,1,13) AS hour,h.kind,COUNT(*) AS clicks FROM public_click_history h"+historyJoin+"WHERE h.day BETWEEN ? AND ? AND (?='' OR json_extract(i.data,'$.category')=?) GROUP BY hour,h.kind").bind(from,to,category,category).all();
 const byPacificDay=new Map(),recordedByUtcDay=new Map();
 for(const {hour,kind,clicks} of hourly){
  const utcKey=hour.slice(0,10)+':'+kind;
  recordedByUtcDay.set(utcKey,(recordedByUtcDay.get(utcKey)||0)+clicks);
  const day=californiaDate.format(new Date(hour+':00:00Z'));
  if((days!=='all'&&day<first)||day>last)continue;
  const key=day+':'+kind;
  if(!byPacificDay.has(key))byPacificDay.set(key,{day,kind,clicks:0});
  byPacificDay.get(key).clicks+=clicks;
 }
 const undatedClicks=daily.map(row=>({...row,clicks:Math.max(0,row.clicks-(recordedByUtcDay.get(row.day+':'+row.kind)||0))})).filter(row=>row.clicks);
 return {pacificDaily:[...byPacificDay.values()],undatedClicks};
}
function usageDay(day){
 if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day))throw fail('Choose a UTC date');
 const date=new Date(day+'T00:00:00Z');
 if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==day)throw fail('Choose a UTC date');
 return day;
}
const historyJoin=" LEFT JOIN items i ON i.id=h.item_id ";
const historyNames="COALESCE(json_extract(i.data,'$.sku'),h.item_id) AS sku,COALESCE(json_extract(i.data,'$.name'),'Removed product') AS name";
function historyScope(from,to,category,kind){
 return {where:"h.day BETWEEN ? AND ? AND (?='' OR COALESCE(json_extract(i.data,'$.category'),'Removed products')=?) AND (?='all' OR h.kind=?)",values:[from,to,category,category,kind,kind]};
}
async function usageHistoryRoute(request,url,env,role){
 if(!role.admin)throw fail('Only the admin can manage usage history',403);
 const db=dbFor(env),params=url.searchParams,today=new Date().toISOString().slice(0,10);
 if(url.pathname.endsWith('/storage')&&request.method==='GET'){
  const result=await db.prepare('SELECT COUNT(*) AS records,MIN(day) AS oldest,MAX(day) AS newest FROM public_click_history').all();
  const usedBytes=result.meta?.size_after;
  return json({...result.results[0],capacityBytes:usageCapacityBytes,usedBytes:Number.isFinite(usedBytes)&&usedBytes>=0?usedBytes:null});
 }
 if(url.pathname.endsWith('/cleanup')){
  if(request.method==='GET'){
   const from=usageDay(params.get('from')),to=usageDay(params.get('to'));
   if(from>to||to>today)throw fail('Choose a valid UTC date range through today');
   const preview=await db.prepare('SELECT COUNT(*) AS records,COALESCE(MAX(id),0) AS throughId FROM public_click_history WHERE day BETWEEN ? AND ?').bind(from,to).first();
   return json({from,to,...preview});
  }
  if(request.method==='POST'){
   if(request.headers.get('origin')!==url.origin)throw fail('Invalid request origin',403);
   const body=await boundedJson(request,512),from=usageDay(body?.from),to=usageDay(body?.to);
   if(from>to||to>today||body?.confirmed!==true||!Number.isSafeInteger(body.throughId)||body.throughId<1)throw fail('Preview and confirm a valid UTC date range first');
   const removed=await db.prepare('DELETE FROM public_click_history WHERE day BETWEEN ? AND ? AND id<=?').bind(from,to,body.throughId).run();
   return json({removed:removed.meta.changes});
  }
 }
 if(url.pathname.endsWith('/history')&&request.method==='GET'){
  const from=usageDay(params.get('from')),to=usageDay(params.get('to')),category=params.get('category')||'',kind=params.get('kind')||'all',after=Number(params.get('after')||0);
  if(from>to||to>today||category.length>150||!['all',...resourceKinds].includes(kind)||!Number.isSafeInteger(after)||after<0)throw fail('Invalid click history filter');
  const {where,values}=historyScope(from,to,category,kind);
  const {results:events}=await db.prepare('SELECT h.id,h.item_id AS itemId,h.day,h.kind,h.recorded_at AS at,'+historyNames+' FROM public_click_history h'+historyJoin+'WHERE '+where+' AND h.id>? ORDER BY h.id LIMIT 501').bind(...values,after).all();
  const rows=events.slice(0,500);
  return json({rows,next:events.length>500?rows[499].id:null});
 }
 if(url.pathname.endsWith('/daily-details')&&request.method==='GET'){
  const day=usageDay(params.get('day')),category=params.get('category')||'',kind=params.get('kind')||'all';
  if(day>today||category.length>150||!['all',...resourceKinds].includes(kind))throw fail('Invalid click history filter');
  const sql="SELECT c.item_id AS itemId,COALESCE(json_extract(i.data,'$.sku'),c.item_id) AS sku,COALESCE(json_extract(i.data,'$.name'),'Removed product') AS name,c.kind,c.click_count AS clicks FROM public_link_clicks c LEFT JOIN items i ON i.id=c.item_id WHERE c.day=? AND (?='' OR COALESCE(json_extract(i.data,'$.category'),'Removed products')=?) AND (?='all' OR c.kind=?) ORDER BY clicks DESC,sku,c.kind";
  const {results:rows}=await db.prepare(sql).bind(day,category,category,kind,kind).all();
  return json({day,rows});
 }
 throw fail('Unsupported usage history request',405);
}


function cleanSpecKeyword(text){
 return text.replace(/[\w.+%-]+@[\w.-]+\.[a-z]{2,}/gi,'[redacted]').replace(/(?:\+?\d[\s().-]*){7,}/g,'[redacted]').trim();
}
const specActions=['selected','no_suggestions','not_selected','applied'];
function specUsageWrite(db,day,event){
 const spec=event.spec;
 if(!spec||!specActions.includes(spec.action)||!['product','isv'].includes(spec.source)||
    !['category','keyword','field'].every(key=>typeof spec[key]==='string'&&spec[key].length<=120)||
    (spec.action==='applied'&&(!Number.isInteger(spec.resultCount)||spec.resultCount<0||spec.resultCount>100000)))throw fail('Invalid Spec Search event');
 return db.prepare('INSERT OR IGNORE INTO public_spec_usage VALUES (?,?,?,?,?,?,?,?)').bind(event.eventId,day,spec.action,spec.category,spec.source,cleanSpecKeyword(spec.keyword),spec.field,spec.action==='applied'?spec.resultCount:null);
}
async function readSpecUsage(env,params){
 const day=new Date().toISOString().slice(0,10),period=params.get('days')||'all',category=params.get('category')||'',source=params.get('source')||'all';
 if(!['7','30','90','all'].includes(period)||!['all','product','isv'].includes(source)||category.length>120)throw fail('Invalid Spec Search usage filter');
 const from=new Date(Date.now()-((period==='all'?90:Number(period))-1)*86400000).toISOString().slice(0,10);
 const {results}=await dbFor(env).prepare("SELECT day,action,category,source,keyword,field,result_count AS resultCount,COUNT(*) AS total FROM public_spec_usage WHERE day BETWEEN ? AND ? AND (?='' OR category=?) AND (?='all' OR source=?) GROUP BY day,action,category,source,keyword,field,result_count ORDER BY day DESC").bind(from,day,category,category,source,source).all();
 return json({from,to:day,rows:results});
}

export default {async fetch(request,env){const url=new URL(request.url);try{if(url.pathname==='/'&&request.method==='GET')return new Response(APP_HTML,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'"}});
if(!url.pathname.startsWith('/api/'))return new Response('Not found',{status:404});
// Public catalog reads; catalog/practice writes require identity. Analytics reads remain admin-only.
const user=request.headers.get('oai-authenticated-user-id');if(request.method!=='GET'&&!(['/api/public-usage/click','/api/public-usage/events','/api/feedback'].includes(url.pathname)&&request.method==='POST')){if(!user)throw fail('Sign in to edit the catalog',403);const origin=request.headers.get('origin');if(origin&&origin!==url.origin)throw fail('Invalid request origin',403)}
const email=(request.headers.get('oai-authenticated-user-email')||'').trim().slice(0,320);const role=await roles(env,user,email);
if(url.pathname==='/api/public-usage/spec'&&request.method==='GET'){if(!role.admin)throw fail('Only the admin can view Spec Search usage',403);return await readSpecUsage(env,url.searchParams);}
if(/^\/api\/public-usage\/(storage|cleanup|history|daily-details)$/.test(url.pathname))return await usageHistoryRoute(request,url,env,role);
// Only this bounded same-origin endpoint accepts anonymous writes. It cannot modify catalog or practice data.
if(url.pathname==='/api/public-usage/click'&&request.method==='POST'){
 if(request.headers.get('origin')!==url.origin)throw fail('Invalid request origin',403);
 if(!request.headers.get('content-type')?.startsWith('application/json'))throw fail('Use JSON',415);
 const text=await request.text();if(text.length>512)throw fail('Click payload too large',413);let body;try{body=JSON.parse(text)}catch{throw fail('Invalid click')}
 if(!body||typeof body.itemId!=='string'||body.itemId.length>200||!resourceKinds.includes(body.kind)||Object.keys(body).some(k=>!['itemId','kind'].includes(k)))throw fail('Invalid click');
 if(role.admin)return json({counted:false});
 const db=dbFor(env),row=await db.prepare('SELECT data FROM items WHERE id = ?').bind(body.itemId).first();if(!row)throw fail('Product not found',404);
 const item=JSON.parse(row.data);
 if(!resourceAvailable(item,body.itemId,body.kind))throw fail('Link unavailable',400);
 const at=new Date().toISOString(),day=at.slice(0,10);
 await db.batch([db.prepare('INSERT INTO public_link_clicks (day,item_id,kind,click_count) VALUES (?,?,?,1) ON CONFLICT(day,item_id,kind) DO UPDATE SET click_count = MIN(click_count + 1,100000)').bind(day,body.itemId,body.kind),db.prepare('INSERT INTO public_click_history(day,item_id,kind,recorded_at) VALUES (?,?,?,?)').bind(day,body.itemId,body.kind,at)]);
 return json({counted:true},202);
}
if(url.pathname==='/api/public-usage/events'&&request.method==='POST'){
 if(request.headers.get('origin')!==url.origin)throw fail('Invalid request origin',403);
 const body=await boundedJson(request,16000),events=body?.events;if(!Array.isArray(events)||events.length<1||events.length>20||Object.keys(body).some(k=>k!=='events'))throw fail('Invalid events');
 const db=dbFor(env),day=new Date().toISOString().slice(0,10),cutoff=new Date(Date.now()-89*86400000).toISOString().slice(0,10),statements=[],discarded=[];
 for(const e of events){
  if(e?.type==='spec_usage'){
   if(!validPublicId(e.eventId)||Object.keys(e).some(k=>!['eventId','type','spec'].includes(k)))throw fail('Invalid Spec Search event');
   statements.push(specUsageWrite(db,day,e));continue;
  }
  if(!e||!validPublicId(e.eventId)||!['link_click','compare','catalog_load','load_error','app_error','delivery_failure'].includes(e.type)||Object.keys(e).some(k=>!['eventId','type','itemId','kind','value'].includes(k)))throw fail('Invalid event');
  if(e.type==='link_click'){
   if(typeof e.itemId!=='string'||e.itemId.length>200||!resourceKinds.includes(e.kind)||(e.value!=null&&(!Number.isInteger(e.value)||e.value<0||e.value>1800000)))throw fail('Invalid timed click');
   const row=await db.prepare('SELECT data FROM items WHERE id = ?').bind(e.itemId).first();if(!row){discarded.push(e.eventId);continue;}const item=JSON.parse(row.data);if(!resourceAvailable(item,e.itemId,e.kind)){discarded.push(e.eventId);continue;}
  }else if(e.itemId!=null||e.kind!=null||!Number.isInteger(e.value)||e.value<0||(e.type==='catalog_load'?e.value>180000:e.value!==1))throw fail('Invalid performance event');
  const recordedAt=new Date().toISOString();
  statements.push(db.prepare('INSERT OR IGNORE INTO public_telemetry_events (event_id,day,type,item_id,kind,value,recorded_at) VALUES (?,?,?,?,?,?,?)').bind(e.eventId,day,e.type,e.itemId||null,e.kind||null,e.value??null,recordedAt));
  if(e.type==='link_click'){
   statements.push(db.prepare('INSERT INTO public_click_history(day,item_id,kind,recorded_at) SELECT ?,?,?,? WHERE changes() = 1').bind(day,e.itemId,e.kind,recordedAt));
   statements.push(db.prepare('INSERT INTO public_link_clicks (day,item_id,kind,click_count) SELECT ?,?,?,1 WHERE changes() = 1 ON CONFLICT(day,item_id,kind) DO UPDATE SET click_count = MIN(click_count + 1,100000)').bind(day,e.itemId,e.kind));
  }
 }
 if(role.admin)return json({accepted:events.map(e=>e.eventId),counted:false});
 statements.push(db.prepare('DELETE FROM public_telemetry_events WHERE day < ?').bind(cutoff),db.prepare('DELETE FROM public_spec_usage WHERE day < ?').bind(cutoff));await db.batch(statements);return json({accepted:events.map(e=>e.eventId),discarded},202);
}
const screenshotRoute=url.pathname.match(/^\/api\/public-usage\/feedback\/([a-zA-Z0-9_-]+)\/screenshot$/);
if(screenshotRoute&&request.method==='GET'){
 if(!role.admin)throw fail('Only the admin can view feedback',403);
 const row=await dbFor(env).prepare('SELECT screenshot FROM public_feedback WHERE id=? AND created_at>=?').bind(screenshotRoute[1],new Date(Date.now()-90*86400000).toISOString()).first();
 if(!row?.screenshot)throw fail('Screenshot not found',404);
 const [metadata,encoded]=row.screenshot.split(',');
 return new Response(Uint8Array.from(atob(encoded),character=>character.charCodeAt(0)),{
  headers:{'Content-Type':metadata.slice(5,-7),'X-Content-Type-Options':'nosniff','Cache-Control':'private, no-store'}
 });
}
if(url.pathname==='/api/feedback'&&request.method==='POST'){
 if(request.headers.get('origin')!==url.origin)throw fail('Invalid request origin',403);
 const body=await boundedJson(request,1410000);if(!body||!validPublicId(body.id)||typeof body.comment!=='string'||Object.keys(body).some(k=>!['id','comment','version','screenshot'].includes(k))||(body.version!=null&&(typeof body.version!=='string'||body.version.length>80)))throw fail('Invalid feedback');
 const comment=body.comment.trim();if(!comment||comment.length>1500||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(comment))throw fail('Enter a comment of 1 to 1500 characters');
 const screenshot=body.screenshot??null;
 if(screenshot!==null){
  const match=typeof screenshot==='string'&&screenshot.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/);
  if(!match)throw fail('Choose a PNG, JPEG, or WebP screenshot');
  let bytes;
  try{bytes=atob(match[2]);}catch{throw fail('Invalid screenshot');}
  if(bytes.length>1048576)throw fail('Screenshot must be 1 MB or smaller',413);
  const valid=match[1]==='png'?bytes.startsWith('\x89PNG\r\n\x1a\n'):
   match[1]==='jpeg'?bytes.startsWith('\xff\xd8\xff'):bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP';
  if(!valid)throw fail('Invalid screenshot');
 }
 const db=dbFor(env),now=new Date().toISOString(),recent=new Date(Date.now()-60000).toISOString();const duplicate=await db.prepare('SELECT id FROM public_feedback WHERE id = ? OR (comment = ? AND created_at >= ? AND screenshot IS ?) LIMIT 1').bind(body.id,comment,recent,screenshot).first();if(duplicate)return json({received:true});
 await db.batch([db.prepare('INSERT OR IGNORE INTO public_feedback (id,created_at,comment,version,screenshot) VALUES (?,?,?,?,?)').bind(body.id,now,comment,typeof body.version==='string'&&body.version.trim()?body.version.trim():null,screenshot),db.prepare('DELETE FROM public_feedback WHERE created_at < ?').bind(new Date(Date.now()-90*86400000).toISOString())]);return json({received:true},201);
}
if(url.pathname==='/api/public-usage/feedback'&&request.method==='GET'){
 if(!role.admin)throw fail('Only the admin can view feedback',403);
 const days=Number(url.searchParams.get('days')||30);if(![7,30,90].includes(days))throw fail('Invalid feedback period');
 const from=new Date(Date.now()-(days-1)*86400000).toISOString().slice(0,10)+'T00:00:00.000Z',to=new Date().toISOString().slice(0,10)+'T23:59:59.999Z';
 const {results:feedback}=await dbFor(env).prepare("SELECT created_at AS at,comment,version,CASE WHEN screenshot IS NOT NULL THEN '/api/public-usage/feedback/' || id || '/screenshot' END AS screenshotUrl FROM public_feedback WHERE created_at >= ? AND created_at <= ? ORDER BY created_at DESC,id DESC").bind(from,to).all();
 return json({feedback});
}
if(url.pathname==='/api/public-usage'&&request.method==='GET'){
 if(!role.admin)throw fail('Only the admin can view public usage',403);
 const period=url.searchParams.get('days')||'30',days=period==='all'?'all':Number(period),category=url.searchParams.get('category')||'';if(![7,30,90,'all'].includes(days)||category.length>150)throw fail('Invalid usage filter');
 const db=dbFor(env),now=new Date(),to=now.toISOString().slice(0,10);
 const detailFrom=new Date(now.getTime()-((days==='all'?90:days)-1)*86400000).toISOString().slice(0,10);
 const from=days==='all'?(await db.prepare('SELECT MIN(day) AS day FROM public_link_clicks WHERE day <= ?').bind(to).first()).day||to:detailFrom;
 const where="FROM public_link_clicks c LEFT JOIN items i ON i.id=c.item_id WHERE c.day >= ? AND c.day <= ? AND (? = '' OR json_extract(i.data,'$.category') = ?)";
 const {results:rows}=await db.prepare("SELECT c.item_id AS itemId,COALESCE(json_extract(i.data,'$.sku'),c.item_id) AS sku,COALESCE(json_extract(i.data,'$.name'),'Removed product') AS name,COALESCE(json_extract(i.data,'$.category'),'Removed products') AS category,c.kind,SUM(c.click_count) AS clicks,MIN(c.day) AS firstDay,MAX(c.day) AS lastDay "+where+' GROUP BY c.item_id,c.kind ORDER BY clicks DESC,c.item_id,c.kind').bind(from,to,category,category).all();
 const {results:recorded}=await db.prepare("SELECT item_id AS itemId,kind,COUNT(*) AS timed,MIN(recorded_at) AS firstAt,MAX(recorded_at) AS lastAt FROM public_click_history WHERE day >= ? AND day <= ? GROUP BY item_id,kind").bind(from,to).all();
 const recordedByItem=new Map(recorded.map(row=>[row.itemId+':'+row.kind,row]));
 for(const row of rows){const times=recordedByItem.get(row.itemId+':'+row.kind);if(times&&Number(times.timed)===Number(row.clicks)){row.firstAt=times.firstAt;row.lastAt=times.lastAt;}}
 const {results:daily}=await db.prepare('SELECT c.day,c.kind,SUM(c.click_count) AS clicks '+where+' GROUP BY c.day,c.kind ORDER BY c.day DESC,c.kind').bind(from,to,category,category).all();
 const kind=url.searchParams.get('kind')||'all';if(!['all',...resourceKinds].includes(kind))throw fail('Invalid link type');
 await db.batch([db.prepare('DELETE FROM public_telemetry_events WHERE day < ?').bind(new Date(Date.now()-89*86400000).toISOString().slice(0,10)),db.prepare('DELETE FROM public_feedback WHERE created_at < ?').bind(new Date(Date.now()-90*86400000).toISOString())]);
 const timing=await db.prepare("WITH ranked AS (SELECT t.value AS ms, ROW_NUMBER() OVER (ORDER BY t.value) AS rn,COUNT(*) OVER () AS n FROM public_telemetry_events t LEFT JOIN items i ON i.id=t.item_id WHERE t.day >= ? AND t.day <= ? AND t.type='link_click' AND t.value IS NOT NULL AND (? = '' OR json_extract(i.data,'$.category') = ?) AND (? = 'all' OR t.kind = ?)) SELECT COALESCE(MAX(n),0) AS samples,AVG(CASE WHEN rn=CAST((n+1)/2 AS INTEGER) OR rn=CAST((n+2)/2 AS INTEGER) THEN ms END) AS medianMs,MAX(CASE WHEN rn=CAST((n*9+9)/10 AS INTEGER) THEN ms END) AS p90Ms FROM ranked").bind(detailFrom,to,category,category,kind,kind).first();
 const {results:dailyTiming}=await db.prepare("WITH ranked AS (SELECT t.day,t.value AS ms,ROW_NUMBER() OVER (PARTITION BY t.day ORDER BY t.value) AS rn,COUNT(*) OVER (PARTITION BY t.day) AS n FROM public_telemetry_events t LEFT JOIN items i ON i.id=t.item_id WHERE t.day >= ? AND t.day <= ? AND t.type='link_click' AND t.value IS NOT NULL AND (? = '' OR json_extract(i.data,'$.category') = ?) AND (? = 'all' OR t.kind = ?)) SELECT day,MAX(n) AS samples,AVG(CASE WHEN rn=CAST((n+1)/2 AS INTEGER) OR rn=CAST((n+2)/2 AS INTEGER) THEN ms END) AS medianMs,MAX(CASE WHEN rn=CAST((n*9+9)/10 AS INTEGER) THEN ms END) AS p90Ms FROM ranked GROUP BY day ORDER BY day").bind(detailFrom,to,category,category,kind,kind).all();
 const {results:health}=await db.prepare("SELECT type,COUNT(*) AS events,SUM(value) AS value FROM public_telemetry_events WHERE day >= ? AND day <= ? AND type != 'link_click' GROUP BY type").bind(detailFrom,to).all();
 const {results:feedback}=await db.prepare("SELECT created_at AS at,comment,version,CASE WHEN screenshot IS NOT NULL THEN '/api/public-usage/feedback/' || id || '/screenshot' END AS screenshotUrl FROM public_feedback WHERE created_at >= ? AND created_at <= ? ORDER BY created_at DESC,id DESC LIMIT 10").bind(detailFrom+'T00:00:00.000Z',to+'T23:59:59.999Z').all();
 const {results:comparisonDaily}=await db.prepare("SELECT day,COUNT(*) AS uses FROM public_telemetry_events WHERE day >= ? AND day <= ? AND type = 'compare' GROUP BY day ORDER BY day").bind(detailFrom,to).all();
 const clickDays=await pacificClickDays(db,days,to,category,daily);
 return json({days,from,to,detailFrom,rows,daily,...clickDays,timing,dailyTiming,health,feedback,comparisons:{uses:comparisonDaily.reduce((sum,r)=>sum+Number(r.uses),0),daily:comparisonDaily}});
}
if(url.pathname==='/api/session')return json({canWrite:role.canWrite,practice:!!user,admin:role.admin,email:email||null});
if(request.method!=='GET'&&(url.pathname==='/api/assets'||url.pathname.startsWith('/api/items'))&&!role.canWrite)throw fail('Only the catalog admin can change the catalog',403);
if(url.pathname==='/api/assets'&&request.method==='POST'){if(!env.BUCKET)throw fail('Picture storage is unavailable',503);const type=request.headers.get('Content-Type');const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}[type];if(!ext)throw fail('Choose a JPEG, PNG or WebP image');const bytes=await request.arrayBuffer();if(bytes.byteLength>10*1024*1024)throw fail('Picture must be smaller than 10 MB',413);if(bytes.byteLength<12)throw fail('Invalid picture');const a=new Uint8Array(bytes);if((ext==='png'&&!(a[0]===137&&a[1]===80&&a[2]===78&&a[3]===71))||(ext==='jpg'&&!(a[0]===255&&a[1]===216))||(ext==='webp'&&!(String.fromCharCode(...a.slice(0,4))==='RIFF'&&String.fromCharCode(...a.slice(8,12))==='WEBP')))throw fail('File contents do not match the picture type');const id=crypto.randomUUID()+'.'+ext;await env.BUCKET.put(id,bytes,{httpMetadata:{contentType:type}});return json({id},201)}
if(url.pathname.startsWith('/api/assets/')&&request.method==='GET'){const key=decodeURIComponent(url.pathname.slice(12));if(!/^[a-f0-9-]+\.(png|jpg|webp)$/.test(key))throw fail('Invalid picture ID');if(!env.BUCKET)throw fail('Picture storage is unavailable',503);const obj=await env.BUCKET.get(key);if(!obj)return new Response('Picture not found',{status:404});return new Response(obj.body,{headers:{'Content-Type':obj.httpMetadata?.contentType||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'private,max-age=300'}})}
if(url.pathname.startsWith('/api/catalog-images/')&&request.method==='GET'){const path=url.pathname.slice('/api/catalog-images/'.length);if(!APP_CATALOG.some(i=>i.imageUrl==='/api/catalog-images/'+path)&&!(typeof APP_ARCHIVE_RESOURCE_BASELINE!=='undefined'&&APP_ARCHIVE_RESOURCE_BASELINE.some(i=>i.imageUrl==='/api/catalog-images/'+path)))throw fail('Picture not found',404);if(typeof APP_SHEET_IMAGES!=='undefined'&&APP_SHEET_IMAGES[url.pathname])return new Response(Uint8Array.from(atob(APP_SHEET_IMAGES[url.pathname]),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/jpeg','Cache-Control':'private,max-age=86400'}});const key='catalog/'+path;let object=env.BUCKET?await env.BUCKET.get(key):null;if(object)return new Response(object.body,{headers:{'Content-Type':'image/jpeg','Cache-Control':'private,max-age=86400','X-Content-Type-Options':'nosniff'}});const legacyImage=typeof APP_ARCHIVE_RESOURCE_BASELINE!=='undefined'&&APP_ARCHIVE_RESOURCE_BASELINE.some(i=>i.imageUrl===url.pathname);const imageRevision=path.endsWith('-isv-gap-v1.jpg')?ISV_GAP_IMAGE_REVISION:path.endsWith('-owner-photo-v1.jpg')?OWNER_PHOTO_REVISION:path.endsWith('-mastersheet-v1.jpg')?MASTERSHEET_IMAGE_REVISION:path.endsWith('-batch5-v1.jpg')?BATCH_FIVE_IMAGE_REVISION:path.endsWith('-batch4-v1.jpg')?BATCH_FOUR_IMAGE_REVISION:legacyImage?'3f8715d4649c65763abe321b5d311a07cc774f7d':'18d984479d00ac6ae0ed88356d1bb4b4cd216544';const response=await fetch('https://raw.githubusercontent.com/steveh00898/SS/'+imageRevision+'/data/images/'+path);if(!response.ok)throw fail('Picture unavailable',502);const bytes=await response.arrayBuffer();if(env.BUCKET)await env.BUCKET.put(key,bytes,{httpMetadata:{contentType:'image/jpeg'}});return new Response(bytes,{headers:{'Content-Type':'image/jpeg','Cache-Control':'private,max-age=86400','X-Content-Type-Options':'nosniff'}})}
const db=dbFor(env);
if(url.pathname==='/api/items'&&request.method==='GET'){await initialize(db);await importOffSunny(db);await importBatchTwo(db);await importBatchThree(db);await importBatchFour(db);await importBatchFive(db);await importMastersheetMissing(db);await importIsvGaps(db);await hydrateArchiveOfficialResources(db);await hydrateResourceDetails(db);await hydrateCurrentSpecDetails(db);await hydrateSheetImages(db);await hydrateOfficialImages(db);await hydrateOwnerPhotos(db);await hydrateSpecs(db);await hydrateProductSpecs(db);await hydrateOfficialSpecs(db);await hydratePhotoMasks(db);await hydrateSpecFill(db);await applyMastersheetPrices(db);await fillMasterSpecs(db);await applySpecSheetDecisions(db);await fillAuditedSpecGaps(db);await rebuildTreadmillSpecs(db);await rebuildEllipticalSpecs(db);await fixEllipticalCheckboxes(db);await applyMasterWorkbookSpecs(db);await applyDecemberGuideUpdates(db);const {results}=await db.prepare('SELECT id,data FROM items ORDER BY id').all();return json(results.map(i=>({...JSON.parse(i.data),id:i.id})))}
// SKU practice results, one row per answered field, private to the signed-in user.
if(url.pathname==='/api/practice/accounts'&&request.method==='GET'){if(!role.admin)throw fail('Only the admin can see all accounts',403);const {results:people}=await db.prepare('SELECT user_id,email,name,first_seen,last_seen FROM practice_users').all();const {results:rows}=await db.prepare('SELECT user_id,data FROM practice_attempts ORDER BY at, id').all();const byUser=new Map(people.map(p=>[p.user_id,{id:p.user_id,email:p.email||'',name:p.name||'',firstSeen:p.first_seen,lastSeen:p.last_seen,records:[]}]));for(const row of rows){if(!byUser.has(row.user_id))byUser.set(row.user_id,{id:row.user_id,email:'',name:'',firstSeen:null,lastSeen:null,records:[]});byUser.get(row.user_id).records.push(JSON.parse(row.data))}return json([...byUser.values()])}
if(url.pathname==='/api/practice/profile'&&request.method==='PUT'){if(!user)throw fail('Sign in first',403);const body=await request.json(),name=typeof body?.name==='string'?body.name.trim().slice(0,60):'';await touchProfile(db,user,email);await db.prepare('UPDATE practice_users SET name = ? WHERE user_id = ?').bind(name,user).run();return json({name})}
if(url.pathname==='/api/practice'){if(!user)throw fail('Sign in to save practice results',403);await touchProfile(db,user,email);if(request.method==='GET'){if(url.searchParams.get('with')==='profile'){const profile=await db.prepare('SELECT name FROM practice_users WHERE user_id = ?').bind(user).first();const {results}=await db.prepare('SELECT data FROM practice_attempts WHERE user_id = ? ORDER BY at, id').bind(user).all();return json({name:profile?.name||'',email:email||null,records:results.map(row=>JSON.parse(row.data))})}const {results}=await db.prepare('SELECT data FROM practice_attempts WHERE user_id = ? ORDER BY at, id').bind(user).all();return json(results.map(row=>JSON.parse(row.data)))}if(request.method==='POST'){const body=await request.json(),records=Array.isArray(body?.records)?body.records:null;if(!records||!records.length||records.length>50)throw fail('Send 1 to 50 practice results');const clean=records.map(validAttempt);await db.batch(clean.map(r=>db.prepare('INSERT OR IGNORE INTO practice_attempts (id,user_id,at,data) VALUES (?,?,?,?)').bind(user+':'+r.id,user,r.at,JSON.stringify(r))));return json({saved:clean.length})}if(request.method==='DELETE'){await db.prepare('DELETE FROM practice_attempts WHERE user_id = ?').bind(user).run();return json({deleted:true})}}
if(url.pathname==='/api/items/move'&&request.method==='POST'){const body=await request.json(),value=validate(body.value),id=value.sku.toLowerCase();if(id!==body.newId)throw fail('SKU and ID do not match');const update=await db.prepare('UPDATE items SET id = ?, data = ? WHERE id = ?').bind(id,JSON.stringify(value),body.oldId).run();if(!update.meta.changes)throw fail('Item no longer exists',404);return json({id})}
if(url.pathname.startsWith('/api/items/')){const id=decodeURIComponent(url.pathname.slice(11));if(request.method==='DELETE'){await db.prepare('DELETE FROM items WHERE id = ?').bind(id).run();return json({deleted:true})}if(request.method==='PUT'){const body=await request.json();const existing=await db.prepare('SELECT data FROM items WHERE id = ?').bind(id).first();const prior=existing?JSON.parse(existing.data):{};const input={...body.value};for(const field of ['catalogSource','sourceFile','specDetails','resourceLinks','importBatch'])if(input[field]===undefined)input[field]=prior[field];const value=validate(input);if(prior.importBatch==='us-mastersheet-v1-missing')for(const field of ['mastersheetRow','mastersheetStatus','mastersheetCategory'])value[field]=prior[field];const canonical=(value.catalogSource==='off-sunny-web'?'off-sunny-':'')+value.sku.toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'');if(existing&&body.value.productSpecs===undefined)value.productSpecs=JSON.parse(existing.data).productSpecs||null;if(existing&&body.value.treadmillSpecs===undefined)value.treadmillSpecs=JSON.parse(existing.data).treadmillSpecs||null;if(existing&&body.value.photoChecked===undefined)value.photoChecked=JSON.parse(existing.data).photoChecked===true;if(existing&&body.value.photoMasks===undefined)value.photoMasks=JSON.parse(existing.data).photoMasks||null;if(id!==canonical&&(!existing||JSON.parse(existing.data).sku!==value.sku))throw fail('SKU and ID do not match');if(body.createOnly){await db.prepare('INSERT INTO items (id,data) VALUES (?,?)').bind(id,JSON.stringify(value)).run()}else{const result=await db.prepare('UPDATE items SET data = ? WHERE id = ?').bind(JSON.stringify(value),id).run();if(!result.meta.changes)throw fail('Item no longer exists',404)}return json({id})}}
return new Response('Not found',{status:404})}catch(e){console.error('Catalog request failed',url.pathname,e.message);return json({error:/UNIQUE constraint/.test(e.message)?'This SKU is already in the catalog.':e.status?e.message:'The catalog could not complete this request. Please try again.'},/UNIQUE constraint/.test(e.message)?409:e.status||500)}}};
