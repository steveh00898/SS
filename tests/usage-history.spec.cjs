const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
  const {sql,request,worker,env}=await require('./usage-fixture.cjs')();
  const date=new Date().toISOString().slice(0,10);
  const old=(new Date().getUTCFullYear()-1)+'-12-09';
  const scope='/api/public-usage/';
  const itemId='sf-t724012';
  const event={eventId:'usage-history-test-01',type:'link_click',itemId,kind:'manual',value:200};
  for(let i=0;i<2;i++)assert.equal((await request(scope+'events',{method:'POST',body:{events:[event]}})).status,202);
  assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM public_click_history').get().n,1);
  const insert=sql.prepare('INSERT INTO public_click_history(day,item_id,kind,recorded_at) VALUES (?,?,?,?)');
  insert.run(old,itemId,'product',old+'T01:32:07.000Z');
  sql.prepare('INSERT INTO public_link_clicks VALUES (?,?,?,?)').run(old,itemId,'product',1);
  const range='?from='+old+'&to='+old;
  assert.equal((await request(scope+'storage')).status,403);
  assert.equal((await request(scope+'cleanup'+range,{user:'learner'})).status,403);
  assert.equal((await request(scope+'cleanup',{method:'POST',user:'owner',origin:'https://other.test',body:{from:old,to:old,confirmed:true,throughId:9}})).status,403);
  const report=await(await request(scope+'history'+range,{user:'owner'})).json();
  assert.equal(report.rows[0].at,old+'T01:32:07.000Z');

  const sortDay=old.slice(0,8)+'10';
  const otherId='sf-t724064';
  insert.run(sortDay,itemId,'product',sortDay+'T18:15:00.000Z');
  insert.run(sortDay,itemId,'product',sortDay+'T19:30:00.000Z');
  insert.run(sortDay,otherId,'product',sortDay+'T20:45:00.000Z');
  const totals=sql.prepare('INSERT INTO public_link_clicks VALUES (?,?,?,?)');
  totals.run(sortDay,itemId,'product',2);
  totals.run(sortDay,otherId,'product',1);

  const original=env.DB.prepare.bind(env.DB);
  env.DB.prepare=query=>{
    const stmt=original(query);
    if(query.includes('MIN(day) AS oldest')){
      const all=stmt.all.bind(stmt);
      stmt.all=async()=>({...await all(),meta:{size_after:9_500_000_000}});
    }
    return stmt;
  };

  const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium'});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});
    await page.route('**/*',async route=>{
      const r=route.request();
      if(new URL(r.url()).origin!=='https://usage.test')return route.abort();
      const response=await worker.fetch(new Request(r.url(),{method:r.method(),headers:{...r.headers(),'oai-authenticated-user-id':'owner'},body:r.method()==='GET'?undefined:r.postData()}),env);
      return route.fulfill({status:response.status,headers:Object.fromEntries(response.headers),body:Buffer.from(await response.arrayBuffer())});
    });
    await page.goto('https://usage.test/?view=usage');
    await page.getByRole('alert').filter({hasText:'95% full'}).waitFor();
    const localDay=old.slice(0,8)+'08';
    const dayButton=page.locator('[data-usage-day="'+localDay+'"]');
    await dayButton.scrollIntoViewIfNeeded();
    await dayButton.click();
    await page.locator('#usagePopup').getByText('17:32:07').waitFor();
    await page.getByRole('heading',{name:'Clicks breakdown'}).waitFor();
    await page.getByRole('columnheader',{name:'Time (PST)',exact:true}).waitFor();
    assert.equal(await page.locator('#usagePopupTitle').innerText(),localDay+' (California time) · 1 click');
    assert.equal(await page.locator('#usagePopup table').count(),1);
    assert.deepEqual(await page.locator('#usagePopup tbody tr td').allTextContents(),['SF-T724012','Active 400 Smart Auto Incline Wi-Fi Treadmill','Product page','1','17:32:07']);
    await page.locator('[data-usage-close]').click();
    await page.locator('[data-usage-day="'+sortDay+'"]').click();
    const timeCells=page.locator('#usagePopup tbody tr td:last-child');
    await timeCells.nth(1).waitFor();
    assert.deepEqual(await timeCells.allTextContents(),['12:45:00','11:30:00, 10:15:00']);
    await page.locator('[data-usage-close]').click();
    const file=page.waitForEvent('download');
    await page.locator('[data-usage-export]').click();
    assert.match((await file).suggestedFilename(),/\.xlsx$/);
    await page.locator('[data-usage-cleanup]').click();
    await page.locator('[name=from]').fill(old);
    await page.locator('[name=to]').fill(old);
    await page.getByRole('button',{name:'Preview cleanup'}).click();
    await page.getByRole('button',{name:'Confirm removal'}).waitFor();
    await page.getByRole('button',{name:'Cancel',exact:true}).click();
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM public_click_history WHERE day=?').get(old).n,1);
    await page.getByRole('button',{name:'Preview cleanup'}).click();
    await page.getByRole('button',{name:'Confirm removal'}).click();
    await page.getByText('1 timestamped clicks removed.').waitFor();
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM public_click_history WHERE day=?').get(old).n,0);
    assert.equal(sql.prepare('SELECT click_count FROM public_link_clicks WHERE day=?').get(old).click_count,1);
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM public_click_history WHERE day=?').get(date).n,1);
    await page.locator('[data-usage-close]').click();
    await dayButton.waitFor({state:'hidden'});
    await page.getByText('Older clicks with UTC dates only').click();
    await page.getByRole('cell',{name:old,exact:true}).waitFor();
  }finally{await browser.close();sql.close();}
  console.log('PASS: Pacific click timestamps, UTC daily totals, capacity alert at 95%, Excel download, confirmed range cleanup, and retained totals.');
})().catch(error=>{console.error(error);process.exitCode=1});
