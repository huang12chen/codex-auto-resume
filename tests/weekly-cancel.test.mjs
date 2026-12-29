import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {TaskStore,TaskEngine} from '../src/core/index.mjs';
import {weeklyResetOccurred} from '../src/core/validation.mjs';

test('weekly cancellation survives restart, runs before schedule, and leaves disabled option alone', async t=>{
  const dir=await mkdtemp(join(tmpdir(),'weekly-cancel-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  let now=1793000000000, reset=now+60000;
  const status=()=>({connected:true,quota:{readAt:now,secondary:{windowDurationMins:10080,resetAt:reset}}});
  let sends=0;
  const adapter={status,observe:async()=>({threadId:'11111111-1111-4111-8111-111111111111',status:'idle'}),perform:async()=>{sends++;return{status:'confirmed'};}};
  const engine=new TaskEngine({store:new TaskStore(dir),adapter,clock:{now:()=>now}});
  const input={kind:'once',title:'Test',message:'Continue',target:{type:'fixed',link:'codex://threads/11111111-1111-4111-8111-111111111111'},scheduledAt:now+120000,enabled:true};
  const task=await engine.createTask({...input,cancelOnWeeklyReset:true});
  const normal=await engine.createTask(input);
  assert.equal(task.weeklyResetAt,reset);
  now+=60001;reset+=604800000;
  const restarted=new TaskEngine({store:new TaskStore(dir),adapter,clock:{now:()=>now}});
  await restarted.tick();
  const cancelled=restarted.snapshot().tasks.find(x=>x.id===task.id);
  assert.equal(cancelled.enabled,false);
  assert.equal(cancelled.state,'expired');
  assert.match(cancelled.reason,/周额度/);
  assert.equal(restarted.snapshot().tasks.find(x=>x.id===normal.id).enabled,true);
  assert.equal(sends,0);
  await assert.rejects(restarted.resumeTask(task.id));
});

test('weekly cancellation needs fresh reset advancement, never only a timestamp or five-hour reset',()=>{
  const now=1793000000000,baseline=now-1000,task={cancelOnWeeklyReset:true,weeklyResetAt:baseline};
  const status={connected:true,quota:{readAt:now,secondary:{windowDurationMins:10080,resetAt:now+604800000}}};
  assert.equal(weeklyResetOccurred(task,status,now),true);
  for(const patch of [{stale:true},{readAt:now-45001},{secondary:null},{secondary:{windowDurationMins:300,resetAt:now+604800000}},{secondary:{windowDurationMins:10080,resetAt:baseline}}]){
    assert.equal(weeklyResetOccurred(task,{...status,quota:{...status.quota,...patch}},now),false);
  }
});
