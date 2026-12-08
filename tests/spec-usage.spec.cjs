const assert = require('node:assert/strict');
const fixture = require('./usage-fixture.cjs');
const { chromium } = require('playwright');

(async () => {
  const { request, sql } = await fixture();
  const spec = { category: 'Treadmills', source: 'product', keyword: 'Deck help@example.com', field: 'Running deck width', action: 'selected' };
  const event = { type: 'spec_usage', eventId: 'spec-usage-browser-fixture-001', spec };
  for (let i = 0; i < 2; i++) {
    const result = await request('/api/public-usage/events', { method: 'POST', body: { events: [event] } });
    assert.equal(result.status, 202, await result.text());
  }
  const adminEvent = { ...event, eventId: 'spec-usage-browser-fixture-002' };
  await request('/api/public-usage/events', { method: 'POST', user: 'owner', body: { events: [adminEvent] } });
  assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM public_spec_usage').get().n, 1);
  assert.equal((await request('/api/public-usage/spec')).status, 403);
  const summary = await (await request('/api/public-usage/spec?category=Treadmills', { user: 'owner' })).json();
  assert.equal(summary.rows[0].keyword, 'Deck [redacted]');
  assert.equal(summary.rows[0].total, 1);
  assert.deepEqual((await (await request('/api/public-usage/spec?source=isv', { user: 'owner' })).json()).rows, []);

  const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    for (const user of [undefined, 'owner']) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      await page.route('https://usage.test/**', async route => {
        const req = route.request(), url = new URL(req.url());
        const response = await request(url.pathname + url.search, { user, method: req.method(), body: req.postDataJSON() || undefined });
        await route.fulfill({ status: response.status, contentType: response.headers.get('content-type') || 'text/plain', body: await response.text() });
      });
      if (user) {
        await page.goto('https://usage.test/?view=spec-usage');
        await page.getByRole('heading', { name: 'Keyword breakdown' }).waitFor();
        await page.getByText('Deck [redacted]').waitFor();
        await page.locator('[data-spec-usage-day]').first().click();
        assert.equal(await page.locator('[data-spec-usage-day]').first().getAttribute('aria-pressed'), 'true');
        await page.locator('#sectionTrigger').click();
        await page.getByRole('button', { name: 'Catalog Usage Analysis' }).click();
        await page.getByRole('heading', { name: 'Catalog Usage Analysis' }).waitFor();
      } else {
        await page.goto('https://usage.test/?view=spec-search');
        await page.locator('#specQuery, #specFieldQuery, #specInput').first().waitFor();
        const field = page.getByPlaceholder('Try Wi-Fi, 18" deck, or 8 lb flywheel');
        await field.fill('zztestnomatch');
        await field.press('Tab');
        await page.waitForResponse(r => r.url().endsWith('/api/public-usage/events') && r.status() === 202);
        assert.equal(sql.prepare('SELECT action FROM public_spec_usage WHERE keyword=?').get('zztestnomatch')?.action, 'no_suggestions');
        assert.equal(await page.locator('[data-view="spec-usage"]').isVisible(), false);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
  console.log('PASS: Spec Search tracking, redaction, admin exclusion, and navigation');
})().catch(error => { console.error(error); process.exit(1); });
