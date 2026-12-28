import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { readCatalog, renderCatalog } from '../scripts/control-catalog.mjs';

test('Catalog enumerates every real module and its literal event names', () => {
  const entries = readCatalog();
  const modules = readdirSync(new URL('../controls/', import.meta.url)).filter(n => n.endsWith('.mjs'));
  assert.deepEqual(entries.map(e => e.slug + '.mjs').sort(), modules.sort());
  for (const e of entries) {
    assert.equal(e.number, entries.indexOf(e) + 1);
    const source = readFileSync(new URL('../' + e.module, import.meta.url), 'utf8');
    for (const event of e.events) assert.ok(source.includes(event));
  }
  assert.equal(entries.find(e => e.slug === 'counterbalance').events[0], 'vesper-input');
  assert.match(renderCatalog(entries), new RegExp(entries.length + ' independent controls'));
});
