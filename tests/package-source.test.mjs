import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { preparePackages } from '../scripts/prepare-packages.mjs';
const root = new URL('../', import.meta.url);

test('Package candidate source includes exact independent modules, all subpath exports and required notices', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'vesper-packages-'));
  try {
    const dir = join(temp, 'candidate');
    const result = await preparePackages(dir);
    const files = (await readdir(new URL('controls/', root))).filter(n => n.endsWith('.mjs')).sort();
    assert.equal(result.components, files.length);
    assert.equal(result.packageDirectories, files.length + 1);
    assert.equal(result.releaseCandidate, false);
    const umbrella = JSON.parse(await readFile(join(dir, 'umbrella/package.json'), 'utf8'));
    assert.equal(Object.keys(umbrella.exports).length, files.length + 1);
    assert.equal(umbrella.dependencies, undefined);
    assert.equal(umbrella.sideEffects, true);
    for (const f of files) {
      const slug = f.slice(0, -4), name = 'vesper-' + slug;
      const original = await readFile(new URL('controls/' + f, root));
      const individual = join(dir, 'individual', name);
      assert.deepEqual(await readFile(join(individual,'index.mjs')), original);
      assert.deepEqual(await readFile(join(dir,'umbrella','controls',f)), original);
      assert.equal(umbrella.exports['./'+slug], './controls/'+f);
      const pkg = JSON.parse(await readFile(join(individual,'package.json'),'utf8'));
      assert.equal(pkg.name, '@brajesh31-dev/'+name);
      assert.equal(pkg.exports['.'], './index.mjs');
      assert.equal(pkg.dependencies, undefined);
      assert.deepEqual(await readFile(join(individual,'LICENSE')), await readFile(new URL('LICENSE',root)));
      assert.deepEqual(await readFile(join(individual,'NOTICE.md')), await readFile(new URL('NOTICE.md',root)));
    }
    if (files.length !== 233) await assert.rejects(preparePackages(join(temp,'release'),{release:true}), /requires all 233/);
    else {
      const release = await preparePackages(join(temp,'release'),{release:true});
      assert.deepEqual(release, {components:233,packageDirectories:234,releaseCandidate:true});
      const inventory = JSON.parse(await readFile(join(temp,'release','catalog.json'),'utf8'));
      assert.equal(inventory.controls.length,233);
      assert.equal(inventory.releaseCandidate,true);
    }
    await assert.rejects(preparePackages(dir), /EEXIST/);
  } finally { await rm(temp,{recursive:true,force:true}); }
});
