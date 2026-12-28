import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const modules=readdirSync(new URL('controls/',root)).filter(x=>x.endsWith('.mjs'));
const index=readFileSync(new URL('index.html',root),'utf8');
const artwork=new Set(readdirSync(new URL('assets/',root)).filter(x=>x.endsWith('.webp')).map(x=>readFileSync(new URL('assets/'+x,root)).toString('base64')));
test('Each catalog entry is independently loadable and contains matching original raster assets',()=>{
  assert.equal(modules.length,(index.match(/<article>/g)||[]).length);
  for(const f of modules){const code=readFileSync(new URL('controls/'+f,root),'utf8');
    assert.equal(spawnSync(process.execPath,['--check',new URL('controls/'+f,root).pathname]).status,0);
    assert.match(code,/customElements.define/);assert.match(code,/aria-label|<label|<legend/);
    assert.ok(index.includes('controls/'+f));assert.ok(!/from ['"]https?:/.test(code));
    const bits=[...code.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)];
    assert.ok(bits.length>0);for(const [,b] of bits){assert.ok(artwork.has(b));const body=Buffer.from(b,'base64');assert.equal(body.toString('ascii',0,4),'RIFF');assert.equal(body.toString('ascii',8,12),'WEBP')}
  }
});
