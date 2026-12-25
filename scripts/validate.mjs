#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const manifest = JSON.parse(await fs.readFile(path.join(ROOT, 'benchmarks', 'benchmarks-ci.json'), 'utf8'));
assert.equal(manifest.service, 'veribulletin');
const portals = Object.values(manifest.portals);
assert.equal(portals.length, manifest.summary.total_portals);

let sources = 0;
for (const p of portals) {
  assert.ok(p.slug && p.short_name, `invalid portal ${p.portal_id}`);
  assert.equal(p.sources.length, p.source_count, `${p.portal_id}: source_count mismatch`);
  sources += p.sources.length;
}
assert.equal(sources, manifest.summary.total_sources, 'total_sources mismatch');

const opml = await fs.readFile(path.join(ROOT, 'feeds', 'veribulletin-feeds.opml'), 'utf8');
assert.ok(opml.includes('<opml') && opml.includes('veribulletin.com'), 'invalid OPML');
console.log(`PASS: ${portals.length} portals, ${sources} upstream sources, OPML verified.`);
