const revealOptions=require('./mobile-options.cjs');
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert');
// SKU practice: setup, quiz table, highlighting, photo masks, weighting toward missed items, saving, dashboard, study cards, phone layout.
(async()=>{const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
const dataDir=__dirname+'/../data';let rows=fs.readdirSync(dataDir).filter(p=>p.endsWith('.json')).flatMap(p=>JSON.parse(fs.readFileSync(dataDir+'/'+p,'utf8')).map(row=>({...row,imageAssetId:'',imageUrl:'/data/images/'+p.slice(0,-5)+'/'+row.id+'.jpg'})));
rows=rows.map(r=>r.category==='Row-N-Ride'?{...r,photoChecked:false,photoMasks:null}:r);// stands in for pictures nobody has checked yet
await page.addInitScript(()=>{let a=20261023;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});// seeded so question order is the same every run
let practice=[];const puts=[];let admin=false,profileName='',accounts=[];const html=fs.readFileSync(__dirname+'/../app/index.html','utf8');
await page.route('https://practice.test/**',async route=>{const req=route.request(),url=new URL(req.url()),p=decodeURIComponent(url.pathname),json=v=>route.fulfill({contentType:'application/json',body:JSON.stringify(v)});
  if(p==='/')return route.fulfill({contentType:'text/html',body:html});
  if(p.startsWith('/data/images/'))return route.fulfill({contentType:'image/jpeg',body:fs.readFileSync(path.join(dataDir,'..',p))});
  if(p==='/api/session')return json({canWrite:true,practice:true,admin,email:'me@example.com'});
  if(p==='/api/practice/accounts')return admin?json(accounts):route.fulfill({status:403,contentType:'application/json',body:'{"error":"Only the admin can see all accounts"}'});
  if(p==='/api/practice/profile'){profileName=JSON.parse(req.postData()).name;return json({name:profileName})}
  if(p==='/api/items')return json(rows);
  if(p.startsWith('/api/items/')&&req.method()==='PUT'){const id=p.slice(11),body=JSON.parse(req.postData());puts.push({id,value:body.value});rows=rows.map(r=>r.id===id?{...body.value,id}:r);return json({id})}
  if(p==='/api/practice'){if(req.method()==='GET')return json(url.searchParams.get('with')==='profile'?{name:profileName,email:'me@example.com',records:practice}:practice);if(req.method()==='POST'){const b=JSON.parse(req.postData());assert.ok(b.records.length<=50);practice.push(...b.records);return json({saved:b.records.length})}if(req.method()==='DELETE'){practice=[];return json({deleted:true})}}
  return route.fulfill({status:404,contentType:'application/json',body:'{"error":"not found"}'})});
const open=async(view)=>{await page.goto('https://practice.test/?view='+view);await page.waitForFunction(()=>document.querySelector('#views [aria-pressed="true"]'));};

for(const view of ['practice','progress']){
  await open(view);await page.waitForFunction(()=>document.body.dataset.view==='catalog'&&document.querySelectorAll('#rows tr[data-id]').length>0);
  assert.equal(await page.locator('[data-view="practice"],[data-view="progress"],#practiceView,#progressView').count(),0);
  assert.equal(new URL(page.url()).searchParams.has('view'),false);
}
await page.locator('#specSearchToggle').click();await page.waitForFunction(()=>document.body.dataset.view==='spec-search');
accounts=[{id:'u1',name:'Amy',email:'amy@example.com',records:[{id:'r1',at:new Date().toISOString(),sku:rows[0].sku,itemId:rows[0].id,category:rows[0].category,field:'sku',correct:true}]}];admin=true;
await open('accounts');await page.waitForSelector('[data-acct="u1"]');
await page.locator('[data-acct="u1"]').click();await page.waitForSelector('#accountsView .tiles');
assert.match(await page.locator('#accountsView').innerText(),/archived results/);
assert.equal(await page.locator('#accountsView [data-pact="reset"]').count(),0);
assert.deepEqual(errors,[]);await browser.close();
console.log('PASS: retired practice and progress routes fall back to Catalog, Spec Search works and historical admin results remain accessible.');
})().catch(e=>{console.error(e);process.exit(1)});
