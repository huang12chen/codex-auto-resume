'use strict';
// Read-only account synchronization is independent of the task scheduler.
function startQuotaSync({read,onError=()=>{},intervalMs=15000,connected,now=Date.now,schedule=setInterval,cancel=clearInterval}) {
  let stopped=false,pending=null,lastRead=now();
  const startedAt=lastRead;
  function refresh(){
    if(stopped)return Promise.resolve(null);
    if(pending)return pending;
    lastRead=now();
    pending=Promise.resolve().then(read).catch(error=>{onError(error);throw error;}).finally(()=>{pending=null;});
    return pending;
  }
  const fastMs=Math.min(3000,intervalMs);
  const timer=schedule(()=>{
    if(connected){
      const time=now();
      const startup=time-startedAt<30000 && !connected();
      if(time>=lastRead && time-lastRead<(startup?fastMs:intervalMs))return;
    }
    refresh().catch(()=>{});
  },connected?fastMs:intervalMs);timer?.unref?.();
  return {refresh,stop(){if(!stopped){stopped=true;cancel(timer);}}};
}
module.exports={startQuotaSync};
