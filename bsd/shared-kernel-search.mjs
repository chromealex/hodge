function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function divisors(n){const ds=[];for(let p=1;p*p<=n;p++)if(n%p===0){ds.push(p);if(p*p!==n)ds.push(n/p)}return ds.sort((a,b)=>a-b)}

function prepare(s47,s48,certificate){
 const newRows=new Map(s48.rows.map(r=>[r.n,r]));
 ck(newRows.size===s48.rows.length&&newRows.size===s48.summary.newRankTwo,"stage48 additions");
 const targets=[];let solved=0;
 for(const r of s47.rows){
  ck(r.n>=1&&r.n<=100000&&r.rank===certificate(r.n,r.points).lower,"prior rank "+r.n);
  if(newRows.has(r.n)){const x=newRows.get(r.n);ck(r.rank===1&&certificate(x.n,x.points).lower===2&&x.analytic.interval.positive&&same(r.points,x.points.slice(0,r.points.length)),"stage48 certificate");newRows.delete(r.n);solved++;continue}
  if(r.rank===2){solved++;continue}
  targets.push({n:r.n,rank:r.rank,points:r.points});
 }
 ck(newRows.size===0&&solved===s48.summary.globalRankTwo&&targets.length===s48.summary.unresolvedGlobal&&targets.filter(r=>r.rank===0).length===s48.summary.rankZeroLower&&targets.filter(r=>r.rank===1).length===s48.summary.rankOneLower,"prior coverage");
 return targets
}

function groups(ns,H){
 const map=new Map();
 for(const n of ns){const ds=divisors(n).filter(d=>d<=H);for(let i=0;i<ds.length;i++)for(let j=i;j<ds.length;j++){
  const a=ds[i],b=ds[j],ab=a*b;
  if(n%ab)continue;
  const key=a+","+b;let g=map.get(key);
  if(!g){g={a,b,ab,residual:new Set()};map.set(key,g)}
  g.residual.add(n/ab);
 }}
 return [...map.values()].sort((g,h)=>g.a-h.a||g.b-h.b)
}

function scan(ns,H,T,visit){
 ck(Number.isSafeInteger(H)&&H>=2&&H<=1000000,"height");
 ck(ns.every(n=>Number.isSafeInteger(n)&&n>=1&&n<=100000)&&new Set(ns).size===ns.length,"target IDs");
 const gs=groups(ns,H),k=T.kernels(2*H),lists=new Map();
 const list=a=>{if(!lists.has(a)){const l=[];for(let i=1;a*i*i<=H;i++)l.push(a*i*i);lists.set(a,l)}return lists.get(a)};
 let tested=0,parityPassed=0,residualMatches=0,primitiveMatches=0;
 for(const g of gs){
  const A=list(g.a),B=list(g.b),sameBucket=g.a===g.b;
  for(let i=0;i<A.length;i++){
   const u=A[i],end=sameBucket?i:B.length;
   for(let j=0;j<end;j++){
    const v=B[j];tested++;
    if(((u^v)&1)===0)continue;
    parityPassed++;
    const r=k[Math.abs(u-v)]*k[u+v];
    if(!g.residual.has(r))continue;
    residualMatches++;
    if(T.gcd(u,v)!==1)continue;
    primitiveMatches++;
    visit(g.ab*r,Math.max(u,v),Math.min(u,v))
   }
  }
 }
 return {groups:gs.length,kernelBuckets:lists.size,tested,parityPassed,residualMatches,primitiveMatches}
}

function selftest(T,certificate){
 let checkedPairs=0,checkedTargets=0;const heights=[32,64,127];
 for(const H of heights){
  const k=T.kernels(2*H),expected=new Map();
  for(let u=2;u<=H;u++)for(let v=1;v<u;v++){
   if(((u^v)&1)===0||T.gcd(u,v)!==1)continue;
   const n=k[u]*k[v]*k[u-v]*k[u+v];if(n>100000)continue;
   if(!expected.has(n))expected.set(n,[]);expected.get(n).push(u+","+v);checkedPairs++;
  }
  const ns=[...expected.keys()],found=new Map();
  const stats=scan(ns,H,T,(n,u,v)=>{if(!found.has(n))found.set(n,[]);found.get(n).push(u+","+v)});
  ck(stats.primitiveMatches===[...expected.values()].reduce((s,p)=>s+p.length,0),"pair count");
  ck(found.size===expected.size,"target coverage");
  for(const [n,p] of expected){ck(same(p.sort(),found.get(n).sort()),"primitive coverage "+H+" "+n);checkedTargets++}
 }
 const pts=[];scan([34],127,T,(n,u,v)=>{const p=T.reducePoint(T.trianglePoint(n,u,v));if(certificate(n,[...pts,p]).lower>pts.length)pts.push(p)});
 ck(pts.length===2&&certificate(34,pts).lower===2,"two independent hits");
 return {heights,checkedPairs,checkedTargets,twoHitControl:34}
}

