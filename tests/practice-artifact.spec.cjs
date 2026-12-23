const revealOptions=require('./mobile-options.cjs');
const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
// SKU practice in the Claude Artifact runtime (window.claude): results go to the viewer's private
// data/users/<id>/practice-* documents, load back after a reload, and export as a results file.
(async()=>{const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
const rows=fs.readdirSync(__dirname+'/../data').filter(p=>p.endsWith('.json')).flatMap(p=>JSON.parse(fs.readFileSync(__dirname+'/../data/'+p,'utf8')).map(row=>({...row,imageUrl:'data:image/gif;base64,R0lGODlhAQABAAAAACw='})));
const store={};const paths=new Set();await page.exposeFunction('__dbSet',(p,v)=>{paths.add(p);store[p]=v});await page.exposeFunction('__dbDel',p=>{delete store[p]});await page.exposeFunction('__dbAll',()=>store);
const mock=`window.__rows=${JSON.stringify(rows)};window.__dl=[];window.fetch=async()=>{throw new TypeError('offline')};
const coll=(path)=>({path,onSnapshot(next){next({docs:window.__rows.map(r=>({id:r.id,exists:true,data:()=>r}))});return()=>{}},
  async get(){const all=await window.__dbAll();return {docs:Object.keys(all).filter(k=>k.startsWith(path+'/')).map(k=>({id:k.slice(path.length+1),exists:true,data:()=>all[k]}))}},
  doc:id=>({set:v=>window.__dbSet(path+'/'+id,JSON.parse(JSON.stringify(v))),delete:()=>window.__dbDel(path+'/'+id)})});
const caps={db:{collection:coll},user:{can:async()=>true,id:async()=>'viewer-1'},assets:{upload:async()=>({id:'x',url:''})},downloads:{save:async({filename,data})=>{window.__dl.push({filename,text:await data.text()})}}};
window.claude={use:async n=>caps[n]||null};`;
await page.addInitScript(mock);const html=fs.readFileSync(__dirname+'/../app/index.html','utf8');await page.route('https://artifact.test/**',r=>r.fulfill({contentType:'text/html',body:html}));

for(const view of ['practice','progress']){
 await page.goto('https://artifact.test/?view='+view);
 await page.waitForFunction(()=>document.body.dataset.view==='catalog'&&document.querySelectorAll('#rows tr[data-id]').length>0);
 assert.equal(await page.locator('[data-view="practice"],[data-view="progress"],#practiceView,#progressView').count(),0);
}
assert.equal(paths.size,0);assert.deepEqual(errors,[]);await browser.close();console.log('PASS: Artifact retired practice routes open Catalog without writing practice data.');
})().catch(e=>{console.error(e);process.exit(1)});
