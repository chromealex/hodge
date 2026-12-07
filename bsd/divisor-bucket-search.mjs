function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function buckets(H,kernels){
 const k=kernels(2*H),lists=Array.from({length:H+1},()=>[]);
 for(let u=1;u<=H;u++)lists[k[u]].push(u);
 return {k,lists}
}

function divisors(n){const d=[];for(let p=1;p*p<=n;p++)if(n%p===0){d.push(p);if(p*p!==n)d.push(n/p)}return d.sort((a,b)=>a-b)}

function candidates(n,H,B,gcd,visit){
 const ds=divisors(n).filter(d=>d<=H);let trials=0,matches=0;
 for(let i=0;i<ds.length;i++)for(let j=i;j<ds.length;j++){
  const a=ds[i],b=ds[j],ab=a*b;
  if(n%ab)continue;
  const r=n/ab;
  const A=B.lists[a],C=B.lists[b];
  for(const u of A)for(const v of C){
   if(a===b&&u<=v||((u^v)&1)===0)continue;
   trials++;
   if(B.k[Math.abs(u-v)]*B.k[u+v]!==r||gcd(u,v)!==1)continue;
   matches++;
   if(visit(Math.max(u,v),Math.min(u,v)))return {trials,matches,stopped:true}
  }
 }
 return {trials,matches,stopped:false}
}

function selftest(T,certificate){
 let checkedPairs=0,checkedTargets=0;
 for(const H of [32,64,127]){
  const B=buckets(H,T.kernels),expected=new Map();
  for(let u=2;u<=H;u++)for(let v=1;v<u;v++){
   if(((u^v)&1)===0||T.gcd(u,v)!==1)continue;
   const n=B.k[u]*B.k[v]*B.k[u-v]*B.k[u+v];
   if(n>100000)continue;
   if(!expected.has(n))expected.set(n,[]);
   expected.get(n).push(`${u},${v}`);checkedPairs++;
  }
  for(const [n,pairs] of expected){
   const got=[];candidates(n,H,B,T.gcd,(u,v)=>{got.push(`${u},${v}`);return false});
   ck(same(got.sort(),pairs.sort()),"bucket coverage "+H+" "+n);checkedTargets++
  }
 }
 ck(certificate(34,[["153","2","867"],["289","2","4335"]]).lower===2,"known rank");
 return {checkedPairs,checkedTargets,heights:[32,64,127]}
}

function search(prior,H,T,certificate){
 ck(Number.isSafeInteger(H)&&H>=2&&H<=100000,"height range");
 const B=buckets(H,T.kernels),rows=[],stats={trials:0,matches:0};
 for(const r of prior.rows.filter(r=>r.rank===1)){
  ck(certificate(r.n,r.points).lower===1,"prior rank");
  const points=r.points.slice();let hit=null;
  const counters=candidates(r.n,H,B,T.gcd,(u,v)=>{
   const p=T.reducePoint(T.trianglePoint(r.n,u,v)),c=certificate(r.n,[...points,p]);
   ck(c.upper===2&&c.lower>=1&&c.lower<=2,"rank result");
   if(c.lower===2){hit={u,v,point:p,certificate:c};points.push(p);return true}return false
  });
  stats.trials+=counters.trials;stats.matches+=counters.matches;
  rows.push({n:r.n,rank:hit?2:1,points,hit,counters})
 }
 const newRankTwo=rows.filter(r=>r.rank===2).length;
 return {summary:{height:H,targets:rows.length,...stats,newRankTwo,previousRankTwo:prior.summary.globalRankTwo,totalRankTwo:prior.summary.globalRankTwo+newRankTwo,rankOneLower:rows.length-newRankTwo,rankZeroLower:prior.summary.globalRankZeroLower},rows}
}

function verify(prior,saved,T,certificate){
 const old=prior.rows.filter(r=>r.rank===1);
 ck(old.length===saved.rows.length&&old.length===saved.summary.targets,"target count");
 for(let i=0;i<old.length;i++){
  const r=old[i],s=saved.rows[i];
  ck(r.n===s.n&&same(s.points.slice(0,r.points.length),r.points),"prefix");
  const c=certificate(s.n,s.points);
  ck(c.lower===s.rank&&c.upper===2,"rank");
  if(s.hit){const {u,v,point,certificate:cert}=s.hit;ck(u>v&&v>0&&u<=saved.summary.height&&((u^v)&1)===1&&T.gcd(u,v)===1,"pair bounds");ck(same(T.reducePoint(T.trianglePoint(s.n,u,v)),point)&&same(point,s.points[1])&&same(c,cert)&&s.rank===2,"hit replay")}
  else ck(s.rank===1&&s.points.length===1,"no hit");
  ck(s.counters.trials>=s.counters.matches&&s.counters.stopped===Boolean(s.hit),"counters");
 }
 ck(saved.summary.newRankTwo===saved.rows.filter(r=>r.hit).length&&saved.summary.trials===saved.rows.reduce((a,r)=>a+r.counters.trials,0)&&saved.summary.matches===saved.rows.reduce((a,r)=>a+r.counters.matches,0),"summary");
 return true
}

export {candidates,search,selftest,verify};