function search(targets,H,T,certificate){
 const rows=targets.map(r=>({n:r.n,previousRank:r.rank,rank:r.rank,points:r.points.slice(),hits:[]}));
 const map=new Map(rows.map(r=>[r.n,r]));let unresolvedMatches=0;
 const stats=scan(rows.map(r=>r.n),H,T,(n,u,v)=>{
  const r=map.get(n);ck(r,"unexpected match");
  if(r.rank===2)return;
  unresolvedMatches++;
  const p=T.reducePoint(T.trianglePoint(n,u,v)),c=certificate(n,[...r.points,p]);
  ck(c.upper===2&&c.lower>=r.rank&&c.lower<=r.rank+1,"invalid rank change");
  if(c.lower>r.rank){r.rank=c.lower;r.points.push(p);r.hits.push({u,v,point:p,certificate:c})}
 });
 return {summary:{height:H,targets:rows.length,...stats,unresolvedMatches,initialZero:rows.filter(r=>r.previousRank===0).length,initialOne:rows.filter(r=>r.previousRank===1).length,zeroToOne:rows.filter(r=>r.previousRank===0&&r.rank===1).length,zeroToTwo:rows.filter(r=>r.previousRank===0&&r.rank===2).length,oneToTwo:rows.filter(r=>r.previousRank===1&&r.rank===2).length,newRankTwo:rows.filter(r=>r.rank===2).length,rankOneLower:rows.filter(r=>r.rank===1).length,rankZeroLower:rows.filter(r=>r.rank===0).length,independentPoints:rows.reduce((s,r)=>s+r.hits.length,0)},rows}
}

function verify(targets,result,T,certificate){
 ck(result.rows.length===targets.length&&result.summary.targets===targets.length,"target coverage");
 for(let i=0;i<targets.length;i++){
  const r=targets[i],s=result.rows[i],p=r.points.slice();let rank=r.rank;
  ck(r.n===s.n&&s.previousRank===rank&&same(p,s.points.slice(0,p.length)),"prior prefix");
  for(const h of s.hits){
   ck(Number.isSafeInteger(h.u)&&Number.isSafeInteger(h.v)&&h.u>h.v&&h.v>0&&h.u<=result.summary.height&&((h.u^h.v)&1)===1&&T.gcd(h.u,h.v)===1,"pair range");
   const q=T.reducePoint(T.trianglePoint(s.n,h.u,h.v));ck(same(q,h.point),"point replay");
   p.push(q);const c=certificate(s.n,p);ck(c.lower===++rank&&c.upper===2&&same(c,h.certificate),"hit certificate");
  }
  ck(rank===s.rank&&same(p,s.points)&&certificate(s.n,p).lower===rank,"final rank");
 }
 const s=result.summary,rs=result.rows;
 ck(s.initialZero===rs.filter(r=>r.previousRank===0).length&&s.initialOne===rs.filter(r=>r.previousRank===1).length&&s.zeroToOne===rs.filter(r=>r.previousRank===0&&r.rank===1).length&&s.zeroToTwo===rs.filter(r=>r.previousRank===0&&r.rank===2).length&&s.oneToTwo===rs.filter(r=>r.previousRank===1&&r.rank===2).length&&s.newRankTwo===s.zeroToTwo+s.oneToTwo&&s.rankOneLower===rs.filter(r=>r.rank===1).length&&s.rankZeroLower===rs.filter(r=>r.rank===0).length&&s.independentPoints===rs.reduce((a,r)=>a+r.hits.length,0)&&s.tested>=s.parityPassed&&s.parityPassed>=s.residualMatches&&s.residualMatches>=s.primitiveMatches&&s.primitiveMatches>=s.unresolvedMatches&&s.unresolvedMatches>=s.independentPoints,"summary");
 return true
}

export {prepare,groups,scan,selftest,search,verify};
