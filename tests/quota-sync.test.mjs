import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {startQuotaSync}=require('../src/quota-sync.cjs');
test('quota polling runs independently of tasks, coalesces reads, and stops cleanly',async()=>{
  let tick,reads=0,resolve,cancelled=false;
  const sync=startQuotaSync({read:()=>{reads++;return new Promise(r=>{resolve=r;});},schedule:(callback,ms)=>{tick=callback;assert.equal(ms,15000);return 1;},cancel:()=>{cancelled=true;}});
  tick();await Promise.resolve();tick();const pending=sync.refresh();assert.equal(reads,1);
  resolve('fresh');assert.equal(await pending,'fresh');tick();await Promise.resolve();assert.equal(reads,2);
  resolve('again');await sync.refresh();sync.stop();tick();await sync.refresh();assert.equal(reads,2);assert.equal(cancelled,true);
});
test('startup retries are bounded and stop after connecting, without extra healthy reads',async()=>{
  let attempts=0,now=0,callback;
  const sync=startQuotaSync({read:async()=>{attempts++;},connected:()=>attempts>=2,now:()=>now,
    schedule:(cb,ms)=>{assert.equal(ms,3000);callback=cb;return 1;},cancel:()=>{}});
  for(now=3000;now<=18000;now+=3000){callback();await new Promise(r=>setImmediate(r));}
  assert.equal(attempts,2);
  now=21000;callback();await new Promise(r=>setImmediate(r));assert.equal(attempts,3);
  sync.stop();
});
test('quota read failures reach the error observer and manual caller',async()=>{
  let failures=0;
  const sync=startQuotaSync({read:async()=>{throw new Error('offline');},onError:()=>{failures++;},schedule:()=>1,cancel:()=>{}});
  await assert.rejects(sync.refresh(),/offline/);assert.equal(failures,1);sync.stop();
});
