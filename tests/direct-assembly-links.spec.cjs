const assert = require('node:assert/strict');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');
const links = require('../data/manuals/audits/direct-assembly-links-20261201.json');
const archived = require('../data/off-sunny-web/items.json');
const manualDir = __dirname + '/../data/manuals/';
const guides = Object.assign({}, ...fs.readdirSync(manualDir).filter(f => f.endsWith('.json')).map(f => require(manualDir + f)));
const app = fs.readFileSync(__dirname + '/../app/index.html', 'utf8');
assert.deepEqual(JSON.parse(app.match(/const PRODUCT_MANUALS=(.*);\r?\n/)[1]), guides);
assert.equal(links.length, 12);
assert.equal(guides['SF-BH6629'].assemblyUrl, 'https://www.youtube.com/watch?v=ASAl6jp9YxQ');
const db = new DatabaseSync(':memory:');
db.exec('CREATE TABLE items (id TEXT PRIMARY KEY, data TEXT NOT NULL)');
const insert = db.prepare('INSERT INTO items VALUES (?, ?)');
const read = id => JSON.parse(db.prepare('SELECT data FROM items WHERE id = ?').get(id).data);
for (const { id, sku, oldUrl, video } of links) {
  assert.match(video, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  if (!id) {
    assert.equal(guides[sku].assemblyUrl, video);
    continue;
  }
  const item = archived.find(row => row.id === id);
  assert.equal(item.resourceLinks.assemblyUrl, video);
  insert.run(id, JSON.stringify({ ...item, resourceLinks: { ...item.resourceLinks, assemblyUrl: oldUrl } }));
}
const sql = fs.readFileSync(__dirname + '/../drizzle/0011_direct_assembly_links.sql', 'utf8');
db.exec(sql);
for (const { id } of links.filter(row => row.id)) assert.deepEqual(read(id), archived.find(row => row.id === id));
const custom = links.find(row => row.id);
db.prepare("UPDATE items SET data=json_set(data,'$.resourceLinks.assemblyUrl',?) WHERE id=?").run('https://example.com/custom',custom.id);
db.exec(sql);
assert.equal(read(custom.id).resourceLinks.assemblyUrl, 'https://example.com/custom');
db.close();
