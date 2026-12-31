import assert from 'node:assert/strict';
import {mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const host = process.argv[2] ?? 'http://127.0.0.1:8788';
const tmp=mkdtempSync(join(tmpdir(),'og-png-'));
try {
 for (const [i,[title,factor]] of [
 ['如何把一亿个方块装进手机浏览器',1],
 ['How to Fit 100 Million Blocks into a Mobile Browser',1],
 ['构建与实践 / 中文 x2',2],
 ['Hello World',2],
 ].entries()) {
  const url=host+'/'+encodeURIComponent(title)+(factor===1?'':'.x2')+'.png';
  const r=await fetch(url);assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'image/png');
  const b=Buffer.from(await r.arrayBuffer());assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(b.readUInt32BE(16),factor*1200);assert.equal(b.readUInt32BE(20),factor*630);
  const p=join(tmp,i+'.png');writeFileSync(p,b);execFileSync('ffmpeg',['-v','error','-xerror','-i',p,'-f','null','-']);
  const h=await fetch(url,{method:'HEAD'});assert.equal(h.status,200);assert.equal(h.headers.get('content-type'),'image/png');assert.equal(Number(h.headers.get('content-length')),b.length);
  const again=await fetch(url+'?v=arbitrary');assert.deepEqual(Buffer.from(await again.arrayBuffer()),b);
  console.log('PASS',url,b.length,factor*1200,factor*630);
 }
 for(const invalid of ['/bad.x0.png','/bad.x99.png','/%ED%A0%80.png']) {
  const r=await fetch(host+invalid);assert.equal(r.status,400);assert.equal(r.headers.get('cache-control'),'no-store');
 }
 console.log('PASS invalid dimensions/encoding; cache-equivalent query');
} finally {rmSync(tmp,{recursive:true,force:true});}
